"use client";

import { useState } from "react";
import { site, primaryNav } from "@/lib/site";
import { Wordmark } from "@/components/Wordmark";

/**
 * Header — sticky, two-row industrial bar.
 * Top row: wordmark + phone CTA + nav + mobile menu toggle.
 * Bottom trust strip: cert · 24/7 · NC-owned.
 */
export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-navy-800 bg-navy-975/85 backdrop-blur-md supports-[backdrop-filter]:bg-navy-975/70">
      <div className="container-px flex h-16 items-center justify-between gap-4 lg:h-20">
        <Wordmark size="md" withSubline={false} />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {primaryNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-2 text-[13px] font-bold uppercase tracking-[0.16em] text-navy-200 transition hover:text-copper-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2.5 border-2 border-copper-400 bg-copper-400 px-4 py-2.5 text-sm font-black uppercase tracking-wide text-navy-975 shadow-[0_8px_24px_-8px_rgba(229,134,36,0.55)] transition hover:bg-copper-300 hover:border-copper-300 md:inline-flex"
            aria-label={`Call ${site.phone}`}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M6.62 10.79a15.46 15.46 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.05-.24 11.36 11.36 0 0 0 3.56.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.56 1 1 0 0 1-.25 1.05l-2.2 2.18z" />
            </svg>
            <span className="tabular-nums">{site.phone}</span>
          </a>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center border-2 border-navy-700 text-white transition hover:border-copper-400 lg:hidden"
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 block h-0.5 w-full bg-current transition-transform ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
                aria-hidden="true"
              />
              <span
                className={`absolute left-0 top-1.5 block h-0.5 w-full bg-current transition-opacity ${
                  open ? "opacity-0" : "opacity-100"
                }`}
                aria-hidden="true"
              />
              <span
                className={`absolute left-0 block h-0.5 w-full bg-current transition-transform ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
                aria-hidden="true"
              />
            </span>
          </button>
        </div>
      </div>

      {/* Trust strip */}
      <div className="border-t border-navy-800/70 bg-navy-975/60">
        <div className="container-px flex h-9 items-center gap-5 text-[11px] font-bold uppercase tracking-[0.16em] text-navy-300">
          <span className="inline-flex items-center gap-1.5 text-copper-300">
            <Dot className="bg-copper-400" />
            {site.certification}
          </span>
          <span className="hidden items-center gap-1.5 sm:inline-flex">
            <Dot className="bg-copper-400" />
            24/7 Emergency
          </span>
          <span className="ml-auto hidden items-center gap-1.5 md:inline-flex">
            <Dot className="bg-copper-400" />
            Family-owned · NC-based · {site.yearsInBusiness} years
          </span>
          <span className="ml-auto inline-flex items-center gap-1.5 md:hidden">
            {site.yearsInBusiness} yrs · NC
          </span>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-navy-800 bg-navy-975 lg:hidden"
        >
          <div className="container-px flex flex-col gap-1 py-3">
            {primaryNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-l-2 border-transparent px-3 py-3 text-base font-bold uppercase tracking-[0.16em] text-navy-100 transition hover:border-copper-400 hover:bg-navy-900 hover:text-copper-300"
              >
                {item.label}
              </a>
            ))}
            <a
              href={site.phoneHref}
              className="mt-2 inline-flex items-center justify-center gap-2.5 border-2 border-copper-400 bg-copper-400 px-4 py-3 text-base font-black uppercase tracking-wide text-navy-975"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M6.62 10.79a15.46 15.46 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.05-.24 11.36 11.36 0 0 0 3.56.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.56 1 1 0 0 1-.25 1.05l-2.2 2.18z" />
              </svg>
              Call {site.phone}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

function Dot({ className = "" }: { className?: string }) {
  return <span className={`inline-block h-1 w-1 rounded-full ${className}`} aria-hidden="true" />;
}
