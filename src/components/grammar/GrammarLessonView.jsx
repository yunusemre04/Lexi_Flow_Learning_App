import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookCheck,
  BookOpen,
  CheckCircle,
  CheckCircle2,
  Clock,
  Code2,
  Languages,
  ListChecks,
  PenTool,
  Puzzle,
  SearchCheck,
  Sparkles,
  Table2,
  Volume2,
  XCircle,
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

export default function GrammarLessonView() {
  const { grammar, database, language, audio, t } = useApp();
  const [showTranslations, setShowTranslations] = useState(true);

  const topic = getLocalizedGrammarTopic(grammar.selectedTopic, language);
  if (!topic) return null;

  const TopicIcon = getGrammarTopicIcon(topic.icon);
  const stats = computeTopicStats(topic, database.grammarProgress);
  const lesson = topic.lesson || {};
  const studied = stats.lessonStudied;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={grammar.backToTopicMenu}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('grammar.backToTopic')}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                audio.playClick();
                setShowTranslations((prev) => !prev);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-200 text-xs font-bold text-slate-700 hover:text-indigo-600 transition cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5" />
              <span>
                {showTranslations
                  ? t('grammar.hideTranslations')
                  : t('grammar.showTranslations')}
              </span>
            </button>

            <button
              type="button"
              onClick={() => grammar.toggleLessonStudied(topic.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer shadow-sm ${
                studied
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-amber-500 hover:bg-amber-600 text-white'
              }`}
            >
              {studied ? (
                <BookCheck className="w-3.5 h-3.5" />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5" />
              )}
              <span>{studied ? t('grammar.markedStudied') : t('grammar.markStudied')}</span>
            </button>
          </div>
        </div>

        <div className="flex items-start sm:items-center gap-3.5 pt-2 border-t border-slate-100">
          <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0">
            <TopicIcon className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <LevelBadge level={topic.cefrBadge} />
              {topic.level && topic.level !== topic.cefrBadge && (
                <span className="px-2 py-0.5 rounded-md font-mono font-semibold text-xs bg-slate-100 text-slate-600 border border-slate-200">
                  {topic.level}
                </span>
              )}
              {topic.estimatedReadMin && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                  <Clock className="w-3.5 h-3.5" />
                  <span>
                    ~{topic.estimatedReadMin} {t('grammar.minRead')}
                  </span>
                </span>
              )}
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
              {topic.title}
            </h1>
          </div>
        </div>
      </div>

      {lesson.overview && (
        <section className="grammar-lesson-card rounded-2xl p-5 sm:p-6 border-2 border-amber-300 bg-gradient-to-br from-amber-50 via-amber-50 to-orange-50 shadow-sm space-y-2.5">
          <div className="flex items-center gap-2 text-amber-800">
            <BookOpen className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <h2 className="text-base sm:text-lg font-extrabold">{t('grammar.lessonOverview')}</h2>
          </div>
          <p className="text-sm sm:text-base text-slate-800 leading-relaxed">{lesson.overview}</p>
        </section>
      )}

      {Array.isArray(lesson.structures) && lesson.structures.length > 0 && (
        <section className="space-y-3.5">
          <div className="flex items-center gap-2 px-1">
            <Code2 className="w-5 h-5 text-indigo-600" />
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              {t('grammar.lessonStructures')}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {lesson.structures.map((item, idx) => (
              <div
                key={`${item.label}-${idx}`}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3.5"
              >
                <h3 className="text-sm sm:text-base font-bold text-slate-900">{item.label}</h3>
                <div className="space-y-2">
                  {[
                    {
                      symbol: '+',
                      label: t('grammar.lessonAffirmative'),
                      formula: item.affirmative,
                      badgeClass: 'bg-emerald-100 text-emerald-700 border-emerald-200',
                    },
                    {
                      symbol: '−',
                      label: t('grammar.lessonNegative'),
                      formula: item.negative,
                      badgeClass: 'bg-rose-100 text-rose-700 border-rose-200',
                    },
                    {
                      symbol: '?',
                      label: t('grammar.lessonQuestion'),
                      formula: item.question,
                      badgeClass: 'bg-sky-100 text-sky-700 border-sky-200',
                    },
                  ].map((row) =>
                    row.formula ? (
                      <div
                        key={row.label}
                        className="flex flex-col sm:flex-row sm:items-center gap-2"
                      >
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-bold w-fit sm:w-32 flex-shrink-0 ${row.badgeClass}`}
                        >
                          <span className="font-mono">{row.symbol}</span>
                          <span>{row.label}</span>
                        </span>
                        <code className="flex-1 font-mono text-xs sm:text-sm bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-slate-800 break-words">
                          {row.formula}
                        </code>
                      </div>
                    ) : null
                  )}
                </div>
                {item.example && (
                  <div className="flex items-start justify-between gap-3 pt-2.5 border-t border-slate-100">
                    <p className="text-sm font-medium text-slate-700 italic leading-relaxed">
                      “{item.example}”
                    </p>
                    <button
                      type="button"
                      onClick={() => audio.speak(item.example)}
                      title={t('grammar.listenSentence')}
                      aria-label={t('grammar.listenSentence')}
                      className="p-2 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition flex-shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {Array.isArray(lesson.whenToUse) && lesson.whenToUse.length > 0 && (
        <section className="space-y-3.5">
          <div className="flex items-center gap-2 px-1">
            <ListChecks className="w-5 h-5 text-indigo-600" />
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              {t('grammar.lessonWhenToUse')}
            </h2>
          </div>
          <div className="space-y-4">
            {lesson.whenToUse.map((rule, idx) => (
              <div
                key={`${rule.title}-${idx}`}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3.5"
              >
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-extrabold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div className="min-w-0 flex-1 space-y-1">
                    <h3 className="text-sm sm:text-base font-bold text-slate-900">{rule.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {rule.explanation}
                    </p>
                  </div>
                </div>

                {Array.isArray(rule.signalWords) && rule.signalWords.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pl-10">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
                      {t('grammar.lessonSignalWords')}:
                    </span>
                    {rule.signalWords.map((word) => (
                      <span
                        key={word}
                        className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-mono font-semibold"
                      >
                        {word}
                      </span>
                    ))}
                  </div>
                )}

                {Array.isArray(rule.examples) && rule.examples.length > 0 && (
                  <div className="space-y-2 pl-0 sm:pl-10">
                    {rule.examples.map((ex, exIdx) => (
                      <div
                        key={exIdx}
                        className="flex items-start justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-slate-900 leading-snug">
                            {ex.en}
                          </p>
                          {showTranslations && ex.tr && (
                            <p className="text-xs text-slate-500 mt-1 leading-snug">{ex.tr}</p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => audio.speak(ex.en)}
                          title={t('grammar.listenSentence')}
                          aria-label={t('grammar.listenSentence')}
                          className="p-1.5 rounded-lg bg-white border border-slate-200 text-indigo-600 hover:bg-indigo-50 hover:border-indigo-200 transition flex-shrink-0 cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {lesson.quickTable &&
        Array.isArray(lesson.quickTable.headers) &&
        lesson.quickTable.headers.length > 0 &&
        Array.isArray(lesson.quickTable.rows) &&
        lesson.quickTable.rows.length > 0 && (
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-4 border-b border-slate-200">
              <Table2 className="w-5 h-5 text-indigo-600 flex-shrink-0" />
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                {lesson.quickTable.title || t('grammar.lessonQuickTable')}
              </h2>
            </div>
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-left border-collapse min-w-[520px]">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    {lesson.quickTable.headers.map((header, hIdx) => (
                      <th
                        key={hIdx}
                        className="px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-slate-600 whitespace-nowrap"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {lesson.quickTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-slate-50' : 'bg-white'}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-3 text-xs sm:text-sm align-top ${
                            cIdx === 0
                              ? 'font-bold text-slate-900'
                              : 'text-slate-700 font-medium'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

      {Array.isArray(lesson.commonMistakes) && lesson.commonMistakes.length > 0 && (
        <section className="space-y-3.5">
          <div className="flex items-center gap-2 px-1">
            <AlertTriangle className="w-5 h-5 text-rose-600" />
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              {t('grammar.lessonCommonMistakes')}
            </h2>
          </div>
          <div className="space-y-3">
            {lesson.commonMistakes.map((mistake, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700">
                      <XCircle className="w-3.5 h-3.5" />
                      <span>{t('grammar.lessonWrong')}</span>
                    </div>
                    <p className="text-sm font-medium text-rose-800 line-through">
                      {mistake.wrong}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start justify-between gap-2">
                    <div className="space-y-1 min-w-0">
                      <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{t('grammar.lessonRight')}</span>
                      </div>
                      <p className="text-sm font-semibold text-emerald-800">{mistake.right}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => audio.speak(mistake.right)}
                      title={t('grammar.listenSentence')}
                      aria-label={t('grammar.listenSentence')}
                      className="p-1.5 rounded-lg bg-white border border-emerald-200 text-emerald-600 hover:bg-emerald-100 transition flex-shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                {mistake.why && (
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed px-0.5">
                    {mistake.why}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {Array.isArray(lesson.proTips) && lesson.proTips.length > 0 && (
        <section className="bg-sky-50 border border-sky-200 rounded-2xl p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2 text-sky-800">
            <Sparkles className="w-5 h-5 text-sky-600 flex-shrink-0" />
            <h2 className="text-base sm:text-lg font-extrabold">{t('grammar.lessonProTips')}</h2>
          </div>
          <ul className="space-y-2">
            {lesson.proTips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-sky-900">
                <CheckCircle2 className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">{tip}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              {t('grammar.practiceThisTopic')}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {t('grammar.practicedProgress', {
                done: stats.attemptedQuestions,
                total: stats.totalQuestions,
              })}
            </p>
          </div>
          <button
            type="button"
            onClick={() => grammar.toggleLessonStudied(topic.id)}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer shadow-sm ${
              studied
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'bg-amber-500 hover:bg-amber-600 text-white'
            }`}
          >
            {studied ? (
              <BookCheck className="w-4 h-4" />
            ) : (
              <CheckCircle2 className="w-4 h-4" />
            )}
            <span>{studied ? t('grammar.markedStudied') : t('grammar.markStudied')}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-3 border-t border-slate-100">
          {GRAMMAR_QUESTION_TYPES.map((type) => {
            const TypeIcon = QUESTION_TYPE_ICONS[type.key] || CheckCircle;
            const typeStats = stats.byType[type.key] || { total: 0 };
            return (
              <button
                key={type.key}
                type="button"
                onClick={() => grammar.openTypeSettings(type.key)}
                className="flex items-center justify-between gap-2 p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 text-left transition group cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <TypeIcon className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                  <span className="text-xs font-bold text-slate-800 group-hover:text-indigo-700 truncate">
                    {t(type.titleKey)}
                  </span>
                </div>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600 flex-shrink-0">
                  {typeStats.total}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
