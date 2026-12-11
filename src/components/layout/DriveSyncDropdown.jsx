import { useEffect, useRef, useState } from 'react';
import {
  Cloud,
  CloudDownload,
  CloudOff,
  CloudUpload,
  History,
  LogIn,
  LogOut,
  RefreshCw,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

function formatSyncTime(iso) {
  if (!iso) return null;
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return null;
  }
}

function formatBytes(size) {
  const n = Number(size);
  if (!n || Number.isNaN(n)) return '';
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${Math.round(n / 1024)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

function ToggleSwitch({ checked, onChange, label, desc }) {
  return (
    <label className="flex items-center justify-between gap-3 py-1.5 cursor-pointer select-none">
      <div className="min-w-0">
        <div className="text-xs font-bold text-slate-700 leading-tight">{label}</div>
        <div className="text-[10px] text-slate-400 leading-snug mt-0.5">{desc}</div>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-5 w-9 flex-shrink-0 rounded-full transition-colors ${
          checked ? 'bg-indigo-600' : 'bg-slate-200'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition mt-0.5 ${
            checked ? 'translate-x-4 ml-0.5' : 'translate-x-0.5'
          }`}
        />
      </button>
    </label>
  );
}

export default function DriveSyncDropdown() {
  const { drive, audio, t } = useApp();
  const [open, setOpen] = useState(false);
  const [confirmRestoreId, setConfirmRestoreId] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    function onClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
        setConfirmRestoreId(null);
      }
    }
    document.addEventListener('click', onClickOutside);
    return () => document.removeEventListener('click', onClickOutside);
  }, []);

  const isBusy = drive.status === 'syncing' || drive.status === 'connecting';
  const isOffline = drive.status === 'offline';

  let pillClasses = 'border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-indigo-600';
  if (drive.status === 'conflict') {
    pillClasses = 'border-amber-300 bg-amber-50 text-amber-700 hover:bg-amber-100';
  } else if (drive.connected) {
    pillClasses = 'border-emerald-200 bg-emerald-50/70 text-emerald-700 hover:bg-emerald-100/80';
  }

  return (
    <div className="relative inline-block text-left" ref={containerRef}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          audio.playClick();
          setOpen((o) => !o);
          setConfirmRestoreId(null);
        }}
        className={`p-2 sm:px-3 sm:py-2 rounded-xl border text-xs font-semibold flex items-center space-x-1.5 transition ${pillClasses}`}
        title={t('drive.title')}
      >
        {isOffline ? (
          <CloudOff className="w-4 h-4" />
        ) : isBusy ? (
          <RefreshCw className="w-4 h-4 animate-spin" />
        ) : (
          <Cloud className="w-4 h-4" />
        )}
        <span className="hidden lg:inline">
          {drive.connected ? t('drive.connectedShort') : t('drive.connectShort')}
        </span>
      </button>

      {open && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="fixed inset-x-3 top-[4.25rem] sm:absolute sm:inset-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-96 rounded-2xl bg-white shadow-2xl border border-slate-200 p-4 z-50 space-y-3.5 max-h-[82vh] overflow-y-auto custom-scrollbar"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                  drive.connected ? 'bg-emerald-100 text-emerald-600' : 'bg-indigo-100 text-indigo-600'
                }`}
              >
                <Cloud className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-800">{t('drive.title')}</div>
                <div className="text-[11px] text-slate-500">
                  {!drive.isConfigured
                    ? t('drive.statusSetupNeeded')
                    : isOffline
                    ? t('drive.statusOffline')
                    : isBusy
                    ? t('drive.statusSyncing')
                    : drive.connected
                    ? t('drive.statusSynced')
                    : t('drive.statusNotConnected')}
                </div>
              </div>
            </div>

            {drive.connected && (
              <button
                type="button"
                disabled={isBusy || isOffline}
                onClick={() => {
                  audio.playClick();
                  drive.refreshBackups({ silent: false });
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 disabled:opacity-40 transition"
                title={t('drive.refreshBackups')}
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isBusy ? 'animate-spin' : ''}`} />
              </button>
            )}
          </div>

          {!drive.connected ? (
            <>
              <p className="text-[11px] text-slate-500 leading-relaxed bg-slate-50 border border-slate-200/70 rounded-xl p-2.5">
                {drive.isConfigured ? t('drive.privacyNote') : t('drive.setupHint')}
              </p>

              <button
                type="button"
                disabled={!drive.isConfigured || isBusy || isOffline}
                onClick={() => {
                  drive.connect();
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold shadow-md shadow-indigo-200 flex items-center justify-center space-x-1.5 transition"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{drive.wasConnected ? t('drive.reconnectButton') : t('drive.signInButton')}</span>
              </button>
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={isBusy || isOffline}
                  onClick={() => {
                    audio.playClick();
                    setConfirmRestoreId(null);
                    drive.pushToDrive({ silent: false, checkConflict: false });
                  }}
                  className="px-3 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold shadow-sm shadow-indigo-200 flex items-center justify-center space-x-1.5 transition"
                >
                  <CloudUpload className="w-3.5 h-3.5" />
                  <span>{t('drive.pushButton')}</span>
                </button>

                <button
                  type="button"
                  disabled={isBusy || isOffline || drive.backups.length === 0}
                  onClick={() => {
                    audio.playClick();
                    if (drive.backups.length > 0) {
                      setConfirmRestoreId(drive.backups[0].id);
                    }
                  }}
                  className="px-3 py-2.5 rounded-xl border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100 disabled:opacity-40 text-indigo-700 text-xs font-bold flex items-center justify-center space-x-1.5 transition"
                >
                  <CloudDownload className="w-3.5 h-3.5" />
                  <span>{t('drive.loadLatestButton')}</span>
                </button>
              </div>

              <div className="border-y border-slate-100 py-2 space-y-1">
                <ToggleSwitch
                  checked={drive.autoLoad}
                  onChange={(val) => {
                    audio.playClick();
                    drive.setAutoLoad(val);
                  }}
                  label={t('drive.autoLoadLabel')}
                  desc={t('drive.autoLoadDesc')}
                />
                <ToggleSwitch
                  checked={drive.autoPush}
                  onChange={(val) => {
                    audio.playClick();
                    drive.setAutoPush(val);
                  }}
                  label={t('drive.autoPushLabel')}
                  desc={t('drive.autoPushDesc')}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1.5">
                    <History className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{t('drive.backupsHeading')}</span>
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {drive.backups.length} / 5
                  </span>
                </div>

                {drive.backups.length === 0 ? (
                  <p className="text-[11px] text-slate-400 bg-slate-50 border border-dashed border-slate-200 rounded-xl p-3 text-center">
                    {t('drive.noCloudBackups')}
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {drive.backups.map((file, idx) => {
                      const isConfirming = confirmRestoreId === file.id;
                      const wordCount = file.appProperties?.wordCount;
                      const sizeLabel = formatBytes(file.size);
                      return (
                        <div
                          key={file.id}
                          className={`p-2.5 rounded-xl border transition ${
                            isConfirming
                              ? 'border-amber-300 bg-amber-50/70'
                              : idx === 0
                              ? 'border-indigo-200 bg-indigo-50/40'
                              : 'border-slate-200 bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <div className="flex items-center space-x-1.5">
                                <span className="text-xs font-bold text-slate-800 truncate">
                                  {formatSyncTime(file.modifiedTime)}
                                </span>
                                {idx === 0 && (
                                  <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-md bg-indigo-600 text-white">
                                    {t('drive.latestBadge')}
                                  </span>
                                )}
                              </div>
                              <div className="text-[10px] text-slate-500 mt-0.5 flex items-center space-x-1.5">
                                {wordCount != null && (
                                  <span className="font-semibold text-slate-600">
                                    {wordCount} {t('stats.wordsUnit')}
                                  </span>
                                )}
                                {wordCount != null && sizeLabel && <span>·</span>}
                                {sizeLabel && <span>{sizeLabel}</span>}
                              </div>
                            </div>

                            {!isConfirming ? (
                              <button
                                type="button"
                                disabled={isBusy || isOffline}
                                onClick={() => {
                                  audio.playClick();
                                  setConfirmRestoreId(file.id);
                                }}
                                className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:border-indigo-300 hover:text-indigo-600 disabled:opacity-40 text-slate-600 text-[11px] font-bold flex items-center space-x-1 flex-shrink-0 transition"
                              >
                                <RotateCcw className="w-3 h-3" />
                                <span>{t('drive.restoreButton')}</span>
                              </button>
                            ) : (
                              <div className="flex items-center space-x-1 flex-shrink-0">
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => {
                                    setConfirmRestoreId(null);
                                    drive.restoreBackup(file);
                                  }}
                                  className="px-2.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-bold transition"
                                >
                                  {t('drive.confirmRestore')}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmRestoreId(null)}
                                  className="px-2 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 text-[11px] font-semibold transition"
                                >
                                  {t('wordModal.cancel')}
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  drive.disconnect();
                  setOpen(false);
                }}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 text-slate-600 text-xs font-semibold flex items-center justify-center space-x-1.5 transition"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t('drive.disconnect')}</span>
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
