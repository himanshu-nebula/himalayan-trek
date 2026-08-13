import { Trek } from '@/features/treks/api/treks';
import { DifficultyBadge, DurationBadge } from './badges';

const formatINR = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(amount));

export function TrekQuickInfoBar({ trek }: { trek: Trek }) {
  const items = [
    { label: 'Duration', value: `${trek.duration_days} Day${trek.duration_days > 1 ? 's' : ''}` },
    { label: 'Difficulty', value: trek.difficulty_level },
    { label: 'Max Altitude', value: trek.max_altitude },
    { label: 'Base Camp', value: trek.base_camp },
    { label: 'Best Season', value: trek.best_season.join(', ') },
    { label: 'From', value: formatINR(trek.cost_inr) },
  ];

  return (
    <div className="sticky top-16 z-30 border-y border-border bg-card/95 backdrop-blur-md">
      <div className="container">
        <div className="flex items-center gap-6 overflow-x-auto py-3">
          {items.map((item, idx) => (
            <div key={item.label} className="flex items-center gap-6 whitespace-nowrap">
              {idx > 0 && <div className="h-8 w-px bg-border" />}
              <div>
                <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                  {item.label}
                </p>
                <p className="text-sm font-semibold text-foreground">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
