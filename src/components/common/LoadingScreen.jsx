import { Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function LoadingScreen({ error }) {
  const { t } = useApp();

  if (error) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-900 flex flex-col items-center justify-center text-white">
        <div className="text-center p-6">
          <h3 className="text-lg font-bold text-rose-400 mb-2">{t('loading.errorTitle')}</h3>
          <p className="text-xs text-slate-300 mb-4">{t('loading.errorBody')}</p>
          <button
            onClick={() => location.reload()}
            className="px-4 py-2 bg-indigo-600 rounded-xl text-xs font-bold"
          >
            {t('loading.retry')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900 flex flex-col items-center justify-center text-white transition-opacity duration-500">
      <div className="relative flex items-center justify-center mb-5">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center shadow-xl shadow-indigo-500/30 animate-pulse">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
      </div>
      <h2 className="text-xl font-bold tracking-tight">LexiFlow</h2>
      <p className="text-xs text-slate-400 mt-1">{t('loading.subtitle')}</p>
    </div>
  );
}
