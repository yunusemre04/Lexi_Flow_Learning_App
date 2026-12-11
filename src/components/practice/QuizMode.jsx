import { ChevronRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

export default function QuizMode() {
  const { practice, t } = useApp();
  const { quizChoices, quizAnswered, selectQuizChoice, currentPracticeWord } = practice;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-500">{t('quiz.eyebrow')}</span>
          <p className="text-base font-semibold text-slate-800">{t('quiz.instruction')}</p>
        </div>
        <span className="text-xs font-mono font-bold px-2.5 py-1 bg-slate-100 rounded-md text-slate-600">
          {t('quiz.choicesCount', { count: quizChoices.length })}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5">
        {quizChoices.map((choice, idx) => {
          let stateClasses = 'border-slate-200 bg-white hover:border-indigo-500 hover:bg-indigo-50/40';
          if (quizAnswered) {
            const isCorrectChoice = currentPracticeWord && choice.toLowerCase() === currentPracticeWord.english.toLowerCase();
            const isSelected = choice === quizAnswered;
            if (isCorrectChoice) stateClasses = 'border-emerald-500 bg-emerald-100 text-emerald-900';
            else if (isSelected) stateClasses = 'border-rose-500 bg-rose-50 text-rose-800';
          }
          const isCenteredFifth = quizChoices.length === 5 && idx === 4;
          return (
            <button
              key={choice + idx}
              disabled={!!quizAnswered}
              onClick={() => selectQuizChoice(choice)}
              className={`quiz-option-btn p-4 rounded-2xl border-2 text-left font-bold text-slate-800 transition flex items-center justify-between group shadow-sm sm:col-span-2 ${
                isCenteredFifth ? 'sm:col-start-2' : ''
              } ${stateClasses}`}
            >
              <div className="flex items-center space-x-3">
                <span className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-indigo-600 group-hover:text-white text-slate-600 text-xs flex items-center justify-center font-mono font-bold transition">
                  {LETTERS[idx]}
                </span>
                <span className="text-base">{choice}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-600 transition" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
