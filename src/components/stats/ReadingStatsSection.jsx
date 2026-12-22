import {
  ArrowRight,
  Award,
  BarChart2,
  BookCheck,
  BookOpen,
  CheckCircle2,
  FileText,
  Gauge,
  Layers,
  Sparkles,
  Target,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  READING_DIFFICULTIES,
  READING_LEVELS,
  READING_QUESTION_TYPES,
  computeExamStats,
  computeLevelStats,
  computeOverallReadingStats,
  getLocalizedReadingLevel,
  getReadingQuestionTypeMeta,
} from '../../data/reading/index.js';
import LevelBadge from '../common/LevelBadge';

export default function ReadingStatsSection() {
  const { database, language, openReadingSection, t } = useApp();
  const readingProgress = database?.readingProgress || {
    lessonProgress: {},
    examProgress: {},
    questionProgress: {},
  };
  const questionProgress = readingProgress.questionProgress || {};
  const overall = computeOverallReadingStats(readingProgress);

  const levelRows = READING_LEVELS.map((rawLevel) => {
    const level = getLocalizedReadingLevel(rawLevel, language);
    return {
      level,
      stats: computeLevelStats(level, readingProgress),
    };
  });

  let correctTotal = 0;
  let wrongTotal = 0;
  let masteredCount = 0;
  let familiarCount = 0;
  let learningCount = 0;
  let newCount = 0;

  const skillMap = new Map(
    READING_QUESTION_TYPES.map((def) => [
      def.key,
      { def, total: 0, attempted: 0, correct: 0, wrong: 0 },
    ])
  );

  const diffMap = new Map(
    READING_DIFFICULTIES.map((def) => [
      def.key,
      { def, totalExams: 0, completedExams: 0, passedExams: 0, bestAccSum: 0 },
    ])
  );

  for (const level of READING_LEVELS) {
    for (const exam of level.exams || []) {
      const es = computeExamStats(exam, readingProgress);
      const diffEntry = diffMap.get(exam.difficulty);
      if (diffEntry) {
        diffEntry.totalExams += 1;
        if (es.attempts > 0) {
          diffEntry.completedExams += 1;
          diffEntry.bestAccSum += es.bestAccuracy;
        }
        if (es.passed) diffEntry.passedExams += 1;
      }

      for (const q of exam.questions || []) {
        const row = questionProgress[q.id];
        const correct = Number(row?.correct_count || 0);
        const wrong = Number(row?.wrong_count || 0);
        const mastery = Number(row?.mastery_level || 0);
        correctTotal += correct;
        wrongTotal += wrong;

        if (mastery === 3) masteredCount += 1;
        else if (mastery === 2) familiarCount += 1;
        else if (mastery === 1) learningCount += 1;
        else newCount += 1;

        const skillEntry = skillMap.get(q.questionType);
        if (skillEntry) {
          skillEntry.total += 1;
          if (correct + wrong > 0) skillEntry.attempted += 1;
          skillEntry.correct += correct;
          skillEntry.wrong += wrong;
        }
      }
    }
  }

  const skillRows = Array.from(skillMap.values()).map((s) => {
    const attempts = s.correct + s.wrong;
    return {
      ...s,
      accuracy: attempts > 0 ? Math.round((s.correct / attempts) * 100) : null,
      pct: s.total > 0 ? Math.round((s.attempted / s.total) * 100) : 0,
    };
  });

  const diffRows = Array.from(diffMap.values()).map((d) => ({
    ...d,
    avgBest: d.completedExams > 0 ? Math.round(d.bestAccSum / d.completedExams) : null,
    pct: d.totalExams > 0 ? Math.round((d.completedExams / d.totalExams) * 100) : 0,
  }));

  const totalQ = overall.totalQuestions;
  const pct = (n) => (totalQ > 0 ? (n / totalQ) * 100 : 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center flex-shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
              {t('stats.readingSectionTitle')}
            </h2>
            <p className="text-xs text-slate-500">{t('stats.readingSectionSubtitle')}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => openReadingSection()}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 transition flex-shrink-0"
        >
          <span>{t('stats.openReading')}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">{t('stats.readingLessonsTitle')}</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-amber-600">
            {overall.lessonsStudied}
            <span className="text-base font-bold text-slate-400">/{overall.totalLevels}</span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {t('stats.readingLessonsSub', { total: overall.totalLevels })}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">{t('stats.readingExamsTitle')}</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-800">
            {overall.completedExams}
            <span className="text-base font-bold text-slate-400">/{overall.totalExams}</span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {t('stats.readingExamsSub', { passed: overall.passedExams })}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">{t('stats.readingPracticedTitle')}</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-800">
            {overall.attemptedQuestions}
            <span className="text-base font-bold text-slate-400">/{overall.totalQuestions}</span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {t('stats.readingPracticedSub', { mastered: overall.masteredQuestions })}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">{t('stats.readingAccuracyTitle')}</span>
            <div className="w-8 h-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-indigo-600">
            {overall.accuracy !== null ? `${overall.accuracy}%` : '—'}
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {t('stats.readingAccuracySub', { correct: correctTotal, wrong: wrongTotal })}
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-800 flex items-center space-x-2">
          <Layers className="w-5 h-5 text-indigo-600" />
          <span>{t('stats.readingLevelsHeading')}</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {levelRows.map(({ level, stats }) => {
            const examsPct =
              stats.totalExams > 0 ? Math.round((stats.completedExams / stats.totalExams) * 100) : 0;
            return (
              <button
                key={level.id}
                type="button"
                onClick={() => openReadingSection(level.id)}
                className="text-left p-4 rounded-xl border border-slate-200 bg-slate-50 hover:border-indigo-400 hover:bg-indigo-50/40 transition space-y-2.5 cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                      <LevelBadge level={level.cefrBadge} />
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                          stats.lessonStudied
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}
                      >
                        {stats.lessonStudied ? (
                          <BookCheck className="w-3 h-3" />
                        ) : (
                          <BookOpen className="w-3 h-3" />
                        )}
                        <span>{stats.lessonStudied ? t('reading.studiedBadge') : t('stats.grammarNotRead')}</span>
                      </span>
                    </div>
                    <div className="text-sm font-bold text-slate-800 truncate">{level.title}</div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold flex-shrink-0 border ${
                      stats.avgBestAccuracy === null
                        ? 'bg-white text-slate-400 border-slate-200'
                        : stats.avgBestAccuracy >= 80
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : stats.avgBestAccuracy >= 70
                            ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                            : 'bg-rose-50 text-rose-700 border-rose-200'
                    }`}
                  >
                    {stats.avgBestAccuracy !== null ? `${stats.avgBestAccuracy}%` : '—'}
                  </span>
                </div>

                <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div className="h-full bg-indigo-500 transition-all" style={{ width: `${examsPct}%` }} />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-500 font-medium">
                  <span>
                    {t('stats.readingExamsShort', {
                      done: stats.completedExams,
                      total: stats.totalExams,
                    })}
                    {' · '}
                    {t('stats.readingQuestionsShort', {
                      done: stats.attemptedQuestions,
                      total: stats.totalQuestions,
                    })}
                  </span>
                  <span className="text-emerald-600 font-bold">
                    {stats.passedExams} {t('reading.passedBadge').toLowerCase()}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-800 flex items-center space-x-2">
            <Gauge className="w-5 h-5 text-indigo-600" />
            <span>{t('stats.readingDifficultyHeading')}</span>
          </h3>
          <div className="space-y-3">
            {diffRows.map(({ def, totalExams, completedExams, passedExams, avgBest, pct: diffPct }) => (
              <div key={def.key} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${def.badgeClass}`}>
                      {t(def.labelKey)}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">
                      {t('reading.optionsCount', { count: def.optionCount })}
                    </span>
                  </div>
                  <span className="text-xs font-extrabold text-slate-700">
                    {completedExams}/{totalExams}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      def.key === 'beginner'
                        ? 'bg-emerald-500'
                        : def.key === 'medium'
                          ? 'bg-amber-500'
                          : 'bg-rose-500'
                    }`}
                    style={{ width: `${diffPct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
                  <span>{t('stats.readingExamsSub', { passed: passedExams })}</span>
                  <span>
                    {avgBest !== null ? t('stats.readingAvgBest', { acc: avgBest }) : '—'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-800 flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-indigo-600" />
            <span>{t('stats.readingSkillsHeading')}</span>
          </h3>
          {overall.attemptedQuestions === 0 && (
            <p className="text-xs text-slate-400">{t('stats.readingNoActivity')}</p>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {skillRows.map(({ def, total, attempted, accuracy, pct: skillPct }) => {
              const meta = getReadingQuestionTypeMeta(def.key);
              return (
                <div key={def.key} className="p-3 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border truncate ${meta.badgeClass}`}>
                      {t(meta.titleKey)}
                    </span>
                    <span className="text-xs font-extrabold text-slate-700 flex-shrink-0">
                      {accuracy !== null ? `${accuracy}%` : '—'}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                    <div className="h-full bg-indigo-500 transition-all" style={{ width: `${skillPct}%` }} />
                  </div>
                  <div className="text-[11px] text-slate-500 font-medium">
                    {t('stats.readingQuestionsShort', { done: attempted, total })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-800 flex items-center space-x-2">
          <BarChart2 className="w-5 h-5 text-indigo-600" />
          <span>{t('stats.readingRetentionHeading')}</span>
        </h3>
        <div className="w-full h-4 rounded-full bg-slate-100 flex overflow-hidden">
          <div className="bg-emerald-500 h-full transition-all" style={{ width: `${pct(masteredCount)}%` }} title={t('stats.mastered')} />
          <div className="bg-indigo-500 h-full transition-all" style={{ width: `${pct(familiarCount)}%` }} title={t('stats.familiar')} />
          <div className="bg-amber-400 h-full transition-all" style={{ width: `${pct(learningCount)}%` }} title={t('stats.learning')} />
          <div className="bg-slate-300 h-full transition-all" style={{ width: `${totalQ > 0 ? pct(newCount) : 100}%` }} title={t('stats.new')} />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-2">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-slate-600">{t('stats.mastered')}: <strong>{masteredCount}</strong></span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-indigo-500" />
            <span className="text-slate-600">{t('stats.familiar')}: <strong>{familiarCount}</strong></span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-amber-400" />
            <span className="text-slate-600">{t('stats.learning')}: <strong>{learningCount}</strong></span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-slate-300" />
            <span className="text-slate-600">{t('stats.new')}: <strong>{newCount}</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}
