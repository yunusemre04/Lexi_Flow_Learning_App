import { ArrowLeft, ChevronLeft, ChevronRight, Pencil, Play, Quote, Trash2, Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import LevelBadge from '../common/LevelBadge';
import {
  FALLBACK_IMAGE,
  escapeRegExp,
  getMasteryBadgeSolidClass,
  levelSolidClass,
  normalizeLevel,
} from '../../lib/levels';

function highlightWord(sentence, word) {
  const regex = new RegExp(`(${escapeRegExp(word)})`, 'gi');
  const parts = sentence.split(regex);
  return parts.map((part, i) =>
    regex.test(part) && part.toLowerCase() === word.toLowerCase() ? (
      <span key={i} className="bg-indigo-100 text-indigo-800 font-bold px-1.5 py-0.5 rounded-md">
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export default function WordDetail({ wordId }) {
  const { database, catalogWordIds, openWordDetail, closeWordDetail, openEditWordModal, openDeleteModal, practiceSpecificWord, openSetWords, audio, t } = useApp();

  const word = database.words.find((w) => w.id === wordId);

  if (!word) {
    return (
      <section className="space-y-6">
        <p className="text-sm text-slate-500">{t('detail.notFound')}</p>
        <button onClick={closeWordDetail} className="text-sm font-bold text-indigo-600">
          {t('detail.back')}
        </button>
      </section>
    );
  }

  const idx = catalogWordIds.indexOf(word.id);
  const total = catalogWordIds.length || 1;
  const masteryLvl = word.mastery_level || 0;
  const total_attempts = (word.correct_count || 0) + (word.wrong_count || 0);
  const acc = total_attempts > 0 ? Math.round(((word.correct_count || 0) / total_attempts) * 100) : 0;
  const examples = [word.example1, word.example2, word.example3].filter((ex) => ex && ex.trim().length > 0);

  const masteryText =
    masteryLvl === 3
      ? t('detail.masteryMastered')
      : masteryLvl === 2
      ? t('detail.masteryFamiliar')
      : masteryLvl === 1
      ? t('detail.masteryLearning')
      : t('detail.masteryNew');

  function navigate(direction) {
    if (catalogWordIds.length <= 1) return;
    let currentIndex = idx === -1 ? 0 : idx;
    const nextIndex = (currentIndex + direction + catalogWordIds.length) % catalogWordIds.length;
    openWordDetail(catalogWordIds[nextIndex]);
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <button
          onClick={closeWordDetail}
          className="inline-flex items-center space-x-2 text-sm font-bold text-slate-700 hover:text-indigo-600 transition px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-indigo-50 border border-slate-200/80"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('detail.back')}</span>
        </button>

        <div className="flex items-center space-x-2 self-end sm:self-auto">
          <span className="text-xs font-mono font-bold text-slate-500 mr-1">
            {t('detail.wordOf', { current: idx >= 0 ? idx + 1 : 1, total })}
          </span>
          <button onClick={() => navigate(-1)} className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition" title={t('detail.back')}>
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button onClick={() => navigate(1)} className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 relative bg-slate-900 min-h-[280px] sm:min-h-[380px] flex items-center justify-center overflow-hidden group">
            <img
              src={word.img_path || FALLBACK_IMAGE}
              alt="Word Illustration"
              className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
              onError={(e) => { e.currentTarget.src = FALLBACK_IMAGE; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />

            <div className="absolute top-4 left-4 flex items-center space-x-2">
              <span className={`px-3 py-1 rounded-full text-xs font-mono font-extrabold shadow-md ${levelSolidClass(word.word_level)}`}>
                {normalizeLevel(word.word_level)} {t('detail.levelSuffix')}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-bold text-white shadow-md ${getMasteryBadgeSolidClass(masteryLvl)}`}>
                {masteryText}
              </span>
            </div>

            <div className="absolute bottom-5 left-6 right-6 text-white">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-300">{t('detail.turkishMeaning')}</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight drop-shadow-md">{word.turkish}</h2>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">{t('detail.englishWord')}</span>
                  <div className="flex items-center space-x-3 mt-1">
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">{word.english}</h1>
                    <button
                      onClick={() => audio.speak(word.english)}
                      className="p-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-600 transition shadow-sm"
                      title={t('feedback.listenAgain')}
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                    <LevelBadge level={word.word_level} />
                  </div>
                  {word.set_ids && word.set_ids.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 mt-2">
                      {word.set_ids.map((id) => {
                        const s = database.sets.find((set) => set.id === id);
                        if (!s) return null;
                        return (
                          <button
                            key={id}
                            onClick={() => openSetWords(id)}
                            className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-50 text-indigo-600 border border-indigo-100 hover:bg-indigo-100 transition"
                          >
                            {s.name}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <button onClick={() => openEditWordModal(word.id)} className="px-3.5 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold text-xs rounded-xl flex items-center space-x-1.5 transition">
                    <Pencil className="w-3.5 h-3.5" />
                    <span>{t('detail.edit')}</span>
                  </button>
                  <button onClick={() => openDeleteModal(word.id, word.english)} className="px-3.5 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 font-semibold text-xs rounded-xl flex items-center space-x-1.5 transition">
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t('detail.delete')}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 my-5">
                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3 text-center">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">{t('detail.correct')}</span>
                  <span className="text-xl font-extrabold text-emerald-600">{word.correct_count || 0}</span>
                </div>
                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3 text-center">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">{t('detail.mistakes')}</span>
                  <span className="text-xl font-extrabold text-rose-500">{word.wrong_count || 0}</span>
                </div>
                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3 text-center">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">{t('detail.accuracy')}</span>
                  <span className="text-xl font-extrabold text-indigo-600">{acc}%</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center space-x-2">
                  <Quote className="w-4 h-4 text-indigo-500" />
                  <span>{t('detail.examplesHeading')}</span>
                </h3>
                <span className="text-xs font-semibold text-slate-400">{examples.length} of 3</span>
              </div>

              <div className="space-y-2.5">
                {examples.length === 0 ? (
                  <div className="p-4 rounded-2xl bg-slate-50 border border-dashed border-slate-200 text-center">
                    <p className="text-xs text-slate-500">{t('detail.noExamples')}</p>
                    <button onClick={() => openEditWordModal(word.id)} className="mt-2 text-xs font-bold text-indigo-600 hover:underline">
                      {t('detail.addExamples')}
                    </button>
                  </div>
                ) : (
                  examples.map((ex, idx2) => (
                    <div key={idx2} className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-start space-x-3 text-sm text-slate-700 leading-relaxed">
                      <span className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-700 text-xs font-extrabold flex items-center justify-center flex-shrink-0 mt-0.5">
                        {idx2 + 1}
                      </span>
                      <div className="flex-1">{highlightWord(ex, word.english)}</div>
                      <button onClick={() => audio.speak(ex)} className="p-1 text-slate-400 hover:text-indigo-600 transition" title={t('feedback.listenAgain')}>
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="text-xs text-slate-400">
                {t('detail.lastPracticed')} <span className="font-medium text-slate-600">{word.last_practiced || t('detail.never')}</span>
              </div>
              <button
                onClick={() => practiceSpecificWord(word)}
                className="w-full sm:w-auto px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-md shadow-indigo-200 flex items-center justify-center space-x-2 transition"
              >
                <Play className="w-4 h-4" />
                <span>{t('detail.practiceNow')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
