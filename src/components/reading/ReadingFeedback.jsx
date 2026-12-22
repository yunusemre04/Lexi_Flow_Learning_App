import { BookOpen, Check, Clock, Quote, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ReadingFeedback() {
  const { reading, t } = useApp();
  const { feedback, advance } = reading;
  if (!feedback) return null;

  const isCorrect = Boolean(feedback.correct);
  const Icon = isCorrect ? Check : feedback.timedOut ? Clock : X;

  let title = t('reading.incorrectTitle');
  if (isCorrect) title = t('reading.correctTitle');
  else if (feedback.timedOut) title = t('reading.timeoutTitle');

  return (
    <div
      className={`p-4 sm:p-5 rounded-2xl border text-sm font-medium space-y-3.5 transition-all ${
        isCorrect
          ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
          : 'border-rose-200 bg-rose-50 text-rose-900'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center text-white flex-shrink-0 ${
              isCorrect ? 'bg-emerald-500' : 'bg-rose-500'
            }`}
          >
            <Icon className="w-5 h-5" />
          </div>
          <div className="min-w-0 space-y-1">
            <h4 className="font-extrabold text-sm sm:text-base">{title}</h4>

            {!isCorrect && feedback.userAnswer && (
              <p className="text-xs text-rose-700 break-words">
                <span className="font-bold">{t('reading.yourAnswer')}:</span>{' '}
                <span className="line-through">{feedback.userAnswer}</span>
              </p>
            )}

            <p className="text-xs sm:text-sm text-slate-700 break-words">
              <span className="font-bold">{t('reading.correctAnswerLabel')}:</span>{' '}
              <span className="font-bold text-emerald-700">{feedback.correctAnswer}</span>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={advance}
          className="w-full sm:w-auto px-5 py-2.5 text-xs sm:text-sm font-bold bg-white text-slate-800 rounded-xl shadow-sm border border-slate-200 hover:bg-slate-50 transition flex-shrink-0"
        >
          {feedback.isLast ? t('reading.viewResults') : t('reading.nextQuestion')}
        </button>
      </div>

      {feedback.evidence && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-700">
            <Quote className="w-3.5 h-3.5" />
            <span>{t('reading.evidenceLabel')}</span>
          </div>
          <p className="text-xs sm:text-sm text-amber-800 italic leading-relaxed font-normal">
            &ldquo;{feedback.evidence}&rdquo;
          </p>
        </div>
      )}

      {feedback.explanation && (
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-indigo-600">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{t('reading.explanationLabel')}</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
            {feedback.explanation}
          </p>
        </div>
      )}
    </div>
  );
}
