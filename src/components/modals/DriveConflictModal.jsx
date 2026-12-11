import { AlertTriangle, CloudDownload, CloudUpload, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

function formatTimestamp(iso) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}

export default function DriveConflictModal() {
  const { drive, t } = useApp();
  if (!drive.conflict) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 no-print">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">{t('drive.conflictTitle')}</h3>
              <p className="text-xs text-slate-500">{t('drive.conflictSubtitle')}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={drive.dismissConflict}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">{t('drive.conflictBody')}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              {t('drive.localVersion')}
            </span>
            {drive.conflict.localWordCount != null && (
              <span className="text-sm font-extrabold text-slate-900 block">
                {drive.conflict.localWordCount} {t('stats.wordsUnit')}
              </span>
            )}
            <span className="font-medium text-slate-500 text-[11px] block">
              {formatTimestamp(drive.conflict.localUpdatedAt)}
            </span>
          </div>
          <div className="p-3 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-500 block">
              {t('drive.cloudVersion')}
            </span>
            {drive.conflict.cloudWordCount != null && (
              <span className="text-sm font-extrabold text-indigo-900 block">
                {drive.conflict.cloudWordCount} {t('stats.wordsUnit')}
              </span>
            )}
            <span className="font-medium text-indigo-700/80 text-[11px] block">
              {formatTimestamp(drive.conflict.driveModifiedTime)}
            </span>
          </div>
        </div>

        <p className="text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-200/70 rounded-xl p-2.5">
          {t('drive.conflictSafetyNote')}
        </p>

        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            onClick={() => drive.resolveConflict('cloud')}
            className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-200 flex items-center justify-center space-x-2 transition"
          >
            <CloudDownload className="w-4 h-4" />
            <span>{t('drive.useCloudButton')}</span>
          </button>
          <button
            type="button"
            onClick={() => drive.resolveConflict('local')}
            className="w-full py-2.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center space-x-2 transition"
          >
            <CloudUpload className="w-4 h-4" />
            <span>{t('drive.keepLocalButton')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
