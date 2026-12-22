import { BookOpen, Check, Clock, Volume2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

function buildFullCorrectSentence(question, questionType, correctAnswer) {
  if (!correctAnswer) return '';
  if ((questionType === 'multiple_choice' || questionType === 'fill_blank') && question?.sentence) {
    if (/_{2,}/.test(question.sentence)) {
      return question.sentence.replace(/_{2,}/g, correctAnswer);
    }
  }
  return correctAnswer;
}

export default function GrammarFeedback() {
  const { grammar, audio, t } = useApp();
  const { feedback, currentQuestion, activeSession, advance } = grammar;
  if (!feedback) return null;

  const isCorrect = Boolean(feedback.correct);
  const Icon = isCorrect ? Check : feedback.timedOut ? Clock : X;
  const questionType = activeSession?.questionType;

  let title = t('grammar.incorrectTitle');
  if (isCorrect) title = t('grammar.correctTitle');
  else if (feedback.timedOut) title = t('grammar.timeoutTitle');

  const fullSentence = buildFullCorrectSentence(currentQuestion, questionType, feedback.correctAnswer);
  const errorFocus = feedback.errorFocus || currentQuestion?.errorFocus;
  const explanation = feedback.explanation || currentQuestion?.explanation;

  const acceptedList =
    questionType === 'fill_blank' && Array.isArray(currentQuestion?.acceptedAnswers)
      ? currentQuestion.acceptedAnswers.filter(
          (item, idx, arr) =>
            item && arr.findIndex((other) => other.toLowerCase() === item.toLowerCase()) === idx
        )
      : [];
  const showAcceptedForms = acceptedList.length > 1;

  return (
    <div
      className={`p-4 sm:p-5 rounded-2xl border text-sm font-medium space-y-4 transition-all ${
        isCorrect
          ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
          : 'border-rose-200 bg-rose-50 text-rose-900'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center text-white flex-shrink-0 ${
              isCorrect ? 'bg-emerald-500' : 'bg-rose-500'
            }`}
          >
            <Icon className="w-5 h-5" />
          </div>
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="font-extrabold text-sm sm:text-base">{title}</h4>
              {fullSentence && (
                <button
                  type="button"
                  onClick={() => audio.speak(fullSentence)}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white border border-slate-200 text-indigo-600 hover:bg-indigo-50 text-xs font-semibold transition flex-shrink-0"
                  title={t('grammar.listenSentence')}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t('grammar.listenSentence')}</span>
                </button>
              )}
              {errorFocus && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-100 border border-amber-200 text-amber-800 text-[11px] font-mono font-bold">
                  {errorFocus}
                </span>
              )}
            </div>

            {!isCorrect && feedback.userAnswer && (
              <p className="text-xs text-rose-700 break-words">
                <span className="font-bold">{t('grammar.yourAnswer')}:</span>{' '}
                <span className="line-through">{feedback.userAnswer}</span>
              </p>
            )}

            <p className="text-xs sm:text-sm text-slate-700 break-words">
              <span className="font-bold">{t('grammar.correctAnswerLabel')}:</span>{' '}
              <span className="font-bold text-emerald-700">{feedback.correctAnswer}</span>
            </p>

            {showAcceptedForms && (
              <p className="text-xs text-slate-600 break-words">
                <span className="font-semibold">{t('grammar.acceptedForms')}:</span>{' '}
                <span>{acceptedList.join(' / ')}</span>
              </p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={advance}
          className="w-full sm:w-auto px-5 py-2.5 text-xs sm:text-sm font-bold bg-white text-slate-800 rounded-xl shadow-sm border border-slate-200 hover:bg-slate-50 transition flex-shrink-0"
        >
          {feedback.isLast ? t('grammar.viewResults') : t('grammar.nextQuestion')}
        </button>
      </div>

      {explanation && (
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-4 space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-indigo-600">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{t('grammar.explanationLabel')}</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">{explanation}</p>
        </div>
      )}
    </div>
  );
}
