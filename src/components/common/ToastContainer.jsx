import { useEffect, useState } from 'react';
import { CheckCircle, AlertCircle, Info } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const STYLES = {
  success: { bg: 'bg-emerald-600 text-white', Icon: CheckCircle },
  error: { bg: 'bg-rose-600 text-white', Icon: AlertCircle },
  info: { bg: 'bg-slate-900 text-white', Icon: Info },
};

function ToastItem({ toast, onDismiss }) {
  const [visible, setVisible] = useState(false);
  const { bg, Icon } = STYLES[toast.type] || STYLES.info;

  useEffect(() => {
    const raf = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl shadow-xl border border-white/10 text-xs font-semibold ${bg} transition-all transform duration-300 pointer-events-auto ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
      }`}
    >
      <Icon className="w-4 h-4 flex-shrink-0" />
      <span className="break-words">{toast.message}</span>
    </div>
  );
}

export default function ToastContainer() {
  const { toasts } = useApp();
  return (
    <div className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:bottom-5 sm:right-5 sm:max-w-md z-50 space-y-2 pointer-events-none no-print">
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} />
      ))}
    </div>
  );
}
