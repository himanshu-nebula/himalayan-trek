// Component-only file — no type imports needed since props are inline

export function TrekWhatToCarry({ items }: { items: string[] }) {
  return (
    <div>
      <h2 className="reveal-section mb-2 font-serif text-2xl font-bold sm:text-3xl">
        What to Carry
      </h2>
      <p className="reveal-section mb-6 text-muted-foreground">
        A complete packing checklist to ensure you are ready for the trail.
      </p>
      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
        <ul className="grid gap-3 sm:grid-cols-2">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <svg
                className="mt-0.5 size-5 shrink-0 text-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-sm text-foreground">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function TrekFitness({ fitnessText }: { fitnessText: string }) {
  return (
    <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 to-transparent p-8 sm:p-12">
      <div className="flex flex-col items-start gap-6 sm:flex-row">
        <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-primary/10">
          <svg
            className="size-8 text-primary"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"
            />
          </svg>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
            Fitness & Preparation
          </p>
          <h2 className="mb-4 font-serif text-2xl font-bold sm:text-3xl">
            Are You Ready for This Trek?
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            {fitnessText}
          </p>
        </div>
      </div>
    </div>
  );
}

export function TrekGallery({ images, name }: { images: string[]; name: string }) {
  return (
    <div>
      <h2 className="reveal-section mb-2 font-serif text-2xl font-bold sm:text-3xl">
        Gallery
      </h2>
      <p className="reveal-section mb-6 text-muted-foreground">
        Glimpses from the trail.
      </p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {images.map((img, idx) => (
          <div
            key={idx}
            className={`reveal-section overflow-hidden rounded-xl ${
              idx === 0 ? 'col-span-2 row-span-2' : ''
            }`}
          >
            <img
              src={img}
              alt={`${name} photo ${idx + 1}`}
              className={`w-full object-cover transition-transform duration-500 hover:scale-110 ${
                idx === 0 ? 'aspect-square' : 'aspect-video'
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// Keep old names for backward compatibility
export const PackingListSection = TrekWhatToCarry;
export const FitnessSection = TrekFitness;
