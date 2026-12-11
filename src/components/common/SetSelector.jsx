import { AlertCircle, Layers } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FOCUS_SET_ID, isFocusWord } from '../../lib/filterWords';

/** Multi-select "chip" picker for combining sets. Pass an empty selectedIds array to mean "all". */
export default function SetSelector({ sets, selectedIds, onToggle, label, hint, allOptionLabel, includeFocusOption = false }) {
  const { database, t } = useApp();
  const focusCount = includeFocusOption ? database.words.filter(isFocusWord).length : 0;

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center space-x-2">
          <Layers className="w-3.5 h-3.5" />
          <span>{label}</span>
        </label>
      )}
      {hint && <p className="text-[11px] text-slate-400">{hint}</p>}
      <div className="flex flex-wrap gap-2">
        {allOptionLabel && (
          <button
            type="button"
            onClick={() => onToggle(null)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
              selectedIds.length === 0
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
            }`}
          >
            {allOptionLabel}
          </button>
        )}
        {includeFocusOption && (
          <button
            type="button"
            onClick={() => onToggle(FOCUS_SET_ID)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition flex items-center space-x-1.5 ${
              selectedIds.includes(FOCUS_SET_ID)
                ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                : 'bg-rose-50/70 text-rose-700 border-rose-200 hover:border-rose-400'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5" />
            <span>{t('stats.focusList')}</span>
            <span
              className={`text-[10px] px-1.5 rounded-full ${
                selectedIds.includes(FOCUS_SET_ID) ? 'bg-white/20 text-white' : 'bg-white text-rose-600'
              }`}
            >
              {focusCount}
            </span>
          </button>
        )}
        {sets.length === 0 && !allOptionLabel && (
          <span className="text-xs text-slate-400 italic">{t('sets.empty')}</span>
        )}
        {sets.map((s) => {
          const active = selectedIds.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onToggle(s.id)}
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
    </div>
  );
}
