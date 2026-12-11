import { Activity, AlertCircle, ArrowRight, Award, BarChart2, BookMarked, Layers, Target, Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CEFR_LEVELS } from '../../lib/levels';
import { FOCUS_SET_ID, filterWords } from '../../lib/filterWords';
import LevelBadge from '../common/LevelBadge';
import FocusListPage from './FocusListPage';

export default function StatsTab() {
  const {
    database,
    openWordDetail,
    focusPageOpen,
    openFocusPage,
    closeFocusPage,
    audio,
    t,
  } = useApp();
  const words = database.words;
  const allFocusWords = filterWords(words, { setId: FOCUS_SET_ID });

  if (focusPageOpen) {
    return <FocusListPage onBack={closeFocusPage} backTitle={t('nav.analytics')} />;
  }

  const totalWords = words.length;
  const masteredWords = words.filter((w) => w.mastery_level === 3).length;
  const familiar = words.filter((w) => w.mastery_level === 2).length;
  const learning = words.filter((w) => w.mastery_level === 1).length;
  const newWords = words.filter((w) => !w.mastery_level || w.mastery_level === 0).length;

  const totalCorrect = words.reduce((sum, w) => sum + (w.correct_count || 0), 0);
  const totalWrong = words.reduce((sum, w) => sum + (w.wrong_count || 0), 0);
  const totalAttempts = totalCorrect + totalWrong;
  const globalAcc = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  const difficultWords = allFocusWords.slice(0, 5);

  const pct = (n) => (totalWords > 0 ? (n / totalWords) * 100 : 0);

  return (
    <section className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">{t('stats.totalWordsTitle')}</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <BookMarked className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-800">{totalWords}</div>
          <p className="text-xs text-slate-400 mt-1">{t('stats.totalWordsSub')}</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">{t('stats.masteredTitle')}</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-emerald-600">{masteredWords}</div>
          <p className="text-xs text-slate-400 mt-1">{t('stats.masteredSub')}</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">{t('stats.reviewsTitle')}</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-800">{totalAttempts}</div>
          <p className="text-xs text-slate-400 mt-1">{t('stats.reviewsSub')}</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">{t('stats.accuracyTitle')}</span>
            <div className="w-8 h-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-indigo-600">{globalAcc}%</div>
          <p className="text-xs text-slate-400 mt-1">{t('stats.accuracySub')}</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-800 flex items-center space-x-2">
          <Layers className="w-5 h-5 text-indigo-600" />
          <span>{t('stats.cefrHeading')}</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {CEFR_LEVELS.map((lvl) => {
            const count = words.filter((w) => (w.word_level || 'A1').toUpperCase() === lvl).length;
            return (
              <div key={lvl} className="p-3 rounded-xl border border-slate-200 bg-slate-50 text-center">
                <div className="mb-1 flex justify-center">
                  <LevelBadge level={lvl} />
                </div>
                <div className="text-xl font-extrabold text-slate-800">{count}</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">{t('stats.wordsUnit')}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-800 flex items-center space-x-2">
          <BarChart2 className="w-5 h-5 text-indigo-600" />
          <span>{t('stats.retentionHeading')}</span>
        </h3>

        <div className="w-full h-4 rounded-full bg-slate-100 flex overflow-hidden">
          <div className="bg-emerald-500 h-full transition-all" style={{ width: `${pct(masteredWords)}%` }} title={t('stats.mastered')} />
          <div className="bg-indigo-500 h-full transition-all" style={{ width: `${pct(familiar)}%` }} title={t('stats.familiar')} />
          <div className="bg-amber-400 h-full transition-all" style={{ width: `${pct(learning)}%` }} title={t('stats.learning')} />
          <div className="bg-slate-300 h-full transition-all" style={{ width: `${totalWords > 0 ? pct(newWords) : 100}%` }} title={t('stats.new')} />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-2">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-slate-600">{t('stats.mastered')}: <strong>{masteredWords}</strong></span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-indigo-500" />
            <span className="text-slate-600">{t('stats.familiar')}: <strong>{familiar}</strong></span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-amber-400" />
            <span className="text-slate-600">{t('stats.learning')}: <strong>{learning}</strong></span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-slate-300" />
            <span className="text-slate-600">{t('stats.new')}: <strong>{newWords}</strong></span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold text-slate-800 flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 text-rose-500 flex-shrink-0" />
            <span>{t('stats.attentionHeading')}</span>
          </h3>
          <button
            type="button"
            onClick={openFocusPage}
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-xl border border-rose-200/80 transition flex-shrink-0"
          >
            <span>{t('stats.focusList')}</span>
            <span className="px-1.5 py-0.5 rounded-full bg-white text-rose-600 text-[10px] font-extrabold">{allFocusWords.length}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="divide-y divide-slate-100 text-sm">
          {difficultWords.length === 0 ? (
            <p className="text-xs text-slate-400 py-3 text-center">{t('stats.noMistakes')}</p>
          ) : (
            difficultWords.map((w) => (
              <div key={w.id} onClick={() => openWordDetail(w.id)} className="py-3 flex items-center justify-between gap-2 hover:bg-slate-50 px-2 rounded-xl cursor-pointer transition">
                <div className="flex items-center space-x-2 min-w-0">
                  <LevelBadge level={w.word_level} />
                  <span className="font-bold text-slate-800 truncate">{w.english}</span>
                  <span className="text-xs text-slate-400 truncate hidden sm:inline">({w.turkish})</span>
                </div>
                <div className="flex items-center space-x-2 sm:space-x-3 text-xs flex-shrink-0">
                  <span className="px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 font-bold whitespace-nowrap">{w.wrong_count} {t('stats.mistakesBadge')}</span>
                  <span className="text-slate-400 hidden sm:inline whitespace-nowrap">{w.correct_count} {t('stats.correctLabel')}</span>
                  <button onClick={(e) => { e.stopPropagation(); audio.speak(w.english); }} className="p-1 text-slate-400 hover:text-indigo-600">
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        {allFocusWords.length > 5 && (
          <div className="pt-2 flex justify-center">
            <button
              type="button"
              onClick={openFocusPage}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition"
            >
              <span>{t('stats.viewAllFocus', { count: allFocusWords.length })}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
