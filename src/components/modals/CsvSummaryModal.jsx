import { FileCheck2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function CsvSummaryModal() {
  const { csvSummary, closeCsvSummaryModal, t } = useApp();
  if (!csvSummary) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 no-print">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
            <FileCheck2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800">{t('csvSummary.title')}</h3>
            <p className="text-xs text-slate-500">{t('csvSummary.subtitle')}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-center">
          <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-3.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 block">{t('csvSummary.added')}</span>
            <span className="text-2xl font-extrabold text-emerald-700">{csvSummary.addedCount}</span>
          </div>
          <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-3.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 block">{t('csvSummary.preserved')}</span>
            <span className="text-2xl font-extrabold text-indigo-700">{csvSummary.preservedCount}</span>
          </div>
        </div>

        <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl text-xs text-slate-600 space-y-1">
          <div className="flex justify-between font-medium">
            <span>{t('csvSummary.sourceFile')}</span>
            <span className="text-slate-800 font-bold truncate max-w-[200px]">{csvSummary.fileName}</span>
          </div>
          <div className="flex justify-between">
            <span>{t('csvSummary.totalProcessed')}</span>
            <span className="font-bold text-slate-800">{csvSummary.totalProcessed}</span>
          </div>
          {csvSummary.enrichedCount > 0 && (
            <div className="flex justify-between text-indigo-600 font-semibold">
              <span>{t('csvSummary.enriched')}</span>
              <span>{csvSummary.enrichedCount}</span>
            </div>
          )}
          {csvSummary.skippedCount > 0 && (
            <div className="flex justify-between text-amber-600 font-semibold">
              <span>{t('csvSummary.skipped')}</span>
              <span>{csvSummary.skippedCount}</span>
            </div>
          )}
          <p className="text-[11px] text-slate-400 mt-1 pt-1 border-t border-slate-200">{t('csvSummary.note')}</p>
        </div>

        <div className="flex justify-end pt-2 border-t border-slate-100">
          <button onClick={closeCsvSummaryModal} className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-200 transition">
            {t('csvSummary.done')}
          </button>
        </div>
      </div>
    </div>
  );
}
