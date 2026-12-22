import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookCheck,
  BookOpen,
  CheckCircle,
  Clock,
  PenTool,
  Puzzle,
  RotateCcw,
  SearchCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  GRAMMAR_QUESTION_TYPES,
  computeTopicStats,
  getLocalizedGrammarTopic,
} from '../../data/grammar';
import LevelBadge from '../common/LevelBadge';
import { getGrammarTopicIcon } from './GrammarTopicsGrid';

const QUESTION_TYPE_ICONS = {
  multiple_choice: CheckCircle,
  fill_blank: PenTool,
  error_correction: SearchCheck,
  sentence_order: Puzzle,
};

export default function GrammarTopicMenu() {
  const { grammar, database, language, audio, t } = useApp();
  const [confirmingReset, setConfirmingReset] = useState(false);

  const topic = getLocalizedGrammarTopic(grammar.selectedTopic, language);
  if (!topic) return null;

  const TopicIcon = getGrammarTopicIcon(topic.icon);
  const stats = computeTopicStats(topic, database.grammarProgress);
  const hasProgress =
    stats.attemptedQuestions > 0 || stats.lessonStudied || stats.lessonOpened;
  const overallPct =
    stats.totalQuestions > 0
      ? Math.round((stats.attemptedQuestions / stats.totalQuestions) * 100)
      : 0;

  async function handleConfirmReset() {
    await grammar.resetTopicProgress(topic.id);
    setConfirmingReset(false);
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={grammar.backToTopics}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('grammar.backToTopics')}</span>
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
              <span>{t('grammar.resetTopicBtn')}</span>
            </button>
          )}
        </div>

        {confirmingReset && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-rose-50 border border-rose-200">
            <p className="text-xs sm:text-sm font-semibold text-rose-800">
              {t('grammar.resetConfirmTitle')}
            </p>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={handleConfirmReset}
                className="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition cursor-pointer"
              >
                {t('grammar.resetConfirmYes')}
              </button>
              <button
                type="button"
                onClick={() => {
                  audio.playClick();
                  setConfirmingReset(false);
                }}
                className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition cursor-pointer"
              >
                {t('grammar.resetConfirmCancel')}
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
            <TopicIcon className="w-6 h-6" />
          </div>
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <LevelBadge level={topic.cefrBadge} />
              {topic.level && topic.level !== topic.cefrBadge && (
                <span className="px-2 py-0.5 rounded-md font-mono font-semibold text-xs bg-slate-100 text-slate-600 border border-slate-200">
                  {topic.level}
                </span>
              )}
              {topic.estimatedReadMin && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                  <Clock className="w-3 h-3" />
                  <span>
                    ~{topic.estimatedReadMin} {t('grammar.minRead')}
                  </span>
                </span>
              )}
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
              {topic.title}
            </h1>
            <p className="text-sm text-slate-500 leading-relaxed">{topic.shortDesc}</p>
          </div>
        </div>

        <div className="space-y-2 pt-3 border-t border-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
            <span className="text-slate-600">
              {t('grammar.practicedProgress', {
                done: stats.attemptedQuestions,
                total: stats.totalQuestions,
              })}
            </span>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                <Award className="w-3.5 h-3.5" />
                <span>
                  {t('grammar.statsMastered')}: {stats.masteredQuestions}
                </span>
              </span>
              {stats.accuracy !== null && (
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold">
                  {t('grammar.accuracyLabel', { acc: stats.accuracy })}
                </span>
              )}
            </div>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                stats.totalQuestions > 0 && stats.masteredQuestions === stats.totalQuestions
                  ? 'bg-emerald-500'
                  : 'bg-indigo-600'
              }`}
              style={{ width: `${overallPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => grammar.openLesson(topic.id)}
          className="grammar-lesson-card text-left relative p-5 rounded-2xl border-2 border-amber-400 bg-gradient-to-br from-amber-50 via-amber-50 to-orange-50 hover:border-amber-500 hover:shadow-md transition cursor-pointer group flex flex-col justify-between gap-5 min-h-[205px] shadow-sm"
        >
          <div className="space-y-3.5">
            <div className="flex items-start justify-between gap-2">
              <div className="w-11 h-11 rounded-xl bg-amber-500 text-white shadow-sm flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              {stats.lessonStudied ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <BookCheck className="w-3.5 h-3.5" />
                  <span>{t('grammar.studiedBadge')}</span>
                </span>
              ) : (
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                  {t('grammar.notReadBadge')}
                </span>
              )}
            </div>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                {t('grammar.lessonCardEyebrow')}
              </span>
              <h2 className="text-base font-extrabold text-slate-900 mt-0.5 leading-snug">
                {t('grammar.lessonCardTitle')}
              </h2>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                {t('grammar.lessonCardDesc')}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-3 border-t border-amber-200">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800">
              <Clock className="w-3.5 h-3.5" />
              <span>
                ~{topic.estimatedReadMin || 5} {t('grammar.minRead')}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 group-hover:bg-amber-600 text-white text-xs font-bold shadow-sm transition">
              <span>
                {stats.lessonStudied ? t('grammar.reviewLessonBtn') : t('grammar.readLessonBtn')}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </button>

        {GRAMMAR_QUESTION_TYPES.map((type) => {
          const TypeIcon = QUESTION_TYPE_ICONS[type.key] || CheckCircle;
          const typeStats = stats.byType[type.key] || {
            total: 0,
            attempted: 0,
            mastered: 0,
            accuracy: null,
          };
          const pct =
            typeStats.total > 0 ? Math.round((typeStats.attempted / typeStats.total) * 100) : 0;

          return (
            <button
              key={type.key}
              type="button"
              onClick={() => grammar.openTypeSettings(type.key)}
              className="text-left relative p-5 rounded-2xl border-2 border-slate-200 hover:border-indigo-400 bg-white hover:shadow-md transition cursor-pointer group flex flex-col justify-between gap-5 min-h-[205px]"
            >
              <div className="space-y-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition flex items-center justify-center flex-shrink-0">
                    <TypeIcon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 flex-shrink-0">
                    {typeStats.total}{' '}
                    {typeStats.total === 1
                      ? t('grammar.questionUnit')
                      : t('grammar.questionsUnit')}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-600">
                    {t(type.eyebrowKey)}
                  </span>
                  <h2 className="text-base font-bold text-slate-900 mt-0.5 leading-snug group-hover:text-indigo-600 transition">
                    {t(type.titleKey)}
                  </h2>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {t(type.descKey)}
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-100">
                <div className="flex items-center justify-between text-[11px] font-semibold">
                  <span className="text-slate-500">
                    {t('grammar.practicedProgress', {
                      done: typeStats.attempted,
                      total: typeStats.total,
                    })}
                  </span>
                  {typeStats.accuracy !== null && (
                    <span className="text-indigo-600 font-bold">
                      {t('grammar.accuracyLabel', { acc: typeStats.accuracy })}
                    </span>
                  )}
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      typeStats.total > 0 && typeStats.mastered === typeStats.total
                        ? 'bg-emerald-500'
                        : 'bg-indigo-500'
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
