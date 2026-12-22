import { Award, Check, CheckCircle2, RotateCcw, Volume2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getMasteryLabel } from '../../lib/levels';

function getQuestionPromptText(question, questionType) {
  if (!question) return '';
  if (questionType === 'error_correction') return question.incorrectSentence || question.prompt || '';
  if (questionType === 'sentence_order') return question.prompt || '';
  return question.sentence || question.prompt || '';
}

function getSpeakableAnswer(question, questionType) {
  if (!question) return '';
  if ((questionType === 'multiple_choice' || questionType === 'fill_blank') && question.sentence) {
    if (/_{2,}/.test(question.sentence)) {
      return question.sentence.replace(/_{2,}/g, question.answer);
    }
  }
  return question.answer || '';
}

function getMasteryTranslationKey(level) {
  if (level === 3) return 'words.masteryMastered';
  if (level === 2) return 'words.masteryFamiliar';
  if (level === 1) return 'words.masteryLearning';
  return 'words.masteryNew';
}

export default function GrammarSummary() {
  const { grammar, database, audio, t } = useApp();
  const { activeSession, backToTopicMenu, practiceMissedQuestions, startSession } = grammar;
  if (!activeSession) return null;

  const total = activeSession.questions.length;
  const correct = activeSession.results.correct.length;
  const missed = activeSession.results.missed.length;
  const acc = total > 0 ? Math.round((correct / total) * 100) : 0;

  let title = t('grammar.summaryTitleDefault');
  let subtitle = t('grammar.summarySubtitleDefault');
  if (acc === 100) {
    title = t('grammar.summaryTitlePerfect');
    subtitle = t('grammar.summarySubtitlePerfect');
  } else if (acc >= 70) {
    title = t('grammar.summaryTitleGreat');
    subtitle = t('grammar.summarySubtitleGreat');
  }

  const resultMap = new Map();
  activeSession.results.correct.forEach((entry) => {
    resultMap.set(entry.id, { ...entry, isCorrect: true });
  });
  activeSession.results.missed.forEach((entry) => {
    resultMap.set(entry.id, { ...entry, isCorrect: false });
  });

  const progressMap = database?.grammarProgress?.questionProgress || {};

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-lg shadow-emerald-100">
            <Award className="w-8 h-8" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{title}</h2>
          <p className="text-xs sm:text-sm text-slate-500">{subtitle}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              {t('grammar.summaryTotal')}
            </span>
            <span className="text-2xl font-extrabold text-slate-800">{total}</span>
          </div>
          <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 block">
              {t('grammar.summaryCorrect')}
            </span>
            <span className="text-2xl font-extrabold text-emerald-600">{correct}</span>
          </div>
          <div className="bg-rose-50 border border-rose-100 rounded-2xl p-4 text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600 block">
              {t('grammar.summaryMissed')}
            </span>
            <span className="text-2xl font-extrabold text-rose-600">{missed}</span>
          </div>
          <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4 text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 block">
              {t('grammar.summaryAccuracy')}
            </span>
            <span className="text-2xl font-extrabold text-indigo-600">{acc}%</span>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-indigo-50/70 border border-indigo-100 flex items-center gap-2.5 text-xs sm:text-sm font-medium text-indigo-800">
          <CheckCircle2 className="w-4 h-4 text-indigo-600 flex-shrink-0" />
          <span>{t('grammar.masterySavedNote')}</span>
        </div>

        <div className="space-y-3 pt-1">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
            {t('grammar.summaryReviewHeading')}
          </h3>
          <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden max-h-96 overflow-y-auto custom-scrollbar">
            {activeSession.questions.map((q) => {
              const entry = resultMap.get(q.id);
              const isCorrect = Boolean(entry?.isCorrect);
              const savedProgress = progressMap[q.id];
              const masteryLvl = savedProgress?.mastery_level || 0;
              const masteryStyle = getMasteryLabel(masteryLvl);
              const promptText = getQuestionPromptText(q, activeSession.questionType);
              const speakable = getSpeakableAnswer(q, activeSession.questionType);

              return (
                <div key={q.id} className="p-4 flex items-start justify-between gap-3 hover:bg-slate-50 transition">
                  <div className="flex items-start gap-3 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5 ${
                        isCorrect ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                      }`}
                    >
                      {isCorrect ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                    </span>
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-bold text-slate-800 text-sm leading-snug break-words">{promptText}</p>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex-shrink-0 ${masteryStyle.badgeClass}`}
                        >
                          {t(getMasteryTranslationKey(masteryLvl))}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                        {!isCorrect && entry?.userAnswer && (
                          <span className="text-rose-600 break-words">
                            <span className="font-semibold">{t('grammar.yourAnswer')}:</span>{' '}
                            <span className="line-through">{entry.userAnswer}</span>
                          </span>
                        )}
                        <span className="text-emerald-700 break-words">
                          <span className="font-semibold">{t('grammar.correctAnswerLabel')}:</span>{' '}
                          <span className="font-bold">{q.answer}</span>
                        </span>
                      </div>

                      {q.explanation && (
                        <p className="text-xs text-slate-500 leading-relaxed break-words">{q.explanation}</p>
                      )}
                    </div>
                  </div>

                  {speakable && (
                    <button
                      type="button"
                      onClick={() => audio.speak(speakable)}
                      className="p-2 rounded-xl text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition flex-shrink-0"
                      title={t('grammar.listenSentence')}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={backToTopicMenu}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-100 transition"
          >
            {t('grammar.summaryBackToTopic')}
          </button>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
            {missed > 0 && (
              <button
                type="button"
                onClick={() => practiceMissedQuestions()}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-sm font-bold transition inline-flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t('grammar.summaryPracticeMissed')}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => startSession()}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-md shadow-indigo-200 transition"
            >
              {t('grammar.summaryPracticeAgain')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
