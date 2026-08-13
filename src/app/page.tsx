import Link from 'next/link';
import { createClient } from '@/utils/supabase/server';
import { TrekCard } from '@/components/treks/trek-card';
import { DifficultyBadge, DurationBadge } from '@/components/treks/badges';
import { HomeAnimations } from '@/components/treks/home-animations';

const formatINR = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(amount));

export default async function HomePage() {
  const supabase = await createClient();

  const { data: featuredTrek } = await supabase
    .from('treks')
    .select('*')
    .eq('slug', 'valley-of-flowers')
    .eq('status', 'published')
    .maybeSingle();

  const { data: allTreks } = await supabase
    .from('treks')
    .select('*')
    .eq('status', 'published')
    .order('featured', { ascending: false })
    .order('duration_days', { ascending: true });

  const treks = allTreks || [];
  const featured = treks.filter((t) => t.featured);
  const displayTreks = featured.length > 0 ? featured : treks.slice(0, 3);

  return (
    <>
      <HomeAnimations />

      {/* Hero Section */}
      <section className="relative flex min-h-[90vh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero/valley-of-flowers-hero.jpg"
            alt="Valley of Flowers Himalayan meadow"
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 container">
          <div className="max-w-3xl">
            <div className="reveal-hero mb-4 flex items-center gap-3">
              <div className="h-px w-12 bg-accent-orange" />
              <span className="text-sm font-semibold uppercase tracking-widest text-accent-orange">
                Himalayan Treks | India
              </span>
            </div>
            <h1 className="reveal-hero font-serif text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              Walk Among<br />
              <span className="italic text-accent-orange-light">Flowers &amp; Peaks</span>
            </h1>
            <p className="reveal-hero mt-6 max-w-xl text-lg leading-relaxed text-white/85">
              Discover India&rsquo;s most breathtaking trails — from the
              flower-carpeted Valley of Flowers to snow-draped summits. Guided
              expeditions crafted for every level of adventurer.
            </p>
            <div className="reveal-hero mt-8 flex flex-wrap gap-4">
              <Link
                href="/treks"
                className="inline-flex items-center gap-2 rounded-full bg-accent-orange px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent-orange/30 transition-all hover:scale-105 hover:bg-accent-orange-dark"
              >
                Explore Treks
                <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link
                href="/treks/valley-of-flowers"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
              >
                Featured Trek
              </Link>
            </div>

            {/* Stats bar */}
            <div className="reveal-hero mt-12 flex gap-8">
              {[
                { value: '6+', label: 'Iconic Trails' },
                { value: '14,400ft', label: 'Max Altitude' },
                { value: '500+', label: 'Happy Trekkers' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-3xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs uppercase tracking-wider text-white/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Filter Chips */}
      <section className="border-b border-border bg-card">
        <div className="container py-6">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-sm font-medium text-muted-foreground">Find by duration:</span>
            {[
              { label: '1 Day Treks', href: '/treks?duration=1d' },
              { label: 'Weekend (2D)', href: '/treks?duration=2d' },
              { label: '3-4 Days', href: '/treks?duration=3d%2B' },
              { label: 'Expeditions (5D+)', href: '/treks?duration=multi' },
            ].map((chip) => (
              <Link
                key={chip.href}
                href={chip.href}
                className="rounded-full border border-border bg-background px-4 py-1.5 text-sm font-medium text-foreground transition-all hover:border-primary hover:bg-primary/5 hover:text-primary"
              >
                {chip.label}
              </Link>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
            <span className="text-sm font-medium text-muted-foreground">By difficulty:</span>
            {[
              { label: 'Easy', href: '/treks?difficulty=Easy' },
              { label: 'Moderate', href: '/treks?difficulty=Moderate' },
              { label: 'Difficult', href: '/treks?difficulty=Difficult' },
            ].map((chip) => (
              <Link
                key={chip.href}
                href={chip.href}
                className="rounded-full border border-border bg-background px-4 py-1.5 text-sm font-medium text-foreground transition-all hover:border-primary hover:bg-primary/5 hover:text-primary"
              >
                {chip.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Trek */}
      {featuredTrek && (
        <section className="py-20 lg:py-28">
          <div className="container">
            <div className="reveal-section mx-auto mb-12 max-w-2xl text-center">
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
                Trek of the Season
              </p>
              <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
                {featuredTrek.name}
              </h2>
            </div>

            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div className="reveal-section relative">
                <div className="overflow-hidden rounded-3xl shadow-2xl">
                  <img
                    src={featuredTrek.cover_image_url}
                    alt={featuredTrek.name}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 -right-5 rounded-2xl bg-primary px-6 py-4 text-primary-foreground shadow-xl">
                  <p className="text-xs uppercase tracking-wider opacity-80">Starting from</p>
                  <p className="text-2xl font-bold">{formatINR(featuredTrek.cost_inr)}</p>
                </div>
              </div>

              <div className="reveal-section">
                <div className="mb-4 flex flex-wrap gap-2">
                  <DifficultyBadge level={featuredTrek.difficulty_level} />
                  <DurationBadge days={featuredTrek.duration_days} />
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary ring-1 ring-inset ring-primary/20">
                    {featuredTrek.max_altitude}
                  </span>
                </div>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  {featuredTrek.short_description}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  {featuredTrek.highlights?.slice(0, 4).map((h: any, idx: number) => (
                    <div key={idx} className="flex items-start gap-3">
                      <svg className="mt-0.5 size-5 shrink-0 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <p className="text-sm font-semibold">{h.title}</p>
                        <p className="text-xs text-muted-foreground">{h.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Link
                  href={`/treks/${featuredTrek.slug}`}
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:scale-105 hover:bg-primary/90"
                >
                  View Full Details
                  <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Popular Treks Grid */}
      <section className="bg-muted/40 py-20 lg:py-28">
        <div className="container">
          <div className="reveal-section mb-12 flex items-end justify-between">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
                Popular Adventures
              </p>
              <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
                Choose Your Next Expedition
              </h2>
            </div>
            <Link
              href="/treks"
              className="hidden items-center gap-2 text-sm font-semibold text-primary hover:underline sm:inline-flex"
            >
              View All Treks
              <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>

          <div className="reveal-stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayTreks.map((trek) => (
              <div key={trek.slug} className="reveal-item">
                <TrekCard trek={trek} />
              </div>
            ))}
          </div>

          <div className="mt-10 text-center sm:hidden">
            <Link
              href="/treks"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground"
            >
              View All Treks
            </Link>
          </div>
        </div>
      </section>

      {/* Why Join Us Band */}
      <section className="relative overflow-hidden bg-forest-dark py-20 lg:py-28">
        <div className="absolute inset-0 opacity-10">
          <img src="/images/treks/gallery1.jpg" alt="" className="size-full object-cover" />
        </div>
        <div className="relative z-10 container">
          <div className="reveal-section mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent-orange-light">
              Why Trek With Us
            </p>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
              We Make the Himalayas Accessible
            </h2>
            <p className="mt-4 text-white/70">
              Every expedition is led by certified mountain guides with safety,
              sustainability, and authentic experience at its core.
            </p>
          </div>

          <div className="reveal-stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: 'M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z', title: 'Certified Guides', desc: 'Wilderness first-aid certified leaders with 100+ expeditions of experience' },
              { icon: 'M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z', title: 'Safety First', desc: 'Oxygen cylinders, pulse oximeters, and evacuation protocols on every trek' },
              { icon: 'M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z', title: 'All Inclusive', desc: 'Meals, permits, accommodation, and equipment handled — you just walk' },
              { icon: 'M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z', title: 'Eco-Conscious', desc: 'Leave No Trace principles, local crew employment, and minimal-impact camping' },
            ].map((item, idx) => (
              <div key={idx} className="reveal-item rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm">
                <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-accent-orange/20">
                  <svg className="size-7 text-accent-orange-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28">
        <div className="container">
          <div className="reveal-section mx-auto max-w-3xl overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-forest-dark px-8 py-14 text-center shadow-xl sm:px-16">
            <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">
              Ready for the Adventure of a Lifetime?
            </h2>
            <p className="mt-4 text-white/80">
              Browse our handpicked Himalayan treks and book your spot. Limited
              batches, small groups, unforgettable memories.
            </p>
            <Link
              href="/treks"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-primary shadow-lg transition-all hover:scale-105"
            >
              Browse All Treks
              <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}