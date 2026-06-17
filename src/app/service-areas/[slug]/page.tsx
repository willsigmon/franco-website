import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { site, serviceAreas, getArea, services, photos } from "@/lib/site";
import { CallToAction } from "@/components/CallToAction";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ServiceIcon } from "@/components/ServiceIcon";
import {
  JsonLd,
  breadcrumbJsonLd,
  serviceJsonLd,
} from "@/components/JsonLd";
import {
  PhoneIcon,
  MapPinIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  BuildingIcon,
  CheckSealIcon,
  ShieldIcon,
  ClockIcon,
  DropletIcon,
  WindIcon,
  CloudRainIcon,
} from "@/components/icons";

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

  const title =
    area.slug === "wilmington"
      ? `Restoration in Wilmington NC — Hurricane, Water & Mold | ${site.name}`
      : `${area.name} Restoration Services | ${site.name}`;
  const description =
    area.slug === "wilmington"
      ? "Wilmington NC's 24/7 emergency restoration company. Hurricane response, coastal flooding, mold, and storm damage across New Hanover, Brunswick & Pender Counties. 45-min response. IICRC-certified."
      : `24/7 emergency restoration in ${area.name}. Water, fire, mold, storm, contents, and reconstruction. 45-minute response across ${area.region}.`;

  return {
    title,
    description,
    alternates: { canonical: `/service-areas/${area.slug}` },
    openGraph: {
      title,
      description,
      url: `${site.url}/service-areas/${area.slug}`,
      type: "website",
      images: [
        {
          url: area.heroPhoto,
          width: 1600,
          height: 900,
          alt: `${area.name} restoration services`,
        },
      ],
    },
  };
}

export default function ServiceAreaPage({ params }: { params: Params }) {
  const area = getArea(params.slug);
  if (!area) return notFound();
  const isWilmington = area.slug === "wilmington";

  const crumbItems = [
    { name: "Home", url: site.url },
    { name: "Service Areas", url: `${site.url}/service-areas/${serviceAreas[0].slug}` },
    { name: area.shortName, url: `${site.url}/service-areas/${area.slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbItems)} />
      <JsonLd
        data={serviceJsonLd({
          name: `Restoration services in ${area.name}`,
          description: area.blurb,
          areaServed: area.cities,
        })}
      />
      {isWilmington && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: `${site.name} — Wilmington NC`,
            description:
              "24/7 emergency restoration in Wilmington, NC. Hurricane, water, fire, mold, and storm damage response.",
            url: `${site.url}/service-areas/wilmington`,
            telephone: site.phone,
            priceRange: "$$",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Wilmington",
              addressRegion: "NC",
              addressCountry: "US",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: 34.21,
              longitude: -77.94,
            },
            areaServed: [
              { "@type": "City", name: "Wilmington" },
              { "@type": "City", name: "Wrightsville Beach" },
              { "@type": "City", name: "Carolina Beach" },
              { "@type": "City", name: "Kure Beach" },
              { "@type": "City", name: "Leland" },
              { "@type": "City", name: "Southport" },
              { "@type": "City", name: "Hampstead" },
            ],
          }}
        />
      )}

      {/* ============ HERO with photo ============ */}
      <section className="relative overflow-hidden border-b border-navy-800">
        <div className="absolute inset-0">
          <img
            src={area.heroPhoto}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,22,34,0.7) 0%, rgba(10,22,34,0.92) 100%), linear-gradient(115deg, rgba(204,105,19,0.18) 0%, transparent 50%)",
            }}
            aria-hidden="true"
          />
        </div>

        <div className="container-px relative py-12 sm:py-16 lg:py-24">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Service Areas", href: `/service-areas/${serviceAreas[0].slug}` },
              { label: area.shortName },
            ]}
          />

          <div className="mt-6 max-w-4xl reveal">
            <span className="eyebrow">
              <MapPinIcon className="h-3.5 w-3.5" />
              {area.region}
            </span>
            <h1 className="mt-5 font-display text-[clamp(2.5rem,6vw,4.75rem)] font-bold uppercase leading-[0.92] tracking-tight text-white">
              {area.h1.split(" in ")[0]}
              <span className="block text-copper-400">
                in {area.h1.split(" in ").slice(1).join(" in ")}
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-200">
              {area.blurb}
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

      {/* ============ WILMINGTON-SPECIFIC MINI-SITE ============ */}
      {isWilmington && <WilmingtonSections />}

      {/* ============ CITIES WE SERVE (all areas) ============ */}
      <section className="section bg-navy-950">
        <div className="container-px grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">Cities we serve</span>
            <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              {area.name}
            </h2>
            <p className="mt-4 prose-quiet">{area.notes}</p>
            <ul className="mt-7 grid grid-cols-2 gap-2.5">
              {area.cities.map((c) => (
                <li
                  key={c}
                  className="flex items-center gap-2.5 border border-navy-800 bg-navy-900/40 px-3 py-2.5 text-sm text-navy-100"
                >
                  <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-copper-400" />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-navy-800 bg-navy-900/40 p-7 sm:p-9">
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
                Why {area.shortName} calls Franco.
              </h2>
              <ul className="mt-7 space-y-5">
                {[
                  {
                    icon: ClockIcon,
                    title: `${site.responseTime} average response`,
                    body: `Crews staged across ${area.region} for fast arrival.`,
                  },
                  {
                    icon: PhoneIcon,
                    title: "24/7 live dispatch",
                    body: "A real person answers every call, every hour of every day.",
                  },
                  {
                    icon: CheckSealIcon,
                    title: "Insurance coordination",
                    body: "We document scope in carrier-ready format and meet your adjuster on-site.",
                  },
                  {
                    icon: ShieldIcon,
                    title: `${site.certification} crews`,
                    body: "Industry-standard training on every mitigation and remediation job.",
                  },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-copper-500/40 bg-copper-500/10 text-copper-400">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display text-base font-bold uppercase tracking-tight text-white">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm text-navy-300">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex items-start gap-3 border border-navy-800 bg-navy-900/40 p-5">
              <BuildingIcon className="mt-0.5 h-6 w-6 shrink-0 text-copper-400" />
              <p className="text-sm text-navy-200">
                Don&apos;t see your town listed? We cover most of central and
                coastal NC — call us to confirm.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SERVICES IN THIS AREA ============ */}
      <section className="section">
        <div className="container-px">
          <div className="max-w-2xl reveal">
            <span className="eyebrow">Services in {area.shortName}</span>
            <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              Restoration services near you.
            </h2>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden border border-navy-800 bg-navy-800 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group flex flex-col gap-4 bg-navy-975 p-7 transition hover:bg-navy-900"
              >
                <span className="flex h-12 w-12 items-center justify-center border border-copper-500/40 bg-copper-500/10 text-copper-400 transition group-hover:bg-copper-500/20">
                  <ServiceIcon name={s.icon} className="h-6 w-6" />
                </span>
                <h3 className="font-display text-xl font-bold uppercase tracking-tight text-white">
                  {s.shortTitle}
                </h3>
                <p className="text-sm leading-relaxed text-navy-300">{s.tagline}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-copper-300">
                  Learn more
                  <ArrowRightIcon className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ OTHER AREAS ============ */}
      <section className="section border-t border-navy-800 bg-navy-950">
        <div className="container-px">
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
            Other NC service areas.
          </h2>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {serviceAreas
              .filter((a) => a.slug !== area.slug)
              .map((a) => (
                <Link
                  key={a.slug}
                  href={`/service-areas/${a.slug}`}
                  className="group relative overflow-hidden border border-navy-800"
                >
                  <img
                    src={a.heroPhoto}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover opacity-30 transition duration-700 group-hover:opacity-50"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(10,22,34,0.5) 0%, rgba(10,22,34,0.95) 100%)",
                    }}
                    aria-hidden="true"
                  />
                  <div className="relative flex items-end justify-between gap-4 p-7">
                    <div>
                      <p className="font-display text-2xl font-bold uppercase tracking-tight text-white">
                        {a.shortName}
                      </p>
                      <p className="mt-1 text-sm text-navy-300">{a.region}</p>
                    </div>
                    <ArrowRightIcon className="h-5 w-5 text-copper-400 transition group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <CallToAction variant="night" />
    </>
  );
}

/* ============================================================= */
/* Wilmington-specific mini-site content.                        */
/* Hits Wilmington SEO intent directly. Coastal storm exposure,  */
/* humidity mold, neighborhood specificity, response story.      */
/* ============================================================= */
function WilmingtonSections() {
  return (
    <>
      {/* === Coastal context === */}
      <section className="section">
        <div className="container-px">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 reveal">
              <span className="eyebrow">Coastal NC reality</span>
              <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
                Wilmington lives with<br />
                <span className="text-copper-400">storms.</span>
              </h2>
              <p className="mt-5 prose-strong">
                The Cape Fear coast sits squarely in the Atlantic hurricane
                corridor. From Florence to Florence&apos;s aftermath to the
                next nor&apos;easter, Wilmington homeowners deal with a cycle of
                wind, surge, and saturation that the Triangle rarely sees.
              </p>
              <p className="mt-4 prose-quiet">
                Add year-round humidity averaging 75%+, an aging housing stock
                near the riverfront, and salt air that eats exterior finishes
                — and you get a town that needs a restoration partner who
                understands coastal building science. That&apos;s us.
              </p>
            </div>

            <div className="lg:col-span-6 lg:pl-8 reveal">
              <div className="grid gap-px overflow-hidden border border-navy-800 bg-navy-800 sm:grid-cols-2">
                {[
                  { icon: CloudRainIcon, stat: "47 in.", label: "Avg annual rainfall" },
                  { icon: WindIcon, stat: "Cat 3+", label: "Hurricane risk zone" },
                  { icon: DropletIcon, stat: "75%", label: "Avg relative humidity" },
                  { icon: ShieldIcon, stat: "45 min", label: "Franco response" },
                ].map((s, i) => (
                  <div key={i} className="bg-navy-975 p-6">
                    <s.icon className="h-6 w-6 text-copper-400" />
                    <p className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-white">
                      {s.stat}
                    </p>
                    <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.18em] text-navy-300">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === Neighborhoods === */}
      <section className="section border-y border-navy-800 bg-navy-950">
        <div className="container-px">
          <div className="max-w-2xl reveal">
            <span className="eyebrow">Local knowledge</span>
            <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              From downtown to<br />the beaches.
            </h2>
            <p className="mt-4 prose-quiet">
              We work every neighborhood in New Hanover, Brunswick, and Pender
              Counties. Each has its own flood profile, building stock, and
              storm exposure — we know the difference.
            </p>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden border border-navy-800 bg-navy-800 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "Downtown Wilmington",
                note: "Historic homes near the riverfront — old-growth framing, plaster, and floodplain exposure from the Cape Fear.",
              },
              {
                name: "Wrightsville Beach",
                note: "Beachfront exposure to surge, salt, and tropical wind. Pre-storm boarding and post-storm surge extraction.",
              },
              {
                name: "Carolina & Kure Beach",
                note: "Pleasure Island properties face direct oceanfront damage. Quick response for wind, water, and sand intrusion.",
              },
              {
                name: "Mayfaire & Ogden",
                note: "Newer construction — but LVP, drywall, and HVAC systems all flood the same. Rapid drying is everything.",
              },
              {
                name: "Porters Neck & Landfall",
                note: "Higher-end homes off Market Street. We handle large contents pack-outs and complex reconstruction.",
              },
              {
                name: "Leland & Bolivia",
                note: "Fast-growing Brunswick County. River flooding, new-build water failures, and storm debris response.",
              },
            ].map((n) => (
              <div key={n.name} className="bg-navy-975 p-6">
                <p className="font-display text-lg font-bold uppercase tracking-tight text-white">
                  {n.name}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-navy-300">{n.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === Storm readiness === */}
      <section className="section">
        <div className="container-px">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 lg:order-2 reveal">
              <span className="eyebrow">Before the storm</span>
              <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
                Pre-stage.<br />
                <span className="text-copper-400">Roll fast.</span>
              </h2>
              <p className="mt-5 prose-strong">
                Days before a named storm makes landfall, we move crews,
                dehumidifiers, and tarps into staging positions around
                Wilmington. When conditions are safe to roll, we&apos;re
                already there — not driving from Raleigh.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Pre-storm priority list for existing customers",
                  "Tarp & board-up crews on standby",
                  "Direct insurance coordination after landfall",
                  "Same crew rebuilds what the storm damaged",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-3 text-sm text-navy-100">
                    <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-copper-400" />
                    {line}
                  </li>
                ))}
              </ul>
              <a href={site.phoneHref} className="btn-emergency group mt-7">
                <PhoneIcon className="h-5 w-5" />
                Get on the Wilmington priority list
              </a>
            </div>

            <div className="lg:col-span-7 lg:order-1 reveal">
              <figure className="relative overflow-hidden border border-navy-800">
                <img
                  src={photos.coastalStorm}
                  alt="Coastal storm clouds over the Cape Fear coast near Wilmington"
                  className="aspect-[16/10] w-full object-cover"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(10,22,34,0.15) 0%, rgba(10,22,34,0.7) 100%)",
                  }}
                  aria-hidden="true"
                />
                <figcaption className="absolute bottom-4 left-4 bg-navy-975/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-copper-300">
                  Cape Fear coast · hurricane corridor
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
