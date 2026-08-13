import { cn } from '@/utils/cn';

const difficultyStyles: Record<string, string> = {
  Easy: 'bg-emerald-100 text-emerald-800 ring-emerald-600/20',
  Moderate: 'bg-amber-100 text-amber-800 ring-amber-600/20',
  Difficult: 'bg-red-100 text-red-800 ring-red-600/20',
};

export function DifficultyBadge({
  level,
  className,
}: {
  level: string;
  className?: string;
}) {
  const style = difficultyStyles[level] || difficultyStyles['Easy'];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset',
        style,
        className,
      )}
    >
      {level}
    </span>
  );
}

export function DurationBadge({
  days,
  className,
}: {
  days: number;
  className?: string;
}) {
  const label = days === 1 ? '1 Day' : `${days} Days`;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary ring-1 ring-inset ring-primary/20',
        className,
      )}
    >
      <svg
        className="size-3"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      {label}
    </span>
  );
}
