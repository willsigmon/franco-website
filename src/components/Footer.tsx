import Link from "next/link";
import { Phone, Mail, Clock, MapPin, ShieldCheck, Facebook } from "lucide-react";
import { site, services, serviceAreas } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-navy-800 bg-navy-950">
      <div className="container-px grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-copper-400 to-copper-600 font-black text-navy-950">
              FR
            </span>
            <span className="text-base font-bold text-white">
              Franco <span className="text-copper-400">Restorations</span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-navy-300">
            {site.description}
          </p>
          <p className="mt-4 text-sm text-navy-300">{site.legalName}</p>
          <p className="text-xs text-navy-400">{site.license}</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-copper-300">
            Services
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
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

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-copper-300">
            Service Areas
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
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
              <Link
                href="/reviews"
                className="text-navy-200 transition hover:text-copper-300"
              >
                Reviews
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="text-navy-200 transition hover:text-copper-300"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-copper-300">
            Contact
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-navy-200">
            <li>
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2.5 font-semibold text-white transition hover:text-copper-300"
              >
                <Phone className="h-4 w-4 text-copper-400" aria-hidden="true" />
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2.5 transition hover:text-copper-300"
              >
                <Mail className="h-4 w-4 text-copper-400" aria-hidden="true" />
                {site.email}
              </a>
            </li>
            <li className="inline-flex items-center gap-2.5">
              <Clock className="h-4 w-4 text-copper-400" aria-hidden="true" />
              {site.hours}
            </li>
            <li className="inline-flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-copper-400" aria-hidden="true" />
              {site.headquarters.city}, {site.headquarters.state}
            </li>
            <li className="inline-flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-copper-400" aria-hidden="true" />
              {site.certification}
            </li>
            <li className="pt-2">
              <a
                href={site.social.facebook}
                className="inline-flex items-center gap-2 text-navy-300 transition hover:text-copper-300"
                rel="noopener noreferrer"
                target="_blank"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-800/70">
        <div className="container-px flex flex-col items-start justify-between gap-2 py-5 text-xs text-navy-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-copper-400" />
            24/7 emergency restoration across North Carolina
          </p>
        </div>
      </div>
    </footer>
  );
}
