import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookCheck,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  READING_DIFFICULTIES,
  computeExamStats,
  computeLevelStats,
  getLocalizedReadingLevel,
} from '../../data/reading';
import LevelBadge from '../common/LevelBadge';

const DIFF_BADGE_FALLBACK = {
  beginner: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  medium: 'bg-amber-50 text-amber-700 border-amber-200',
  hard: 'bg-rose-50 text-rose-700 border-rose-200',
};

export default function ReadingLevelMenu() {
  const { reading, database, language, audio, t } = useApp();
  const [diffFilter, setDiffFilter] = useState('all');
  const [confirmingReset, setConfirmingReset] = useState(false);

  const level = getLocalizedReadingLevel(reading.selectedLevel, language);

  const stats = useMemo(
    () => (level ? computeLevelStats(level, database.readingProgress) : null),
    [level, database.readingProgress]
  );

  const filteredExams = useMemo(() => {
    if (!level || !Array.isArray(level.exams)) return [];
    if (diffFilter === 'all') return level.exams;
    return level.exams.filter((exam) => exam.difficulty === diffFilter);
  }, [level, diffFilter]);

  if (!level || !stats) return null;

  const hasProgress =
    stats.lessonStudied ||
    stats.lessonOpened ||
    stats.completedExams > 0 ||
    stats.attemptedQuestions > 0;

  const overallPct =
    stats.totalExams > 0
      ? Math.round((stats.completedExams / stats.totalExams) * 100)
      : 0;

  async function handleConfirmReset() {
    await reading.resetLevelProgress(level.id);
    setConfirmingReset(false);
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={reading.backToLevels}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('reading.backToLevels')}</span>
          </button>

          {!confirmingReset && (
            <button
              type="button"
              disabled={!hasProgress}
              onClick={() => {
                audio.playClick();
                setConfirmingReset(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-500 hover:text-rose-600 hover:bg-rose-50 hover:border-rose-200 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t('reading.resetLevelBtn')}</span>
            </button>
          )}
        </div>

        {confirmingReset && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-rose-50 border border-rose-200">
            <p className="text-xs sm:text-sm font-semibold text-rose-800">
              {t('reading.resetConfirmTitle')}
            </p>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={handleConfirmReset}
                className="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition cursor-pointer"
              >
                {t('reading.resetConfirmYes')}
              </button>
              <button
                type="button"
                onClick={() => {
                  audio.playClick();
                  setConfirmingReset(false);
                }}
                className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition cursor-pointer"
              >
                {t('reading.resetConfirmCancel')}
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
            <FileText className="w-6 h-6" />
          </div>
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <LevelBadge level={level.cefrBadge} />
              {level.estimatedReadMin && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                  <Clock className="w-3 h-3" />
                  <span>
                    ~{level.estimatedReadMin} {t('reading.minRead')}
                  </span>
                </span>
              )}
              <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                {stats.totalParagraphs} {t('reading.paragraphsUnit')}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
              {level.title}
            </h1>
            <p className="text-sm text-slate-500 leading-relaxed">{level.shortDesc}</p>
          </div>
        </div>

        <div className="space-y-2 pt-3 border-t border-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
            <span className="text-slate-600">
              {t('reading.examsCompleted', {
                done: stats.completedExams,
                total: stats.totalExams,
              })}
            </span>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                <Award className="w-3.5 h-3.5" />
                <span>
                  {stats.passedExams} {t('reading.passedBadge')}
                </span>
              </span>
              {stats.avgBestAccuracy !== null && (
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold">
                  {t('reading.bestScore', { acc: stats.avgBestAccuracy })}
                </span>
              )}
            </div>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                stats.totalExams > 0 && stats.passedExams === stats.totalExams
                  ? 'bg-emerald-500'
                  : 'bg-indigo-600'
              }`}
              style={{ width: `${overallPct}%` }}
            />
          </div>
        </div>

        <div
          className="flex items-center gap-1.5 flex-wrap pt-1"
          role="group"
          aria-label="Difficulty filter"
        >
          <button
            type="button"
            onClick={() => {
              audio.playClick();
              setDiffFilter('all');
            }}
            aria-pressed={diffFilter === 'all'}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
              diffFilter === 'all'
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600'
            }`}
          >
            {t('reading.filterAllDiff')}
          </button>

          {READING_DIFFICULTIES.map((diff) => {
            const active = diffFilter === diff.key;
            return (
              <button
                key={diff.key}
                type="button"
                onClick={() => {
                  audio.playClick();
                  setDiffFilter(diff.key);
                }}
                aria-pressed={active}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  active
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600'
                }`}
              >
                {t(diff.labelKey)} ({t('reading.optionsCount', { count: diff.optionCount })})
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => reading.openLesson(level.id)}
          className="grammar-lesson-card text-left relative p-5 rounded-2xl border-2 border-amber-400 bg-gradient-to-br from-amber-50 via-amber-50 to-orange-50 hover:border-amber-500 hover:shadow-md transition cursor-pointer group flex flex-col justify-between gap-5 min-h-[225px] shadow-sm"
        >
          <div className="space-y-3.5">
            <div className="flex items-start justify-between gap-2">
              <div className="w-11 h-11 rounded-xl bg-amber-500 text-white shadow-sm flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              {stats.lessonStudied ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <BookCheck className="w-3.5 h-3.5" />
                  <span>{t('reading.studiedBadge')}</span>
                </span>
              ) : (
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                  {t('reading.notReadBadge')}
                </span>
              )}
            </div>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                {t('reading.lessonCardEyebrow')}
              </span>
              <h2 className="text-base font-extrabold text-slate-900 mt-0.5 leading-snug">
                {t('reading.lessonCardTitle')}
              </h2>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                {t('reading.lessonCardDesc')}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-3 border-t border-amber-200">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800">
              <Clock className="w-3.5 h-3.5" />
              <span>
                ~{level.estimatedReadMin || 6} {t('reading.minRead')}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 group-hover:bg-amber-600 text-white text-xs font-bold shadow-sm transition">
              <span>
                {stats.lessonStudied ? t('reading.reviewLessonBtn') : t('reading.readLessonBtn')}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </button>

        {filteredExams.map((exam) => {
          const examStats = computeExamStats(exam, database.readingProgress);
          const diffMeta = READING_DIFFICULTIES.find((d) => d.key === exam.difficulty);
          const diffBadgeClass =
            diffMeta?.badgeClass || DIFF_BADGE_FALLBACK[exam.difficulty] || DIFF_BADGE_FALLBACK.beginner;
          const barPct = examStats.attempts > 0 ? examStats.bestAccuracy : 0;

          return (
            <button
              key={exam.id}
              type="button"
              onClick={() => reading.openExamBriefing(exam.id)}
              className="text-left relative p-5 rounded-2xl border-2 border-slate-200 hover:border-indigo-400 bg-white hover:shadow-md transition cursor-pointer group flex flex-col justify-between gap-4 min-h-[225px]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-extrabold px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200">
                    {t('reading.examLabel', { num: exam.examNumber })}
                  </span>
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${diffBadgeClass}`}>
                    {diffMeta ? t(diffMeta.labelKey) : exam.difficulty}
                  </span>
                </div>

                <div>
                  <h2 className="text-base font-bold text-slate-900 leading-snug group-hover:text-indigo-600 transition">
                    {exam.title}
                  </h2>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {exam.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {examStats.paragraphCount}{' '}
                    {examStats.paragraphCount === 1
                      ? t('reading.paragraphUnit')
                      : t('reading.paragraphsUnit')}
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {examStats.totalQuestions} {t('reading.questionsUnit')}
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {t('reading.optionsCount', { count: examStats.optionCount })}
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-100">
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                  {examStats.attempts > 0 ? (
                    <>
                      {examStats.passed ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{t('reading.passedBadge')}</span>
                        </span>
                      ) : (
                        <span className="text-indigo-600 font-bold">
                          {t('reading.inProgressBadge')}
                        </span>
                      )}
                      <span className="text-slate-600 font-bold">
                        {t('reading.bestScore', { acc: examStats.bestAccuracy })}
                        <span className="text-slate-400 font-medium ml-1.5">
                          ·{' '}
                          {examStats.attempts === 1
                            ? t('reading.attemptSingle')
                            : t('reading.attemptsCount', { count: examStats.attempts })}
                        </span>
                      </span>
                    </>
                  ) : (
                    <span className="text-slate-400">{t('reading.notStartedBadge')}</span>
                  )}
                </div>

                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      examStats.passed ? 'bg-emerald-500' : 'bg-indigo-500'
                    }`}
                    style={{ width: `${barPct}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
