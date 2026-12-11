import { useRef, useState } from 'react';
import { FileUp, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import SetSelector from '../common/SetSelector';

export default function CsvImportModal() {
  const { csvImportModalOpen, closeCsvImportModal, database, handleCsvImport, t } = useApp();
  const [setIds, setSetIds] = useState([]);
  const [newSetName, setNewSetName] = useState('');
  const fileInputRef = useRef(null);

  if (!csvImportModalOpen) return null;

  function toggleSet(setId) {
    if (setId === null) {
      setSetIds([]);
      return;
    }
    setSetIds((ids) => (ids.includes(setId) ? ids.filter((id) => id !== setId) : [...ids, setId]));
  }

  function handleFileChosen(e) {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    handleCsvImport(file, { targetSetIds: setIds, newSetName });
    setSetIds([]);
    setNewSetName('');
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 no-print">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
              <FileUp className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">{t('csvImportModal.title')}</h3>
              <p className="text-xs text-slate-500">{t('csvImportModal.subtitle')}</p>
            </div>
          </div>
          <button onClick={closeCsvImportModal} className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        <SetSelector
          sets={database.sets}
          selectedIds={setIds}
          onToggle={toggleSet}
          label={t('csvImportModal.existingSetsLabel')}
          allOptionLabel={t('csvImportModal.noSetOption')}
        />

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">{t('csvImportModal.newSetLabel')}</label>
          <input
            type="text"
            value={newSetName}
            onChange={(e) => setNewSetName(e.target.value)}
            placeholder={t('csvImportModal.newSetPlaceholder')}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm outline-none"
          />
        </div>

        <p className="text-[11px] text-slate-400 bg-slate-50 border border-slate-200/80 rounded-xl p-3">{t('csvImportModal.note')}</p>

        <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-100">
          <button onClick={closeCsvImportModal} className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition">
            {t('wordModal.cancel')}
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-md shadow-amber-200 transition"
          >
            {t('csvImportModal.chooseFile')}
          </button>
        </div>

        <input type="file" ref={fileInputRef} accept=".csv,text/csv" className="hidden" onChange={handleFileChosen} />
      </div>
    </div>
  );
}
