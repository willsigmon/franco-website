import Link from "next/link";
import { services, serviceAreas } from "@/lib/site";
import { ServiceIcon } from "@/components/ServiceIcon";
import { ArrowRightIcon, MapPinIcon } from "@/components/icons";

export function ServiceGrid() {
  return (
    <div className="grid gap-px overflow-hidden border border-navy-800 bg-navy-800 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s) => (
        <Link
          key={s.slug}
          href={`/services/${s.slug}`}
          className="group relative flex flex-col gap-5 bg-navy-950 p-7 transition hover:bg-navy-900"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-12 w-12 items-center justify-center border border-copper-500/40 bg-copper-500/10 text-copper-400 transition group-hover:border-copper-400 group-hover:bg-copper-500/20">
              <ServiceIcon name={s.icon} className="h-6 w-6" />
            </span>
            <span className="font-display text-[10px] font-bold uppercase tracking-[0.24em] text-navy-600">
              0{services.indexOf(s) + 1}
            </span>
          </div>
          <div>
            <h3 className="font-display text-xl font-bold uppercase tracking-tight text-white">
              {s.shortTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-navy-300">{s.tagline}</p>
          </div>
          <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-copper-300">
            View Service
            <ArrowRightIcon className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
          </span>
        </Link>
      ))}
    </div>
  );
}

export function ServiceAreaGrid() {
  return (
    <div className="grid gap-px overflow-hidden border border-navy-800 bg-navy-800 md:grid-cols-2">
      {serviceAreas.map((a) => (
        <Link
          key={a.slug}
          href={`/service-areas/${a.slug}`}
          className="group relative flex flex-col gap-4 bg-navy-950 p-8 transition hover:bg-navy-900"
        >
          <MapPinIcon className="h-6 w-6 text-copper-400" />
          <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white">
            {a.shortName}
          </h3>
          <p className="prose-quiet">{a.blurb}</p>
          <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-copper-300">
            {a.region}
            <ArrowRightIcon className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
          </span>
        </Link>
      ))}
    </div>
  );
}
