'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';
import { cn } from '@/utils/cn';

const difficultyOptions = [
  { value: 'all', label: 'All Levels' },
  { value: 'Easy', label: 'Easy' },
  { value: 'Moderate', label: 'Moderate' },
  { value: 'Difficult', label: 'Difficult' },
];

const durationOptions = [
  { value: 'all', label: 'All Durations' },
  { value: '1d', label: '1 Day' },
  { value: '2d', label: '2 Days' },
  { value: '3d+', label: '3-4 Days' },
  { value: 'multi', label: '5+ Days (Expeditions)' },
];

export function TrekFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentDifficulty = searchParams?.get('difficulty') || 'all';
  const currentDuration = searchParams?.get('duration') || 'all';

  const updateFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams?.toString() || '');
      if (value === 'all') {
        params.delete(key);
      } else {
        params.set(key, value);
      }
      const queryString = params.toString();
      router.push(queryString ? `/treks?${queryString}` : '/treks');
    },
    [router, searchParams],
  );

  const clearFilters = () => {
    router.push('/treks');
  };

  const hasFilters = currentDifficulty !== 'all' || currentDuration !== 'all';

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="font-serif text-lg font-semibold">Filters</h3>
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="text-xs font-medium text-primary hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Duration */}
      <div>
        <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Duration
        </h4>
        <div className="space-y-1.5">
          {durationOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => updateFilter('duration', opt.value)}
              className={cn(
                'flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                currentDuration === opt.value
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-muted',
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Difficulty */}
      <div>
        <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Difficulty Level
        </h4>
        <div className="space-y-1.5">
          {difficultyOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => updateFilter('difficulty', opt.value)}
              className={cn(
                'flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                currentDifficulty === opt.value
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-muted',
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
