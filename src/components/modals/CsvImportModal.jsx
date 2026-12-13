import { useMemo, useRef, useState } from 'react';
import { ClipboardPaste, FileText, FileUp, Sheet, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { parseVocabularyCsv } from '../../lib/csv';
import SetSelector from '../common/SetSelector';

export default function CsvImportModal() {
  const { csvImportModalOpen, closeCsvImportModal, database, handleCsvImport, showToast, audio, t } = useApp();
  const [importMethod, setImportMethod] = useState('csv'); // 'csv' | 'txt' | 'paste'
  const [setIds, setSetIds] = useState([]);
  const [newSetName, setNewSetName] = useState('');
  const [pastedText, setPastedText] = useState('');
  const csvInputRef = useRef(null);
  const txtInputRef = useRef(null);

  const detectedCount = useMemo(() => {
    if (importMethod !== 'paste' || !pastedText.trim()) return 0;
    try {
      return parseVocabularyCsv(pastedText).entries.length;
    } catch {
      return 0;
    }
  }, [importMethod, pastedText]);

  if (!csvImportModalOpen) return null;

  function resetForm() {
    setSetIds([]);
    setNewSetName('');
    setPastedText('');
  }

  function toggleSet(setId) {
    if (setId === null) {
      setSetIds([]);
      return;
    }
    setSetIds((ids) => (ids.includes(setId) ? ids.filter((id) => id !== setId) : [...ids, setId]));
  }

  async function handleFileChosen(e) {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    const summary = await handleCsvImport(file, { targetSetIds: setIds, newSetName });
    if (summary) resetForm();
  }

  async function handlePasteImport() {
    if (!pastedText.trim()) {
      showToast(t('csvImportModal.pasteEmptyError'), 'error');
      return;
    }
    const summary = await handleCsvImport(pastedText, {
      targetSetIds: setIds,
      newSetName,
      sourceName: t('csvImportModal.pastedSourceName'),
    });
    if (summary) resetForm();
  }

  async function handlePasteFromClipboard() {
    audio.playClick();
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const text = await navigator.clipboard.readText();
        if (text) {
          setPastedText(text);
          return;
        }
      }
      showToast(t('csvImportModal.clipboardReadFailed'), 'info');
    } catch {
      showToast(t('csvImportModal.clipboardReadFailed'), 'info');
    }
  }

  const METHODS = [
    { key: 'csv', Icon: Sheet, label: t('csvImportModal.methodCsv') },
    { key: 'txt', Icon: FileText, label: t('csvImportModal.methodTxt') },
    { key: 'paste', Icon: ClipboardPaste, label: t('csvImportModal.methodPaste') },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 no-print">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5 max-h-[92vh] overflow-y-auto custom-scrollbar">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0">
              <FileUp className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">{t('csvImportModal.title')}</h3>
              <p className="text-xs text-slate-500">{t('csvImportModal.subtitle')}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeCsvImportModal}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
            {t('csvImportModal.methodLabel')}
          </label>
          <div className="grid grid-cols-3 gap-2">
            {METHODS.map(({ key, Icon, label }) => {
              const active = importMethod === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    audio.playClick();
                    setImportMethod(key);
                  }}
                  className={`px-3 py-2.5 rounded-xl border text-xs font-bold flex flex-col sm:flex-row items-center justify-center gap-1.5 transition ${
                    active
                      ? 'bg-amber-600 border-amber-600 text-white shadow-md shadow-amber-200'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-700'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <SetSelector
          sets={database.sets}
          selectedIds={setIds}
          onToggle={toggleSet}
          label={t('csvImportModal.existingSetsLabel')}
          allOptionLabel={t('csvImportModal.noSetOption')}
        />

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
            {t('csvImportModal.newSetLabel')}
          </label>
          <input
            type="text"
            value={newSetName}
            onChange={(e) => setNewSetName(e.target.value)}
            placeholder={t('csvImportModal.newSetPlaceholder')}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm outline-none"
          />
        </div>

        {importMethod === 'txt' && (
          <p className="text-[11px] text-amber-800 bg-amber-50/70 border border-amber-200 rounded-xl p-3">
            {t('csvImportModal.txtHint')}
          </p>
        )}

        {importMethod === 'paste' && (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                {t('csvImportModal.pasteLabel')}
              </label>
              <div className="flex items-center gap-1.5">
                {pastedText.trim() && (
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                    {detectedCount === 1
                      ? t('csvImportModal.wordDetected', { count: detectedCount })
                      : t('csvImportModal.wordsDetected', { count: detectedCount })}
                  </span>
                )}
                <button
                  type="button"
                  onClick={handlePasteFromClipboard}
                  className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-amber-50 hover:border-amber-300 hover:text-amber-700 text-slate-600 text-[11px] font-bold flex items-center gap-1 transition"
                >
                  <ClipboardPaste className="w-3 h-3" />
                  <span>{t('csvImportModal.pasteButton')}</span>
                </button>
                {pastedText && (
                  <button
                    type="button"
                    onClick={() => {
                      audio.playClick();
                      setPastedText('');
                    }}
                    className="px-2 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-500 text-[11px] font-semibold transition"
                  >
                    {t('csvImportModal.clearButton')}
                  </button>
                )}
              </div>
            </div>
            <textarea
              rows={6}
              value={pastedText}
              onChange={(e) => setPastedText(e.target.value)}
              placeholder={t('csvImportModal.pastePlaceholder')}
              className="w-full px-3.5 py-3 rounded-2xl border border-slate-200 bg-white text-xs font-mono text-slate-800 leading-relaxed outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100 custom-scrollbar resize-y"
            />
          </div>
        )}

        <p className="text-[11px] text-slate-400 bg-slate-50 border border-slate-200/80 rounded-xl p-3">
          {t('csvImportModal.note')}
        </p>

        <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={closeCsvImportModal}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
          >
            {t('wordModal.cancel')}
          </button>

          {importMethod === 'csv' && (
            <button
              type="button"
              onClick={() => csvInputRef.current?.click()}
              className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-md shadow-amber-200 flex items-center space-x-1.5 transition"
            >
              <Sheet className="w-4 h-4" />
              <span>{t('csvImportModal.chooseFile')}</span>
            </button>
          )}

          {importMethod === 'txt' && (
            <button
              type="button"
              onClick={() => txtInputRef.current?.click()}
              className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-md shadow-amber-200 flex items-center space-x-1.5 transition"
            >
              <FileText className="w-4 h-4" />
              <span>{t('csvImportModal.chooseTxtFile')}</span>
            </button>
          )}

          {importMethod === 'paste' && (
            <button
              type="button"
              disabled={!pastedText.trim()}
              onClick={handlePasteImport}
              className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold shadow-md shadow-amber-200 flex items-center space-x-1.5 transition"
            >
              <FileUp className="w-4 h-4" />
              <span>{t('csvImportModal.importPasteButton')}</span>
            </button>
          )}
        </div>

        <input
          type="file"
          ref={csvInputRef}
          accept=".csv,text/csv"
          className="hidden"
          onChange={handleFileChosen}
        />
        <input
          type="file"
          ref={txtInputRef}
          accept=".txt,text/plain,.csv"
          className="hidden"
          onChange={handleFileChosen}
        />
      </div>
    </div>
  );
}
