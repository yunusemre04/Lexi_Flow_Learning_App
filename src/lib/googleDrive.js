const GIS_SCRIPT_URL = 'https://accounts.google.com/gsi/client';
const DRIVE_API_BASE = 'https://www.googleapis.com/drive/v3';
const DRIVE_UPLOAD_BASE = 'https://www.googleapis.com/upload/drive/v3';

export const DRIVE_BACKUP_PREFIX = 'lexiflow-backup-';
export const DRIVE_LEGACY_FILE_NAME = 'lexiflow-workspace.sqlite';
export const MAX_CLOUD_BACKUPS = 5;
export const DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.appdata';

export class DriveAuthExpiredError extends Error {
  constructor(message = 'Google Drive session expired') {
    super(message);
    this.name = 'DriveAuthExpiredError';
  }
}

export function getGoogleClientId() {
  return (import.meta.env.VITE_GOOGLE_CLIENT_ID || '').trim();
}

let gisLoadPromise = null;

export function loadGoogleIdentityScript() {
  if (typeof window === 'undefined') return Promise.reject(new Error('No window'));
  if (window.google?.accounts?.oauth2) return Promise.resolve(window.google);
  if (gisLoadPromise) return gisLoadPromise;

  gisLoadPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${GIS_SCRIPT_URL}"]`);
    if (existing) {
      existing.addEventListener('load', () => resolve(window.google));
      existing.addEventListener('error', () => {
        gisLoadPromise = null;
        reject(new Error('Failed to load Google Identity script'));
      });
      return;
    }

    const script = document.createElement('script');
    script.src = GIS_SCRIPT_URL;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      if (window.google?.accounts?.oauth2) {
        resolve(window.google);
      } else {
        gisLoadPromise = null;
        reject(new Error('Google Identity OAuth2 unavailable'));
      }
    };
    script.onerror = () => {
      gisLoadPromise = null;
      reject(new Error('Failed to load Google Identity script'));
    };
    document.head.appendChild(script);
  });

  return gisLoadPromise;
}

export async function requestDriveAccessToken({ clientId, prompt = '' }) {
  const google = await loadGoogleIdentityScript();

  return new Promise((resolve, reject) => {
    const tokenClient = google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: DRIVE_SCOPE,
      callback: (response) => {
        if (!response || response.error || !response.access_token) {
          reject(new Error(response?.error_description || response?.error || 'OAuth authorization failed'));
          return;
        }
        resolve({
          accessToken: response.access_token,
          expiresIn: Number(response.expires_in) || 3500,
        });
      },
      error_callback: (err) => {
        reject(new Error(err?.message || err?.type || 'OAuth popup closed or blocked'));
      },
    });

    tokenClient.requestAccessToken({ prompt });
  });
}

export function revokeDriveToken(accessToken) {
  if (!accessToken || !window.google?.accounts?.oauth2) return;
  try {
    window.google.accounts.oauth2.revoke(accessToken, () => {});
  } catch {
    /* non-fatal */
  }
}

async function driveFetch(url, accessToken, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      ...(options.headers || {}),
    },
  });

  if (res.status === 401) {
    throw new DriveAuthExpiredError();
  }
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Google Drive API error (${res.status}): ${text.slice(0, 200)}`);
  }
  return res;
}

/** Lists all LexiFlow SQLite backups in appDataFolder, newest first. */
export async function listWorkspaceBackups(accessToken) {
  const q = `(name contains '${DRIVE_BACKUP_PREFIX}' or name='${DRIVE_LEGACY_FILE_NAME}') and trashed=false`;
  const params = new URLSearchParams({
    spaces: 'appDataFolder',
    q,
    fields: 'files(id,name,modifiedTime,size,appProperties)',
    orderBy: 'modifiedTime desc',
    pageSize: '20',
  });
  const res = await driveFetch(`${DRIVE_API_BASE}/files?${params.toString()}`, accessToken);
  const data = await res.json();
  return data.files || [];
}

export async function downloadWorkspaceFile(accessToken, fileId) {
  const res = await driveFetch(`${DRIVE_API_BASE}/files/${encodeURIComponent(fileId)}?alt=media`, accessToken);
  const buffer = await res.arrayBuffer();
  return new Uint8Array(buffer);
}

export async function deleteWorkspaceFile(accessToken, fileId) {
  await driveFetch(`${DRIVE_API_BASE}/files/${encodeURIComponent(fileId)}`, accessToken, {
    method: 'DELETE',
  });
}

/**
 * Creates a brand-new timestamped backup file in appDataFolder (never overwrites
 * previous snapshots in-place) and prunes older snapshots beyond MAX_CLOUD_BACKUPS.
 */
export async function createWorkspaceBackup(accessToken, bytes, { wordCount = 0, setCount = 0 } = {}) {
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const fileName = `${DRIVE_BACKUP_PREFIX}${stamp}.sqlite`;
  const boundary = `lexiflow_boundary_${Date.now()}`;
  const metadata = JSON.stringify({
    name: fileName,
    parents: ['appDataFolder'],
    appProperties: {
      wordCount: String(wordCount),
      setCount: String(setCount),
    },
  });

  const encoder = new TextEncoder();
  const part1 = encoder.encode(
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${metadata}\r\n` +
      `--${boundary}\r\nContent-Type: application/x-sqlite3\r\n\r\n`
  );
  const part2 = encoder.encode(`\r\n--${boundary}--`);

  const body = new Uint8Array(part1.length + bytes.length + part2.length);
  body.set(part1, 0);
  body.set(bytes, part1.length);
  body.set(part2, part1.length + bytes.length);

  const res = await driveFetch(
    `${DRIVE_UPLOAD_BASE}/files?uploadType=multipart&fields=id,name,modifiedTime,size,appProperties`,
    accessToken,
    {
      method: 'POST',
      headers: {
        'Content-Type': `multipart/related; boundary=${boundary}`,
      },
      body,
    }
  );
  const created = await res.json();

  // Keep only the newest MAX_CLOUD_BACKUPS (5) snapshots
  try {
    const allBackups = await listWorkspaceBackups(accessToken);
    const toDelete = allBackups.slice(MAX_CLOUD_BACKUPS);
    await Promise.all(toDelete.map((file) => deleteWorkspaceFile(accessToken, file.id).catch(() => {})));
  } catch {
    /* pruning failure is non-fatal */
  }

  return created;
}
