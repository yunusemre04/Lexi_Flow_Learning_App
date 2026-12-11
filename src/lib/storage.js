const STORAGE_KEY = 'lexiflow_mastery_workspace';
const IDB_NAME = 'LexiFlowAppDB';
const IDB_STORE = 'workspace_store';
const SYNC_META_KEY = 'lexiflow_sync_meta';
const DRIVE_TOKEN_KEY = 'lexiflow_drive_token';

function openStorage() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = (e) => {
      const idb = e.target.result;
      if (!idb.objectStoreNames.contains(IDB_STORE)) {
        idb.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function persistWorkspace(db, { markLocalChange = true } = {}) {
  if (!db) return;
  try {
    const binaryData = db.export();
    const idb = await openStorage();
    await new Promise((resolve, reject) => {
      const tx = idb.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(binaryData, STORAGE_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    if (markLocalChange) {
      updateSyncMeta({ localUpdatedAt: new Date().toISOString() });
    }
  } catch (err) {
    console.warn('Silent local fallback storage active');
  }
}

export async function loadWorkspace() {
  try {
    const idb = await openStorage();
    return new Promise((resolve) => {
      const tx = idb.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(STORAGE_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch (err) {
    return null;
  }
}

const DEFAULT_SYNC_META = {
  localUpdatedAt: null,
  lastSyncedAt: null,
  driveFileId: null,
  driveModifiedTime: null,
  driveConnected: false,
  autoLoad: false,
  autoPush: false,
};

export function loadSyncMeta() {
  try {
    const raw = localStorage.getItem(SYNC_META_KEY);
    if (!raw) return { ...DEFAULT_SYNC_META };
    return { ...DEFAULT_SYNC_META, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SYNC_META };
  }
}

export function updateSyncMeta(patch) {
  const next = { ...loadSyncMeta(), ...patch };
  try {
    localStorage.setItem(SYNC_META_KEY, JSON.stringify(next));
  } catch {
    /* non-fatal */
  }
  return next;
}

export function loadDriveToken() {
  try {
    const raw = localStorage.getItem(DRIVE_TOKEN_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.accessToken || !parsed?.expiresAt) return null;
    if (Date.now() >= parsed.expiresAt - 30_000) {
      localStorage.removeItem(DRIVE_TOKEN_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveDriveToken(accessToken, expiresAt) {
  try {
    localStorage.setItem(DRIVE_TOKEN_KEY, JSON.stringify({ accessToken, expiresAt }));
  } catch {
    /* non-fatal */
  }
}

export function clearDriveToken() {
  try {
    localStorage.removeItem(DRIVE_TOKEN_KEY);
  } catch {
    /* non-fatal */
  }
}
