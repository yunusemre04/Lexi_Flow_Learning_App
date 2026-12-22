import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Image,
  Layers,
  PackagePlus,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WORD_PACKS, computePackCoverage } from '../../data/wordPacks';
import LevelBadge from '../common/LevelBadge';
import QuickAddPackModal from './QuickAddPackModal';
import WordPackDetail from './WordPackDetail';

export default function WordPacksTab() {
  const { database, activePackId, openWordPack, audio, t } = useApp();
  const [quickAddPack, setQuickAddPack] = useState(null);

  const packSummaries = useMemo(
    () =>
      WORD_PACKS.map((pack) => ({
        pack,
        coverage: computePackCoverage(pack, database.words),
      })),
    [database.words]
  );

  const totals = useMemo(() => {
    let totalWords = 0;
    let totalOwned = 0;
    for (const item of packSummaries) {
      totalWords += item.coverage.total;
      totalOwned += item.coverage.ownedCount;
    }
    return { totalWords, totalOwned };
  }, [packSummaries]);

  if (activePackId) {
    return <WordPackDetail packId={activePackId} />;
  }

  return (
    <section className="space-y-6">
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
              <PackagePlus className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
                {t('packs.title')}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 leading-snug">
                {t('packs.subtitle')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-xs font-bold text-indigo-700">
              <Layers className="w-3.5 h-3.5" />
              <span>{t('packs.totalPacksPill', { count: WORD_PACKS.length })}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-50 border border-sky-200 text-xs font-bold text-sky-700">
              <PackagePlus className="w-3.5 h-3.5" />
              <span>{t('packs.totalWordsPill', { count: totals.totalWords })}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{t('packs.inLibraryPill', { count: totals.totalOwned })}</span>
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {packSummaries.map(({ pack, coverage }) => {
          const allOwned = coverage.total > 0 && coverage.ownedCount === coverage.total;
          const pct =
            coverage.total > 0
              ? Math.round((coverage.ownedCount / coverage.total) * 100)
              : 0;

          return (
            <div
              key={pack.id}
              role="button"
              tabIndex={0}
              onClick={() => openWordPack(pack.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openWordPack(pack.id);
                }
              }}
              className="relative p-5 rounded-2xl border-2 border-slate-200 hover:border-indigo-400 bg-white hover:shadow-md transition cursor-pointer group flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <LevelBadge level={pack.level} className="text-sm px-2.5 py-1" />
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 flex-shrink-0">
                    {t('packs.wordsCount', { count: coverage.total })}
                  </span>
                </div>

                <div>
                  <h2 className="font-extrabold text-slate-900 text-base leading-snug group-hover:text-indigo-600 transition">
                    {pack.title}
                  </h2>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {pack.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                    <Image className="w-3 h-3" />
                    <span>{t('packs.photosCount', { count: coverage.photoCount })}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-violet-50 text-violet-700 border border-violet-200">
                    <Sparkles className="w-3 h-3" />
                    <span>{t('packs.cardsCount', { count: coverage.cardCount })}</span>
                  </span>
                </div>
              </div>

              <div className="space-y-3 pt-3 border-t border-slate-100">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                    {allOwned ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{t('packs.allInLibrary')}</span>
                      </span>
                    ) : (
                      <span className="text-slate-600">
                        {t('packs.ownedProgress', {
                          owned: coverage.ownedCount,
                          total: coverage.total,
                        })}
                      </span>
                    )}
                    <span className={allOwned ? 'text-emerald-700 font-bold' : 'text-indigo-600 font-bold'}>
                      {pct}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        allOwned ? 'bg-emerald-500' : 'bg-indigo-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      audio.playClick();
                      setQuickAddPack(pack);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white text-xs font-bold shadow-sm transition cursor-pointer"
                  >
                    <Zap className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="truncate">{t('packs.quickAddBtn')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openWordPack(pack.id);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 text-slate-700 hover:text-indigo-700 text-xs font-bold transition cursor-pointer"
                  >
                    <span className="truncate">{t('packs.customizeBtn')}</span>
                    <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {quickAddPack && (
        <QuickAddPackModal
          pack={quickAddPack}
          onClose={() => setQuickAddPack(null)}
        />
      )}
    </section>
  );
}
