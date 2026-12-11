import { Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function DeleteModal() {
  const { deleteModal, closeDeleteModal, confirmDeleteWord, t } = useApp();
  if (!deleteModal.open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 no-print">
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 mx-auto flex items-center justify-center">
          <Trash2 className="w-6 h-6" />
        </div>
        <h4 className="text-lg font-bold text-slate-800">{t('deleteModal.title')}</h4>
        <p className="text-xs text-slate-500">{t('deleteModal.body', { word: deleteModal.english })}</p>
        <div className="flex items-center justify-center space-x-3 pt-2">
          <button onClick={closeDeleteModal} className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100">
            {t('deleteModal.cancel')}
          </button>
          <button onClick={confirmDeleteWord} className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-xs font-bold text-white shadow-md shadow-rose-200">
            {t('deleteModal.confirm')}
          </button>
        </div>
      </div>
    </div>
  );
}
