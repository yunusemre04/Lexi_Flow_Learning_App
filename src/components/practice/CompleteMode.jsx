import { RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function CompleteMode() {
  const { practice, t } = useApp();
  const { puzzleSlots, puzzleTiles, pickPuzzleLetter, removePuzzleLetter, clearPuzzleSlots, activeSession, feedback } = practice;
  const answered = !!feedback;

  return (
    <div className="space-y-6">
      <div className="text-center space-y-1">
        <span className="text-xs font-bold uppercase tracking-wider text-violet-600">{t('complete.eyebrow')}</span>
        <p className="text-sm text-slate-500">{t('complete.instruction')}</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 my-4">
        {puzzleSlots.map((tile, idx) => (
          <div
            key={idx}
            onClick={() => tile && !answered && removePuzzleLetter(idx)}
            className={`w-10 h-12 sm:w-12 sm:h-14 rounded-xl border-2 font-mono font-extrabold text-lg sm:text-xl flex items-center justify-center transition select-none ${
              tile
                ? 'letter-slot filled border-indigo-500 bg-indigo-50 text-indigo-700 shadow-sm cursor-pointer'
                : 'border-dashed border-slate-300 bg-white text-slate-400'
            }`}
          >
            {tile ? tile.char : ''}
          </div>
        ))}
      </div>

      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>{t('complete.availableLabel')}</span>
          <button onClick={clearPuzzleSlots} className="text-indigo-600 hover:underline flex items-center space-x-1 font-semibold">
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t('complete.reset')}</span>
          </button>
        </div>
        <div className="flex flex-wrap justify-center gap-2 p-3 bg-slate-50 rounded-2xl border border-slate-200 min-h-[70px] items-center">
          {puzzleTiles.map((tile) => {
            const disabled = tile.used || answered;
            return (
              <button
                key={tile.id}
                disabled={disabled}
                onClick={() => pickPuzzleLetter(tile)}
                className={`letter-chip w-10 h-10 sm:w-11 sm:h-11 rounded-xl font-mono font-bold text-base shadow-sm border transition flex items-center justify-center ${
                  disabled
                    ? 'opacity-25 bg-slate-200 border-slate-300 text-slate-400 cursor-not-allowed'
                    : 'bg-white border-slate-200 text-slate-800 hover:border-indigo-500 hover:text-indigo-600 hover:bg-indigo-50 active:scale-95'
                }`}
              >
                {tile.char}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
