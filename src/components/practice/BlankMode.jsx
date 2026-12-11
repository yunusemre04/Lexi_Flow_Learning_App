import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function BlankMode() {
  const { practice, t } = useApp();
  const { blankSentence, blankInput, setBlankInput, blankLocked, submitBlank } = practice;

  const parts = blankSentence.split('_____');

  return (
    <div className="space-y-6">
      <div className="bg-indigo-50/70 border border-indigo-100 rounded-2xl p-5 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-500 mb-1 block">{t('blank.contextSentence')}</span>
        <p className="text-lg sm:text-xl font-medium text-slate-800 leading-relaxed">
          {parts.length > 1 ? (
            <>
              {parts[0]}
              <span className="inline-block px-3 py-0.5 border-b-2 border-indigo-600 font-bold text-indigo-700 bg-indigo-100/60 rounded">
                _____
              </span>
              {parts.slice(1).join('_____')}
            </>
          ) : (
            blankSentence || '...'
          )}
        </p>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">{t('blank.instructionLabel')}</label>
          <span className="text-[11px] text-emerald-600 font-medium bg-emerald-50 px-2.5 py-0.5 rounded-md">{t('blank.caseNote')}</span>
        </div>
        <div className="flex items-stretch gap-2">
          <input
            type="text"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck="false"
            placeholder={t('blank.placeholder')}
            value={blankInput}
            disabled={blankLocked}
            onChange={(e) => setBlankInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') submitBlank(); }}
            className="flex-1 min-w-0 px-3.5 sm:px-4 py-3 sm:py-3.5 text-base sm:text-lg font-semibold rounded-xl border-2 border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 outline-none transition placeholder:text-slate-400 disabled:opacity-60"
          />
          <button
            onClick={submitBlank}
            disabled={blankLocked}
            className="px-4 sm:px-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm sm:text-base rounded-xl shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition flex items-center space-x-1.5 sm:space-x-2 disabled:opacity-60 flex-shrink-0"
          >
            <span>{t('blank.submit')}</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
