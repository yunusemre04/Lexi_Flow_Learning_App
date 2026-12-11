import { useState } from 'react';
import { AlertCircle, Boxes, Check, Copy, ListChecks, MoveRight, Layers, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FOCUS_SET_ID, isFocusWord } from '../../lib/filterWords';

function SetCard({ set, editMode, selected, onToggleSelect }) {
  const { database, openSetWords, showToast, audio, t } = useApp();
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(set.name);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  async function saveEdit(e) {
    e.stopPropagation();
    const trimmed = editValue.trim();
    if (!trimmed) {
      showToast(t('sets.nameRequired'), 'error');
      return;
    }
    await database.editSet(set.id, trimmed);
    showToast(t('sets.renamedToast', { name: trimmed }), 'success');
    setEditing(false);
  }

  async function confirmDelete(e) {
    e.stopPropagation();
    await database.removeSet(set.id);
    showToast(t('sets.deletedToast', { name: set.name }), 'success');
  }

  if (confirmingDelete) {
    return (
      <div className="p-4 rounded-2xl border-2 border-rose-200 bg-rose-50 flex flex-col justify-between min-h-[110px]">
        <p className="text-xs font-semibold text-rose-700 leading-relaxed">
          {t('sets.deleteConfirmBody', { name: set.name })}
        </p>
        <div className="flex items-center gap-2 mt-3">
          <button onClick={confirmDelete} className="flex-1 px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition">
            {t('sets.deleteConfirm')}
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setConfirmingDelete(false); }}
            className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
          >
            {t('wordModal.cancel')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => {
        if (editing) return;
        if (editMode) {
          onToggleSelect(set.id);
          return;
        }
        openSetWords(set.id);
      }}
      className={`relative p-4 rounded-2xl border-2 bg-white hover:shadow-md transition cursor-pointer group flex flex-col justify-between min-h-[110px] ${
        editMode && selected ? 'border-indigo-500 ring-2 ring-indigo-100' : 'border-slate-200 hover:border-indigo-400'
      }`}
    >
      {editMode && (
        <div className="absolute top-3 left-3" onClick={(e) => e.stopPropagation()}>
          <input
            type="checkbox"
            checked={selected}
            onChange={() => onToggleSelect(set.id)}
            className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />
        </div>
      )}

      {!editing && !editMode && (
        <div className="absolute top-3 right-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
          <button
            onClick={(e) => { e.stopPropagation(); audio.playClick(); setEditValue(set.name); setEditing(true); }}
            className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-indigo-600 hover:border-indigo-300 transition"
            title={t('detail.edit')}
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); audio.playClick(); setConfirmingDelete(true); }}
            className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-rose-600 hover:border-rose-300 transition"
            title={t('detail.delete')}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className={editMode ? 'pl-6' : ''}>
        <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-2.5">
          <Layers className="w-4.5 h-4.5" />
        </div>

        {editing ? (
          <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
            <input
              type="text"
              autoFocus
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') saveEdit(e); if (e.key === 'Escape') setEditing(false); }}
              className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-indigo-300 focus:border-indigo-600 text-sm font-bold outline-none"
            />
            <button onClick={saveEdit} className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg flex-shrink-0">
              <Check className="w-4 h-4" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); setEditing(false); }} className="p-1.5 text-slate-400 hover:bg-slate-100 rounded-lg flex-shrink-0">
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <h3 className="font-bold text-slate-800 text-sm pr-12 truncate">{set.name}</h3>
        )}
      </div>

      <div className="flex items-center justify-between mt-3">
        <span className="text-[10px] font-mono font-bold text-slate-400">{t('sets.idLabel', { id: set.id })}</span>
        <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold">
          {set.word_count} {t('stats.wordsUnit')}
        </span>
      </div>
    </div>
  );
}

function NewSetCard({ setCreating }) {
  const { database, showToast, t } = useApp();
  const [name, setName] = useState('');

  async function handleCreate(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      showToast(t('sets.nameRequired'), 'error');
      return;
    }
    await database.addSet(trimmed);
    showToast(t('sets.createdToast', { name: trimmed }), 'success');
    setName('');
    setCreating(false);
  }

  return (
    <form
      onSubmit={handleCreate}
      className="p-4 rounded-2xl border-2 border-dashed border-indigo-300 bg-indigo-50/40 flex flex-col justify-between min-h-[110px]"
    >
      <input
        type="text"
        autoFocus
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Escape') setCreating(false); }}
        placeholder={t('sets.newPlaceholder')}
        className="px-3 py-2 rounded-xl border border-indigo-300 focus:border-indigo-600 text-sm outline-none bg-white"
      />
      <div className="flex items-center gap-2 mt-3">
        <button type="submit" className="flex-1 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition">
          {t('sets.createButton')}
        </button>
        <button
          type="button"
          onClick={() => setCreating(false)}
          className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
        >
          {t('wordModal.cancel')}
        </button>
      </div>
    </form>
  );
}

export default function SetsGrid() {
  const { database, openSetWords, openMoveCopyModal, showToast, audio, t } = useApp();
  const [search, setSearch] = useState('');
  const [creating, setCreating] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedSetIds, setSelectedSetIds] = useState([]);

  const visibleSets = database.sets.filter((set) => set.name.toLowerCase().includes(search.trim().toLowerCase()));
  const focusCount = database.words.filter(isFocusWord).length;

  function toggleEditMode() {
    audio.playClick();
    setEditMode((on) => !on);
    setSelectedSetIds([]);
  }

  function toggleSelectSet(id) {
    setSelectedSetIds((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]));
  }

  function selectedSetsWordIds() {
    return database.words.filter((w) => (w.set_ids || []).some((id) => selectedSetIds.includes(id))).map((w) => w.id);
  }

  function handleMoveWords() {
    const wordIds = selectedSetsWordIds();
    if (wordIds.length === 0) {
      showToast(t('sets.noWordsToMove'), 'info');
      return;
    }
    openMoveCopyModal(wordIds, 'move', selectedSetIds);
  }

  function handleCopyWords() {
    const wordIds = selectedSetsWordIds();
    if (wordIds.length === 0) {
      showToast(t('sets.noWordsToMove'), 'info');
      return;
    }
    openMoveCopyModal(wordIds, 'copy', selectedSetIds);
  }

  return (
    <section className="space-y-6">
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
            <Layers className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-extrabold text-slate-900 truncate leading-tight">{t('sets.manageTitle')}</h1>
            <p className="text-xs text-slate-500 truncate">{t('sets.manageSubtitle')}</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder={t('sets.searchPlaceholder')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm outline-none"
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

            <button
              onClick={() => { audio.playClick(); setCreating(true); }}
              className="w-full sm:w-auto px-4 sm:px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-md shadow-indigo-200 flex items-center justify-center space-x-2 transition whitespace-nowrap"
            >
              <Plus className="w-4 h-4 flex-shrink-0" />
              <span>{t('sets.addButton')}</span>
            </button>
          </div>
        </div>
      </div>

      {editMode && selectedSetIds.length > 0 && (
        <div className="bg-indigo-600 rounded-2xl px-4 sm:px-5 py-3 shadow-md shadow-indigo-200 flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm font-bold text-white">{t('sets.selectedCount', { count: selectedSetIds.length })}</span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleCopyWords}
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center gap-1.5 transition"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{t('sets.copyWordsButton')}</span>
            </button>
            <button
              onClick={handleMoveWords}
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center gap-1.5 transition"
            >
              <MoveRight className="w-3.5 h-3.5" />
              <span>{t('sets.moveWordsButton')}</span>
            </button>
            <button
              onClick={() => setSelectedSetIds([])}
              className="px-3 py-2 rounded-xl text-white/80 hover:text-white hover:bg-white/10 text-xs font-semibold flex items-center gap-1 transition"
            >
              <X className="w-3.5 h-3.5" />
              <span>{t('words.clearSelection')}</span>
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {!search.trim() && !editMode && (
          <>
            <div
              onClick={() => openSetWords('all')}
              className="relative p-4 rounded-2xl border-2 border-indigo-200 bg-indigo-50/50 hover:border-indigo-400 hover:shadow-md transition cursor-pointer flex flex-col justify-between min-h-[110px]"
            >
              <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center mb-2.5">
                <Boxes className="w-4.5 h-4.5" />
              </div>
              <h3 className="font-bold text-indigo-900 text-sm">{t('words.allWordsCard')}</h3>
              <div className="flex items-center justify-between mt-3">
                <span className="text-[10px] font-mono font-bold text-indigo-300">&nbsp;</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-white text-indigo-700 font-bold border border-indigo-200">
                  {database.words.length} {t('stats.wordsUnit')}
                </span>
              </div>
            </div>

            <div
              onClick={() => openSetWords(FOCUS_SET_ID)}
              className="relative p-4 rounded-2xl border-2 border-rose-200 bg-rose-50/50 hover:border-rose-400 hover:shadow-md transition cursor-pointer flex flex-col justify-between min-h-[110px]"
            >
              <div className="w-9 h-9 rounded-xl bg-rose-600 text-white flex items-center justify-center mb-2.5">
                <AlertCircle className="w-4.5 h-4.5" />
              </div>
              <h3 className="font-bold text-rose-900 text-sm">{t('stats.focusList')}</h3>
              <div className="flex items-center justify-between mt-3">
                <span className="text-[10px] font-mono font-bold text-rose-300">&nbsp;</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-white text-rose-700 font-bold border border-rose-200">
                  {focusCount} {t('stats.wordsUnit')}
                </span>
              </div>
            </div>
          </>
        )}

        {visibleSets.map((set) => (
          <SetCard
            key={set.id}
            set={set}
            editMode={editMode}
            selected={selectedSetIds.includes(set.id)}
            onToggleSelect={toggleSelectSet}
          />
        ))}

        {creating && !editMode && <NewSetCard setCreating={setCreating} />}
      </div>

      {search.trim() && visibleSets.length === 0 && (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200">
          <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-indigo-50 text-indigo-500 flex items-center justify-center">
            <Layers className="w-8 h-8" />
          </div>
          <h3 className="text-base font-bold text-slate-800">{t('sets.empty')}</h3>
        </div>
      )}
    </section>
  );
}
