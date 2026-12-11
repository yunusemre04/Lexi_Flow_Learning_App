import { useState } from 'react';
import { AlertCircle, ArrowLeft, Pencil, Play, Search, Trash2, Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FALLBACK_IMAGE } from '../../lib/levels';
import { FOCUS_SET_ID, filterWords } from '../../lib/filterWords';
import Dropdown from '../common/Dropdown';
import LevelBadge from '../common/LevelBadge';

export default function FocusListPage({ onBack, backTitle }) {
  const {
    database,
    openWordDetail,
    openEditWordModal,
    openDeleteModal,
    practiceFocusList,
    audio,
    t,
  } = useApp();
  const [focusFilter, setFocusFilter] = useState({ search: '', level: 'all', mastery: 'all' });

  const allFocusWords = filterWords(database.words, { setId: FOCUS_SET_ID });
  const filteredFocusWords = filterWords(database.words, { ...focusFilter, setId: FOCUS_SET_ID });

  function masteryLabelFor(level) {
    if (level === 3) return { label: t('detail.masteryMastered'), badgeClass: 'bg-emerald-100 text-emerald-700' };
    if (level === 2) return { label: t('detail.masteryFamiliar'), badgeClass: 'bg-indigo-100 text-indigo-700' };
    if (level === 1) return { label: t('detail.masteryLearning'), badgeClass: 'bg-amber-100 text-amber-700' };
    return { label: t('detail.masteryNew'), badgeClass: 'bg-slate-100 text-slate-600' };
  }

  return (
    <section className="space-y-6">
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition flex-shrink-0"
              title={backTitle}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="w-9 h-9 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-extrabold text-slate-900 truncate leading-tight">{t('stats.focusList')}</h1>
              <p className="text-xs text-slate-500 truncate">{allFocusWords.length} {t('stats.wordsUnit')}</p>
            </div>
          </div>

          <button
            type="button"
            disabled={allFocusWords.length === 0}
            onClick={practiceFocusList}
            className="w-full sm:w-auto px-5 py-2.5 bg-rose-600 hover:bg-rose-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-xl shadow-md shadow-rose-200 flex items-center justify-center space-x-2 transition flex-shrink-0"
          >
            <Play className="w-4 h-4" />
            <span>{t('stats.practiceFocusList')}</span>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-slate-100">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder={t('words.searchPlaceholder')}
              value={focusFilter.search}
              onChange={(e) => setFocusFilter((f) => ({ ...f, search: e.target.value }))}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm outline-none"
            />
          </div>

          <Dropdown
            className="w-full sm:w-44"
            value={focusFilter.level}
            onChange={(val) => setFocusFilter((f) => ({ ...f, level: val }))}
            options={[
              { value: 'all', label: t('words.allLevels') },
              { value: 'A1', label: 'A1' },
              { value: 'A2', label: 'A2' },
              { value: 'B1', label: 'B1' },
              { value: 'B2', label: 'B2' },
              { value: 'C1', label: 'C1' },
              { value: 'C2', label: 'C2' },
            ]}
          />

          <Dropdown
            className="w-full sm:w-44"
            value={focusFilter.mastery}
            onChange={(val) => setFocusFilter((f) => ({ ...f, mastery: val }))}
            options={[
              { value: 'all', label: t('words.allMastery') },
              { value: '0', label: t('words.masteryNew') },
              { value: '1', label: t('words.masteryLearning') },
              { value: '2', label: t('words.masteryFamiliar') },
              { value: '3', label: t('words.masteryMastered') },
            ]}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-4">{t('words.thThumbnail')}</th>
                <th className="py-3.5 px-4">{t('words.thEnglish')}</th>
                <th className="py-3.5 px-4">{t('words.thTurkish')}</th>
                <th className="py-3.5 px-4">{t('words.thLevel')}</th>
                <th className="py-3.5 px-4">{t('detail.mistakes')}</th>
                <th className="py-3.5 px-4 hidden sm:table-cell">{t('words.thMastery')}</th>
                <th className="py-3.5 px-4 hidden lg:table-cell">{t('words.thAccuracy')}</th>
                <th className="py-3.5 px-4 text-right">{t('words.thActions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredFocusWords.map((w) => {
                const total = (w.correct_count || 0) + (w.wrong_count || 0);
                const accuracy = total > 0 ? Math.round(((w.correct_count || 0) / total) * 100) : 0;
                const { label: masteryLabel, badgeClass: masteryBadgeClass } = masteryLabelFor(w.mastery_level || 0);

                return (
                  <tr key={w.id} onClick={() => openWordDetail(w.id)} className="hover:bg-rose-50/40 cursor-pointer transition group">
                    <td className="py-3 px-4">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 flex-shrink-0 group-hover:scale-105 transition transform">
                        <img
                          src={w.img_path || FALLBACK_IMAGE}
                          alt={w.english}
                          className="w-full h-full object-cover"
                          onError={(e) => { e.currentTarget.src = FALLBACK_IMAGE; }}
                        />
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-slate-800 group-hover:text-indigo-600 transition">{w.english}</span>
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); audio.speak(w.english); }}
                          className="p-1 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-100/70 transition"
                          title={t('session.pronounce')}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-slate-600 font-medium">{w.turkish}</td>
                    <td className="py-3 px-4">
                      <LevelBadge level={w.word_level} />
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2 text-xs">
                        <span className="px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 font-bold">{w.wrong_count} {t('stats.mistakesBadge')}</span>
                        <span className="text-slate-400 hidden md:inline">{w.correct_count || 0} {t('stats.correctLabel')}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 hidden sm:table-cell">
                      <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${masteryBadgeClass}`}>{masteryLabel}</span>
                    </td>
                    <td className="py-3 px-4 hidden lg:table-cell">
                      <div className="flex items-center space-x-2 text-xs">
                        <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${accuracy}%` }} />
                        </div>
                        <span className="font-bold text-slate-600">{accuracy}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end space-x-1">
                        <button type="button" onClick={() => openEditWordModal(w.id)} className="p-2 hover:bg-indigo-50 hover:text-indigo-600 text-slate-400 rounded-lg transition" title={t('detail.edit')}>
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button type="button" onClick={() => openDeleteModal(w.id, w.english)} className="p-2 hover:bg-rose-50 hover:text-rose-600 text-slate-400 rounded-lg transition" title={t('detail.delete')}>
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredFocusWords.length === 0 && (
          <div className="p-12 text-center">
            <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center">
              <AlertCircle className="w-8 h-8" />
            </div>
            {allFocusWords.length === 0 ? (
              <p className="text-sm font-medium text-slate-500">{t('stats.noMistakes')}</p>
            ) : (
              <>
                <h3 className="text-base font-bold text-slate-800">{t('words.emptyTitle')}</h3>
                <p className="text-sm text-slate-500 mt-1">{t('words.emptySubtitle')}</p>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
