import Link from "next/link";

const footerLinks = {
  treks: [
    { href: "/treks", label: "All Treks" },
    { href: "/treks?duration=1d", label: "Day Treks" },
    { href: "/treks?duration=2d", label: "Weekend Treks" },
    { href: "/treks?duration=multi", label: "Expeditions" },
  ],
  company: [
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "/treks/valley-of-flowers", label: "Valley of Flowers" },
    { href: "/treks/roopkund", label: "Roopkund Trek" },
  ],
  resources: [
    { href: "/treks?difficulty=Easy", label: "Easy Treks" },
    { href: "/treks?difficulty=Moderate", label: "Moderate Treks" },
    { href: "/treks?difficulty=Difficult", label: "Difficult Treks" },
    { href: "/contact", label: "Trek Advice" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-forest-dark text-white/80">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <svg className="size-7 text-accent-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 15L12 9l3 4 2.5-3" />
              </svg>
              <span className="text-xl font-bold text-white">Himalayan Treks</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed">
              Guided Himalayan expeditions across India. From the Valley of Flowers to
              Roopkund — we make the mountains accessible to every adventurer.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">Treks</h3>
            <ul className="space-y-3">
              {footerLinks.treks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-accent-orange"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-accent-orange"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-accent-orange"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="text-center text-sm text-white/50">
            &copy; {new Date().getFullYear()} Himalayan Treks India. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}