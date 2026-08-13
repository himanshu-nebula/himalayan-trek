'use client';

import { useState } from 'react';
import { TrekItineraryDay } from '@/features/treks/api/treks';
import { cn } from '@/utils/cn';

export function ItineraryAccordion({ itinerary }: { itinerary: TrekItineraryDay[] }) {
  const [openDay, setOpenDay] = useState<number>(0);

  return (
    <div className="space-y-3">
      {itinerary.map((day) => {
            const isOpen = openDay === day.day;
            return (
              <div
                key={day.day}
                className={cn(
                  'overflow-hidden rounded-xl border transition-all',
                  isOpen
                    ? 'border-primary/30 shadow-md'
                    : 'border-border hover:border-primary/20',
                )}
              >
                <button
                  onClick={() => setOpenDay(isOpen ? -1 : day.day)}
                  className="flex w-full items-center gap-4 p-5 text-left"
                >
                  <div
                    className={cn(
                      'flex size-12 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors',
                      isOpen
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-primary/10 text-primary',
                    )}
                  >
                    D{day.day}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold leading-snug">{day.title}</h3>
                    <div className="mt-1 flex flex-wrap gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                        </svg>
                        {day.distance}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 6l9 6 9-6M3 18l9-6 9 6" />
                        </svg>
                        {day.altitude}
                      </span>
                    </div>
                  </div>
                  <svg
                    className={cn(
                      'size-5 shrink-0 text-muted-foreground transition-transform',
                      isOpen && 'rotate-180',
                    )}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </button>
                <div
                  className={cn(
                    'grid transition-all duration-300',
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 pl-20 text-sm leading-relaxed text-muted-foreground">
                      {day.description}
                    </p>
                  </div>
                </div>
              </div>
            );
        })}
      </div>
  );
}
