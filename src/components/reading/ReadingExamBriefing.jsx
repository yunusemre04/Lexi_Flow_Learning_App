import {
  ArrowLeft,
  Award,
  BookCheck,
  BookOpen,
  CheckCircle2,
  FileText,
  HelpCircle,
  ListChecks,
  Play,
  RotateCcw,
  Target,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  READING_DIFFICULTIES,
  computeExamStats,
  getReadingQuestionTypeMeta,
} from '../../data/reading/index.js';
import Dropdown from '../common/Dropdown';
import LevelBadge from '../common/LevelBadge';

const FALLBACK_DIFF_CLASSES = {
  beginner: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  medium: 'bg-amber-100 text-amber-800 border-amber-200',
  hard: 'bg-rose-100 text-rose-700 border-rose-200',
};

const FALLBACK_DIFF_KEYS = {
  beginner: 'reading.diffBeginner',
  medium: 'reading.diffMedium',
  hard: 'reading.diffHard',
};

function getDifficultyMeta(difficulty) {
  if (!difficulty) return null;
  if (Array.isArray(READING_DIFFICULTIES)) {
    return READING_DIFFICULTIES.find((item) => item.key === difficulty) || null;
  }
  return READING_DIFFICULTIES?.[difficulty] || null;
}

export default function ReadingExamBriefing() {
  const { reading, database, t } = useApp();
  const {
    selectedLevel,
    selectedExam,
    timerSetting,
    setTimerSetting,
    backToLevelMenu,
    openLesson,
    startExam,
  } = reading;

  if (!selectedLevel || !selectedExam) return null;

  const stats = computeExamStats(selectedExam, database?.readingProgress);
  const paragraphCount = selectedExam.paragraphs?.length || stats?.paragraphCount || 0;
  const totalQuestions = selectedExam.questions?.length || stats?.totalQuestions || 0;
  const optionCount = selectedExam.optionCount || stats?.optionCount || 4;
  const attempts = stats?.attempts || 0;
  const bestAccuracy = stats?.bestAccuracy || 0;
  const passed = Boolean(stats?.passed);
  const lessonStudied = Boolean(database?.readingProgress?.lessonProgress?.[selectedLevel.id]?.studied);

  const diffMeta = getDifficultyMeta(selectedExam.difficulty);
  const diffLabelKey = diffMeta?.labelKey || FALLBACK_DIFF_KEYS[selectedExam.difficulty] || 'reading.diffBeginner';
  const diffBadgeClass = diffMeta?.badgeClass || FALLBACK_DIFF_CLASSES[selectedExam.difficulty] || FALLBACK_DIFF_CLASSES.beginner;

  const uniqueSkills = [];
  const seenSkills = new Set();
  (selectedExam.questions || []).forEach((q) => {
    if (q?.questionType && !seenSkills.has(q.questionType)) {
      seenSkills.add(q.questionType);
      uniqueSkills.push(q.questionType);
    }
  });

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex items-start gap-3.5 min-w-0">
            <button
              type="button"
              onClick={backToLevelMenu}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition flex-shrink-0 mt-0.5"
              title={t('reading.backToLevel')}
              aria-label={t('reading.backToLevel')}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <LevelBadge level={selectedLevel.cefrBadge} />
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {t('reading.examLabel', { num: selectedExam.examNumber })}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${diffBadgeClass}`}>
                  {t(diffLabelKey)}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                {selectedExam.title}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500">
                {selectedExam.subtitle || t('reading.briefingSubtitle')}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            {t('reading.examIncludes')}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 text-center space-y-1">
              <FileText className="w-4 h-4 text-indigo-600 mx-auto" />
              <div className="text-sm sm:text-base font-extrabold text-slate-800">
                {paragraphCount}{' '}
                <span className="text-xs font-semibold text-slate-500">
                  {paragraphCount === 1 ? t('reading.paragraphUnit') : t('reading.paragraphsUnit')}
                </span>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 text-center space-y-1">
              <HelpCircle className="w-4 h-4 text-indigo-600 mx-auto" />
              <div className="text-sm sm:text-base font-extrabold text-slate-800">
                {totalQuestions}{' '}
                <span className="text-xs font-semibold text-slate-500">{t('reading.questionsUnit')}</span>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 text-center space-y-1">
              <ListChecks className="w-4 h-4 text-indigo-600 mx-auto" />
              <div className="text-sm sm:text-base font-extrabold text-slate-800">
                {t('reading.optionsCount', { count: optionCount })}
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 text-center space-y-1">
              <Target className="w-4 h-4 text-emerald-600 mx-auto" />
              <div className="text-xs sm:text-sm font-bold text-emerald-700 leading-tight">
                {t('reading.passRequirement')}
              </div>
            </div>
          </div>
        </div>

        {uniqueSkills.length > 0 && (
          <div className="space-y-2.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {t('reading.skillsCovered')}
            </h2>
            <div className="flex flex-wrap gap-2">
              {uniqueSkills.map((skillKey) => {
                const meta = getReadingQuestionTypeMeta(skillKey);
                return (
                  <span
                    key={skillKey}
                    className={`px-3 py-1 rounded-full text-xs font-bold border ${
                      meta?.badgeClass || 'bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    {meta?.titleKey ? t(meta.titleKey) : skillKey}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {attempts > 0 && (
          <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  passed ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                }`}
              >
                <Award className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <div className="text-sm font-extrabold text-slate-900">
                  {t('reading.bestScore', { acc: bestAccuracy })}
                </div>
                <div className="text-xs font-medium text-slate-500">
                  {attempts === 1
                    ? t('reading.attemptSingle')
                    : t('reading.attemptsCount', { count: attempts })}
                </div>
              </div>
            </div>

            {passed && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{t('reading.passedBadge')}</span>
              </span>
            )}
          </div>
        )}

        <div className="space-y-2 max-w-xs">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
            {t('reading.timerLabel')}
          </label>
          <Dropdown
            buttonClassName="py-3"
            value={String(timerSetting ?? '0')}
            onChange={(val) => setTimerSetting(val)}
            options={[
              { value: '0', label: t('reading.timerOff') },
              { value: '30', label: t('reading.timerSec', { sec: 30 }) },
              { value: '45', label: t('reading.timerSec', { sec: 45 }) },
              { value: '60', label: t('reading.timerSec', { sec: 60 }) },
              { value: '90', label: t('reading.timerSec', { sec: 90 }) },
              { value: '120', label: t('reading.timerSec', { sec: 120 }) },
              { value: '150', label: t('reading.timerSec', { sec: 150 }) },
            ]}
          />
        </div>

        <div className="space-y-3 pt-1">
          <button
            type="button"
            onClick={() => startExam(selectedExam.id)}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-extrabold text-base shadow-xl shadow-indigo-200 hover:shadow-indigo-300 transition transform active:scale-[0.98] flex items-center justify-center gap-2"
          >
            {attempts > 0 ? <RotateCcw className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            <span>{attempts > 0 ? t('reading.retakeExamBtn') : t('reading.startExamBtn')}</span>
          </button>

          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={() => openLesson(selectedLevel.id)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-amber-700 bg-amber-50 border border-amber-200 hover:bg-amber-100 transition"
            >
              {lessonStudied ? (
                <BookCheck className="w-4 h-4 text-emerald-600" />
              ) : (
                <BookOpen className="w-4 h-4 text-amber-600" />
              )}
              <span>{lessonStudied ? t('reading.reviewLessonBtn') : t('reading.readLessonBtn')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
