import { useEffect, useState } from 'react';
import { AlertCircle, ArrowLeft, BookOpen, Boxes, Copy, ListChecks, MoveRight, Pencil, Plus, Search, Trash2, Volume2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import LevelBadge from '../common/LevelBadge';
import Dropdown from '../common/Dropdown';
import { FOCUS_SET_ID, isFocusWord } from '../../lib/filterWords';
import { FALLBACK_IMAGE } from '../../lib/levels';

export default function WordsTable() {
  const {
    filteredLibraryWords,
    wordsFilter,
    setWordsFilter,
    openWordDetail,
    openAddWordModal,
    openEditWordModal,
    openDeleteModal,
    openMoveCopyModal,
    activeSetId,
    backToSetsGrid,
    database,
    showToast,
    audio,
    t,
  } = useApp();

  const [editMode, setEditMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [confirmingBulkDelete, setConfirmingBulkDelete] = useState(false);

  useEffect(() => {
    setEditMode(false);
    setSelectedIds([]);
    setConfirmingBulkDelete(false);
  }, [activeSetId]);

  const isSmartSet = activeSetId === 'all' || activeSetId === FOCUS_SET_ID;
  const currentSet = isSmartSet ? null : database.sets.find((s) => s.id === activeSetId);
  const headingText =
    activeSetId === 'all'
      ? t('words.allWordsCard')
      : activeSetId === FOCUS_SET_ID
      ? t('stats.focusList')
      : currentSet
      ? currentSet.name
      : '';
  const wordCount =
    activeSetId === 'all'
      ? database.words.length
      : activeSetId === FOCUS_SET_ID
      ? database.words.filter(isFocusWord).length
      : currentSet
      ? currentSet.word_count
      : 0;

  const visibleIds = filteredLibraryWords.map((w) => w.id);
  const allVisibleSelected = visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id));

  function toggleEditMode() {
    audio.playClick();
    setEditMode((on) => !on);
    setSelectedIds([]);
    setConfirmingBulkDelete(false);
  }

  function toggleSelectAll() {
    setSelectedIds(allVisibleSelected ? [] : visibleIds);
  }

  function toggleSelectOne(id) {
    setSelectedIds((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]));
  }

  async function handleBulkDelete() {
    const count = selectedIds.length;
    await database.removeWords(selectedIds);
    showToast(t('toast.wordsRemoved', { count }), 'success');
    setSelectedIds([]);
    setConfirmingBulkDelete(false);
  }

  function masteryLabelFor(level) {
    if (level === 3) return { label: t('detail.masteryMastered'), badgeClass: 'bg-emerald-100 text-emerald-700' };
    if (level === 2) return { label: t('detail.masteryFamiliar'), badgeClass: 'bg-indigo-100 text-indigo-700' };
    if (level === 1) return { label: t('detail.masteryLearning'), badgeClass: 'bg-amber-100 text-amber-700' };
    return { label: t('detail.masteryNew'), badgeClass: 'bg-slate-100 text-slate-600' };
  }

  return (
    <section className="space-y-6">
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <button
            onClick={backToSetsGrid}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition flex-shrink-0"
            title={t('words.backToSets')}
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${activeSetId === FOCUS_SET_ID ? 'bg-rose-50 text-rose-600' : 'bg-indigo-50 text-indigo-600'}`}>
            {activeSetId === FOCUS_SET_ID ? <AlertCircle className="w-4 h-4" /> : <Boxes className="w-4 h-4" />}
          </div>
          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-extrabold text-slate-900 truncate leading-tight">{headingText}</h1>
            <p className="text-xs text-slate-500 truncate">{wordCount} {t('stats.wordsUnit')}</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto flex-1">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder={t('words.searchPlaceholder')}
                value={wordsFilter.search}
                onChange={(e) => setWordsFilter((f) => ({ ...f, search: e.target.value }))}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm outline-none"
              />
            </div>

            <Dropdown
              className="w-full sm:w-44"
              value={wordsFilter.level}
              onChange={(val) => setWordsFilter((f) => ({ ...f, level: val }))}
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
              value={wordsFilter.mastery}
              onChange={(val) => setWordsFilter((f) => ({ ...f, mastery: val }))}
              options={[
                { value: 'all', label: t('words.allMastery') },
                { value: '0', label: t('words.masteryNew') },
                { value: '1', label: t('words.masteryLearning') },
                { value: '2', label: t('words.masteryFamiliar') },
                { value: '3', label: t('words.masteryMastered') },
              ]}
            />
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full md:w-auto flex-shrink-0">
            <button
              onClick={toggleEditMode}
              className={`w-full sm:w-auto px-4 sm:px-5 py-2.5 text-sm font-semibold rounded-xl flex items-center justify-center space-x-2 transition border whitespace-nowrap ${
                editMode
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-200'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              <ListChecks className="w-4 h-4 flex-shrink-0" />
              <span>{editMode ? t('words.doneEditing') : t('words.editList')}</span>
            </button>

            {!isSmartSet && (
              <button
                onClick={() => openAddWordModal(activeSetId)}
                className="w-full sm:w-auto px-4 sm:px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-md shadow-indigo-200 flex items-center justify-center space-x-2 transition whitespace-nowrap"
              >
                <Plus className="w-4 h-4 flex-shrink-0" />
                <span>{t('words.addButton')}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {editMode && selectedIds.length > 0 && (
        <div className="bg-indigo-600 rounded-2xl px-4 sm:px-5 py-3 shadow-md shadow-indigo-200 flex flex-wrap items-center justify-between gap-3">
          {confirmingBulkDelete ? (
            <>
              <span className="text-sm font-bold text-white">{t('words.confirmBulkDeleteBody', { count: selectedIds.length })}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleBulkDelete}
                  className="px-3.5 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold transition"
                >
                  {t('sets.deleteConfirm')}
                </button>
                <button
                  onClick={() => setConfirmingBulkDelete(false)}
                  className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition"
                >
                  {t('wordModal.cancel')}
                </button>
              </div>
            </>
          ) : (
            <>
              <span className="text-sm font-bold text-white">{t('words.selectedCount', { count: selectedIds.length })}</span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => openMoveCopyModal(selectedIds, 'copy', isSmartSet ? null : activeSetId)}
                  className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center gap-1.5 transition"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{t('words.copyToSet')}</span>
                </button>
                {!isSmartSet && (
                  <button
                    onClick={() => openMoveCopyModal(selectedIds, 'move', activeSetId)}
                    className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center gap-1.5 transition"
                  >
                    <MoveRight className="w-3.5 h-3.5" />
                    <span>{t('words.moveToSet')}</span>
                  </button>
                )}
                <button
                  onClick={() => setConfirmingBulkDelete(true)}
                  className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center gap-1.5 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t('words.deleteSelected')}</span>
                </button>
                <button
                  onClick={() => setSelectedIds([])}
                  className="px-3 py-2 rounded-xl text-white/80 hover:text-white hover:bg-white/10 text-xs font-semibold flex items-center gap-1 transition"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>{t('words.clearSelection')}</span>
                </button>
              </div>
            </>
          )}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                {editMode && (
                  <th className="py-3.5 px-4 w-10">
                    <input
                      type="checkbox"
                      checked={allVisibleSelected}
                      onChange={toggleSelectAll}
                      className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                    />
                  </th>
                )}
                <th className="py-3.5 px-4">{t('words.thThumbnail')}</th>
                <th className="py-3.5 px-4">{t('words.thEnglish')}</th>
                <th className="py-3.5 px-4">{t('words.thTurkish')}</th>
                <th className="py-3.5 px-4">{t('words.thLevel')}</th>
                <th className="py-3.5 px-4 hidden md:table-cell">{t('words.thExamples')}</th>
                <th className="py-3.5 px-4 hidden sm:table-cell">{t('words.thMastery')}</th>
                <th className="py-3.5 px-4 hidden lg:table-cell">{t('words.thAccuracy')}</th>
                <th className="py-3.5 px-4 text-right">{t('words.thActions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredLibraryWords.map((w) => {
                const total = (w.correct_count || 0) + (w.wrong_count || 0);
                const accuracy = total > 0 ? Math.round(((w.correct_count || 0) / total) * 100) : 0;
                const { label: masteryLabel, badgeClass: masteryBadgeClass } = masteryLabelFor(w.mastery_level || 0);
                const examplesCount = [w.example1, w.example2, w.example3].filter((ex) => ex && ex.trim().length > 0).length;

                return (
                  <tr key={w.id} onClick={() => openWordDetail(w.id)} className="hover:bg-indigo-50/60 cursor-pointer transition group">
                    {editMode && (
                      <td className="py-3 px-4" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(w.id)}
                          onChange={() => toggleSelectOne(w.id)}
                          className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        />
                      </td>
                    )}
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
                    <td className="py-3 px-4 hidden md:table-cell">
                      <span className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${examplesCount > 0 ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-100 text-slate-400'}`}>
                        {examplesCount} {examplesCount === 1 ? t('words.example') : t('words.examples')}
                      </span>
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
                        <button onClick={() => openEditWordModal(w.id)} className="p-2 hover:bg-indigo-50 hover:text-indigo-600 text-slate-400 rounded-lg transition" title={t('detail.edit')}>
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button onClick={() => openDeleteModal(w.id, w.english)} className="p-2 hover:bg-rose-50 hover:text-rose-600 text-slate-400 rounded-lg transition" title={t('detail.delete')}>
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

        {filteredLibraryWords.length === 0 && (
          <div className="p-12 text-center">
            <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-indigo-50 text-indigo-500 flex items-center justify-center">
              <BookOpen className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-slate-800">{t('words.emptyTitle')}</h3>
            <p className="text-sm text-slate-500 mt-1">{t('words.emptySubtitle')}</p>
          </div>
        )}
      </div>
    </section>
  );
}
