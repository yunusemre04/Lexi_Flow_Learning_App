import {
  Activity,
  AlertCircle,
  ArrowRight,
  Award,
  BarChart2,
  BookCheck,
  BookOpen,
  CheckCircle,
  GraduationCap,
  Layers,
  PenTool,
  Puzzle,
  Target,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  GRAMMAR_QUESTION_TYPES,
  GRAMMAR_TOPICS,
  computeOverallGrammarStats,
  computeTopicStats,
  getLocalizedGrammarTopic,
} from '../../data/grammar/index.js';
import LevelBadge from '../common/LevelBadge';

const TYPE_ICONS = {
  multiple_choice: CheckCircle,
  fill_blank: PenTool,
  error_correction: AlertCircle,
  sentence_order: Puzzle,
};

export default function GrammarStatsSection() {
  const { database, language, openGrammarSection, t } = useApp();
  const grammarProgress = database?.grammarProgress || { questionProgress: {}, lessonProgress: {} };
  const questionProgress = grammarProgress.questionProgress || {};
  const overall = computeOverallGrammarStats(grammarProgress);

  const totalAttempts = overall.correctTotal + overall.wrongTotal;
  const topicRows = GRAMMAR_TOPICS.map((rawTopic) => {
    const topic = getLocalizedGrammarTopic(rawTopic, language);
    return {
      topic,
      stats: computeTopicStats(topic, grammarProgress),
    };
  });

  const typeRows = GRAMMAR_QUESTION_TYPES.map((typeDef) => {
    let total = 0;
    let attempted = 0;
    let mastered = 0;
    let correct = 0;
    let wrong = 0;
    for (const row of topicRows) {
      const ts = row.stats.byType[typeDef.key];
      if (!ts) continue;
      total += ts.total;
      attempted += ts.attempted;
      mastered += ts.mastered;
      correct += ts.correctTotal;
      wrong += ts.wrongTotal;
    }
    const attempts = correct + wrong;
    return {
      typeDef,
      total,
      attempted,
      mastered,
      accuracy: attempts > 0 ? Math.round((correct / attempts) * 100) : null,
      pct: total > 0 ? Math.round((attempted / total) * 100) : 0,
    };
  });

  // Retention / mastery buckets across all grammar questions
  let masteredCount = 0;
  let familiarCount = 0;
  let learningCount = 0;
  let newCount = 0;
  const weakQuestions = [];

  for (const rawTopic of GRAMMAR_TOPICS) {
    const topic = getLocalizedGrammarTopic(rawTopic, language);
    for (const typeDef of GRAMMAR_QUESTION_TYPES) {
      const list = topic.questions?.[typeDef.key] || [];
      for (const q of list) {
        const row = questionProgress[q.id];
        const mastery = Number(row?.mastery_level || 0);
        const correct = Number(row?.correct_count || 0);
        const wrong = Number(row?.wrong_count || 0);

        if (mastery === 3) masteredCount += 1;
        else if (mastery === 2) familiarCount += 1;
        else if (mastery === 1) learningCount += 1;
        else newCount += 1;

        if (wrong > 0) {
          const attempts = correct + wrong;
          weakQuestions.push({
            id: q.id,
            topicId: topic.id,
            topicTitle: topic.title,
            cefrBadge: topic.cefrBadge,
            typeTitleKey: typeDef.titleKey,
            snippet: q.sentence || q.incorrectSentence || q.answer || q.prompt,
            correct,
            wrong,
            errorRate: attempts > 0 ? wrong / attempts : 0,
          });
        }
      }
    }
  }

  weakQuestions.sort((a, b) => b.errorRate - a.errorRate || b.wrong - a.wrong);
  const topWeakQuestions = weakQuestions.slice(0, 5);
  const totalQ = overall.totalQuestions;
  const pct = (n) => (totalQ > 0 ? (n / totalQ) * 100 : 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center flex-shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
              {t('stats.grammarSectionTitle')}
            </h2>
            <p className="text-xs text-slate-500">{t('stats.grammarSectionSubtitle')}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => openGrammarSection()}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 transition flex-shrink-0"
        >
          <span>{t('stats.openGrammar')}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">{t('stats.grammarLessonsTitle')}</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-amber-600">
            {overall.lessonsStudied}
            <span className="text-base font-bold text-slate-400">/{overall.totalTopics}</span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {t('stats.grammarLessonsSub', { total: overall.totalTopics })}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">{t('stats.grammarPracticedTitle')}</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-800">
            {overall.attemptedQuestions}
            <span className="text-base font-bold text-slate-400">/{overall.totalQuestions}</span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {t('stats.grammarPracticedSub', { attempts: totalAttempts })}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">{t('stats.grammarMasteredTitle')}</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-emerald-600">{overall.masteredQuestions}</div>
          <p className="text-xs text-slate-400 mt-1">{t('stats.grammarMasteredSub')}</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">{t('stats.grammarAccuracyTitle')}</span>
            <div className="w-8 h-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-indigo-600">
            {overall.accuracy !== null ? `${overall.accuracy}%` : '—'}
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {t('stats.grammarAccuracySub', { correct: overall.correctTotal, wrong: overall.wrongTotal })}
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-800 flex items-center space-x-2">
          <Layers className="w-5 h-5 text-indigo-600" />
          <span>{t('stats.grammarByTypeHeading')}</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {typeRows.map(({ typeDef, total, attempted, mastered, accuracy, pct: progressPct }) => {
            const Icon = TYPE_ICONS[typeDef.key] || CheckCircle;
            return (
              <div key={typeDef.key} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-indigo-600 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${
                      accuracy === null
                        ? 'bg-white text-slate-400 border-slate-200'
                        : accuracy >= 80
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : accuracy >= 60
                            ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : 'bg-rose-50 text-rose-700 border-rose-200'
                    }`}
                  >
                    {accuracy !== null ? `${accuracy}%` : '—'}
                  </span>
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-800">{t(typeDef.titleKey)}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {t('grammar.practicedProgress', { done: attempted, total })}
                  </div>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div className="h-full bg-indigo-500 transition-all" style={{ width: `${progressPct}%` }} />
                </div>
                <div className="text-[11px] font-semibold text-slate-500">
                  {t('stats.mastered')}: <strong className="text-emerald-600">{mastered}</strong>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-800 flex items-center space-x-2">
          <GraduationCap className="w-5 h-5 text-indigo-600" />
          <span>{t('stats.grammarTopicsHeading')}</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {topicRows.map(({ topic, stats }) => {
            const donePct =
              stats.totalQuestions > 0
                ? Math.round((stats.attemptedQuestions / stats.totalQuestions) * 100)
                : 0;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => openGrammarSection(topic.id)}
                className="text-left p-4 rounded-xl border border-slate-200 bg-slate-50 hover:border-indigo-400 hover:bg-indigo-50/40 transition space-y-2.5 cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 mb-1">
                      <LevelBadge level={topic.cefrBadge} />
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
                        <span>{stats.lessonStudied ? t('grammar.studiedBadge') : t('stats.grammarNotRead')}</span>
                      </span>
                    </div>
                    <div className="text-sm font-bold text-slate-800 truncate">{topic.title}</div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold flex-shrink-0 border ${
                      stats.accuracy === null
                        ? 'bg-white text-slate-400 border-slate-200'
                        : stats.accuracy >= 80
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : stats.accuracy >= 60
                            ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : 'bg-rose-50 text-rose-700 border-rose-200'
                    }`}
                  >
                    {stats.accuracy !== null ? `${stats.accuracy}%` : '—'}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div className="h-full bg-indigo-500 transition-all" style={{ width: `${donePct}%` }} />
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
                  <span>
                    {t('grammar.practicedProgress', {
                      done: stats.attemptedQuestions,
                      total: stats.totalQuestions,
                    })}
                  </span>
                  <span className="text-emerald-600 font-bold">
                    {stats.masteredQuestions} {t('stats.mastered').toLowerCase()}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-800 flex items-center space-x-2">
          <BarChart2 className="w-5 h-5 text-indigo-600" />
          <span>{t('stats.grammarRetentionHeading')}</span>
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

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-800 flex items-center space-x-2">
          <AlertCircle className="w-5 h-5 text-rose-500 flex-shrink-0" />
          <span>{t('stats.grammarAttentionHeading')}</span>
        </h3>
        <div className="divide-y divide-slate-100 text-sm">
          {topWeakQuestions.length === 0 ? (
            <p className="text-xs text-slate-400 py-3 text-center">{t('stats.grammarNoMistakes')}</p>
          ) : (
            topWeakQuestions.map((item) => (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={() => openGrammarSection(item.topicId)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openGrammarSection(item.topicId);
                  }
                }}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-50 px-2 rounded-xl cursor-pointer transition"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <LevelBadge level={item.cefrBadge} />
                    <span className="text-xs font-bold text-slate-700">{item.topicTitle}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                      {t(item.typeTitleKey)}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 truncate max-w-2xl">{item.snippet}</p>
                </div>
                <div className="flex items-center space-x-2 text-xs flex-shrink-0">
                  <span className="px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 font-bold whitespace-nowrap">
                    {item.wrong} {t('stats.mistakesBadge')}
                  </span>
                  <span className="text-slate-400 hidden sm:inline whitespace-nowrap">
                    {item.correct} {t('stats.correctLabel')}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
