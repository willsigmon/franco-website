import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services, serviceAreas } from "@/lib/site";
import { ServiceIcon } from "@/components/ServiceIcon";

export function ServiceGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s) => (
        <Link key={s.slug} href={`/services/${s.slug}`} className="card group flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-copper-500/15 text-copper-400 ring-1 ring-inset ring-copper-500/30 transition group-hover:bg-copper-500/25">
              <ServiceIcon name={s.icon} className="h-6 w-6" />
            </span>
            <ArrowRight
              className="h-5 w-5 text-navy-500 transition group-hover:translate-x-1 group-hover:text-copper-400"
              aria-hidden="true"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">{s.shortTitle}</h3>
            <p className="mt-2 prose-quiet">{s.tagline}</p>
          </div>
          <span className="mt-auto text-sm font-medium text-copper-300">
            Learn more
          </span>
        </Link>
      ))}
    </div>
  );
}

export function ServiceAreaGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {serviceAreas.map((a) => (
        <Link key={a.slug} href={`/service-areas/${a.slug}`} className="card group">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-white">{a.shortName}</h3>
            <ArrowRight
              className="h-5 w-5 text-navy-500 transition group-hover:translate-x-1 group-hover:text-copper-400"
              aria-hidden="true"
            />
          </div>
          <p className="mt-3 prose-quiet">{a.blurb}</p>
          <p className="mt-4 text-sm font-medium text-copper-300">{a.region}</p>
        </Link>
      ))}
    </div>
  );
}
