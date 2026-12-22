import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function GrammarFillBlank() {
  const { grammar, t } = useApp();
  const {
    currentQuestion,
    feedback,
    blankInput,
    setBlankInput,
    blankLocked,
    submitFillBlank,
  } = grammar;

  const inputRef = useRef(null);
  const locked = Boolean(blankLocked || feedback);

  useEffect(() => {
    if (!locked && inputRef.current) {
      inputRef.current.focus();
    }
  }, [currentQuestion?.id, locked]);

  if (!currentQuestion) return null;

  const sentence = currentQuestion.sentence || '';
  const parts = sentence.split(/_{2,}/);
  const previewText = locked && feedback ? feedback.correctAnswer : blankInput.trim();

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-base sm:text-lg font-bold text-slate-800 leading-snug">{currentQuestion.prompt}</p>
      </div>

      {sentence && (
        <div className="bg-indigo-50/70 border border-indigo-100 rounded-2xl p-5 sm:p-6 text-center">
          <p className="text-lg sm:text-xl font-semibold text-slate-800 leading-relaxed">
            {parts.length > 1
              ? parts.map((part, idx) => (
                  <span key={idx}>
                    {part}
                    {idx < parts.length - 1 && (
                      <span
                        className={`inline-block min-w-[4.5rem] mx-1 px-3 py-0.5 rounded-lg border-b-2 font-bold align-baseline ${
                          locked && feedback
                            ? feedback.correct
                              ? 'border-emerald-500 bg-emerald-100 text-emerald-800'
                              : 'border-emerald-500 bg-emerald-50 text-emerald-800'
                            : previewText
                              ? 'border-indigo-300 bg-indigo-100 text-indigo-800'
                              : 'border-indigo-300 bg-indigo-100/60 text-indigo-700'
                        }`}
                      >
                        {previewText || '_____'}
                      </span>
                    )}
                  </span>
                ))
              : sentence}
          </p>
        </div>
      )}

      <div className="space-y-2.5">
        <div className="flex items-stretch gap-2">
          <input
            ref={inputRef}
            type="text"
            autoFocus
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck="false"
            aria-label={currentQuestion.prompt || t('grammar.typePlaceholder')}
            placeholder={t('grammar.typePlaceholder')}
            value={blankInput}
            disabled={locked}
            onChange={(e) => setBlankInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !locked) {
                e.preventDefault();
                e.stopPropagation();
                if (blankInput.trim()) submitFillBlank();
              }
            }}
            className="flex-1 min-w-0 px-4 py-3.5 text-base sm:text-lg font-semibold rounded-xl border-2 border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 outline-none transition placeholder:text-slate-400 disabled:opacity-60"
          />
          <button
            type="button"
            onClick={() => submitFillBlank()}
            disabled={locked || !blankInput.trim()}
            className="px-4 sm:px-7 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm sm:text-base rounded-xl shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
          >
            <span>{t('grammar.checkAnswer')}</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
