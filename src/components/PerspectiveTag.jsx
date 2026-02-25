import { PERSPECTIVES } from '../data/scenarios';

const colorMap = {
  democracy: 'bg-democracy/20 text-democracy border-democracy/30',
  techno: 'bg-techno/20 text-techno border-techno/30',
  dark: 'bg-dark/20 text-dark border-dark/30',
};

export default function PerspectiveTag({ perspective, size = 'sm' }) {
  const p = PERSPECTIVES[perspective];
  if (!p) return null;

  const sizeClasses = size === 'lg' ? 'px-4 py-2 text-base' : 'px-3 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium ${colorMap[perspective]} ${sizeClasses}`}
    >
      <span>{p.emoji}</span>
      <span>{p.name}</span>
    </span>
  );
}
