import { useEffect, useState } from 'react';
import { ArrowLeft, Clock, Lightbulb, Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { GRAMMAR_QUESTION_TYPES } from '../../data/grammar/index.js';
import LevelBadge from '../common/LevelBadge';
import GrammarMultipleChoice from './GrammarMultipleChoice';
import GrammarFillBlank from './GrammarFillBlank';
import GrammarErrorCorrection from './GrammarErrorCorrection';
import GrammarSentenceOrder from './GrammarSentenceOrder';
import GrammarFeedback from './GrammarFeedback';

function getSpeakableSentence(question, questionType, feedback) {
  if (!question) return '';
  if (feedback?.correctAnswer) {
    if ((questionType === 'multiple_choice' || questionType === 'fill_blank') && question.sentence) {
      if (/_{2,}/.test(question.sentence)) {
        return question.sentence.replace(/_{2,}/g, feedback.correctAnswer);
      }
    }
    return feedback.correctAnswer;
  }
  if ((questionType === 'multiple_choice' || questionType === 'fill_blank') && question.sentence) {
    return question.sentence.replace(/_{2,}/g, 'blank');
  }
  if (questionType === 'error_correction' && question.incorrectSentence) {
    return question.incorrectSentence;
  }
  return '';
}

export default function GrammarSession() {
  const { grammar, audio, t } = useApp();
  const {
    activeSession,
    currentQuestion,
    feedback,
    timerPct,
    timerSecondsRemaining,
    advance,
    quitSession,
  } = grammar;

  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setShowHint(false);
  }, [currentQuestion?.id]);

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

  if (!activeSession || !currentQuestion) return null;

  const totalQ = activeSession.questions.length;
  const currentQ = activeSession.currentIndex + 1;
  const timerEnabled = Number(activeSession.timerSeconds) > 0;
  const typeMeta = GRAMMAR_QUESTION_TYPES.find((item) => item.key === activeSession.questionType);
  const speakableText = getSpeakableSentence(currentQuestion, activeSession.questionType, feedback);
  const canListen = Boolean(speakableText) && (activeSession.questionType !== 'sentence_order' || Boolean(feedback));

  let timerColorClass = 'bg-indigo-600';
  let clockClass = 'w-4 h-4 text-indigo-600';
  if (timerPct < 25) {
    timerColorClass = 'bg-rose-500';
    clockClass = 'w-4 h-4 text-rose-500 animate-pulse';
  } else if (timerPct < 50) {
    timerColorClass = 'bg-amber-500';
    clockClass = 'w-4 h-4 text-amber-500';
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="bg-white rounded-2xl p-3 sm:p-4 border border-slate-200 shadow-sm flex items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
          <button
            type="button"
            onClick={quitSession}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition flex-shrink-0"
            title={t('grammar.quitSession')}
            aria-label={t('grammar.quitSession')}
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-indigo-600 block truncate">
              {t('grammar.questionOf', { current: currentQ, total: totalQ })}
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
          <div className="flex items-center space-x-1.5 sm:space-x-2 px-2.5 sm:px-3.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 font-mono font-extrabold text-xs text-slate-700 flex-shrink-0">
            <Clock className={clockClass} />
            <span>{timerSecondsRemaining}s</span>
          </div>
        )}

        <div className="flex items-center space-x-2 text-xs font-bold flex-shrink-0">
          <div className="text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100">
            <span>
              {activeSession.score} {t('session.pts')}
            </span>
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

      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        <div className="bg-slate-50 border-b border-slate-100 px-5 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 truncate max-w-[220px] sm:max-w-xs">
              {activeSession.topicTitle}
            </span>
            {typeMeta && (
              <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white text-slate-600 border border-slate-200">
                {t(typeMeta.titleKey)}
              </span>
            )}
            {currentQuestion.level && <LevelBadge level={currentQuestion.level} />}
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {canListen && (
              <button
                type="button"
                onClick={() => audio.speak(speakableText)}
                className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200 hover:border-indigo-200 flex items-center gap-1.5 transition"
                title={t('grammar.listenSentence')}
              >
                <Volume2 className="w-3.5 h-3.5 text-indigo-600" />
                <span className="hidden sm:inline">{t('grammar.listenSentence')}</span>
              </button>
            )}
            {currentQuestion.hint && (
              <button
                type="button"
                onClick={() => setShowHint((prev) => !prev)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border flex items-center gap-1.5 transition ${
                  showHint
                    ? 'bg-amber-100 text-amber-800 border-amber-300'
                    : 'bg-white hover:bg-amber-50 text-slate-700 hover:text-amber-700 border-slate-200 hover:border-amber-300'
                }`}
              >
                <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                <span>{showHint ? t('grammar.hideHint') : t('grammar.showHint')}</span>
              </button>
            )}
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {showHint && currentQuestion.hint && (
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs sm:text-sm text-amber-800 leading-relaxed">
              <Lightbulb className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <span>{currentQuestion.hint}</span>
            </div>
          )}

          {activeSession.questionType === 'multiple_choice' && <GrammarMultipleChoice />}
          {activeSession.questionType === 'fill_blank' && <GrammarFillBlank />}
          {activeSession.questionType === 'error_correction' && <GrammarErrorCorrection />}
          {activeSession.questionType === 'sentence_order' && <GrammarSentenceOrder />}

          <GrammarFeedback />
        </div>
      </div>
    </div>
  );
}
