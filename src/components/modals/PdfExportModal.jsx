import { useState } from 'react';
import { CheckCircle, FileDown, Printer, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getFilteredPdfWords } from '../../lib/pdf';
import SetSelector from '../common/SetSelector';
import Dropdown from '../common/Dropdown';

export default function PdfExportModal() {
  const { pdfModalOpen, closePdfModal, database, triggerPrint, showToast, t } = useApp();
  const [levelFilter, setLevelFilter] = useState('all');
  const [examplesMode, setExamplesMode] = useState('all');
  const [sortOrder, setSortOrder] = useState('level_asc');
  const [setIds, setSetIds] = useState([]);

  if (!pdfModalOpen) return null;

  function toggleSet(setId) {
    if (setId === null) {
      setSetIds([]);
      return;
    }
    setSetIds((ids) => (ids.includes(setId) ? ids.filter((id) => id !== setId) : [...ids, setId]));
  }

  const previewWords = getFilteredPdfWords(database.words, { levelFilter, sortOrder, setIds });

  function handlePrint() {
    const words = getFilteredPdfWords(database.words, { levelFilter, sortOrder, setIds });
    if (words.length === 0) {
      showToast(t('toast.noPdfWords'), 'error');
      return;
    }
    triggerPrint({ words, levelFilter, examplesMode });
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 no-print">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5 max-h-[90vh] overflow-y-auto custom-scrollbar">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
              <FileDown className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">{t('pdfModal.title')}</h3>
              <p className="text-xs text-slate-500">{t('pdfModal.subtitle')}</p>
            </div>
          </div>
          <button onClick={closePdfModal} className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-sm">
          <SetSelector
            sets={database.sets}
            selectedIds={setIds}
            onToggle={toggleSet}
            label={t('pdfModal.setsLabel')}
            hint={t('pdfModal.setsHint')}
            allOptionLabel={t('pdfModal.setsAllOption')}
            includeFocusOption
          />

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">{t('pdfModal.levelLabel')}</label>
            <Dropdown
              value={levelFilter}
              onChange={setLevelFilter}
              options={[
                { value: 'all', label: t('pdfModal.levelAll') },
                { value: 'A1', label: 'A1' },
                { value: 'A2', label: 'A2' },
                { value: 'B1', label: 'B1' },
                { value: 'B2', label: 'B2' },
                { value: 'C1', label: 'C1' },
                { value: 'C2', label: 'C2' },
              ]}
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">{t('pdfModal.examplesLabel')}</label>
            <Dropdown
              value={examplesMode}
              onChange={setExamplesMode}
              options={[
                { value: 'all', label: t('pdfModal.examplesAll') },
                { value: '2', label: t('pdfModal.examplesMax2') },
                { value: '1', label: t('pdfModal.examples1') },
                { value: 'none', label: t('pdfModal.examplesNone') },
              ]}
            />
            <p className="text-[11px] text-slate-400 mt-1">{t('pdfModal.examplesNote')}</p>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">{t('pdfModal.sortLabel')}</label>
            <Dropdown
              value={sortOrder}
              onChange={setSortOrder}
              options={[
                { value: 'level_asc', label: t('pdfModal.sortLevel') },
                { value: 'alpha_asc', label: t('pdfModal.sortAlphaAsc') },
                { value: 'alpha_desc', label: t('pdfModal.sortAlphaDesc') },
                { value: 'turkish_asc', label: t('pdfModal.sortTurkishAsc') },
              ]}
            />
          </div>

          <div className="bg-indigo-50/70 border border-indigo-100 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center space-x-2 text-indigo-900">
              <CheckCircle className="w-5 h-5 text-indigo-600" />
              <span className="font-medium text-xs">{t('pdfModal.included')}</span>
            </div>
            <span className="font-bold text-xs bg-white text-indigo-700 px-3 py-1 rounded-full border border-indigo-200 shadow-sm">
              {previewWords.length} {previewWords.length === 1 ? t('pdfModal.wordReady') : t('pdfModal.wordsReady')}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-100">
          <button onClick={closePdfModal} className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition">
            {t('pdfModal.cancel')}
          </button>
          <button onClick={handlePrint} className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-200 flex items-center space-x-2 transition">
            <Printer className="w-4 h-4" />
            <span>{t('pdfModal.printButton')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
