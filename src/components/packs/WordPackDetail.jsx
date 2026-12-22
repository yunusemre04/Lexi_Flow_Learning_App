import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FolderPlus,
  Image as ImageIcon,
  Layers,
  PackagePlus,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  clampMeaningCount,
  computePackCoverage,
  formatPackMeanings,
  getWordPackById,
  preparePackWordsForImport,
  resolveWordImage,
} from '../../data/wordPacks/index.js';
import { CATEGORY_LABELS, buildWordCardSvgDataUri } from '../../lib/wordCardImage';
import Dropdown from '../common/Dropdown';
import LevelBadge from '../common/LevelBadge';

const MEANING_COUNTS = [1, 2, 3];
const PAGE_SIZE = 48;

function renderHighlightedBlank(sentence) {
  if (!sentence) return null;
  const parts = sentence.split(/_{2,}/);
  if (parts.length <= 1) return sentence;
  return parts.map((part, idx) => (
    <span key={idx}>
      {part}
      {idx < parts.length - 1 && (
        <span className="inline-block min-w-[3.25rem] mx-1 px-2 py-0.5 rounded-md border-b-2 border-indigo-300 bg-indigo-50 text-indigo-700 font-bold text-center">
          _____
        </span>
      )}
    </span>
  ));
}

function getWordKey(word) {
  return String(word?.english || '').trim().toLowerCase();
}

export default function WordPackDetail({ packId }) {
  const { database, backToWordPacks, openSetWords, showToast, audio, t } = useApp();
  const pack = getWordPackById(packId);

  const [targetMode, setTargetMode] = useState('default');
  const [targetSetId, setTargetSetId] = useState(() =>
    database?.sets?.[0]?.id != null ? String(database.sets[0].id) : ''
  );
  const [newSetName, setNewSetName] = useState('');
  const [meaningCount, setMeaningCount] = useState(2);
  const [updateExistingMeaning, setUpdateExistingMeaning] = useState(false);

  const [selectedKeys, setSelectedKeys] = useState(() => new Set());
  const [customCount, setCustomCount] = useState('');
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [expandedKey, setExpandedKey] = useState(null);
  const [failedImages, setFailedImages] = useState(() => new Set());

  const [submitting, setSubmitting] = useState(false);
  const [lastImportResult, setLastImportResult] = useState(null);

  useEffect(() => {
    const words = pack?.words || [];
    setSelectedKeys(new Set(words.map(getWordKey)));
    setTargetMode('default');
    setNewSetName('');
    setMeaningCount(2);
    setUpdateExistingMeaning(false);
    setCustomCount('');
    setSearch('');
    setCategoryFilter('all');
    setStatusFilter('all');
    setVisibleCount(PAGE_SIZE);
    setExpandedKey(null);
    setFailedImages(new Set());
    setLastImportResult(null);
  }, [packId, pack]);

  useEffect(() => {
    if (!targetSetId && database?.sets?.length > 0) {
      setTargetSetId(String(database.sets[0].id));
    }
  }, [database?.sets, targetSetId]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [search, categoryFilter, statusFilter]);

  const coverage = useMemo(
    () => (pack ? computePackCoverage(pack, database?.words || []) : { total: 0, ownedCount: 0, newCount: 0, ownedSet: new Set() }),
    [pack, database?.words]
  );

  const categories = useMemo(() => {
    const set = new Set();
    (pack?.words || []).forEach((w) => {
      if (w.category) set.add(w.category);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [pack]);

  const sampleWord = useMemo(() => {
    const words = pack?.words || [];
    return (
      words.find((w) => Array.isArray(w.meanings) && w.meanings.length >= 3) ||
      words.find((w) => Array.isArray(w.meanings) && w.meanings.length >= 2) ||
      words[0] ||
      null
    );
  }, [pack]);

  const filteredWords = useMemo(() => {
    const words = pack?.words || [];
    const q = search.trim().toLowerCase();
    return words.filter((w) => {
      const key = getWordKey(w);
      const isOwned = coverage.ownedSet.has(key);
      if (statusFilter === 'new' && isOwned) return false;
      if (statusFilter === 'owned' && !isOwned) return false;
      if (categoryFilter !== 'all' && w.category !== categoryFilter) return false;
      if (q) {
        const englishMatch = key.includes(q);
        const meaningMatch = (w.meanings || []).some((m) => String(m).toLowerCase().includes(q));
        if (!englishMatch && !meaningMatch) return false;
      }
      return true;
    });
  }, [pack, coverage.ownedSet, statusFilter, categoryFilter, search]);

  if (!pack) {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm text-center space-y-4">
          <p className="text-sm font-semibold text-slate-500">{t('packs.noWordsMatch')}</p>
          <button
            type="button"
            onClick={backToWordPacks}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('packs.backToPacks')}</span>
          </button>
        </div>
      </div>
    );
  }

  const allWords = pack.words || [];
  const totalWords = allWords.length;
  const safeMeaningCount = clampMeaningCount(meaningCount);
  const selectedCount = selectedKeys.size;
  const visibleWords = filteredWords.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredWords.length - visibleWords.length);
  const existingSets = database?.sets || [];

  function toggleWord(key) {
    setSelectedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  function selectAll() {
    audio?.playClick?.();
    setSelectedKeys(new Set(allWords.map(getWordKey)));
  }

  function selectFirst(count) {
    audio?.playClick?.();
    setSelectedKeys(new Set(allWords.slice(0, Math.min(count, totalWords)).map(getWordKey)));
  }

  function selectRandom(count) {
    audio?.playClick?.();
    const indices = allWords.map((_, idx) => idx);
    for (let i = indices.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = indices[i];
      indices[i] = indices[j];
      indices[j] = tmp;
    }
    const picked = indices.slice(0, Math.min(count, totalWords));
    setSelectedKeys(new Set(picked.map((idx) => getWordKey(allWords[idx]))));
  }

  function selectUnowned() {
    audio?.playClick?.();
    setSelectedKeys(
      new Set(allWords.filter((w) => !coverage.ownedSet.has(getWordKey(w))).map(getWordKey))
    );
  }

  function clearSelection() {
    audio?.playClick?.();
    setSelectedKeys(new Set());
  }

  function applyCustomCount() {
    const parsed = parseInt(customCount, 10);
    if (Number.isNaN(parsed) || parsed < 1) return;
    const clamped = Math.min(totalWords, parsed);
    const pool = filteredWords.length > 0 ? filteredWords : allWords;
    const next = new Set();
    for (let i = 0; i < pool.length && next.size < clamped; i += 1) {
      next.add(getWordKey(pool[i]));
    }
    if (next.size < clamped) {
      for (let i = 0; i < allWords.length && next.size < clamped; i += 1) {
        next.add(getWordKey(allWords[i]));
      }
    }
    audio?.playClick?.();
    setSelectedKeys(next);
  }

  function markImageFailed(key) {
    setFailedImages((prev) => {
      if (prev.has(key)) return prev;
      const next = new Set(prev);
      next.add(key);
      return next;
    });
  }

  const targetInvalid =
    (targetMode === 'existing' && !targetSetId) ||
    (targetMode === 'new' && !newSetName.trim());

  async function handleImport() {
    if (selectedKeys.size === 0) {
      showToast(t('packs.noSelectionError'), 'error');
      return;
    }

    let resolvedTargetSetId = null;
    let resolvedNewSetName = '';

    if (targetMode === 'default') {
      resolvedNewSetName = pack.setName || pack.title;
    } else if (targetMode === 'existing') {
      if (!targetSetId) {
        showToast(t('packs.pickSetError'), 'error');
        return;
      }
      resolvedTargetSetId = Number(targetSetId);
    } else {
      const trimmed = newSetName.trim();
      if (!trimmed) {
        showToast(t('packs.setNameRequired'), 'error');
        return;
      }
      resolvedNewSetName = trimmed;
    }

    const chosenWords = allWords.filter((w) => selectedKeys.has(getWordKey(w)));
    const prepared = preparePackWordsForImport(chosenWords, safeMeaningCount);

    setSubmitting(true);
    try {
      audio?.playClick?.();
      const res = await database.importWordPack({
        words: prepared,
        targetSetId: resolvedTargetSetId,
        newSetName: resolvedNewSetName,
        updateExistingMeaning,
      });
      setLastImportResult(res);
      showToast(
        t('packs.importSuccessToast', {
          added: res.addedCount,
          linked: res.linkedCount,
          set: res.setName,
        }),
        'success'
      );
    } catch {
      showToast(t('packs.importErrorToast'), 'error');
    } finally {
      setSubmitting(false);
    }
  }

  const categoryOptions = [
    { value: 'all', label: t('packs.allCategories') },
    ...categories.map((cat) => ({
      value: cat,
      label: CATEGORY_LABELS?.[cat] || cat,
    })),
  ];

  const statusOptions = [
    { value: 'all', label: t('packs.statusAll') },
    { value: 'new', label: t('packs.statusNew') },
    { value: 'owned', label: t('packs.statusOwned') },
  ];

  const existingSetOptions = existingSets.map((s) => ({
    value: String(s.id),
    label: `${s.name} (${s.word_count ?? 0})`,
  }));

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <button
              type="button"
              onClick={backToWordPacks}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition flex-shrink-0 mt-0.5 sm:mt-0"
              title={t('packs.backToPacks')}
              aria-label={t('packs.backToPacks')}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <LevelBadge level={pack.level} />
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                  {t('packs.wordsCount', { count: totalWords })}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                    coverage.ownedCount === coverage.total && coverage.total > 0
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                  }`}
                >
                  {t('packs.ownedProgress', { owned: coverage.ownedCount, total: coverage.total })}
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">{pack.title}</h1>
              <p className="text-xs sm:text-sm text-slate-500">{t('packs.previewSubtitle')}</p>
            </div>
          </div>

          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0 self-end sm:self-auto">
            <PackagePlus className="w-6 h-6" />
          </div>
        </div>

        {coverage.ownedCount === coverage.total && coverage.total > 0 && (
          <div className="px-4 py-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-xs sm:text-sm font-semibold text-emerald-700">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
            <span>{t('packs.allOwnedNotice')}</span>
          </div>
        )}
      </div>

      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-xl space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              {t('packs.setNameLabel')}
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setTargetMode('default')}
                className={`px-3.5 py-2 rounded-xl border-2 text-xs font-bold transition ${
                  targetMode === 'default'
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50'
                }`}
              >
                {t('packs.targetModeDefault', { name: pack.setName || pack.title })}
              </button>
              <button
                type="button"
                onClick={() => setTargetMode('existing')}
                className={`px-3.5 py-2 rounded-xl border-2 text-xs font-bold transition ${
                  targetMode === 'existing'
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50'
                }`}
              >
                {t('packs.targetModeExisting')}
              </button>
              <button
                type="button"
                onClick={() => setTargetMode('new')}
                className={`px-3.5 py-2 rounded-xl border-2 text-xs font-bold transition ${
                  targetMode === 'new'
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50'
                }`}
              >
                {t('packs.targetModeNew')}
              </button>
            </div>

            {targetMode === 'existing' && (
              <div className="space-y-1.5 pt-1">
                {existingSetOptions.length > 0 ? (
                  <Dropdown
                    value={targetSetId}
                    onChange={(val) => setTargetSetId(val)}
                    options={existingSetOptions}
                  />
                ) : (
                  <p className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2.5">
                    {t('packs.pickSetError')}
                  </p>
                )}
              </div>
            )}

            {targetMode === 'new' && (
              <div className="space-y-1.5 pt-1">
                <label htmlFor="pack-new-set-name" className="sr-only">
                  {t('packs.newSetNameLabel')}
                </label>
                <input
                  id="pack-new-set-name"
                  type="text"
                  value={newSetName}
                  onChange={(e) => setNewSetName(e.target.value)}
                  placeholder={t('packs.newSetPlaceholder')}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm font-semibold text-slate-800 outline-none transition"
                />
              </div>
            )}
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              {t('packs.meaningCountLabel')}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {MEANING_COUNTS.map((count) => {
                const active = safeMeaningCount === count;
                const labelKey =
                  count === 1 ? 'packs.meaningOption1' : count === 2 ? 'packs.meaningOption2' : 'packs.meaningOption3';
                return (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setMeaningCount(count)}
                    className={`py-2.5 px-2 rounded-xl border-2 text-xs sm:text-sm font-bold transition ${
                      active
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50'
                    }`}
                  >
                    {t(labelKey)}
                  </button>
                );
              })}
            </div>
            {sampleWord && (
              <div className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex flex-wrap items-center gap-1.5">
                <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">
                  {t('packs.meaningPreviewLabel')}
                </span>
                <span className="font-bold text-slate-800">{sampleWord.english}</span>
                <span className="text-slate-400">&rarr;</span>
                <span className="font-semibold text-indigo-700">
                  {formatPackMeanings(sampleWord, safeMeaningCount)}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="pt-5 border-t border-slate-100 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-600" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                {t('packs.selectionTitle')}
              </span>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-indigo-50 text-indigo-700 border border-indigo-200">
              {t('packs.selectedCount', { count: selectedCount })}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={selectAll}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
            >
              {t('packs.selectAll')} ({totalWords})
            </button>
            {[50, 100, 150].filter((n) => n < totalWords).map((n) => (
              <button
                key={`first-${n}`}
                type="button"
                onClick={() => selectFirst(n)}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 text-xs font-bold transition"
              >
                {t('packs.selectFirst')} {n}
              </button>
            ))}
            {[50, 100].filter((n) => n < totalWords).map((n) => (
              <button
                key={`rand-${n}`}
                type="button"
                onClick={() => selectRandom(n)}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-violet-50 hover:text-violet-700 text-slate-700 text-xs font-bold transition inline-flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3" />
                <span>{t('packs.selectRandom')} {n}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={selectUnowned}
              className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-bold transition"
            >
              {t('packs.selectUnowned')} ({coverage.newCount})
            </button>
            <button
              type="button"
              onClick={clearSelection}
              className="px-3 py-1.5 rounded-xl bg-white hover:bg-rose-50 hover:text-rose-700 text-slate-500 border border-slate-200 hover:border-rose-200 text-xs font-bold transition inline-flex items-center gap-1"
            >
              <X className="w-3 h-3" />
              <span>{t('packs.clearSelection')}</span>
            </button>

            <div className="flex items-center gap-1.5 ml-auto">
              <input
                type="number"
                min={1}
                max={totalWords}
                step={1}
                value={customCount}
                onChange={(e) => setCustomCount(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    applyCustomCount();
                  }
                }}
                placeholder={t('packs.customCountPlaceholder')}
                className="w-28 px-3 py-1.5 rounded-xl border border-slate-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-xs font-semibold text-slate-800 outline-none transition"
              />
              <button
                type="button"
                onClick={applyCustomCount}
                disabled={!customCount || parseInt(customCount, 10) < 1}
                className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold transition disabled:opacity-45 disabled:cursor-not-allowed"
              >
                {t('packs.applyCountBtn')}
              </button>
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={updateExistingMeaning}
              onChange={(e) => setUpdateExistingMeaning(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-100"
            />
            <div className="space-y-0.5">
              <div className="text-xs sm:text-sm font-bold text-slate-800">{t('packs.updateExistingLabel')}</div>
              <div className="text-[11px] sm:text-xs text-slate-500">{t('packs.updateExistingHint')}</div>
            </div>
          </label>

          <button
            type="button"
            disabled={submitting || selectedCount === 0 || targetInvalid}
            onClick={handleImport}
            className="w-full lg:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-extrabold text-sm sm:text-base shadow-lg shadow-indigo-200 transition inline-flex items-center justify-center gap-2 flex-shrink-0"
          >
            <FolderPlus className="w-5 h-5" />
            <span>
              {selectedCount === 1
                ? t('packs.addSingleBtn')
                : t('packs.addSelectedBtn', { count: selectedCount })}
            </span>
          </button>
        </div>

        {lastImportResult && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <span className="font-extrabold text-emerald-900">{lastImportResult.setName}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-white border border-emerald-200 font-bold text-emerald-700 text-xs">
                {lastImportResult.addedCount} {t('packs.statsAdded')}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white border border-indigo-200 font-bold text-indigo-700 text-xs">
                {lastImportResult.linkedCount} {t('packs.statsLinked')}
              </span>
              {lastImportResult.updatedMeaningCount > 0 && (
                <span className="px-2.5 py-0.5 rounded-full bg-white border border-amber-200 font-bold text-amber-700 text-xs">
                  {lastImportResult.updatedMeaningCount} {t('packs.statsUpdated')}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => openSetWords(lastImportResult.setId)}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold transition flex-shrink-0"
            >
              {t('packs.openInLibrary')}
            </button>
          </div>
        )}
      </div>

      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('packs.searchPlaceholder')}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm font-medium text-slate-800 outline-none transition"
            />
          </div>
          <div className="sm:col-span-3">
            <Dropdown value={categoryFilter} onChange={setCategoryFilter} options={categoryOptions} />
          </div>
          <div className="sm:col-span-3">
            <Dropdown value={statusFilter} onChange={setStatusFilter} options={statusOptions} />
          </div>
        </div>

        {visibleWords.length === 0 ? (
          <div className="py-12 text-center text-sm font-semibold text-slate-500">
            {t('packs.noWordsMatch')}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {visibleWords.map((word) => {
              const key = getWordKey(word);
              const checked = selectedKeys.has(key);
              const isOwned = coverage.ownedSet.has(key);
              const expanded = expandedKey === key;
              const resolved = resolveWordImage(word);
              const useFallbackCard = failedImages.has(key) || !resolved.isPhoto;
              const thumbSrc = useFallbackCard
                ? buildWordCardSvgDataUri({
                    english: word.english,
                    category: word.category || 'concept',
                    level: word.word_level || pack.level,
                  })
                : resolved.url;
              const isPhotoBadge = !useFallbackCard;
              const categoryLabel = CATEGORY_LABELS?.[word.category] || word.category;

              return (
                <div
                  key={key}
                  className={`rounded-2xl border-2 transition overflow-hidden ${
                    checked
                      ? 'border-indigo-300 bg-indigo-50/40'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="p-3 flex items-center gap-3">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      aria-label={word.english}
                      onClick={() => toggleWord(key)}
                      className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition ${
                        checked
                          ? 'bg-indigo-600 border-indigo-600 text-white'
                          : 'bg-white border-slate-300 hover:border-indigo-400'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5" />}
                    </button>

                    <div className="relative w-16 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-slate-100 border border-slate-200">
                      <img
                        src={thumbSrc}
                        alt={word.english}
                        loading="lazy"
                        className="w-full h-full object-cover"
                        onError={() => markImageFailed(key)}
                      />
                      <span
                        className={`absolute bottom-0.5 right-0.5 px-1 py-0.5 rounded text-[9px] font-bold leading-tight flex items-center gap-0.5 ${
                          isPhotoBadge
                            ? 'bg-slate-900/75 text-white'
                            : 'bg-indigo-600/85 text-white'
                        }`}
                      >
                        {isPhotoBadge ? <ImageIcon className="w-2.5 h-2.5" /> : null}
                        <span>{isPhotoBadge ? t('packs.badgePhoto') : t('packs.badgeCard')}</span>
                      </span>
                    </div>

                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => toggleWord(key)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          toggleWord(key);
                        }
                      }}
                      className="min-w-0 flex-1 space-y-0.5 cursor-pointer"
                    >
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-extrabold text-slate-900 text-sm truncate">
                          {word.english}
                        </span>
                        {isOwned && (
                          <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">
                            {t('packs.badgeOwned')}
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-semibold text-indigo-700 truncate">
                        {formatPackMeanings(word, safeMeaningCount)}
                      </p>
                      <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-500">
                        {categoryLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setExpandedKey((prev) => (prev === key ? null : key))}
                      className="p-2 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition flex-shrink-0"
                      aria-label={t('packs.examplesLabel')}
                      title={t('packs.examplesLabel')}
                    >
                      {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>

                  {expanded && (
                    <div className="px-4 pb-3.5 pt-2 border-t border-slate-100 bg-white space-y-1.5 text-xs text-slate-600">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {t('packs.examplesLabel')}
                      </div>
                      {word.example1 && (
                        <p className="leading-relaxed text-slate-700">
                          {renderHighlightedBlank(word.example1)}
                        </p>
                      )}
                      {word.example2 && (
                        <p className="leading-relaxed text-slate-600">{word.example2}</p>
                      )}
                      {word.example3 && (
                        <p className="leading-relaxed text-slate-600">{word.example3}</p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {remainingCount > 0 && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className="px-5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-sm font-bold text-slate-700 transition"
            >
              {t('packs.showMore', { remaining: remainingCount })}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
