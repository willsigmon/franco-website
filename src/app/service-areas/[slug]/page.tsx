import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Phone, MapPin, ArrowRight, CheckCircle2, Building2 } from "lucide-react";
import { site, serviceAreas, getArea, services } from "@/lib/site";
import { CallToAction } from "@/components/CallToAction";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ServiceIcon } from "@/components/ServiceIcon";
import { JsonLd, breadcrumbJsonLd } from "@/components/JsonLd";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return serviceAreas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const area = getArea(params.slug);
  if (!area) return {};

  return {
    title: `${area.name} Restoration Services | ${site.name}`,
    description: `24/7 emergency restoration in ${area.name}. Water, fire, mold, storm, contents, and reconstruction. 45-minute response across ${area.region}.`,
    alternates: { canonical: `/service-areas/${area.slug}` },
    openGraph: {
      title: `${area.name} Restoration | ${site.name}`,
      description: `24/7 emergency restoration across ${area.region}.`,
      url: `${site.url}/service-areas/${area.slug}`,
      type: "website",
    },
  };
}

export default function ServiceAreaPage({ params }: { params: Params }) {
  const area = getArea(params.slug);
  if (!area) return notFound();

  const crumbItems = [
    { name: "Home", url: site.url },
    { name: "Service Areas", url: `${site.url}/service-areas/${serviceAreas[0].slug}` },
    { name: area.shortName, url: `${site.url}/service-areas/${area.slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbItems)} />

      <section className="relative overflow-hidden border-b border-navy-800 bg-hero-radial">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-950 to-navy-900" />
        <div className="container-px relative py-12 sm:py-16 lg:py-20">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Service Areas", href: `/service-areas/${serviceAreas[0].slug}` },
              { label: area.shortName },
            ]}
          />
          <div className="mt-6 max-w-3xl">
            <span className="eyebrow">
              <MapPin className="h-3.5 w-3.5" />
              {area.region}
            </span>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
              {area.h1}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-navy-200">{area.blurb}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={site.phoneHref} className="btn-emergency">
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call {site.phone}
              </a>
              <Link href="/contact" className="btn-secondary">
                Request callback <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CITIES */}
      <section className="section">
        <div className="container-px grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">Cities we serve</span>
            <h2 className="mt-4 text-3xl font-bold text-white">{area.name}</h2>
            <p className="mt-3 prose-quiet">{area.notes}</p>
            <ul className="mt-6 space-y-2.5">
              {area.cities.map((c) => (
                <li key={c} className="flex items-center gap-2.5 text-navy-100">
                  <MapPin className="h-4 w-4 text-copper-400" aria-hidden="true" />
                  {c}, {site.headquarters.state}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-navy-800 bg-navy-900/60 p-8">
              <h2 className="text-2xl font-bold text-white">Why {area.shortName} calls Franco</h2>
              <ul className="mt-6 space-y-4">
                {[
                  {
                    title: `${site.responseTime} average response`,
                    body: `Crews staged across ${area.region} for fast arrival.`,
                  },
                  {
                    title: "24/7 live dispatch",
                    body: "A real person answers every call, every hour of every day.",
                  },
                  {
                    title: "Insurance coordination",
                    body: "We document scope in carrier-ready format and meet your adjuster on-site.",
                  },
                  {
                    title: `${site.certification} crews`,
                    body: "Industry-standard training on every mitigation and remediation job.",
                  },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-copper-400" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">{item.title}</p>
                      <p className="text-sm text-navy-300">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-navy-800 bg-navy-900/60 p-5">
              <Building2 className="h-6 w-6 text-copper-400" aria-hidden="true" />
              <p className="text-sm text-navy-200">
                Don&apos;t see your town listed? We cover most of central and coastal NC — call us
                to confirm.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES IN THIS AREA */}
      <section className="section bg-navy-900/40">
        <div className="container-px">
          <span className="eyebrow">Services in {area.shortName}</span>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Restoration services near you
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="card group">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-copper-500/15 text-copper-400 ring-1 ring-inset ring-copper-500/30">
                  <ServiceIcon name={s.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-white">{s.shortTitle}</h3>
                <p className="mt-2 prose-quiet">{s.tagline}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-copper-300">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* OTHER AREAS */}
      <section className="section">
        <div className="container-px">
          <h2 className="text-2xl font-bold text-white">Other NC service areas</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {serviceAreas
              .filter((a) => a.slug !== area.slug)
              .map((a) => (
                <Link key={a.slug} href={`/service-areas/${a.slug}`} className="card group">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white">{a.shortName}</h3>
                    <ArrowRight
                      className="h-5 w-5 text-navy-500 transition group-hover:translate-x-1 group-hover:text-copper-400"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-3 prose-quiet">{a.blurb}</p>
                  <p className="mt-3 text-sm font-medium text-copper-300">{a.region}</p>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
