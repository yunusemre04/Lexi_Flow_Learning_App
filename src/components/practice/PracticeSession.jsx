import { ArrowLeft, Clock, Flame, Lightbulb, Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FALLBACK_IMAGE, levelSolidClass, normalizeLevel, getMasteryBadgeSolidClass } from '../../lib/levels';
import BlankMode from './BlankMode';
import CompleteMode from './CompleteMode';
import QuizMode from './QuizMode';
import SentenceQuizMode from './SentenceQuizMode';
import PracticeFeedback from './PracticeFeedback';

export default function PracticeSession() {
  const { practice, audio, t } = useApp();
  const {
    activeSession,
    currentPracticeWord,
    abortSession,
    mode,
    timerEnabled,
    timerPct,
    timerSecondsRemaining,
    revealHint,
  } = practice;

  if (!activeSession || !currentPracticeWord) return null;

  const totalQ = activeSession.words.length;
  const currentQ = activeSession.currentIndex + 1;
  const masteryLvl = currentPracticeWord.mastery_level || 0;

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
          <button onClick={abortSession} className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition flex-shrink-0" title={t('session.quit')}>
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-indigo-600 block truncate">
              {t('session.question', { current: currentQ, total: totalQ })}
            </span>
            <div className="w-20 sm:w-48 h-2 bg-slate-100 rounded-full overflow-hidden mt-1">
              <div className="h-full bg-indigo-600 transition-all duration-300" style={{ width: `${(currentQ / totalQ) * 100}%` }} />
            </div>
          </div>
        </div>

        {timerEnabled && (
          <div className="flex items-center space-x-1.5 sm:space-x-2 px-2.5 sm:px-3.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 font-mono font-extrabold text-xs text-slate-700 flex-shrink-0">
            <Clock className={clockClass} />
            <span>{timerSecondsRemaining}s</span>
          </div>
        )}

        <div className="flex items-center space-x-3 sm:space-x-4 text-xs font-bold flex-shrink-0">
          <div className="flex items-center space-x-1 text-amber-500">
            <Flame className="w-4 h-4 fill-amber-500" />
            <span>{activeSession.streak}</span>
          </div>
          <div className="text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100 hidden sm:block">
            <span>{activeSession.score} {t('session.pts')}</span>
          </div>
        </div>
      </div>

      {timerEnabled && (
        <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
          <div className={`h-full transition-all duration-100 ${timerColorClass}`} style={{ width: `${timerPct}%` }} />
        </div>
      )}

      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden relative">
        <div className="relative h-56 sm:h-64 w-full bg-slate-900 overflow-hidden flex items-center justify-center">
          <img
            src={currentPracticeWord.img_path || FALLBACK_IMAGE}
            alt="Vocabulary Card"
            className="w-full h-full object-cover transition duration-700"
            onError={(e) => { e.currentTarget.src = FALLBACK_IMAGE; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent" />

          <div className="absolute top-3 inset-x-3 sm:top-4 sm:inset-x-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center space-x-1.5 sm:space-x-2">
              <span className={`px-2.5 sm:px-3 py-1 rounded-full text-xs font-mono font-extrabold shadow-sm ${levelSolidClass(currentPracticeWord.word_level)}`}>
                {normalizeLevel(currentPracticeWord.word_level)}
              </span>
              <span className={`px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold text-white shadow-sm ${getMasteryBadgeSolidClass(masteryLvl)}`}>
                {t('session.masteryLevel', { level: masteryLvl })}
              </span>
            </div>

            <div className="flex items-center space-x-1.5 sm:space-x-2">
              <button
                onClick={() => audio.speak(currentPracticeWord.english)}
                className="px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-semibold bg-white/20 hover:bg-white/30 text-white backdrop-blur-md flex items-center space-x-1.5 transition"
                title={t('session.pronounce')}
              >
                <Volume2 className="w-3.5 h-3.5 text-sky-300" />
                <span className="hidden sm:inline">{t('session.pronounce')}</span>
              </button>
              <button
                onClick={revealHint}
                className="px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-semibold bg-white/20 hover:bg-white/30 text-white backdrop-blur-md flex items-center space-x-1.5 transition"
              >
                <Lightbulb className="w-3.5 h-3.5 text-amber-300" />
                <span>{t('session.hint')}</span>
              </button>
            </div>
          </div>

          {mode !== 'sentence_quiz' && (
            <div className="absolute bottom-4 left-6 right-6 text-white flex items-end justify-between">
              <div>
                <span className="text-xs uppercase tracking-widest font-semibold text-indigo-300">{t('session.turkishMeaning')}</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight drop-shadow-md">{currentPracticeWord.turkish}</h2>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {mode === 'blank' && <BlankMode />}
          {mode === 'complete' && <CompleteMode />}
          {mode === 'test' && <QuizMode />}
          {mode === 'sentence_quiz' && <SentenceQuizMode />}
          <PracticeFeedback />
        </div>
      </div>
    </div>
  );
}
