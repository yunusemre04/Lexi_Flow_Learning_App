import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  computeExamSkillBreakdown,
  getReadingQuestionTypeMeta,
} from '../../data/reading/index.js';
import { getMasteryLabel } from '../../lib/levels';

function getMasteryTranslationKey(level) {
  if (level === 3) return 'words.masteryMastered';
  if (level === 2) return 'words.masteryFamiliar';
  if (level === 1) return 'words.masteryLearning';
  return 'words.masteryNew';
}

export default function ReadingSummary() {
  const { reading, database, audio, t } = useApp();
  const { activeSession, backToLevelMenu, startExam, startNextExam } = reading;
  if (!activeSession) return null;

  const questions = activeSession.questions || [];
  const total = questions.length;
  const correct = activeSession.results?.correct?.length || 0;
  const acc = total > 0 ? Math.round((correct / total) * 100) : 0;
  const passed = acc >= 70;
  const bestAcc = Math.max(acc, activeSession.prevBestAccuracy || 0);
  const paragraphCount = activeSession.paragraphs?.length || 0;
  const showNewRecord = Boolean(activeSession.isNewRecord && (activeSession.prevBestAccuracy || 0) > 0);

  let title = t('reading.summaryTitleDefault');
  let subtitle = t('reading.summarySubtitleDefault');
  if (acc === 100) {
    title = t('reading.summaryTitlePerfect');
    subtitle = t('reading.summarySubtitlePerfect');
  } else if (passed) {
    title = t('reading.summaryTitleGreat');
    subtitle = t('reading.summarySubtitleGreat');
  }

  const skillBreakdown = computeExamSkillBreakdown(activeSession.results || { correct: [], missed: [] });

  const paragraphIndexMap = new Map();
  (activeSession.paragraphs || []).forEach((p, idx) => {
    paragraphIndexMap.set(p.id, idx + 1);
  });

  const resultMap = new Map();
  (activeSession.results?.correct || []).forEach((entry) => {
    resultMap.set(entry.id, { ...entry, isCorrect: true });
  });
  (activeSession.results?.missed || []).forEach((entry) => {
    resultMap.set(entry.id, { ...entry, isCorrect: false });
  });

  const progressMap = database?.readingProgress?.questionProgress || {};

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6">
        <div className="text-center space-y-2.5">
          <div
            className={`w-16 h-16 rounded-3xl mx-auto flex items-center justify-center shadow-lg ${
              passed
                ? 'bg-emerald-100 text-emerald-600 shadow-emerald-100'
                : 'bg-amber-100 text-amber-600 shadow-amber-100'
            }`}
          >
            <Award className="w-8 h-8" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{title}</h2>
          <p className="text-xs sm:text-sm text-slate-500">{subtitle}</p>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                passed
                  ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
                  : 'bg-amber-100 text-amber-800 border-amber-200'
              }`}
            >
              {passed ? t('reading.summaryPassed') : t('reading.summaryKeepPracticing')}
            </span>
            {showNewRecord && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t('reading.summaryNewRecord')}</span>
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              {t('reading.summaryScore')}
            </span>
            <span className="text-2xl font-extrabold text-slate-800">
              {correct}/{total}
            </span>
          </div>
          <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 block">
              {t('reading.summaryAccuracy')}
            </span>
            <span className="text-2xl font-extrabold text-emerald-600">{acc}%</span>
          </div>
          <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4 text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 block">
              {t('reading.summaryBest')}
            </span>
            <span className="text-2xl font-extrabold text-indigo-600">{bestAcc}%</span>
          </div>
          <div className="bg-sky-50 border border-sky-100 rounded-2xl p-4 text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-600 block">
              {t('reading.summaryParagraphs')}
            </span>
            <span className="text-2xl font-extrabold text-sky-700">{paragraphCount}</span>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-indigo-50/70 border border-indigo-100 flex items-center gap-2.5 text-xs sm:text-sm font-medium text-indigo-800">
          <CheckCircle2 className="w-4 h-4 text-indigo-600 flex-shrink-0" />
          <span>{t('reading.summaryProgressSaved')}</span>
        </div>

        {skillBreakdown.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
              {t('reading.summarySkillBreakdown')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {skillBreakdown.map((row) => {
                const meta = getReadingQuestionTypeMeta(row.type);
                const barClass =
                  row.accuracy >= 70
                    ? 'bg-emerald-500'
                    : row.accuracy >= 40
                      ? 'bg-amber-500'
                      : 'bg-rose-500';
                return (
                  <div
                    key={row.type}
                    className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                          meta?.badgeClass || 'bg-white text-slate-700 border-slate-200'
                        }`}
                      >
                        {meta?.titleKey ? t(meta.titleKey) : row.type}
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-700">
                        {row.correct}/{row.total} ({row.accuracy}%)
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${barClass}`}
                        style={{ width: `${row.accuracy}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="space-y-3 pt-1">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
            {t('reading.summaryReviewHeading')}
          </h3>
          <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden max-h-[28rem] overflow-y-auto custom-scrollbar">
            {questions.map((q) => {
              const entry = resultMap.get(q.id);
              const isCorrect = Boolean(entry?.isCorrect);
              const pNum = paragraphIndexMap.get(q.paragraphId) || 1;
              const skillMeta = getReadingQuestionTypeMeta(q.questionType);
              const masteryLvl = progressMap[q.id]?.mastery_level || 0;
              const masteryStyle = getMasteryLabel(masteryLvl);
              const speakable = q.evidence || q.answer;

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
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-slate-100 text-slate-600 border border-slate-200">
                          P{pNum}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            skillMeta?.badgeClass || 'bg-slate-100 text-slate-700 border-slate-200'
                          }`}
                        >
                          {skillMeta?.titleKey ? t(skillMeta.titleKey) : q.questionType}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${masteryStyle.badgeClass}`}
                        >
                          {t(getMasteryTranslationKey(masteryLvl))}
                        </span>
                      </div>

                      <p className="font-bold text-slate-800 text-sm leading-snug break-words">
                        {q.prompt}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                        {!isCorrect && entry?.userAnswer && (
                          <span className="text-rose-600 break-words">
                            <span className="font-semibold">{t('reading.yourAnswer')}:</span>{' '}
                            <span className="line-through">{entry.userAnswer}</span>
                          </span>
                        )}
                        <span className="text-emerald-700 break-words">
                          <span className="font-semibold">{t('reading.correctAnswerLabel')}:</span>{' '}
                          <span className="font-bold">{q.answer}</span>
                        </span>
                      </div>

                      {q.explanation && (
                        <p className="text-xs text-slate-500 leading-relaxed break-words">
                          {q.explanation}
                        </p>
                      )}
                    </div>
                  </div>

                  {speakable && (
                    <button
                      type="button"
                      onClick={() => audio.speak(speakable)}
                      className="p-2 rounded-xl text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition flex-shrink-0"
                      title={t('reading.listenPassage')}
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
            onClick={backToLevelMenu}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-100 transition"
          >
            {t('reading.backToLevel')}
          </button>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => startExam(activeSession.examId)}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-bold transition inline-flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t('reading.retakeExamBtn')}</span>
            </button>
            {activeSession.examNumber < 10 && (
              <button
                type="button"
                onClick={() => startNextExam()}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-md shadow-indigo-200 transition inline-flex items-center justify-center gap-1.5"
              >
                <span>{t('reading.nextExamBtn')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
