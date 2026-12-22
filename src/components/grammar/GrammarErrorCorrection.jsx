import { useEffect } from 'react';
import { AlertTriangle, Check, ChevronRight, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function GrammarErrorCorrection() {
  const { grammar, t } = useApp();
  const { currentQuestion, feedback, ecAnswered, submitErrorCorrection } = grammar;

  const answered = Boolean(ecAnswered || feedback);

  useEffect(() => {
    if (!currentQuestion || answered) return;
    const options = currentQuestion.options || [];
    function onKeyDown(e) {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const key = e.key.toLowerCase();
      let idx = -1;
      if (key === '1' || key === 'a') idx = 0;
      else if (key === '2' || key === 'b') idx = 1;
      else if (key === '3' || key === 'c') idx = 2;
      else if (key === '4' || key === 'd') idx = 3;
      if (idx >= 0 && idx < options.length) {
        e.preventDefault();
        submitErrorCorrection(options[idx]);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentQuestion, answered, submitErrorCorrection]);

  if (!currentQuestion) return null;

  const options = currentQuestion.options || [];
  const correctAnswer = feedback?.correctAnswer || currentQuestion.answer;
  const errorFocus = feedback?.errorFocus || currentQuestion.errorFocus;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-base sm:text-lg font-bold text-slate-800 leading-snug">{currentQuestion.prompt}</p>
      </div>

      <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-rose-700">
            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            <span className="text-xs font-bold uppercase tracking-wider">{t('grammar.errorToFix')}</span>
          </div>
          {answered && errorFocus && (
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-100 border border-amber-200 text-amber-800 text-xs font-mono font-bold">
              {errorFocus}
            </span>
          )}
        </div>
        <p className="text-lg sm:text-xl font-semibold text-slate-900 leading-relaxed">
          {currentQuestion.incorrectSentence}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {options.map((choice, idx) => {
          const isCorrectChoice = choice === correctAnswer;
          const isSelected = choice === ecAnswered;
          let stateClasses = 'border-slate-200 bg-white hover:border-indigo-500 hover:bg-indigo-50/40 text-slate-800';
          let badgeClasses = 'bg-slate-100 group-hover:bg-indigo-600 group-hover:text-white text-slate-600';

          if (answered) {
            if (isCorrectChoice) {
              stateClasses = 'border-emerald-300 bg-emerald-100 text-emerald-900';
              badgeClasses = 'bg-emerald-600 text-white';
            } else if (isSelected) {
              stateClasses = 'border-rose-300 bg-rose-50 text-rose-800';
              badgeClasses = 'bg-rose-600 text-white';
            } else {
              stateClasses = 'border-slate-200 bg-slate-50 text-slate-500 opacity-75';
              badgeClasses = 'bg-slate-200 text-slate-500';
            }
          }

          return (
            <button
              key={`${choice}-${idx}`}
              type="button"
              disabled={answered}
              onClick={() => submitErrorCorrection(choice)}
              className={`p-4 rounded-2xl border-2 text-left font-semibold transition flex items-center justify-between gap-3 group shadow-sm ${stateClasses}`}
            >
              <div className="flex items-start sm:items-center gap-3 min-w-0">
                <span className={`w-7 h-7 rounded-lg text-xs flex items-center justify-center font-mono font-bold transition flex-shrink-0 mt-0.5 sm:mt-0 ${badgeClasses}`}>
                  {LETTERS[idx]}
                </span>
                <span className="text-sm sm:text-base leading-snug break-words">{choice}</span>
              </div>
              {answered && isCorrectChoice ? (
                <Check className="w-4 h-4 text-emerald-700 flex-shrink-0" />
              ) : answered && isSelected ? (
                <X className="w-4 h-4 text-rose-700 flex-shrink-0" />
              ) : (
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-600 transition flex-shrink-0" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
