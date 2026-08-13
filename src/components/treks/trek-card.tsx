import Link from 'next/link';
import { Trek, TrekSummary } from '@/features/treks/api/treks';
import { DifficultyBadge, DurationBadge } from './badges';

const formatINR = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(amount));

export function TrekCard({
  trek,
}: {
  trek: TrekSummary | Trek;
}) {
  return (
    <Link
      href={`/treks/${trek.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-primary/30"
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={trek.cover_image_url}
          alt={trek.name}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex gap-2">
          <DifficultyBadge level={trek.difficulty_level} />
          <DurationBadge days={trek.duration_days} />
        </div>
        <div className="absolute bottom-3 left-4 right-4">
          <p className="text-xs font-medium uppercase tracking-wider text-white/80">
            {trek.region} | {trek.state}
          </p>
          <h3 className="text-lg font-bold leading-tight text-white">
            {trek.name}
          </h3>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {trek.short_description}
        </p>

        {/* Quick info */}
        <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <svg className="size-3.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
            </svg>
            {trek.max_altitude}
          </span>
          <span className="flex items-center gap-1">
            <svg className="size-3.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
          {'base_camp' in trek ? trek.base_camp : trek.state}
          </span>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
          <div>
            <span className="text-xs text-muted-foreground">From</span>
            <p className="text-lg font-bold text-primary">
              {formatINR(trek.cost_inr)}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors group-hover:text-primary/80">
            View Trek
            <svg className="size-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
