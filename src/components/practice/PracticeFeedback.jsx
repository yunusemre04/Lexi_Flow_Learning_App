import { Check, Clock, Volume2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function PracticeFeedback() {
  const { practice, audio, t } = useApp();
  const { feedback, advance, currentPracticeWord } = practice;
  if (!feedback) return null;

  const isCorrect = feedback.correct;
  const Icon = isCorrect ? Check : feedback.timedOut ? Clock : X;

  let title = t('feedback.incorrectTitle');
  if (isCorrect) title = t('feedback.correctTitle');
  else if (feedback.timedOut) title = t('feedback.timeoutTitle');

  return (
    <div
      className={`p-4 rounded-2xl border text-sm font-medium flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all ${
        isCorrect ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-rose-200 bg-rose-50 text-rose-900'
      }`}
    >
      <div className="flex items-center space-x-3 min-w-0">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-white flex-shrink-0 ${isCorrect ? 'bg-emerald-500' : 'bg-rose-500'}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center space-x-2">
            <h4 className="font-bold text-sm">{title}</h4>
            <button
              onClick={() => currentPracticeWord && audio.speak(currentPracticeWord.english)}
              className="text-indigo-600 hover:text-indigo-800 p-0.5 flex-shrink-0"
              title={t('feedback.listenAgain')}
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-slate-600 break-words">
            {isCorrect
              ? t('feedback.correctBody', { word: feedback.correctWord, turkish: feedback.turkish })
              : t('feedback.incorrectBody', { word: feedback.correctWord })}
          </p>
        </div>
      </div>
      <button
        onClick={advance}
        className="w-full sm:w-auto px-4 py-2 text-xs font-bold bg-white rounded-lg shadow-sm border border-slate-200 hover:bg-slate-50 transition flex-shrink-0"
      >
        {feedback.isLast ? t('feedback.viewResults') : t('feedback.next')}
      </button>
    </div>
  );
}
