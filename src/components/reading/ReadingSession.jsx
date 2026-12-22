import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Clock,
  Lightbulb,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  READING_DIFFICULTIES,
  getReadingQuestionTypeMeta,
} from '../../data/reading/index.js';
import LevelBadge from '../common/LevelBadge';
import ReadingFeedback from './ReadingFeedback';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

const FONT_SIZE_CLASSES = {
  sm: 'text-sm sm:text-[15px]',
  base: 'text-[15px] sm:text-base',
  lg: 'text-base sm:text-lg',
};

const FONT_SIZE_OPTIONS = [
  { key: 'sm', label: 'A-' },
  { key: 'base', label: 'A' },
  { key: 'lg', label: 'A+' },
];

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

function renderPassageWithEvidence(text, evidence) {
  if (!text) return '';
  if (!evidence || typeof evidence !== 'string') return text;
  const idx = text.indexOf(evidence);
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="reading-evidence-highlight">
        {text.slice(idx, idx + evidence.length)}
      </mark>
      {text.slice(idx + evidence.length)}
    </>
  );
}

export default function ReadingSession() {
  const { reading, audio, t } = useApp();
  const {
    activeSession,
    currentQuestion,
    currentParagraph,
    currentParagraphIndex,
    isNewParagraph,
    selectedAnswer,
    feedback,
    timerPct,
    timerSecondsRemaining,
    fontSize,
    setFontSize,
    submitAnswer,
    advance,
    quitSession,
  } = reading;

  const [showHint, setShowHint] = useState(false);
  const answered = Boolean(selectedAnswer || feedback);

  useEffect(() => {
    setShowHint(false);
  }, [currentQuestion?.id]);

  useEffect(() => {
    if (!currentQuestion || answered) return;
    const options = currentQuestion.options || [];
    function onKeyDown(e) {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const key = e.key.toLowerCase();
      let idx = -1;
      if (key === '1' || key === 'a') idx = 0;
      else if (key === '2' || key === 'b') idx = 1;
      else if (key === '3' || key === 'c') idx = 2;
      else if (key === '4' || key === 'd') idx = 3;
      else if (key === '5' || key === 'e') idx = 4;
      if (idx >= 0 && idx < options.length) {
        e.preventDefault();
        submitAnswer(options[idx]);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentQuestion, answered, submitAnswer]);

  useEffect(() => {
    if (!feedback) return;
    function onKeyDown(e) {
      if (e.key !== 'Enter' || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      const active = document.activeElement;
      if (active && (active.tagName === 'BUTTON' || active.tagName === 'A') && !active.disabled) {
        return;
      }
      e.preventDefault();
      advance();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [feedback, advance]);

  if (!activeSession || !currentQuestion || !currentParagraph) return null;

  const totalQ = activeSession.questions.length;
  const currentQ = activeSession.currentIndex + 1;
  const paragraphs = activeSession.paragraphs || [];
  const totalP = paragraphs.length;
  const timerEnabled = Number(activeSession.timerSeconds) > 0;
  const options = currentQuestion.options || [];
  const correctAnswer = feedback?.correctAnswer || currentQuestion.answer;

  const diffMeta = getDifficultyMeta(activeSession.difficulty);
  const diffLabelKey = diffMeta?.labelKey || FALLBACK_DIFF_KEYS[activeSession.difficulty] || 'reading.diffBeginner';
  const diffBadgeClass = diffMeta?.badgeClass || FALLBACK_DIFF_CLASSES[activeSession.difficulty] || FALLBACK_DIFF_CLASSES.beginner;
  const skillMeta = getReadingQuestionTypeMeta(currentQuestion.questionType);

  let timerColorClass = 'bg-indigo-600';
  let clockClass = 'w-4 h-4 text-indigo-600';
  if (timerPct < 25) {
    timerColorClass = 'bg-rose-500';
    clockClass = 'w-4 h-4 text-rose-500 animate-pulse';
  } else if (timerPct < 50) {
    timerColorClass = 'bg-amber-500';
    clockClass = 'w-4 h-4 text-amber-500';
  }

  const passageFontClass = FONT_SIZE_CLASSES[fontSize] || FONT_SIZE_CLASSES.base;

  return (
    <div className="max-w-6xl mx-auto space-y-4">
      <div className="bg-white rounded-2xl p-3 sm:p-4 border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={quitSession}
              className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition flex-shrink-0"
              title={t('reading.quitExam')}
              aria-label={t('reading.quitExam')}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-indigo-600 block truncate">
                {t('reading.questionOf', { current: currentQ, total: totalQ })}
              </span>
              <div className="w-24 sm:w-48 h-2 bg-slate-100 rounded-full overflow-hidden mt-1">
                <div
                  className="h-full bg-indigo-600 transition-all duration-300"
                  style={{ width: `${(currentQ / Math.max(1, totalQ)) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {timerEnabled && (
            <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 font-mono font-extrabold text-xs text-slate-700 flex-shrink-0">
              <Clock className={clockClass} />
              <span>{timerSecondsRemaining}s</span>
            </div>
          )}

          <div className="flex items-center gap-2 flex-shrink-0">
            {currentQuestion.hint && (
              <button
                type="button"
                onClick={() => setShowHint((prev) => !prev)}
                className={`px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition ${
                  showHint
                    ? 'bg-amber-100 text-amber-800 border-amber-300'
                    : 'bg-white hover:bg-amber-50 text-slate-700 hover:text-amber-700 border-slate-200 hover:border-amber-300'
                }`}
              >
                <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                <span className="hidden sm:inline">
                  {showHint ? t('reading.hideHint') : t('reading.showHint')}
                </span>
              </button>
            )}
            <div className="text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100 text-xs font-bold">
              <span>
                {activeSession.score} {t('session.pts')}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <LevelBadge level={activeSession.levelId} />
            <span className="text-xs font-bold text-slate-700 truncate max-w-[180px] sm:max-w-xs">
              {activeSession.examTitle}
            </span>
            <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${diffBadgeClass}`}>
              {t(diffLabelKey)} &middot; {t('reading.optionsCount', { count: activeSession.optionCount })}
            </span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-0.5">
            {paragraphs.map((p, idx) => {
              const isActive = idx === currentParagraphIndex;
              const isDone = idx < currentParagraphIndex;
              return (
                <span
                  key={p.id}
                  title={p.title}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border transition flex-shrink-0 ${
                    isActive
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : isDone
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-white text-slate-400 border-slate-200'
                  }`}
                >
                  {isDone && <Check className="w-3 h-3" />}
                  <span>P{idx + 1}</span>
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {timerEnabled && (
        <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-100 ${timerColorClass}`}
            style={{ width: `${timerPct}%` }}
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-6 xl:col-span-7 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto custom-scrollbar bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
          <div className="bg-slate-50 border-b border-slate-100 px-5 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                {t('reading.passageOf', { current: currentParagraphIndex + 1, total: totalP })}
              </span>
              {isNewParagraph && activeSession.currentIndex > 0 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-200 animate-pulse">
                  <Sparkles className="w-3 h-3" />
                  <span>{t('reading.newPassageBadge')}</span>
                </span>
              )}
              {currentParagraph.topic && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white text-slate-600 border border-slate-200">
                  {currentParagraph.topic}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <div
                className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5"
                role="group"
                aria-label={t('reading.fontSizeLabel')}
              >
                {FONT_SIZE_OPTIONS.map((opt) => {
                  const active = fontSize === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setFontSize(opt.key)}
                      className={`px-2 py-1 rounded-md text-[11px] font-bold transition ${
                        active
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => audio.speak(currentParagraph.text)}
                className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200 hover:border-indigo-200 flex items-center gap-1.5 transition"
                title={t('reading.listenPassage')}
              >
                <Volume2 className="w-3.5 h-3.5 text-indigo-600" />
                <span className="hidden sm:inline">{t('reading.listenPassage')}</span>
              </button>
            </div>
          </div>

          <div className="p-5 sm:p-7 space-y-4">
            {currentParagraph.title && (
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
                {currentParagraph.title}
              </h2>
            )}

            <p className={`${passageFontClass} text-slate-800 leading-relaxed whitespace-pre-line font-normal`}>
              {renderPassageWithEvidence(currentParagraph.text, feedback?.evidence)}
            </p>

            {showHint && currentQuestion.hint && (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs sm:text-sm text-amber-800 leading-relaxed">
                <Lightbulb className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <span>{currentQuestion.hint}</span>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-6 xl:col-span-5 space-y-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-5 sm:p-6 space-y-5">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                    skillMeta?.badgeClass || 'bg-indigo-50 text-indigo-700 border-indigo-200'
                  }`}
                >
                  {skillMeta?.titleKey ? t(skillMeta.titleKey) : currentQuestion.questionType}
                </span>
              </div>
              <p className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                {currentQuestion.prompt}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {options.map((choice, idx) => {
                const isCorrectChoice = choice === correctAnswer;
                const isSelected = choice === selectedAnswer;
                let stateClasses = 'border-slate-200 bg-white hover:border-indigo-500 hover:bg-indigo-50/40 text-slate-800';
                let badgeClasses = 'bg-slate-100 group-hover:bg-indigo-600 group-hover:text-white text-slate-600';

                if (answered) {
                  if (isCorrectChoice) {
                    stateClasses = 'border-emerald-300 bg-emerald-100 text-emerald-900';
                    badgeClasses = 'bg-emerald-600 text-white';
                  } else if (isSelected) {
                    stateClasses = 'border-rose-300 bg-rose-50 text-rose-800';
                    badgeClasses = 'bg-rose-600 text-white';
                  } else {
                    stateClasses = 'border-slate-200 bg-slate-50 text-slate-500 opacity-75';
                    badgeClasses = 'bg-slate-200 text-slate-500';
                  }
                }

                return (
                  <button
                    key={`${choice}-${idx}`}
                    type="button"
                    disabled={answered}
                    onClick={() => submitAnswer(choice)}
                    className={`p-3.5 sm:p-4 rounded-2xl border-2 text-left font-semibold transition flex items-center justify-between gap-3 group shadow-sm ${stateClasses}`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-lg text-xs flex items-center justify-center font-mono font-bold transition flex-shrink-0 mt-0.5 ${badgeClasses}`}
                      >
                        {LETTERS[idx]}
                      </span>
                      <span className="text-sm leading-snug break-words">{choice}</span>
                    </div>
                    {answered && isCorrectChoice ? (
                      <Check className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                    ) : answered && isSelected ? (
                      <X className="w-4 h-4 text-rose-700 flex-shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-600 transition flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <ReadingFeedback />
        </div>
      </div>
    </div>
  );
}
