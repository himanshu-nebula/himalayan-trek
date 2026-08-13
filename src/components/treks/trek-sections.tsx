import { Trek, TrekHighlight } from '@/features/treks/api/treks';

const iconMap: Record<string, React.ReactElement> = {
  leaf: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
    </>
  ),
  shield: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
    </>
  ),
  tent: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75l9-9 9 9M4.5 9.75v9.75A.75.75 0 005.25 20.25h13.5a.75.75 0 00.75-.75V9.75M8.25 20.25v-6.75h7.5v6.75" />
    </>
  ),
  compass: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18zm4.5-13.5l-3 6-6 3 3-6 6-3z" />
    </>
  ),
  mountain: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
    </>
  ),
  flower: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
    </>
  ),
};

function getIcon(name: string) {
  return iconMap[name] || iconMap['leaf'];
}

export function TrekAboutSection({ description }: { description: string }) {
  return (
    <div>
      <h2 className="reveal-section mb-2 font-serif text-2xl font-bold sm:text-3xl">
        About This Trek
      </h2>
      <p className="reveal-section mb-6 text-muted-foreground">
        Everything you need to know before you go.
      </p>
      <p className="reveal-section text-lg leading-relaxed text-foreground/80">
        {description}
      </p>
    </div>
  );
}

export function TrekWhyJoin({ reasons }: { reasons: TrekHighlight[] }) {
  return (
    <div>
      <h2 className="reveal-section mb-2 font-serif text-2xl font-bold sm:text-3xl">
        Why You Should Join
      </h2>
      <p className="reveal-section mb-8 text-muted-foreground">
        What makes this experience special.
      </p>
      <div className="grid gap-6 sm:grid-cols-2">
        {reasons.map((item, idx) => (
          <div
            key={idx}
            className="reveal-section flex gap-5 rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
          >
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <svg
                className="size-6 text-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                {getIcon(item.icon)}
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TrekHighlights({ highlights }: { highlights: TrekHighlight[] }) {
  return (
    <div>
      <h2 className="reveal-section mb-2 font-serif text-2xl font-bold sm:text-3xl">
        Trek Highlights
      </h2>
      <p className="reveal-section mb-8 text-muted-foreground">
        Unforgettable moments await.
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item, idx) => (
          <div
            key={idx}
            className="reveal-section rounded-2xl border border-border bg-card p-6 text-center transition-shadow hover:shadow-md"
          >
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10">
              <svg
                className="size-7 text-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                {getIcon(item.icon)}
              </svg>
            </div>
            <h3 className="text-base font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Keep old names for backward compatibility
export const WhyJoinSection = TrekWhyJoin;
export const HighlightsSection = TrekHighlights;
