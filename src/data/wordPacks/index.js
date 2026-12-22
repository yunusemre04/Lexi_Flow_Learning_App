import { PACK_A1 } from './packA1';
import { PACK_A2 } from './packA2';
import { PACK_B1 } from './packB1';
import { PACK_B2 } from './packB2';
import { PACK_C1 } from './packC1';
import { PACK_C2 } from './packC2';
import verifiedImages from './verifiedImages.json';
import { buildWordCardSvgDataUri } from '../../lib/wordCardImage';

const GENERIC_PLACEHOLDER_FRAGMENT = 'unsplash.com/photo-1546410531-bb4caa6b424d';

export const WORD_PACKS = [PACK_A1, PACK_A2, PACK_B1, PACK_B2, PACK_C1, PACK_C2].sort(
  (a, b) => a.order - b.order
);

export function getWordPackById(packId) {
  return WORD_PACKS.find((pack) => pack.id === packId) || null;
}

export function clampMeaningCount(value) {
  return Math.min(3, Math.max(1, parseInt(value, 10) || 1));
}

export function formatPackMeanings(word, meaningCount) {
  const meanings = Array.isArray(word?.meanings) ? word.meanings : [];
  return meanings.slice(0, clampMeaningCount(meaningCount)).join(', ');
}

export function resolveWordImage(word) {
  const key = String(word?.english || '').trim().toLowerCase();
  const candidate = key && verifiedImages ? verifiedImages[key] : null;
  if (
    typeof candidate === 'string' &&
    candidate.startsWith('https://') &&
    !candidate.includes(GENERIC_PLACEHOLDER_FRAGMENT)
  ) {
    return { url: candidate, isPhoto: true };
  }
  return {
    url: buildWordCardSvgDataUri({
      english: word?.english || '',
      category: word?.category || 'concept',
      level: word?.word_level || 'A1',
    }),
    isPhoto: false,
  };
}

export function preparePackWordsForImport(words, meaningCount) {
  const safeCount = clampMeaningCount(meaningCount);
  const list = Array.isArray(words) ? words : [];
  return list.map((word) => ({
    english: word.english,
    turkish: formatPackMeanings(word, safeCount),
    word_level: word.word_level || 'A1',
    img_path: resolveWordImage(word).url,
    example1: word.example1 || null,
    example2: word.example2 || null,
    example3: word.example3 || null,
  }));
}

export function computePackCoverage(pack, libraryWords = []) {
  const packWords = Array.isArray(pack?.words) ? pack.words : [];
  const librarySet = new Set();
  for (const word of libraryWords || []) {
    const key = String(word?.english || '').trim().toLowerCase();
    if (key) librarySet.add(key);
  }

  const ownedSet = new Set();
  let photoCount = 0;
  let cardCount = 0;

  for (const word of packWords) {
    const key = String(word?.english || '').trim().toLowerCase();
    if (key && librarySet.has(key)) {
      ownedSet.add(key);
    }
    if (resolveWordImage(word).isPhoto) {
      photoCount += 1;
    } else {
      cardCount += 1;
    }
  }

  const total = packWords.length;
  const ownedCount = ownedSet.size;
  return {
    total,
    ownedCount,
    newCount: Math.max(0, total - ownedCount),
    ownedSet,
    photoCount,
    cardCount,
  };
}
