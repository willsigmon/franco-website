import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { site, services, getService } from "@/lib/site";
import { CallToAction } from "@/components/CallToAction";
import { ServiceIcon } from "@/components/ServiceIcon";
import { FAQList } from "@/components/FAQList";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import {
  JsonLd,
  serviceJsonLd,
  faqJsonLd,
  breadcrumbJsonLd,
} from "@/components/JsonLd";
import {
  PhoneIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
} from "@/components/icons";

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
    title: `${service.title} — NC`,
    description: service.summary,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | ${site.name}`,
      description: service.summary,
      url: `${site.url}/services/${service.slug}`,
      type: "website",
      images: [
        {
          url: service.photo,
          width: 1200,
          height: 630,
          alt: service.title,
        },
      ],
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

      {/* ============ HERO with photo ============ */}
      <section className="relative overflow-hidden border-b border-navy-800">
        <div className="absolute inset-0">
          <img
            src={service.photo}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(10,22,34,0.95) 0%, rgba(10,22,34,0.7) 50%, rgba(10,22,34,0.4) 100%), linear-gradient(180deg, rgba(10,22,34,0.3) 0%, rgba(10,22,34,0.8) 100%)",
            }}
            aria-hidden="true"
          />
        </div>

        <div className="container-px relative py-12 sm:py-16 lg:py-20">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: `/services/${services[0].slug}` },
              { label: service.shortTitle },
            ]}
          />

          <div className="mt-7 max-w-3xl reveal">
            <span className="eyebrow">
              <ServiceIcon name={service.icon} className="h-3.5 w-3.5" />
              {site.name}
            </span>
            <h1 className="mt-5 font-display text-[clamp(2.25rem,5.5vw,4.5rem)] font-bold uppercase leading-[0.92] tracking-tight text-white">
              {service.h1}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-200">
              {service.hero}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={site.phoneHref} className="btn-emergency group">
                <PhoneIcon className="h-5 w-5" />
                Call {site.phone}
              </a>
              <Link href="/contact" className="btn-secondary">
                Request callback <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ OVERVIEW + PROCESS (asymmetric) ============ */}
      <section className="section">
        <div className="container-px grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">What we do</span>
            <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              {service.title}
            </h2>
            <p className="mt-5 prose-strong">{service.summary}</p>

            <div className="mt-7 border-2 border-copper-500/30 bg-copper-500/[0.04] p-6">
              <p className="text-[11px] font-black uppercase tracking-[0.24em] text-copper-300">
                Active emergency?
              </p>
              <p className="mt-2 prose-quiet">
                Call now. A live dispatcher will have a crew en route within
                minutes — we&apos;ll start the insurance claim while we work.
              </p>
              <a href={site.phoneHref} className="btn-primary mt-5 w-full justify-center">
                <PhoneIcon className="h-4 w-4" />
                {site.phone}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="eyebrow">Our process</span>
            <h2 className="mt-4 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
              Step by step.
            </h2>
            <ol className="mt-6 divide-y divide-navy-800 border border-navy-800">
              {service.process.map((p, i) => (
                <li
                  key={i}
                  className="group relative flex gap-5 bg-navy-950 p-5 transition hover:bg-navy-900/60 sm:p-6"
                >
                  <span className="font-display text-4xl font-bold text-copper-500/30 transition group-hover:text-copper-400/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold uppercase tracking-tight text-white">
                      {p.step}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-navy-300">
                      {p.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ============ WHY FRANCO ============ */}
      <section className="section border-y border-navy-800 bg-navy-950">
        <div className="container-px">
          <div className="max-w-2xl reveal">
            <span className="eyebrow">Why Franco for {service.shortTitle.toLowerCase()}</span>
            <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              Capable under pressure.
            </h2>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden border border-navy-800 bg-navy-800 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Live dispatch 24/7", body: "Real person answers — three rings, no queue, no voicemail." },
              { title: site.responseTime, body: "Staged crews across the Triangle & Cape Fear coast." },
              { title: site.certification, body: "IICRC-trained technicians on every job site." },
              { title: "Insurance ready", body: "Documentation in carrier format, adjuster meeting on-site." },
            ].map((item, i) => (
              <div key={i} className="bg-navy-975 p-6 reveal" style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                <CheckCircleIcon className="h-6 w-6 text-copper-400" />
                <p className="mt-3 font-display text-base font-bold uppercase tracking-tight text-white">
                  {item.title}
                </p>
                <p className="mt-1 text-sm text-navy-300">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="section">
        <div className="container-px grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="eyebrow">FAQ</span>
            <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              Common questions.
            </h2>
            <p className="mt-4 prose-quiet">
              Don&apos;t see your question? Call us — we&apos;ll explain your
              options honestly, no pressure.
            </p>
            <a href={site.phoneHref} className="btn-secondary mt-6">
              <PhoneIcon className="h-4 w-4" />
              {site.phone}
            </a>
          </div>
          <div className="lg:col-span-8">
            <FAQList items={service.faqs} />
          </div>
        </div>
      </section>

      {/* ============ RELATED ============ */}
      {related.length > 0 && (
        <section className="section border-t border-navy-800 bg-navy-950">
          <div className="container-px">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
                Related services.
              </h2>
              <Link href="/services/emergency-services" className="btn-ghost">
                <ArrowLeftIcon className="h-4 w-4" />
                All services
              </Link>
            </div>
            <div className="mt-8 grid gap-px overflow-hidden border border-navy-800 bg-navy-800 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/services/${r.slug}`}
                  className="group flex flex-col gap-4 bg-navy-975 p-7 transition hover:bg-navy-900"
                >
                  <span className="flex h-11 w-11 items-center justify-center border border-copper-500/40 bg-copper-500/10 text-copper-400 transition group-hover:bg-copper-500/20">
                    <ServiceIcon name={r.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-xl font-bold uppercase tracking-tight text-white">
                    {r.shortTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-navy-300">{r.tagline}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-copper-300">
                    Learn more
                    <ArrowRightIcon className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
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
