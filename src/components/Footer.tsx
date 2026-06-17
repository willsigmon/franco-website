import Link from "next/link";
import { site, services, serviceAreas } from "@/lib/site";
import { Wordmark } from "@/components/Wordmark";

export function Footer() {
  return (
    <footer className="relative z-10 mt-auto border-t-2 border-copper-500/30 bg-navy-975">
      {/* Top CTA bar */}
      <div className="border-b border-navy-800">
        <div className="container-px flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-center text-lg font-bold uppercase tracking-tight text-white sm:text-left">
            <span className="text-copper-400">Disaster doesn&apos;t wait.</span>{" "}
            Neither do we.
          </p>
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2.5 border-2 border-copper-400 bg-copper-400 px-5 py-2.5 text-sm font-black uppercase tracking-wide text-navy-975 transition hover:bg-copper-300"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M6.62 10.79a15.46 15.46 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.05-.24 11.36 11.36 0 0 0 3.56.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.56 1 1 0 0 1-.25 1.05l-2.2 2.18z" />
            </svg>
            {site.phone}
          </a>
        </div>
      </div>

      <div className="container-px grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12">
        {/* Brand block */}
        <div className="lg:col-span-4">
          <Wordmark size="md" withSubline={false} as="div" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-navy-300">
            Family-owned, IICRC-certified restoration for Raleigh, the Triangle,
            and Wilmington. One crew from the first emergency call to the final
            walkthrough.
          </p>
          <dl className="mt-6 grid grid-cols-3 gap-4">
            <FooterStat label="Google Rating" value={`${site.rating} / 5`} />
            <FooterStat label="Response" value="45 min" />
            <FooterStat label="In NC" value={`${site.yearsInBusiness} yrs`} />
          </dl>
        </div>

        {/* Services */}
        <div className="lg:col-span-3">
          <FooterHeading>Services</FooterHeading>
          <ul className="mt-5 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="text-navy-200 transition hover:text-copper-300"
                >
                  {s.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Service areas + about */}
        <div className="lg:col-span-2">
          <FooterHeading>Areas</FooterHeading>
          <ul className="mt-5 space-y-2.5 text-sm">
            {serviceAreas.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/service-areas/${a.slug}`}
                  className="text-navy-200 transition hover:text-copper-300"
                >
                  {a.shortName}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/reviews" className="text-navy-200 transition hover:text-copper-300">
                Reviews
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-navy-200 transition hover:text-copper-300">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-navy-200 transition hover:text-copper-300">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="lg:col-span-3">
          <FooterHeading>Dispatch</FooterHeading>
          <ul className="mt-5 space-y-3 text-sm text-navy-200">
            <li>
              <a
                href={site.phoneHref}
                className="inline-flex items-baseline gap-2 font-display text-2xl font-bold text-white transition hover:text-copper-300"
              >
                {site.phone}
              </a>
              <p className="text-[11px] uppercase tracking-[0.18em] text-copper-300">
                Live answer · 24/7/365
              </p>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="transition hover:text-copper-300"
              >
                {site.email}
              </a>
            </li>
            <li className="border-t border-navy-800 pt-3 text-xs text-navy-400">
              HQ — {site.headquarters.city}, {site.headquarters.state}
            </li>
            <li className="text-xs text-navy-400">{site.license}</li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-navy-800/70">
        <div className="container-px flex flex-col items-start justify-between gap-2 py-5 text-[11px] uppercase tracking-[0.16em] text-navy-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {site.legalName}</p>
          <p className="inline-flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-copper-400" aria-hidden="true" />
            NC-licensed · IICRC-certified · Family-owned since {site.founded}
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xs font-black uppercase tracking-[0.24em] text-copper-300">
      {children}
    </h2>
  );
}

function FooterStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-l-2 border-copper-500/40 pl-3">
      <p className="font-display text-xl font-bold text-white">{value}</p>
      <p className="text-[10px] uppercase tracking-[0.16em] text-navy-400">{label}</p>
    </div>
  );
}
