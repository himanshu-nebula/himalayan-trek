import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[50vh] items-center justify-center overflow-hidden bg-forest-dark">
        <div className="absolute inset-0 opacity-30">
          <img
            src="/images/treks/gallery3.jpg"
            alt=""
            className="size-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark to-transparent" />
        <div className="relative z-10 container text-center">
          <p className="reveal-section mb-3 text-sm font-semibold uppercase tracking-widest text-accent-orange-light">
            Our Story
          </p>
          <h1 className="reveal-section font-serif text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            We Make the Himalayas Accessible
          </h1>
          <p className="reveal-section mx-auto mt-6 max-w-2xl text-lg text-white/70">
            For over a decade, we&rsquo;ve guided thousands of adventurers through India&rsquo;s
            most spectacular mountain trails — safely, responsibly, and with deep respect
            for the landscape.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="reveal-section">
              <img
                src="/images/treks/gallery1.jpg"
                alt="Himalayan landscape"
                className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl"
              />
            </div>
            <div className="reveal-section">
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent-orange">
                Why we exist
              </p>
              <h2 className="font-serif text-3xl font-bold sm:text-4xl">
                The mountains change people. We want everyone to experience that.
              </h2>
              <div className="mt-6 space-y-4 text-muted-foreground">
                <p>
                  Himalayan Treks India was founded in 2012 by a group of passionate
                  mountaineers who believed that the transformative power of the
                  Himalayas should be accessible to everyone &mdash; not just elite
                  climbers or those with deep pockets.
                </p>
                <p>
                  We started with just three treks in Uttarakhand. Today, we operate
                  over 20 guided expeditions across six Himalayan states, from beginner-friendly
                  day treks to challenging high-altitude expeditions above 16,000 feet.
                </p>
                <p>
                  Every trek is led by our team of certified mountain guides who have
                  collectively summited over 500 peaks. Safety, sustainability, and authentic
                  mountain experiences are at the heart of everything we do.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-forest-dark py-16">
        <div className="container">
          <div className="reveal-stagger grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
            {[
              { number: "15,000+", label: "Happy Trekkers" },
              { number: "20+", label: "Trek Routes" },
              { number: "12", label: "Years of Experience" },
              { number: "50+", label: "Certified Guides" },
            ].map((stat) => (
              <div key={stat.label} className="reveal-item">
                <p className="font-serif text-4xl font-bold text-accent-orange-light lg:text-5xl">
                  {stat.number}
                </p>
                <p className="mt-2 text-sm text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <div className="reveal-section mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent-orange">
              What we stand for
            </p>
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">
              Our Core Values
            </h2>
          </div>
          <div className="reveal-stagger grid gap-8 md:grid-cols-3">
            {[
              {
                icon: "shield",
                title: "Safety First, Always",
                desc: "Every guide is wilderness first-aid certified. We carry oxygen, pulse oximeters, and emergency evacuation plans on every trek. No shortcuts on safety.",
              },
              {
                icon: "leaf",
                title: "Leave No Trace",
                desc: "We follow strict Leave No Trace principles. Every campsite is cleaned before departure. We pack out all waste, including that of previous groups.",
              },
              {
                icon: "compass",
                title: "Local & Authentic",
                desc: "We hire local guides, source food from mountain villages, and support the economies of the communities whose land we trek on.",
              },
            ].map((value) => (
              <div key={value.title} className="reveal-item rounded-2xl border border-border bg-card p-8">
                <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    {value.icon === "shield" && (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                    )}
                    {value.icon === "leaf" && (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                    )}
                    {value.icon === "compass" && (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18zm0 0l-3-3m3 3l3-3m-3 3V9m0 0l3 3m-3-3l-3 3" />
                    )}
                  </svg>
                </div>
                <h3 className="mb-3 font-serif text-xl font-bold">{value.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="container">
          <div className="reveal-section overflow-hidden rounded-3xl bg-forest-dark px-8 py-16 text-center lg:px-16">
            <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">
              Ready for the adventure of a lifetime?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">
              Browse our treks and find the one that calls to you. Our team is ready
              to help you prepare.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/treks">
                <Button size="lg" className="bg-accent-orange text-white hover:bg-accent-orange-dark">
                  Explore All Treks
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                  Talk to a Guide
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
