import { levelOutlineClass, normalizeLevel } from '../../lib/levels';

export default function LevelBadge({ level, className = '' }) {
  return (
    <span className={`px-2 py-0.5 rounded-md font-mono font-bold text-xs border ${levelOutlineClass(level)} ${className}`}>
      {normalizeLevel(level)}
    </span>
  );
}
