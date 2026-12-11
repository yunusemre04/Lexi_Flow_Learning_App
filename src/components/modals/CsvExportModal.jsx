import { useState } from 'react';
import { Sheet, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { matchesSetSelection } from '../../lib/filterWords';
import SetSelector from '../common/SetSelector';

export default function CsvExportModal() {
  const { csvExportModalOpen, closeCsvExportModal, database, runCsvExport, t } = useApp();
  const [setIds, setSetIds] = useState([]);

  if (!csvExportModalOpen) return null;

  function toggleSet(setId) {
    if (setId === null) {
      setSetIds([]);
      return;
    }
    setSetIds((ids) => (ids.includes(setId) ? ids.filter((id) => id !== setId) : [...ids, setId]));
  }

  const matchCount =
    setIds.length === 0
      ? database.words.length
      : database.words.filter((w) => matchesSetSelection(w, setIds)).length;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 no-print">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center">
              <Sheet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">{t('csvExportModal.title')}</h3>
              <p className="text-xs text-slate-500">{t('csvExportModal.subtitle')}</p>
            </div>
          </div>
          <button onClick={closeCsvExportModal} className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        <SetSelector
          sets={database.sets}
          selectedIds={setIds}
          onToggle={toggleSet}
          label={t('csvExportModal.setsLabel')}
          hint={t('csvExportModal.combineHint')}
          allOptionLabel={t('csvExportModal.allWords')}
          includeFocusOption
        />

        <div className="bg-sky-50/70 border border-sky-100 rounded-2xl p-4 flex items-center justify-between text-xs sm:text-sm">
          <span className="text-sky-900 font-medium">{t('pdfModal.included')}</span>
          <span className="font-extrabold text-sky-700 bg-white px-3 py-1 rounded-full shadow-sm border border-sky-200">
            {matchCount} {matchCount === 1 ? t('lobby.poolWord') : t('lobby.poolWords')}
          </span>
        </div>

        <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-100">
          <button onClick={closeCsvExportModal} className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition">
            {t('wordModal.cancel')}
          </button>
          <button onClick={() => runCsvExport(setIds)} className="px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md shadow-sky-200 transition">
            {t('csvExportModal.exportButton')}
          </button>
        </div>
      </div>
    </div>
  );
}
