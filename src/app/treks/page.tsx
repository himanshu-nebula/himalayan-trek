import { Suspense } from 'react';
import { createClient } from '@/utils/supabase/server';
import { TreksList } from '@/features/treks/components/treks-list';
import { TrekFilters } from '@/features/treks/components/trek-filters';

export default async function TreksPage({
  searchParams,
}: {
  searchParams: Promise<{ difficulty?: string; duration?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();

  let query = supabase
    .from('treks')
    .select(
      'slug, name, region, state, duration_days, difficulty_level, max_altitude, cover_image_url, short_description, cost_inr, best_season, featured',
    )
    .eq('status', 'published')
    .order('featured', { ascending: false })
    .order('duration_days', { ascending: true });

  if (params.difficulty && params.difficulty !== 'all') {
    query = query.eq('difficulty_level', params.difficulty);
  }

  if (params.duration && params.duration !== 'all') {
    switch (params.duration) {
      case '1d':
        query = query.eq('duration_days', 1);
        break;
      case '2d':
        query = query.eq('duration_days', 2);
        break;
      case '3d+':
        query = query.gte('duration_days', 3).lt('duration_days', 5);
        break;
      case 'multi':
        query = query.gte('duration_days', 5);
        break;
    }
  }

  const { data: treks } = await query;

  return (
    <>
      {/* Page header */}
      <section className="relative overflow-hidden border-b border-border bg-forest-dark py-16 lg:py-20">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/treks/gallery2.jpg"
            alt=""
            className="size-full object-cover"
          />
        </div>
        <div className="relative z-10 container text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent-orange-light">
            Himalayan Expeditions
          </p>
          <h1 className="font-serif text-4xl font-bold text-white sm:text-5xl">
            All Treks
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-white/70">
            Browse our curated collection of guided Himalayan treks across India.
            Filter by duration and difficulty to find your perfect adventure.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-10 lg:py-14">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
            {/* Sidebar */}
            <aside className="lg:sticky lg:top-20 lg:h-fit">
              <div className="rounded-2xl border border-border bg-card p-6">
                <Suspense fallback={<div className="h-40" />}>
                  <TrekFilters />
                </Suspense>
              </div>
            </aside>

            {/* Trek list */}
            <div>
              <p className="mb-6 text-sm text-muted-foreground">
                {treks?.length || 0} trek{(treks?.length || 0) !== 1 ? 's' : ''} found
              </p>
              <TreksList treks={treks || []} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
