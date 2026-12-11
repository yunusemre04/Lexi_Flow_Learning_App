import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FALLBACK_IMAGE } from '../../lib/levels';
import SetSelector from '../common/SetSelector';
import Dropdown from '../common/Dropdown';

const EMPTY_FORM = { english: '', turkish: '', word_level: 'A1', img_path: '', example1: '', example2: '', example3: '', set_ids: [] };

export default function WordModal() {
  const { wordModal, closeWordModal, database, showToast, t } = useApp();

  function toggleSet(setId) {
    setForm((f) => {
      const has = f.set_ids.includes(setId);
      return { ...f, set_ids: has ? f.set_ids.filter((id) => id !== setId) : [...f.set_ids, setId] };
    });
  }
  const [form, setForm] = useState(EMPTY_FORM);
  const isEdit = !!wordModal.editingId;

  useEffect(() => {
    if (!wordModal.open) return;
    if (wordModal.editingId) {
      const existing = database.words.find((w) => w.id === wordModal.editingId);
      if (existing) {
        setForm({
          english: existing.english,
          turkish: existing.turkish,
          word_level: (existing.word_level || 'A1').toUpperCase(),
          img_path: existing.img_path || '',
          example1: existing.example1 || '',
          example2: existing.example2 || '',
          example3: existing.example3 || '',
          set_ids: existing.set_ids || [],
        });
      }
    } else {
      setForm({ ...EMPTY_FORM, set_ids: wordModal.defaultSetId ? [wordModal.defaultSetId] : [] });
    }
  }, [wordModal.open, wordModal.editingId, wordModal.defaultSetId, database.words]);

  if (!wordModal.open) return null;

  function insertBlank(num) {
    const key = `example${num}`;
    setForm((f) => ({ ...f, [key]: (f[key] ? f[key] + ' ' : '') + '_____ ' }));
  }

  function suggestRandomImage() {
    setForm((f) => ({ ...f, img_path: FALLBACK_IMAGE }));
    showToast(t('toast.samplePhotoAttached'), 'info');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const english = form.english.trim();
    const turkish = form.turkish.trim();
    if (!english || !turkish) {
      showToast(t('wordModal.requiredError'), 'error');
      return;
    }
    const payload = {
      english,
      turkish,
      word_level: form.word_level,
      img_path: form.img_path.trim() || FALLBACK_IMAGE,
      example1: form.example1.trim() || null,
      example2: form.example2.trim() || null,
      example3: form.example3.trim() || null,
      set_ids: form.set_ids,
    };

    if (isEdit) {
      await database.editWord(wordModal.editingId, payload);
      showToast(t('toast.wordUpdated', { word: english, level: form.word_level }), 'success');
    } else {
      await database.addWord(payload);
      showToast(t('toast.wordAdded', { word: english, level: form.word_level }), 'success');
    }
    closeWordModal();
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 no-print">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5 max-h-[92vh] overflow-y-auto custom-scrollbar">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-extrabold text-slate-800">{isEdit ? t('wordModal.editTitle') : t('wordModal.addTitle')}</h3>
          <button onClick={closeWordModal} className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">{t('wordModal.englishLabel')}</label>
              <input
                type="text"
                required
                placeholder={t('wordModal.englishPlaceholder')}
                value={form.english}
                onChange={(e) => setForm((f) => ({ ...f, english: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">{t('wordModal.levelLabel')}</label>
              <Dropdown
                buttonClassName="font-bold"
                value={form.word_level}
                onChange={(val) => setForm((f) => ({ ...f, word_level: val }))}
                options={[
                  { value: 'A1', label: 'A1' },
                  { value: 'A2', label: 'A2' },
                  { value: 'B1', label: 'B1' },
                  { value: 'B2', label: 'B2' },
                  { value: 'C1', label: 'C1' },
                  { value: 'C2', label: 'C2' },
                ]}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">{t('wordModal.turkishLabel')}</label>
            <input
              type="text"
              required
              placeholder={t('wordModal.turkishPlaceholder')}
              value={form.turkish}
              onChange={(e) => setForm((f) => ({ ...f, turkish: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm outline-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">{t('wordModal.photoLabel')}</label>
              <button type="button" onClick={suggestRandomImage} className="text-xs text-indigo-600 font-semibold hover:underline">
                {t('wordModal.samplePhoto')}
              </button>
            </div>
            <input
              type="url"
              placeholder="https://images.unsplash.com/..."
              value={form.img_path}
              onChange={(e) => setForm((f) => ({ ...f, img_path: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm outline-none"
            />
          </div>

          <SetSelector
            sets={database.sets}
            selectedIds={form.set_ids}
            onToggle={toggleSet}
            label={t('wordModal.setsLabel')}
            hint={database.sets.length === 0 ? t('wordModal.noSets') : t('wordModal.setsNote')}
          />

          <div className="space-y-3 pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">{t('wordModal.examplesLabel')}</label>
              <span className="text-[11px] text-slate-400 font-medium">{t('wordModal.examplesNote')}</span>
            </div>

            {[1, 2, 3].map((num) => (
              <div key={num}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-slate-500">
                    {t('wordModal.example')} {num}
                    {num > 1 ? t('wordModal.optional') : ''}
                  </span>
                  <button type="button" onClick={() => insertBlank(num)} className="text-[11px] text-indigo-600 hover:underline font-medium">
                    {t('wordModal.insertBlank')}
                  </button>
                </div>
                <input
                  type="text"
                  value={form[`example${num}`]}
                  onChange={(e) => setForm((f) => ({ ...f, [`example${num}`]: e.target.value }))}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm outline-none"
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-100">
            <button type="button" onClick={closeWordModal} className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-100 transition">
              {t('wordModal.cancel')}
            </button>
            <button type="submit" className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition">
              {t('wordModal.save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
