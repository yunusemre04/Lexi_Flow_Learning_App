import { matchesSetSelection } from './filterWords';
import { normalizeLevel } from './levels';

const LEVEL_ORDER = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 };

export function getFilteredPdfWords(words, { levelFilter = 'all', sortOrder = 'level_asc', setIds = [] } = {}) {
  let filtered = words.filter((w) => levelFilter === 'all' || normalizeLevel(w.word_level) === levelFilter.toUpperCase());

  if (setIds && setIds.length > 0) {
    filtered = filtered.filter((w) => matchesSetSelection(w, setIds));
  }

  filtered = [...filtered];
  if (sortOrder === 'alpha_asc') {
    filtered.sort((a, b) => a.english.localeCompare(b.english));
  } else if (sortOrder === 'alpha_desc') {
    filtered.sort((a, b) => b.english.localeCompare(a.english));
  } else if (sortOrder === 'turkish_asc') {
    filtered.sort((a, b) => a.turkish.localeCompare(b.turkish));
  } else {
    filtered.sort((a, b) => {
      const la = LEVEL_ORDER[normalizeLevel(a.word_level)] || 7;
      const lb = LEVEL_ORDER[normalizeLevel(b.word_level)] || 7;
      if (la !== lb) return la - lb;
      return a.english.localeCompare(b.english);
    });
  }
  return filtered;
}
