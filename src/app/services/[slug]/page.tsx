import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Phone, CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import { site, services, getService } from "@/lib/site";
import { CallToAction } from "@/components/CallToAction";
import { ServiceIcon } from "@/components/ServiceIcon";
import { FAQList } from "@/components/FAQList";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, serviceJsonLd, faqJsonLd, breadcrumbJsonLd } from "@/components/JsonLd";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const service = getService(params.slug);
  if (!service) return {};

  return {
    title: `${service.title} — NC | ${site.name}`,
    description: service.summary,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | ${site.name}`,
      description: service.summary,
      url: `${site.url}/services/${service.slug}`,
      type: "website",
    },
  };
}

export default function ServicePage({ params }: { params: Params }) {
  const service = getService(params.slug);
  if (!service) return notFound();

  const related = service.related
    .map(getService)
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const crumbItems = [
    { name: "Home", url: site.url },
    { name: "Services", url: `${site.url}/services/${services[0].slug}` },
    { name: service.shortTitle, url: `${site.url}/services/${service.slug}` },
  ];

  return (
    <>
      <JsonLd data={serviceJsonLd({ name: service.title, description: service.summary })} />
      <JsonLd data={faqJsonLd(service.faqs)} />
      <JsonLd data={breadcrumbJsonLd(crumbItems)} />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-navy-800 bg-hero-radial">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-950 to-navy-900" />
        <div className="container-px relative py-12 sm:py-16 lg:py-20">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: `/services/${services[0].slug}` },
              { label: service.shortTitle },
            ]}
          />

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="eyebrow">
                <ServiceIcon name={service.icon} className="h-3.5 w-3.5" />
                {site.name}
              </span>
              <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
                {service.h1}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-200">
                {service.hero}
              </p>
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

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-navy-800 bg-navy-900/70 p-8 backdrop-blur">
                <h2 className="text-lg font-bold text-white">Why Franco for {service.shortTitle.toLowerCase()}?</h2>
                <ul className="mt-5 space-y-3 text-sm text-navy-100">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-copper-400" aria-hidden="true" />
                    {site.responseTime} response — 24/7/365, live dispatcher
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-copper-400" aria-hidden="true" />
                    {site.certification} technicians on every job
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-copper-400" aria-hidden="true" />
                    Insurance documentation in carrier-ready format
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-copper-400" aria-hidden="true" />
                    Family-owned, NC-based, {site.yearsInBusiness} years
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW + PROCESS */}
      <section className="section">
        <div className="container-px grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">What we do</span>
            <h2 className="mt-4 text-3xl font-bold text-white">{service.title}</h2>
            <p className="mt-4 prose-quiet">{service.summary}</p>
            <div className="mt-6 rounded-2xl border border-copper-500/30 bg-copper-500/5 p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-copper-300">
                Active emergency?
              </p>
              <p className="mt-2 prose-quiet">
                Call now. A live dispatcher will have a crew en route within minutes — we&apos;ll
                start the insurance claim while we work.
              </p>
              <a href={site.phoneHref} className="btn-primary mt-4 w-full justify-center">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {site.phone}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="eyebrow">Our process</span>
            <h2 className="mt-4 text-3xl font-bold text-white">Step by step</h2>
            <ol className="mt-6 space-y-4">
              {service.process.map((p, i) => (
                <li
                  key={i}
                  className="relative flex gap-5 rounded-2xl border border-navy-800 bg-navy-900/60 p-5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-copper-500/15 text-sm font-black text-copper-300 ring-1 ring-inset ring-copper-500/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-white">{p.step}</h3>
                    <p className="mt-1 prose-quiet">{p.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-navy-900/40">
        <div className="container-px grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="eyebrow">FAQ</span>
            <h2 className="mt-4 text-3xl font-bold text-white">
              Common questions about {service.shortTitle.toLowerCase()}
            </h2>
            <p className="mt-3 prose-quiet">
              Don&apos;t see your question? Call us — we&apos;ll explain your options honestly, no
              pressure.
            </p>
            <a href={site.phoneHref} className="btn-secondary mt-6">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {site.phone}
            </a>
          </div>
          <div className="lg:col-span-8">
            <FAQList items={service.faqs} />
          </div>
        </div>
      </section>

      {/* RELATED */}
      {related.length > 0 && (
        <section className="section">
          <div className="container-px">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">Related services</h2>
              <Link href="/services/emergency-services" className="btn-ghost">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                All services
              </Link>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link key={r.slug} href={`/services/${r.slug}`} className="card group">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-copper-500/15 text-copper-400 ring-1 ring-inset ring-copper-500/30">
                    <ServiceIcon name={r.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-white">{r.shortTitle}</h3>
                  <p className="mt-2 prose-quiet">{r.tagline}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-copper-300">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CallToAction variant="compact" />
    </>
  );
}
