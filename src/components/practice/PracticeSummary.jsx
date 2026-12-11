import { Award, Check, Volume2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import LevelBadge from '../common/LevelBadge';

export default function PracticeSummary() {
  const { practice, audio, switchTab, t } = useApp();
  const { activeSession, returnToLobby, startSession } = practice;
  if (!activeSession) return null;

  const total = activeSession.words.length;
  const correct = activeSession.results.correct.length;
  const missed = activeSession.results.missed.length;
  const acc = total > 0 ? Math.round((correct / total) * 100) : 0;

  let title = t('summary.titleDefault');
  let subtitle = t('summary.subtitleDefault');
  if (acc === 100) {
    title = t('summary.titlePerfect');
    subtitle = t('summary.subtitlePerfect');
  } else if (acc >= 70) {
    title = t('summary.titleGreat');
    subtitle = t('summary.subtitleGreat');
  }

  const correctIds = new Set(activeSession.results.correct.map((w) => w.id));

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-lg shadow-emerald-100">
            <Award className="w-8 h-8" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{title}</h2>
          <p className="text-xs sm:text-sm text-slate-500">{subtitle}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">{t('summary.total')}</span>
            <span className="text-2xl font-extrabold text-slate-800">{total}</span>
          </div>
          <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 block">{t('summary.correct')}</span>
            <span className="text-2xl font-extrabold text-emerald-600">{correct}</span>
          </div>
          <div className="bg-rose-50 border border-rose-100 rounded-2xl p-4 text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600 block">{t('summary.missed')}</span>
            <span className="text-2xl font-extrabold text-rose-600">{missed}</span>
          </div>
          <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4 text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 block">{t('summary.accuracy')}</span>
            <span className="text-2xl font-extrabold text-indigo-600">{acc}%</span>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">{t('summary.reviewHeading')}</h3>
          <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden max-h-72 overflow-y-auto custom-scrollbar">
            {activeSession.words.map((w) => {
              const isCorrect = correctIds.has(w.id);
              return (
                <div key={w.id} className="p-3 flex items-center justify-between hover:bg-slate-50 transition">
                  <div className="flex items-center space-x-3">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${isCorrect ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                      {isCorrect ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                    </span>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-slate-800 text-sm">{w.english}</span>
                        <LevelBadge level={w.word_level} />
                      </div>
                      <p className="text-xs text-slate-500">{w.turkish}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => audio.speak(w.english)}
                    className="p-2 rounded-xl text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition"
                    title={t('feedback.listenAgain')}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-100">
          <button onClick={returnToLobby} className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-100 transition">
            {t('summary.adjustSettings')}
          </button>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
            <button onClick={() => switchTab('words')} className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition">
              {t('summary.viewLibrary')}
            </button>
            <button onClick={() => startSession()} className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-md shadow-indigo-200 transition">
              {t('summary.practiceAgain')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
