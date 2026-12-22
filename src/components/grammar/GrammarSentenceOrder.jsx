import { ArrowRight, RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function GrammarSentenceOrder() {
  const { grammar, t } = useApp();
  const {
    currentQuestion,
    feedback,
    orderTiles,
    orderSlots,
    pickOrderTile,
    removeOrderSlot,
    clearOrderSlots,
    submitSentenceOrder,
  } = grammar;

  if (!currentQuestion) return null;

  const answered = Boolean(feedback);
  const tiles = orderTiles || [];
  const slots = orderSlots || [];
  const filledCount = slots.filter(Boolean).length;
  const allFilled = slots.length > 0 && filledCount === slots.length;

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <p className="text-base sm:text-lg font-bold text-slate-800 leading-snug">{currentQuestion.prompt}</p>
        <p className="text-xs sm:text-sm text-slate-500">{t('grammar.tapWordsHint')}</p>
      </div>

      <div className="min-h-[86px] p-4 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 flex flex-wrap items-center justify-center gap-2">
        {slots.map((tile, idx) =>
          tile ? (
            <button
              key={`slot-${idx}-${tile.id}`}
              type="button"
              disabled={answered}
              onClick={() => !answered && removeOrderSlot(idx)}
              className="grammar-word-chip letter-slot filled px-3.5 py-2 rounded-xl border-2 font-semibold text-sm sm:text-base shadow-sm transition select-none cursor-pointer disabled:cursor-default"
            >
              {tile.text}
            </button>
          ) : (
            <div
              key={`empty-${idx}`}
              className="min-w-[3.25rem] h-10 px-3 rounded-xl border-2 border-dashed border-slate-300 bg-white flex items-center justify-center text-slate-400 text-xs font-mono select-none"
              aria-hidden="true"
            >
              {idx + 1}
            </div>
          )
        )}

        {currentQuestion.punctuation && (
          <span className="inline-flex items-center justify-center min-w-[2.25rem] h-10 px-2.5 rounded-xl border-2 border-slate-200 bg-slate-100 text-slate-700 font-mono font-extrabold text-lg select-none">
            {currentQuestion.punctuation}
          </span>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap justify-center gap-2 p-4 bg-slate-50 rounded-2xl border border-slate-200 min-h-[76px] items-center">
          {tiles.map((tile) => {
            const disabled = tile.used || answered;
            return (
              <button
                key={tile.id}
                type="button"
                disabled={disabled}
                onClick={() => pickOrderTile(tile)}
                className={`grammar-word-chip px-3.5 py-2 rounded-xl font-semibold text-sm sm:text-base shadow-sm border-2 transition flex items-center justify-center ${
                  disabled
                    ? 'opacity-25 bg-slate-200 border-slate-300 text-slate-400 cursor-not-allowed'
                    : 'bg-white border-slate-200 text-slate-800 hover:border-indigo-500 hover:text-indigo-600 hover:bg-indigo-50'
                }`}
              >
                {tile.text}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            disabled={answered || filledCount === 0}
            onClick={clearOrderSlots}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-45 disabled:cursor-not-allowed transition inline-flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t('grammar.clearOrder')}</span>
          </button>

          <button
            type="button"
            disabled={answered || !allFilled}
            onClick={() => submitSentenceOrder()}
            className="px-5 sm:px-7 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition inline-flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>{t('grammar.checkAnswer')}</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
