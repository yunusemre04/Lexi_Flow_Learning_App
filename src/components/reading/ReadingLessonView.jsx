import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookCheck,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Languages,
  Lightbulb,
  Link2,
  ListChecks,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  computeLevelStats,
  getLocalizedReadingLevel,
  getReadingQuestionTypeMeta,
} from '../../data/reading';
import LevelBadge from '../common/LevelBadge';

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

export default function ReadingLessonView() {
  const { reading, database, language, audio, t } = useApp();
  const [showTranslations, setShowTranslations] = useState(true);
  const [workedState, setWorkedState] = useState({
    levelId: null,
    selected: null,
    showWalkthrough: false,
  });

  const level = getLocalizedReadingLevel(reading.selectedLevel, language);
  if (!level) return null;

  const stats = computeLevelStats(level, database.readingProgress);
  const lesson = level.lesson || {};
  const studied = stats.lessonStudied;
  const firstExam = Array.isArray(level.exams) && level.exams.length > 0 ? level.exams[0] : null;

  const currentWorkedSelected =
    workedState.levelId === level.id ? workedState.selected : null;
  const currentShowWalkthrough =
    workedState.levelId === level.id && workedState.showWalkthrough;

  function handleSelectWorkedOption(option) {
    const worked = lesson.workedExample;
    if (!worked) return;
    const isCorrect = option === worked.answer;
    if (isCorrect) audio.playSuccess();
    else audio.playError();
    setWorkedState({
      levelId: level.id,
      selected: option,
      showWalkthrough: true,
    });
  }

  function handleToggleWalkthrough() {
    audio.playClick();
    setWorkedState((prev) => ({
      levelId: level.id,
      selected: prev.levelId === level.id ? prev.selected : null,
      showWalkthrough: prev.levelId === level.id ? !prev.showWalkthrough : true,
    }));
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={reading.backToLevelMenu}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('reading.backToLevel')}</span>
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
                  ? t('reading.hideTranslations')
                  : t('reading.showTranslations')}
              </span>
            </button>

            <button
              type="button"
              onClick={() => reading.toggleLessonStudied(level.id)}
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
              <span>{studied ? t('reading.markedStudied') : t('reading.markStudied')}</span>
            </button>
          </div>
        </div>

        <div className="flex items-start sm:items-center gap-3.5 pt-2 border-t border-slate-100">
          <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <LevelBadge level={level.cefrBadge} />
              {level.estimatedReadMin && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                  <Clock className="w-3.5 h-3.5" />
                  <span>
                    ~{level.estimatedReadMin} {t('reading.minRead')}
                  </span>
                </span>
              )}
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
              {level.title}
            </h1>
          </div>
        </div>
      </div>

      {lesson.overview && (
        <section className="grammar-lesson-card rounded-2xl p-5 sm:p-6 border-2 border-amber-300 bg-gradient-to-br from-amber-50 via-amber-50 to-orange-50 shadow-sm space-y-2.5">
          <div className="flex items-center gap-2 text-amber-800">
            <BookOpen className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <h2 className="text-base sm:text-lg font-extrabold">{t('reading.lessonOverview')}</h2>
          </div>
          <p className="text-sm sm:text-base text-slate-800 leading-relaxed">{lesson.overview}</p>
        </section>
      )}

      {Array.isArray(lesson.strategies) && lesson.strategies.length > 0 && (
        <section className="space-y-3.5">
          <div className="flex items-center gap-2 px-1">
            <Compass className="w-5 h-5 text-indigo-600" />
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              {t('reading.lessonStrategies')}
            </h2>
          </div>

          <div className="space-y-4">
            {lesson.strategies.map((strat, idx) => (
              <div
                key={`${strat.title}-${idx}`}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3.5"
              >
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-extrabold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div className="min-w-0 flex-1 space-y-1">
                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                      {strat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {strat.explanation}
                    </p>
                  </div>
                </div>

                {Array.isArray(strat.steps) && strat.steps.length > 0 && (
                  <ul className="space-y-1.5 pl-0 sm:pl-10">
                    {strat.steps.map((step, sIdx) => (
                      <li
                        key={sIdx}
                        className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-indigo-600 flex-shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {Array.isArray(strat.examples) && strat.examples.length > 0 && (
                  <div className="space-y-2 pl-0 sm:pl-10">
                    {strat.examples.map((ex, exIdx) => (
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
                          title={t('reading.listenPassage')}
                          aria-label={t('reading.listenPassage')}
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

      {Array.isArray(lesson.questionTypeGuide) && lesson.questionTypeGuide.length > 0 && (
        <section className="space-y-3.5">
          <div className="flex items-center gap-2 px-1">
            <ListChecks className="w-5 h-5 text-indigo-600" />
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              {t('reading.lessonQuestionGuide')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lesson.questionTypeGuide.map((item, idx) => {
              const typeMeta = getReadingQuestionTypeMeta(item.type);
              return (
                <div
                  key={`${item.type}-${idx}`}
                  className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                        typeMeta?.badgeClass || 'bg-indigo-50 text-indigo-700 border-indigo-200'
                      }`}
                    >
                      {typeMeta?.titleKey ? t(typeMeta.titleKey) : item.type}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs sm:text-sm">
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="font-bold text-slate-700 block mb-0.5">
                        {t('reading.lessonHowToSpot')}
                      </span>
                      <p className="text-slate-600 leading-relaxed">{item.howToSpot}</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-200">
                      <span className="font-bold text-indigo-800 block mb-0.5">
                        {t('reading.lessonHowToSolve')}
                      </span>
                      <p className="text-indigo-900 leading-relaxed">{item.howToSolve}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {lesson.workedExample && (
        <section className="bg-white rounded-2xl p-5 sm:p-6 border-2 border-indigo-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2 text-indigo-800">
              <Lightbulb className="w-5 h-5 text-indigo-600 flex-shrink-0" />
              <h2 className="text-base sm:text-lg font-extrabold">
                {t('reading.lessonWorkedExample')}
              </h2>
            </div>
            {lesson.workedExample.title && (
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                {lesson.workedExample.title}
              </span>
            )}
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed flex-1">
                {lesson.workedExample.text}
              </p>
              <button
                type="button"
                onClick={() => audio.speak(lesson.workedExample.text)}
                title={t('reading.listenPassage')}
                aria-label={t('reading.listenPassage')}
                className="p-2 rounded-lg bg-white border border-slate-200 text-indigo-600 hover:bg-indigo-50 hover:border-indigo-200 transition flex-shrink-0 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            {showTranslations && lesson.workedExample.textTr && (
              <p className="text-xs sm:text-sm text-slate-500 pt-2 border-t border-slate-200 leading-relaxed">
                {lesson.workedExample.textTr}
              </p>
            )}
          </div>

          <p className="text-sm sm:text-base font-bold text-slate-900">
            {lesson.workedExample.question}
          </p>

          {Array.isArray(lesson.workedExample.options) && (
            <div className="grid grid-cols-1 gap-2">
              {lesson.workedExample.options.map((opt, oIdx) => {
                const isSelected = currentWorkedSelected === opt;
                const isCorrect = opt === lesson.workedExample.answer;
                const revealed = currentWorkedSelected !== null;

                let btnStyle =
                  'bg-white border-slate-200 text-slate-800 hover:border-indigo-400 hover:bg-indigo-50';
                if (revealed) {
                  if (isCorrect) {
                    btnStyle = 'bg-emerald-50 border-emerald-300 text-emerald-900';
                  } else if (isSelected) {
                    btnStyle = 'bg-rose-50 border-rose-300 text-rose-900';
                  } else {
                    btnStyle = 'bg-slate-50 border-slate-200 text-slate-500 opacity-75';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelectWorkedOption(opt)}
                    className={`w-full text-left flex items-center gap-3 p-3 rounded-xl border-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${btnStyle}`}
                  >
                    <span className="w-6 h-6 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 font-mono font-bold text-xs flex items-center justify-center flex-shrink-0">
                      {OPTION_LETTERS[oIdx] || oIdx + 1}
                    </span>
                    <span className="flex-1 leading-snug">{opt}</span>
                    {revealed && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    )}
                    {revealed && isSelected && !isCorrect && (
                      <XCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {lesson.workedExample.walkthrough && (
            <div className="space-y-2">
              {!currentShowWalkthrough && (
                <button
                  type="button"
                  onClick={handleToggleWalkthrough}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700 cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>{t('reading.explanationLabel')}</span>
                </button>
              )}

              {currentShowWalkthrough && (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
                    <Lightbulb className="w-4 h-4 text-amber-600" />
                    <span>{t('reading.explanationLabel')}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
                    {lesson.workedExample.walkthrough}
                  </p>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {Array.isArray(lesson.keyLinkers) && lesson.keyLinkers.length > 0 && (
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-4 border-b border-slate-200">
            <Link2 className="w-5 h-5 text-indigo-600 flex-shrink-0" />
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              {t('reading.lessonKeyLinkers')}
            </h2>
          </div>

          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse min-w-[560px]">
              <tbody className="divide-y divide-slate-100">
                {lesson.keyLinkers.map((linker, idx) => (
                  <tr key={`${linker.word}-${idx}`} className={idx % 2 === 1 ? 'bg-slate-50' : 'bg-white'}>
                    <td className="px-4 py-3 align-top whitespace-nowrap">
                      <span className="inline-block px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 font-mono text-xs font-bold">
                        {linker.word}
                      </span>
                    </td>
                    <td className="px-4 py-3 align-top text-xs sm:text-sm font-semibold text-slate-700">
                      {linker.role}
                    </td>
                    <td className="px-4 py-3 align-top">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-medium text-slate-900 leading-snug">
                            {linker.example}
                          </p>
                          {showTranslations && linker.tr && (
                            <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                              {linker.tr}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => audio.speak(linker.example)}
                          title={t('reading.listenPassage')}
                          aria-label={t('reading.listenPassage')}
                          className="p-1.5 rounded-lg bg-white border border-slate-200 text-indigo-600 hover:bg-indigo-50 hover:border-indigo-200 transition flex-shrink-0 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {Array.isArray(lesson.commonTraps) && lesson.commonTraps.length > 0 && (
        <section className="space-y-3.5">
          <div className="flex items-center gap-2 px-1">
            <AlertTriangle className="w-5 h-5 text-rose-600" />
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              {t('reading.lessonCommonTraps')}
            </h2>
          </div>

          <div className="space-y-3">
            {lesson.commonTraps.map((item, idx) => (
              <div
                key={`${item.trap}-${idx}`}
                className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-3"
              >
                <h3 className="text-sm sm:text-base font-bold text-slate-900">{item.trap}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700">
                      <XCircle className="w-3.5 h-3.5" />
                      <span>{t('reading.lessonWrongApproach')}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-rose-800 leading-relaxed">
                      {item.wrongApproach}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{t('reading.lessonRightApproach')}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed">
                      {item.rightApproach}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {Array.isArray(lesson.proTips) && lesson.proTips.length > 0 && (
        <section className="bg-sky-50 border border-sky-200 rounded-2xl p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2 text-sky-800">
            <Sparkles className="w-5 h-5 text-sky-600 flex-shrink-0" />
            <h2 className="text-base sm:text-lg font-extrabold">{t('reading.lessonProTips')}</h2>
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

      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => reading.toggleLessonStudied(level.id)}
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
          <span>{studied ? t('reading.markedStudied') : t('reading.markStudied')}</span>
        </button>

        {firstExam && (
          <button
            type="button"
            onClick={() => reading.openExamBriefing(firstExam.id)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white text-sm font-extrabold shadow-md transition cursor-pointer"
          >
            <span>{t('reading.startFirstExam')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
