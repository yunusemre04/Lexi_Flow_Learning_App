import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, FolderPlus, Layers, PackagePlus, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  clampMeaningCount,
  computePackCoverage,
  formatPackMeanings,
  preparePackWordsForImport,
} from '../../data/wordPacks/index.js';
import LevelBadge from '../common/LevelBadge';

const MEANING_COUNTS = [1, 2, 3];

export default function QuickAddPackModal({ pack, onClose }) {
  const { database, openSetWords, showToast, audio, t } = useApp();
  const [setName, setSetName] = useState(pack?.setName || pack?.title || '');
  const [meaningCount, setMeaningCount] = useState(2);
  const [updateExistingMeaning, setUpdateExistingMeaning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [importResult, setImportResult] = useState(null);

  useEffect(() => {
    setSetName(pack?.setName || pack?.title || '');
    setMeaningCount(2);
    setUpdateExistingMeaning(false);
    setSubmitting(false);
    setErrorMsg('');
    setImportResult(null);
  }, [pack?.id, pack?.setName, pack?.title]);

  useEffect(() => {
    if (!pack) return;
    function onKeyDown(e) {
      if (e.key === 'Escape' && !submitting) {
        onClose();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pack, submitting, onClose]);

  const coverage = useMemo(
    () => (pack ? computePackCoverage(pack, database?.words || []) : { total: 0, ownedCount: 0, newCount: 0 }),
    [pack, database?.words]
  );

  const previewWord = useMemo(() => {
    const words = pack?.words || [];
    return (
      words.find((w) => Array.isArray(w.meanings) && w.meanings.length >= 3) ||
      words.find((w) => Array.isArray(w.meanings) && w.meanings.length >= 2) ||
      words[0] ||
      null
    );
  }, [pack]);

  if (!pack) return null;

  const safeMeaningCount = clampMeaningCount(meaningCount);
  const totalWords = pack.words?.length || 0;

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = setName.trim();
    if (!trimmed) {
      setErrorMsg(t('packs.setNameRequired'));
      return;
    }

    setErrorMsg('');
    setSubmitting(true);
    try {
      audio?.playClick?.();
      const prepared = preparePackWordsForImport(pack.words || [], safeMeaningCount);
      const res = await database.importWordPack({
        words: prepared,
        targetSetId: null,
        newSetName: trimmed,
        updateExistingMeaning,
      });
      setImportResult(res);
      showToast(
        t('packs.importSuccessToast', {
          added: res.addedCount,
          linked: res.linkedCount,
          set: res.setName,
        }),
        'success'
      );
    } catch {
      const msg = t('packs.importErrorToast');
      setErrorMsg(msg);
      showToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  }

  function handleOpenLibrary() {
    if (!importResult) return;
    const setId = importResult.setId;
    onClose();
    openSetWords(setId);
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 no-print"
      onClick={() => {
        if (!submitting) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-add-pack-title"
        className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5 max-h-[92vh] overflow-y-auto custom-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
              <PackagePlus className="w-5 h-5" />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <LevelBadge level={pack.level} />
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600">
                  {t('packs.wordsCount', { count: totalWords })}
                </span>
              </div>
              <h3 id="quick-add-pack-title" className="text-xl font-extrabold text-slate-900 leading-tight">
                {t('packs.quickAddTitle', { name: pack.title })}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">{t('packs.quickAddDesc')}</p>
            </div>
          </div>

          <button
            type="button"
            disabled={submitting}
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition flex-shrink-0"
            aria-label={t('packs.cancel')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {importResult ? (
          <div className="space-y-5">
            <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3">
              <div className="flex items-center gap-2.5 text-emerald-800">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span className="font-extrabold text-sm sm:text-base">{importResult.setName}</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="bg-white border border-emerald-200 rounded-xl p-2.5">
                  <div className="text-lg font-extrabold text-emerald-600">{importResult.addedCount}</div>
                  <div className="text-[11px] font-semibold text-slate-500">{t('packs.statsAdded')}</div>
                </div>
                <div className="bg-white border border-indigo-200 rounded-xl p-2.5">
                  <div className="text-lg font-extrabold text-indigo-600">{importResult.linkedCount}</div>
                  <div className="text-[11px] font-semibold text-slate-500">{t('packs.statsLinked')}</div>
                </div>
                <div className="bg-white border border-amber-200 rounded-xl p-2.5">
                  <div className="text-lg font-extrabold text-amber-600">{importResult.updatedMeaningCount}</div>
                  <div className="text-[11px] font-semibold text-slate-500">{t('packs.statsUpdated')}</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-100 transition"
              >
                {t('packs.cancel')}
              </button>
              <button
                type="button"
                onClick={handleOpenLibrary}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-md shadow-indigo-200 transition"
              >
                {t('packs.openInLibrary')}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="px-4 py-3 rounded-2xl bg-indigo-50/70 border border-indigo-100 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-2 font-semibold text-indigo-800">
                <Layers className="w-4 h-4 text-indigo-600" />
                <span>{t('packs.ownedProgress', { owned: coverage.ownedCount, total: coverage.total })}</span>
              </span>
              {coverage.ownedCount === coverage.total && coverage.total > 0 && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">
                  {t('packs.badgeOwned')}
                </span>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="quick-pack-set-name" className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                {t('packs.setNameLabel')}
              </label>
              <input
                id="quick-pack-set-name"
                type="text"
                value={setName}
                onChange={(e) => {
                  setSetName(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder={t('packs.setNamePlaceholder')}
                className={`w-full px-4 py-2.5 rounded-xl border text-sm font-semibold outline-none transition ${
                  errorMsg
                    ? 'border-rose-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 text-rose-700'
                    : 'border-slate-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-slate-800'
                }`}
              />
              {errorMsg && <p className="text-xs font-semibold text-rose-600">{errorMsg}</p>}
            </div>

            <div className="space-y-2">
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
              {previewWord && (
                <div className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex flex-wrap items-center gap-1.5">
                  <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">
                    {t('packs.meaningPreviewLabel')}
                  </span>
                  <span className="font-bold text-slate-800">{previewWord.english}</span>
                  <span className="text-slate-400">&rarr;</span>
                  <span className="font-semibold text-indigo-700">
                    {formatPackMeanings(previewWord, safeMeaningCount)}
                  </span>
                </div>
              )}
            </div>

            <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer hover:bg-slate-100 transition">
              <input
                type="checkbox"
                checked={updateExistingMeaning}
                onChange={(e) => setUpdateExistingMeaning(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-100"
              />
              <div className="space-y-0.5">
                <div className="text-xs sm:text-sm font-bold text-slate-800">{t('packs.updateExistingLabel')}</div>
                <div className="text-[11px] sm:text-xs text-slate-500 leading-snug">{t('packs.updateExistingHint')}</div>
              </div>
            </label>

            <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
              <button
                type="button"
                disabled={submitting}
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-100 transition disabled:opacity-50"
              >
                {t('packs.cancel')}
              </button>
              <button
                type="submit"
                disabled={submitting || totalWords === 0}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white text-sm font-extrabold shadow-lg shadow-indigo-200 transition inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FolderPlus className="w-4 h-4" />
                <span>{t('packs.addFullSetBtn', { count: totalWords })}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
