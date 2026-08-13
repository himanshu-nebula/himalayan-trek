import { TrekSummary } from '@/features/treks/api/treks';
import { TrekCard } from '@/components/treks/trek-card';

export function TreksList({ treks }: { treks: TrekSummary[] }) {
  if (treks.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border py-20 text-center">
        <svg
          className="mx-auto mb-4 size-12 text-muted-foreground/40"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z"
          />
        </svg>
        <h3 className="text-lg font-semibold">No treks found</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Try adjusting your filters to see more results.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {treks.map((trek) => (
        <TrekCard key={trek.slug} trek={trek} />
      ))}
    </div>
  );
}
