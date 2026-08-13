import { notFound } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/server';
import { DifficultyBadge, DurationBadge } from '@/components/treks/badges';
import { TrekQuickInfoBar } from '@/components/treks/trek-quick-info-bar';
import {
  TrekHighlights,
  TrekWhyJoin,
  TrekAboutSection,
} from '@/components/treks/trek-sections';
import { ItineraryAccordion } from '@/components/treks/itinerary-accordion';
import {
  TrekGallery,
  TrekFitness,
  TrekWhatToCarry,
} from '@/components/treks/trek-info-sections';
import { TrekCard } from '@/components/treks/trek-card';
import { TrekDetailAnimations } from '@/components/treks/trek-detail-animations';

const formatINR = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(amount));

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: trek } = await supabase
    .from('treks')
    .select('name, short_description')
    .eq('slug', slug)
    .maybeSingle();

  if (!trek) {
    return { title: 'Trek Not Found' };
  }

  return {
    title: `${trek.name} | Himalayan Treks India`,
    description: trek.short_description,
  };
}

export default async function TrekDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: trek } = await supabase
    .from('treks')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();

  if (!trek) {
    notFound();
  }

  const { data: related } = await supabase
    .from('treks')
    .select(
      'slug, name, region, state, duration_days, difficulty_level, max_altitude, cover_image_url, short_description, cost_inr, best_season, featured',
    )
    .eq('status', 'published')
    .neq('slug', slug)
    .order('featured', { ascending: false })
    .limit(3);

  return (
    <>
      <TrekDetailAnimations />

      {/* Hero Image */}
      <section className="relative h-[55vh] min-h-[400px] w-full overflow-hidden">
        <img
          src={trek.cover_image_url}
          alt={trek.name}
          className="size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/30" />

        {/* Breadcrumb */}
        <div className="absolute left-0 top-20 z-10 w-full">
          <div className="container">
            <nav className="flex items-center gap-2 text-sm text-white/70">
              <Link href="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <Link href="/treks" className="hover:text-white">Treks</Link>
              <span>/</span>
              <span className="text-white">{trek.name}</span>
            </nav>
          </div>
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 z-10 w-full pb-8">
          <div className="container">
            <p className="reveal-detail mb-2 text-sm font-semibold uppercase tracking-widest text-accent-orange-light">
              {trek.region}, {trek.state}
            </p>
            <h1 className="reveal-detail font-serif text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              {trek.name}
            </h1>
            <div className="reveal-detail mt-4 flex flex-wrap gap-2">
              <DifficultyBadge level={trek.difficulty_level} />
              <DurationBadge days={trek.duration_days} />
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold text-white ring-1 ring-inset ring-white/30 backdrop-blur-sm">
                <svg className="size-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
                </svg>
                {trek.max_altitude}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold text-white ring-1 ring-inset ring-white/30 backdrop-blur-sm">
                {trek.best_season.join(' / ')}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Quick Info Bar */}
      <TrekQuickInfoBar trek={trek} />

      {/* Main Content + Sidebar */}
      <section className="py-12 lg:py-16">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-[1fr_340px]">
            {/* Main Column */}
            <div className="space-y-16">
              <TrekAboutSection description={trek.description} />

              {trek.highlights && trek.highlights.length > 0 && (
                <TrekHighlights highlights={trek.highlights} />
              )}

              {trek.itinerary && trek.itinerary.length > 0 && (
                <div>
                  <h2 className="reveal-section mb-2 font-serif text-2xl font-bold sm:text-3xl">
                    Day-by-Day Itinerary
                  </h2>
                  <p className="reveal-section mb-6 text-muted-foreground">
                    A detailed breakdown of each day on the {trek.name}.
                  </p>
                  <ItineraryAccordion itinerary={trek.itinerary} />
                </div>
              )}

              {trek.why_join && trek.why_join.length > 0 && (
                <TrekWhyJoin reasons={trek.why_join} />
              )}

              {trek.gallery_urls && trek.gallery_urls.length > 0 && (
                <TrekGallery images={trek.gallery_urls} name={trek.name} />
              )}

              <TrekFitness fitnessText={trek.fitness_required} />

              {trek.what_to_carry && trek.what_to_carry.length > 0 && (
                <TrekWhatToCarry items={trek.what_to_carry} />
              )}
            </div>

            {/* Sidebar — Booking Card */}
            <aside className="lg:sticky lg:top-32 lg:h-fit">
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
                <div className="bg-primary p-6 text-center text-primary-foreground">
                  <p className="text-xs uppercase tracking-wider opacity-80">Starting from</p>
                  <p className="mt-1 text-3xl font-bold">{formatINR(trek.cost_inr)}</p>
                  <p className="text-xs opacity-80">per person, all inclusive</p>
                </div>
                <div className="space-y-4 p-6">
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between border-b border-border pb-3">
                      <span className="text-muted-foreground">Duration</span>
                      <span className="font-semibold">{trek.duration_days} Days</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-border pb-3">
                      <span className="text-muted-foreground">Difficulty</span>
                      <span className="font-semibold">{trek.difficulty_level}</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-border pb-3">
                      <span className="text-muted-foreground">Max Altitude</span>
                      <span className="font-semibold">{trek.max_altitude}</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-border pb-3">
                      <span className="text-muted-foreground">Base Camp</span>
                      <span className="font-semibold">{trek.base_camp}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Group Size</span>
                      <span className="font-semibold">Max 12</span>
                    </div>
                  </div>

                  <button className="w-full rounded-full bg-accent-orange py-3.5 text-sm font-bold text-white shadow-lg shadow-accent-orange/30 transition-all hover:scale-[1.02] hover:bg-accent-orange-dark">
                    Book This Trek
                  </button>
                  <button className="w-full rounded-full border border-border py-3.5 text-sm font-bold text-foreground transition-all hover:bg-muted">
                    Request a Callback
                  </button>

                  <div className="rounded-xl bg-muted/50 p-4 text-center">
                    <p className="text-xs font-medium text-muted-foreground">
                      Need help choosing?
                    </p>
                    <p className="mt-1 text-sm font-semibold">+91 98765 43210</p>
                  </div>
                </div>
              </div>

              {/* What's included */}
              <div className="mt-6 rounded-2xl border border-border bg-card p-6">
                <h3 className="mb-4 font-serif text-lg font-semibold">What&rsquo;s Included</h3>
                <ul className="space-y-2.5 text-sm">
                  {[
                    'All meals during the trek',
                    'Tented accommodation',
                    'Certified trek guide',
                    'First aid & oxygen support',
                    'Forest permits & entry fees',
                    'Transport from base city',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <svg className="mt-0.5 size-4 shrink-0 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Treks */}
      {related && related.length > 0 && (
        <section className="border-t border-border bg-muted/30 py-16 lg:py-20">
          <div className="container">
            <h2 className="reveal-section mb-8 font-serif text-2xl font-bold sm:text-3xl">
              You Might Also Like
            </h2>
            <div className="reveal-stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((t) => (
                <div key={t.slug} className="reveal-item">
                  <TrekCard trek={t} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
