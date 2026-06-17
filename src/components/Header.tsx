import Link from "next/link";
import { Phone, ShieldCheck } from "lucide-react";
import { site, primaryNav } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-navy-800/80 bg-navy-950/80 backdrop-blur supports-[backdrop-filter]:bg-navy-950/70">
      <div className="container-px flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name} home`}>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-copper-400 to-copper-600 font-black text-navy-950 shadow-glow">
            FR
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-lg font-bold tracking-tight text-white">
              Franco <span className="text-copper-400">Restorations</span>
            </span>
            <span className="text-[11px] uppercase tracking-wider text-navy-300">
              Raleigh · Wilmington · NC
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {primaryNav.map((item) => (
            <Link key={item.href} href={item.href} className="btn-ghost">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 rounded-lg bg-copper-500 px-4 py-2.5 text-sm font-bold text-navy-950 shadow-glow transition hover:bg-copper-400 sm:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{site.phone}</span>
          </a>
          <a
            href={site.phoneHref}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-copper-500 text-navy-950 shadow-glow transition hover:bg-copper-400 sm:hidden"
            aria-label={`Call ${site.phone}`}
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="border-t border-navy-800/60 bg-navy-900/40">
        <div className="container-px flex h-9 items-center gap-6 text-[12px] text-navy-300">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-copper-400" aria-hidden="true" />
            {site.certification}
          </span>
          <span className="hidden items-center gap-1.5 sm:inline-flex">
            <span className="h-1 w-1 rounded-full bg-copper-400" />
            24/7 emergency response
          </span>
          <span className="ml-auto hidden items-center gap-1.5 md:inline-flex">
            <span className="h-1 w-1 rounded-full bg-copper-400" />
            Family-owned · NC based · {site.yearsInBusiness} years
          </span>
        </div>
      </div>
    </header>
  );
}
