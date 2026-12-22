import { useMemo } from 'react';
import {
  Award,
  BookCheck,
  CheckCircle2,
  Clock,
  FileText,
  Target,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  READING_LEVELS,
  computeLevelStats,
  computeOverallReadingStats,
  getLocalizedReadingLevel,
} from '../../data/reading';
import LevelBadge from '../common/LevelBadge';

export default function ReadingLevelsGrid() {
  const { reading, database, language, t } = useApp();

  const overall = useMemo(
    () => computeOverallReadingStats(database.readingProgress),
    [database.readingProgress]
  );

  const localizedLevels = useMemo(
    () => READING_LEVELS.map((level) => getLocalizedReadingLevel(level, language)),
    [language]
  );

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
              {t('reading.portalTitle')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5 leading-snug">
              {t('reading.portalSubtitle')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-200">
            <BookCheck className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-amber-700 truncate">
                {t('reading.statsLessonsStudied')}
              </div>
              <div className="text-sm font-extrabold text-slate-900">
                {overall.lessonsStudied}/{overall.totalLevels}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-indigo-50 border border-indigo-200">
            <Target className="w-4 h-4 text-indigo-600 flex-shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-indigo-700 truncate">
                {t('reading.statsExamsCompleted')}
              </div>
              <div className="text-sm font-extrabold text-slate-900">
                {overall.completedExams}/{overall.totalExams}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
            <FileText className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-emerald-700 truncate">
                {t('reading.statsParagraphs')}
              </div>
              <div className="text-sm font-extrabold text-slate-900">
                {overall.totalParagraphs}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-sky-50 border border-sky-200">
            <TrendingUp className="w-4 h-4 text-sky-600 flex-shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-sky-700 truncate">
                {t('reading.statsAccuracy')}
              </div>
              <div className="text-sm font-extrabold text-slate-900">
                {overall.accuracy === null ? '—' : `${overall.accuracy}%`}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {localizedLevels.map((level) => {
          const stats = computeLevelStats(level, database.readingProgress);
          const pct =
            stats.totalExams > 0
              ? Math.round((stats.completedExams / stats.totalExams) * 100)
              : 0;
          const allPassed =
            stats.totalExams > 0 && stats.passedExams === stats.totalExams;

          return (
            <button
              key={level.id}
              type="button"
              onClick={() => reading.openLevel(level.id)}
              className="text-left relative p-5 rounded-2xl border-2 border-slate-200 hover:border-indigo-400 bg-white hover:shadow-md transition cursor-pointer group flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <LevelBadge level={level.cefrBadge} className="text-sm px-2.5 py-1" />
                    {level.estimatedReadMin && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                        <Clock className="w-3 h-3" />
                        <span>
                          ~{level.estimatedReadMin} {t('reading.minRead')}
                        </span>
                      </span>
                    )}
                  </div>

                  {allPassed ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <Award className="w-3 h-3" />
                      <span>{t('reading.passedBadge')}</span>
                    </span>
                  ) : stats.lessonStudied ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <BookCheck className="w-3 h-3" />
                      <span>{t('reading.studiedBadge')}</span>
                    </span>
                  ) : stats.completedExams > 0 ? (
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                      {t('reading.inProgressBadge')}
                    </span>
                  ) : (
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-500">
                      {t('reading.notStartedBadge')}
                    </span>
                  )}
                </div>

                <div>
                  <h2 className="font-bold text-slate-900 text-base leading-snug group-hover:text-indigo-600 transition">
                    {level.title}
                  </h2>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {level.shortDesc}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {stats.totalParagraphs} {t('reading.paragraphsUnit')}
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {stats.totalQuestions} {t('reading.questionsUnit')}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-slate-100">
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                  <span className="text-slate-500">
                    {t('reading.examsCompleted', {
                      done: stats.completedExams,
                      total: stats.totalExams,
                    })}
                  </span>

                  <div className="flex items-center gap-2">
                    {stats.passedExams > 0 && (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{stats.passedExams}</span>
                      </span>
                    )}
                    {stats.avgBestAccuracy !== null && (
                      <span className="text-indigo-600 font-bold">
                        {stats.avgBestAccuracy}%
                      </span>
                    )}
                  </div>
                </div>

                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      allPassed ? 'bg-emerald-500' : 'bg-indigo-500'
                    }`}
                    style={{ width: `${pct}%` }}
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
