import { useEffect } from 'react';
import { Check, ChevronRight, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function GrammarMultipleChoice() {
  const { grammar } = useApp();
  const { currentQuestion, feedback, mcAnswered, submitMultipleChoice } = grammar;

  const answered = Boolean(mcAnswered || feedback);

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
        submitMultipleChoice(options[idx]);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentQuestion, answered, submitMultipleChoice]);

  if (!currentQuestion) return null;

  const sentence = currentQuestion.sentence || '';
  const parts = sentence.split(/_{2,}/);
  const options = currentQuestion.options || [];
  const correctAnswer = feedback?.correctAnswer || currentQuestion.answer;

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
                          answered
                            ? feedback?.correct
                              ? 'border-emerald-500 bg-emerald-100 text-emerald-800'
                              : 'border-emerald-500 bg-emerald-50 text-emerald-800'
                            : 'border-indigo-300 bg-indigo-100/60 text-indigo-700'
                        }`}
                      >
                        {answered ? correctAnswer : '\u00A0\u00A0\u00A0\u00A0\u00A0'}
                      </span>
                    )}
                  </span>
                ))
              : sentence}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {options.map((choice, idx) => {
          const isCorrectChoice = choice === correctAnswer;
          const isSelected = choice === mcAnswered;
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
              onClick={() => submitMultipleChoice(choice)}
              className={`p-4 rounded-2xl border-2 text-left font-bold transition flex items-center justify-between gap-3 group shadow-sm ${stateClasses}`}
            >
              <div className="flex items-center space-x-3 min-w-0">
                <span className={`w-7 h-7 rounded-lg text-xs flex items-center justify-center font-mono font-bold transition flex-shrink-0 ${badgeClasses}`}>
                  {LETTERS[idx]}
                </span>
                <span className="text-sm sm:text-base break-words">{choice}</span>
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
