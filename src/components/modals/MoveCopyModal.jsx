import { useState } from 'react';
import { Copy, MoveRight, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function MoveCopyModal() {
  const { moveCopyModal, closeMoveCopyModal, confirmMoveCopy, database, t } = useApp();
  const [targetSetId, setTargetSetId] = useState(null);
  const [newSetName, setNewSetName] = useState('');

  if (!moveCopyModal.open) return null;

  const { wordIds, mode, sourceSetId } = moveCopyModal;
  const isCopy = mode === 'copy';
  const sourceIds = Array.isArray(sourceSetId) ? sourceSetId : sourceSetId != null ? [sourceSetId] : [];
  const availableSets = database.sets.filter((s) => !sourceIds.includes(s.id));

  function pickSet(id) {
    setTargetSetId(id);
    setNewSetName('');
  }

  function handleClose() {
    setTargetSetId(null);
    setNewSetName('');
    closeMoveCopyModal();
  }

  async function handleConfirm() {
    await confirmMoveCopy(targetSetId, newSetName);
    setTargetSetId(null);
    setNewSetName('');
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 no-print">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isCopy ? 'bg-indigo-100 text-indigo-600' : 'bg-violet-100 text-violet-600'}`}>
              {isCopy ? <Copy className="w-5 h-5" /> : <MoveRight className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                {t(isCopy ? 'moveCopyModal.copyTitle' : 'moveCopyModal.moveTitle', { count: wordIds.length })}
              </h3>
              <p className="text-xs text-slate-500">{t(isCopy ? 'moveCopyModal.copySubtitle' : 'moveCopyModal.moveSubtitle')}</p>
            </div>
          </div>
          <button onClick={handleClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">{t('moveCopyModal.existingSetsLabel')}</label>
          {availableSets.length === 0 ? (
            <p className="text-xs text-slate-400 italic">{t('moveCopyModal.noOtherSets')}</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {availableSets.map((s) => {
                const active = targetSetId === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => pickSet(s.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition flex items-center space-x-1.5 ${
                      active ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm' : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    <span>{s.name}</span>
                    <span className={`text-[10px] px-1.5 rounded-full ${active ? 'bg-white/20' : 'bg-slate-100 text-slate-500'}`}>{s.word_count}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">{t('moveCopyModal.newSetLabel')}</label>
          <input
            type="text"
            value={newSetName}
            onChange={(e) => {
              setNewSetName(e.target.value);
              setTargetSetId(null);
            }}
            placeholder={t('moveCopyModal.newSetPlaceholder')}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm outline-none"
          />
        </div>

        <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-100">
          <button onClick={handleClose} className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition">
            {t('wordModal.cancel')}
          </button>
          <button
            onClick={handleConfirm}
            disabled={!targetSetId && !newSetName.trim()}
            className={`px-6 py-2.5 rounded-xl text-white text-xs font-bold shadow-md transition ${
              isCopy ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200' : 'bg-violet-600 hover:bg-violet-700 shadow-violet-200'
            } disabled:opacity-40 disabled:cursor-not-allowed`}
          >
            {t(isCopy ? 'moveCopyModal.confirmCopy' : 'moveCopyModal.confirmMove')}
          </button>
        </div>
      </div>
    </div>
  );
}
