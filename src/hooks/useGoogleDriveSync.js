import { useCallback, useEffect, useRef, useState } from 'react';
import {
  DriveAuthExpiredError,
  MAX_CLOUD_BACKUPS,
  createWorkspaceBackup,
  downloadWorkspaceFile,
  getGoogleClientId,
  listWorkspaceBackups,
  requestDriveAccessToken,
  revokeDriveToken,
} from '../lib/googleDrive';
import {
  clearDriveToken,
  loadDriveToken,
  loadSyncMeta,
  saveDriveToken,
  updateSyncMeta,
} from '../lib/storage';

const CLOCK_SKEW_MS = 1500;
const AUTO_PUSH_DEBOUNCE_MS = 3000;

export function useGoogleDriveSync({ database, showToast, t }) {
  const clientId = getGoogleClientId();
  const isConfigured = clientId.length > 0;

  const initialMeta = loadSyncMeta();
  const initialToken = loadDriveToken();

  const [connected, setConnected] = useState(Boolean(initialToken));
  const [wasConnected, setWasConnected] = useState(Boolean(initialMeta.driveConnected));
  const [autoLoad, setAutoLoadState] = useState(Boolean(initialMeta.autoLoad));
  const [autoPush, setAutoPushState] = useState(Boolean(initialMeta.autoPush));
  const [status, setStatus] = useState(
    typeof navigator !== 'undefined' && !navigator.onLine
      ? 'offline'
      : initialToken
      ? 'synced'
      : 'idle'
  );
  const [lastSyncedAt, setLastSyncedAt] = useState(initialMeta.lastSyncedAt || null);
  const [backups, setBackups] = useState([]);
  const [conflict, setConflict] = useState(null);

  const tokenRef = useRef(
    initialToken ? { accessToken: initialToken.accessToken, expiresAt: initialToken.expiresAt } : { accessToken: null, expiresAt: 0 }
  );
  const busyRef = useRef(false);
  const startupCheckedRef = useRef(false);
  const lastSeenVersionRef = useRef(database.dataVersion);

  useEffect(() => {
    function handleOnline() {
      setStatus((prev) => (prev === 'offline' ? (connected ? 'synced' : 'idle') : prev));
    }
    function handleOffline() {
      setStatus('offline');
    }
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [connected]);

  const setAutoLoad = useCallback((enabled) => {
    const val = Boolean(enabled);
    setAutoLoadState(val);
    updateSyncMeta({ autoLoad: val });
  }, []);

  const setAutoPush = useCallback((enabled) => {
    const val = Boolean(enabled);
    setAutoPushState(val);
    updateSyncMeta({ autoPush: val });
  }, []);

  const handleAuthExpired = useCallback(
    (silent = false) => {
      clearDriveToken();
      tokenRef.current = { accessToken: null, expiresAt: 0 };
      setConnected(false);
      setStatus('idle');
      if (!silent) showToast(t('drive.sessionExpiredToast'), 'info');
    },
    [showToast, t]
  );

  const ensureValidToken = useCallback(
    async ({ interactive = false } = {}) => {
      if (!isConfigured) return null;
      const now = Date.now();
      if (tokenRef.current.accessToken && now < tokenRef.current.expiresAt - 60_000) {
        return tokenRef.current.accessToken;
      }

      // Check localStorage in case another tab refreshed the token
      const stored = loadDriveToken();
      if (stored && now < stored.expiresAt - 60_000) {
        tokenRef.current = stored;
        setConnected(true);
        return stored.accessToken;
      }

      if (!interactive) {
        return null;
      }

      const { accessToken, expiresIn } = await requestDriveAccessToken({
        clientId,
        prompt: 'select_account',
      });
      const expiresAt = Date.now() + expiresIn * 1000;
      tokenRef.current = { accessToken, expiresAt };
      saveDriveToken(accessToken, expiresAt);
      setConnected(true);
      setWasConnected(true);
      updateSyncMeta({ driveConnected: true });
      return accessToken;
    },
    [clientId, isConfigured]
  );

  const fetchBackups = useCallback(async (accessToken) => {
    const list = await listWorkspaceBackups(accessToken);
    const trimmed = list.slice(0, MAX_CLOUD_BACKUPS);
    setBackups(trimmed);
    return trimmed;
  }, []);

  const applyCloudBackup = useCallback(
    async (accessToken, file, preloadedBytes = null) => {
      const bytes = preloadedBytes || (await downloadWorkspaceFile(accessToken, file.id));
      await database.replaceFromBytes(bytes, { markLocalChange: false });
      const syncedNow = new Date().toISOString();
      updateSyncMeta({
        driveFileId: file.id,
        driveModifiedTime: file.modifiedTime,
        lastSyncedAt: syncedNow,
        localUpdatedAt: syncedNow,
        driveConnected: true,
      });
      setLastSyncedAt(syncedNow);
    },
    [database]
  );

  const createCloudSnapshot = useCallback(
    async (accessToken) => {
      const bytes = database.exportBytes();
      if (!bytes) throw new Error('Database not ready');
      const created = await createWorkspaceBackup(accessToken, bytes, {
        wordCount: database.words.length,
        setCount: database.sets.length,
      });
      const syncedNow = new Date().toISOString();
      updateSyncMeta({
        driveFileId: created.id,
        driveModifiedTime: created.modifiedTime,
        lastSyncedAt: syncedNow,
        localUpdatedAt: syncedNow,
        driveConnected: true,
      });
      setLastSyncedAt(syncedNow);
      await fetchBackups(accessToken);
      return created;
    },
    [database, fetchBackups]
  );

  const checkAutoLoadWithToken = useCallback(
    async (accessToken, list, { silent = false } = {}) => {
      if (!list || list.length === 0) {
        setStatus('synced');
        return;
      }
      const latest = list[0];
      const meta = loadSyncMeta();
      const remoteMs = Date.parse(latest.modifiedTime || 0) || 0;
      const knownRemoteMs = Date.parse(meta.driveModifiedTime || 0) || 0;
      const localMs = Date.parse(meta.localUpdatedAt || 0) || 0;
      const lastSyncedMs = Date.parse(meta.lastSyncedAt || 0) || 0;

      const neverSyncedBefore = !meta.lastSyncedAt || !meta.driveModifiedTime;
      const remoteNewer = remoteMs > knownRemoteMs + CLOCK_SKEW_MS;
      const localDirty = localMs > 0 && (!lastSyncedMs || localMs > lastSyncedMs + CLOCK_SKEW_MS);

      // Never silently wipe existing local words on first-time sync or when both changed
      if ((neverSyncedBefore && database.words.length > 0) || (remoteNewer && localDirty)) {
        const driveBytes = await downloadWorkspaceFile(accessToken, latest.id);
        setConflict({
          localUpdatedAt: meta.localUpdatedAt,
          localWordCount: database.words.length,
          localSetCount: database.sets.length,
          driveModifiedTime: latest.modifiedTime,
          cloudWordCount: latest.appProperties?.wordCount ? Number(latest.appProperties.wordCount) : null,
          cloudSetCount: latest.appProperties?.setCount ? Number(latest.appProperties.setCount) : null,
          remoteFile: latest,
          driveBytes,
        });
        setStatus('conflict');
        return;
      }

      if (remoteNewer || neverSyncedBefore) {
        await applyCloudBackup(accessToken, latest);
        setStatus('synced');
        if (!silent) showToast(t('drive.downloadedToast'), 'success');
        return;
      }

      setStatus('synced');
    },
    [database.words.length, database.sets.length, applyCloudBackup, showToast, t]
  );

  const connect = useCallback(async () => {
    if (!isConfigured) {
      showToast(t('drive.notConfiguredToast'), 'info');
      return;
    }
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setStatus('offline');
      showToast(t('drive.offlineToast'), 'error');
      return;
    }
    if (busyRef.current) return;

    busyRef.current = true;
    setStatus('connecting');
    try {
      const accessToken = await ensureValidToken({ interactive: true });
      if (!accessToken) {
        setStatus('idle');
        return;
      }
      setStatus('syncing');
      const list = await fetchBackups(accessToken);
      const meta = loadSyncMeta();
      if (meta.autoLoad) {
        await checkAutoLoadWithToken(accessToken, list, { silent: false });
      } else {
        setStatus('synced');
        showToast(t('drive.connectedToast'), 'success');
      }
    } catch (err) {
      if (err instanceof DriveAuthExpiredError) {
        handleAuthExpired(false);
      } else {
        console.error('Google Drive sign-in error:', err);
        setStatus('error');
        showToast(t('drive.syncErrorToast'), 'error');
      }
    } finally {
      busyRef.current = false;
    }
  }, [isConfigured, ensureValidToken, fetchBackups, checkAutoLoadWithToken, handleAuthExpired, showToast, t]);

  const refreshBackups = useCallback(
    async ({ silent = false } = {}) => {
      if (!isConfigured || !database.ready) return;
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        setStatus('offline');
        return;
      }
      if (busyRef.current) return;

      busyRef.current = true;
      setStatus('syncing');
      try {
        const accessToken = await ensureValidToken({ interactive: !silent });
        if (!accessToken) {
          setStatus('idle');
          return;
        }
        await fetchBackups(accessToken);
        setStatus('synced');
      } catch (err) {
        if (err instanceof DriveAuthExpiredError) {
          handleAuthExpired(silent);
        } else {
          console.error('Failed to list Drive backups:', err);
          setStatus('error');
          if (!silent) showToast(t('drive.syncErrorToast'), 'error');
        }
      } finally {
        busyRef.current = false;
      }
    },
    [isConfigured, database.ready, ensureValidToken, fetchBackups, handleAuthExpired, showToast, t]
  );

  const pushToDrive = useCallback(
    async ({ silent = false, checkConflict = false } = {}) => {
      if (!isConfigured) {
        if (!silent) showToast(t('drive.notConfiguredToast'), 'info');
        return;
      }
      if (!database.ready) return;
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        setStatus('offline');
        if (!silent) showToast(t('drive.offlineToast'), 'error');
        return;
      }
      if (busyRef.current) return;

      busyRef.current = true;
      setStatus('syncing');
      try {
        const accessToken = await ensureValidToken({ interactive: !silent });
        if (!accessToken) {
          setStatus('idle');
          return;
        }

        if (checkConflict) {
          const list = await fetchBackups(accessToken);
          const meta = loadSyncMeta();
          if (list.length > 0 && meta.driveModifiedTime) {
            const remoteMs = Date.parse(list[0].modifiedTime || 0) || 0;
            const knownMs = Date.parse(meta.driveModifiedTime || 0) || 0;
            if (remoteMs > knownMs + CLOCK_SKEW_MS) {
              const driveBytes = await downloadWorkspaceFile(accessToken, list[0].id);
              setConflict({
                localUpdatedAt: meta.localUpdatedAt,
                localWordCount: database.words.length,
                localSetCount: database.sets.length,
                driveModifiedTime: list[0].modifiedTime,
                cloudWordCount: list[0].appProperties?.wordCount ? Number(list[0].appProperties.wordCount) : null,
                cloudSetCount: list[0].appProperties?.setCount ? Number(list[0].appProperties.setCount) : null,
                remoteFile: list[0],
                driveBytes,
              });
              setStatus('conflict');
              return;
            }
          }
        }

        await createCloudSnapshot(accessToken);
        setStatus('synced');
        if (!silent) showToast(t('drive.uploadedToast'), 'success');
      } catch (err) {
        if (err instanceof DriveAuthExpiredError) {
          handleAuthExpired(silent);
        } else {
          console.error('Failed to push backup to Drive:', err);
          setStatus('error');
          if (!silent) showToast(t('drive.syncErrorToast'), 'error');
        }
      } finally {
        busyRef.current = false;
      }
    },
    [
      isConfigured,
      database.ready,
      database.words.length,
      database.sets.length,
      ensureValidToken,
      fetchBackups,
      createCloudSnapshot,
      handleAuthExpired,
      showToast,
      t,
    ]
  );

  const restoreBackup = useCallback(
    async (file) => {
      if (!file || !isConfigured || !database.ready) return;
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        setStatus('offline');
        showToast(t('drive.offlineToast'), 'error');
        return;
      }
      if (busyRef.current) return;

      busyRef.current = true;
      setStatus('syncing');
      try {
        const accessToken = await ensureValidToken({ interactive: true });
        if (!accessToken) {
          setStatus('idle');
          return;
        }
        await applyCloudBackup(accessToken, file);
        setStatus('synced');
        showToast(t('drive.downloadedToast'), 'success');
      } catch (err) {
        if (err instanceof DriveAuthExpiredError) {
          handleAuthExpired(false);
        } else {
          console.error('Failed to restore Drive backup:', err);
          setStatus('error');
          showToast(t('drive.syncErrorToast'), 'error');
        }
      } finally {
        busyRef.current = false;
      }
    },
    [isConfigured, database.ready, ensureValidToken, applyCloudBackup, handleAuthExpired, showToast, t]
  );

  const loadLatestFromDrive = useCallback(async () => {
    if (!isConfigured || !database.ready) return;
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setStatus('offline');
      showToast(t('drive.offlineToast'), 'error');
      return;
    }
    if (busyRef.current) return;

    busyRef.current = true;
    setStatus('syncing');
    try {
      const accessToken = await ensureValidToken({ interactive: true });
      if (!accessToken) {
        setStatus('idle');
        return;
      }
      const list = await fetchBackups(accessToken);
      if (list.length === 0) {
        setStatus('synced');
        showToast(t('drive.noCloudBackupsToast'), 'info');
        return;
      }
      await applyCloudBackup(accessToken, list[0]);
      setStatus('synced');
      showToast(t('drive.downloadedToast'), 'success');
    } catch (err) {
      if (err instanceof DriveAuthExpiredError) {
        handleAuthExpired(false);
      } else {
        console.error('Failed to load latest backup from Drive:', err);
        setStatus('error');
        showToast(t('drive.syncErrorToast'), 'error');
      }
    } finally {
      busyRef.current = false;
    }
  }, [isConfigured, database.ready, ensureValidToken, fetchBackups, applyCloudBackup, handleAuthExpired, showToast, t]);

  const resolveConflict = useCallback(
    async (choice) => {
      if (!conflict) return;
      const currentConflict = conflict;
      setConflict(null);
      busyRef.current = true;
      setStatus('syncing');

      try {
        const accessToken = await ensureValidToken({ interactive: true });
        if (!accessToken) {
          setStatus('idle');
          return;
        }
        if (choice === 'cloud') {
          await applyCloudBackup(accessToken, currentConflict.remoteFile, currentConflict.driveBytes);
          showToast(t('drive.downloadedToast'), 'success');
        } else {
          // Creates a brand-new rolling snapshot so the previous cloud snapshot stays in history!
          await createCloudSnapshot(accessToken);
          showToast(t('drive.uploadedToast'), 'success');
        }
        setStatus('synced');
      } catch (err) {
        if (err instanceof DriveAuthExpiredError) {
          handleAuthExpired(false);
        } else {
          console.error('Failed to resolve Drive conflict:', err);
          setStatus('error');
          showToast(t('drive.syncErrorToast'), 'error');
        }
      } finally {
        busyRef.current = false;
      }
    },
    [conflict, ensureValidToken, applyCloudBackup, createCloudSnapshot, handleAuthExpired, showToast, t]
  );

  const dismissConflict = useCallback(() => {
    setConflict(null);
    setStatus(connected ? 'synced' : 'idle');
  }, [connected]);

  const disconnect = useCallback(() => {
    revokeDriveToken(tokenRef.current.accessToken);
    clearDriveToken();
    tokenRef.current = { accessToken: null, expiresAt: 0 };
    setConnected(false);
    setWasConnected(false);
    setBackups([]);
    setConflict(null);
    setStatus('idle');
    updateSyncMeta({ driveConnected: false });
    showToast(t('drive.disconnectedToast'), 'info');
  }, [showToast, t]);

  // On startup with a persisted valid token: fetch backups and optionally auto-load
  useEffect(() => {
    if (startupCheckedRef.current || !isConfigured || !database.ready || !connected) return;
    if (typeof navigator !== 'undefined' && !navigator.onLine) return;
    startupCheckedRef.current = true;

    (async () => {
      if (busyRef.current) return;
      busyRef.current = true;
      setStatus('syncing');
      try {
        const accessToken = await ensureValidToken({ interactive: false });
        if (!accessToken) {
          setConnected(false);
          setStatus('idle');
          return;
        }
        const list = await fetchBackups(accessToken);
        const meta = loadSyncMeta();
        if (meta.autoLoad) {
          await checkAutoLoadWithToken(accessToken, list, { silent: false });
        } else {
          setStatus('synced');
        }
      } catch (err) {
        if (err instanceof DriveAuthExpiredError) {
          handleAuthExpired(true);
        } else {
          setStatus('error');
        }
      } finally {
        busyRef.current = false;
      }
    })();
  }, [isConfigured, database.ready, connected, ensureValidToken, fetchBackups, checkAutoLoadWithToken, handleAuthExpired]);

  // Optional debounced auto-push when local DB changes
  useEffect(() => {
    if (database.dataVersion === lastSeenVersionRef.current) return;
    lastSeenVersionRef.current = database.dataVersion;
    if (!isConfigured || !connected || !autoPush || conflict) return;
    if (typeof navigator !== 'undefined' && !navigator.onLine) return;

    const timer = setTimeout(() => {
      pushToDrive({ silent: true, checkConflict: true });
    }, AUTO_PUSH_DEBOUNCE_MS);

    return () => clearTimeout(timer);
  }, [database.dataVersion, isConfigured, connected, autoPush, conflict, pushToDrive]);

  return {
    isConfigured,
    connected,
    wasConnected,
    status,
    lastSyncedAt,
    backups,
    autoLoad,
    setAutoLoad,
    autoPush,
    setAutoPush,
    conflict,
    connect,
    refreshBackups,
    pushToDrive,
    loadLatestFromDrive,
    restoreBackup,
    resolveConflict,
    dismissConflict,
    disconnect,
  };
}
