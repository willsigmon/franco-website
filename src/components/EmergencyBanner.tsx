import { Phone, AlertTriangle } from "lucide-react";
import { site } from "@/lib/site";

export function EmergencyBanner() {
  return (
    <div className="relative z-30 border-b border-red-500/30 bg-gradient-to-r from-red-700 via-red-600 to-red-700 text-white">
      <div className="container-px flex flex-col items-center justify-between gap-2 py-2.5 text-sm sm:flex-row sm:gap-6">
        <p className="flex items-center gap-2 text-center sm:text-left">
          <AlertTriangle className="h-4 w-4 shrink-0 animate-pulse" aria-hidden="true" />
          <span className="font-semibold">
            Active emergency?
          </span>
          <span className="hidden text-red-100 sm:inline">
            Live dispatcher — 24/7/365. 45-minute response in Raleigh &amp; Wilmington.
          </span>
          <span className="text-red-100 sm:hidden">24/7 · 45-min response</span>
        </p>
        <a
          href={site.phoneHref}
          className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-1.5 text-sm font-bold text-red-700 shadow transition hover:bg-red-50"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          {site.phone}
        </a>
      </div>
    </div>
  );
}
