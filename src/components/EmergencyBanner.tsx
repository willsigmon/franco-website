import { site } from "@/lib/site";

/**
 * EmergencyBanner — slim, sticky top bar.
 * Real red (not generic Tailwind red), live-answer microcopy, phone front and center.
 * Uses subtle pulse dot — no aggressive blinking.
 */
export function EmergencyBanner() {
  return (
    <div
      className="relative z-40 border-b border-ember-700/60 bg-ember-600 text-white"
      role="region"
      aria-label="Emergency contact"
    >
      <div className="container-px flex flex-col items-center justify-between gap-2 py-2 text-xs sm:flex-row sm:gap-6 sm:text-sm">
        <p className="flex items-center gap-2.5 text-center sm:text-left">
          <span className="relative flex h-2 w-2 shrink-0">
            <span
              className="absolute inline-flex h-full w-full rounded-full bg-white opacity-75 motion-safe:animate-pulse-ring"
              aria-hidden="true"
            />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-white" aria-hidden="true" />
          </span>
          <span className="font-bold uppercase tracking-[0.18em]">24/7 Live Dispatch</span>
          <span className="hidden text-ember-100 sm:inline">
            Active emergency? A real person answers in three rings.
          </span>
        </p>
        <a
          href={site.phoneHref}
          className="inline-flex items-center gap-2 border border-white/80 bg-white px-3 py-1.5 text-sm font-black uppercase tracking-wide text-ember-700 transition hover:bg-ember-50"
        >
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
            <path d="M6.62 10.79a15.46 15.46 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.05-.24 11.36 11.36 0 0 0 3.56.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.56 1 1 0 0 1-.25 1.05l-2.2 2.18z" />
          </svg>
          {site.phone}
        </a>
      </div>
    </div>
  );
}
