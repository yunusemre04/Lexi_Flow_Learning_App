export const CEFR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export const LEVEL_OUTLINE_CLASSES = {
  A1: 'bg-sky-100 text-sky-800 border-sky-300',
  A2: 'bg-teal-100 text-teal-800 border-teal-300',
  B1: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  B2: 'bg-amber-100 text-amber-800 border-amber-300',
  C1: 'bg-rose-100 text-rose-800 border-rose-300',
  C2: 'bg-purple-100 text-purple-800 border-purple-300',
};

export const LEVEL_SOLID_CLASSES = {
  A1: 'bg-sky-500 text-white',
  A2: 'bg-teal-500 text-white',
  B1: 'bg-emerald-600 text-white',
  B2: 'bg-amber-500 text-white',
  C1: 'bg-rose-500 text-white',
  C2: 'bg-purple-600 text-white',
};

export function normalizeLevel(level) {
  const lvl = (level || 'A1').toUpperCase();
  return CEFR_LEVELS.includes(lvl) ? lvl : 'A1';
}

export function levelOutlineClass(level) {
  return LEVEL_OUTLINE_CLASSES[normalizeLevel(level)] || LEVEL_OUTLINE_CLASSES.A1;
}

export function levelSolidClass(level) {
  return LEVEL_SOLID_CLASSES[normalizeLevel(level)] || LEVEL_SOLID_CLASSES.A1;
}

export const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600&auto=format&fit=crop&q=80';

export function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function getMasteryLabel(level) {
  if (level === 3) return { label: 'Mastered', badgeClass: 'bg-emerald-100 text-emerald-700' };
  if (level === 2) return { label: 'Familiar', badgeClass: 'bg-indigo-100 text-indigo-700' };
  if (level === 1) return { label: 'Learning', badgeClass: 'bg-amber-100 text-amber-700' };
  return { label: 'New', badgeClass: 'bg-slate-100 text-slate-600' };
}

export function getMasteryBadgeSolidClass(level) {
  if (level === 3) return 'bg-emerald-600';
  if (level === 2) return 'bg-indigo-600';
  if (level === 1) return 'bg-amber-500';
  return 'bg-slate-600';
}
