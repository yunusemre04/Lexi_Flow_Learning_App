import { normalizeLevel } from './levels';

export const FOCUS_SET_ID = 'focus';

export function isFocusWord(word) {
  const wrong = word.wrong_count || 0;
  const total = wrong + (word.correct_count || 0);
  return total > 0 && wrong / total >= 0.3;
}

export function matchesSetSelection(word, setIds = []) {
  if (!setIds || setIds.length === 0) return true;
  if (setIds.includes(FOCUS_SET_ID) && isFocusWord(word)) return true;
  const numericIds = setIds.filter((id) => id !== FOCUS_SET_ID).map(Number);
  if (numericIds.length > 0 && (word.set_ids || []).some((id) => numericIds.includes(id))) {
    return true;
  }
  return false;
}

export function filterWords(words, { search = '', level = 'all', mastery = 'all', setId = 'all' }) {
  const q = search.trim().toLowerCase();
  const filtered = words.filter((w) => {
    if (q) {
      const haystack = [w.english, w.turkish, w.example1, w.example2, w.example3]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (level !== 'all' && normalizeLevel(w.word_level) !== level.toUpperCase()) return false;
    if (mastery !== 'all' && String(w.mastery_level || 0) !== String(mastery)) return false;
    if (setId === FOCUS_SET_ID) {
      if (!isFocusWord(w)) return false;
    } else if (setId !== 'all') {
      const ids = w.set_ids || [];
      if (!ids.includes(Number(setId))) return false;
    }
    return true;
  });

  if (setId === FOCUS_SET_ID) {
    return [...filtered].sort((a, b) => (b.wrong_count || 0) - (a.wrong_count || 0));
  }
  return filtered;
}

/** Union filter used by Practice / CSV / PDF: words in ANY of the given sets (combine), plus optional level/mastery narrowing. */
export function filterWordsBySelection(words, { setIds = [], level = 'all', mastery = 'all' }) {
  let pool = words;
  if (setIds && setIds.length > 0) {
    pool = pool.filter((w) => matchesSetSelection(w, setIds));
  }
  if (level && level !== 'all') {
    pool = pool.filter((w) => normalizeLevel(w.word_level) === level.toUpperCase());
  }
  if (mastery && mastery !== 'all') {
    pool = pool.filter((w) => String(w.mastery_level || 0) === String(mastery));
  }
  return pool;
}
