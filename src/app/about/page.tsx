import type { Metadata } from "next";
import Link from "next/link";
import { site, photos } from "@/lib/site";
import { CallToAction } from "@/components/CallToAction";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import {
  ShieldIcon,
  CheckCircleIcon,
  PhoneIcon,
  ArrowRightIcon,
  StarIcon,
  ClockIcon,
  MapPinIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: `About — Family-owned restoration in NC`,
  description: `Meet ${site.owner} and the ${site.name} team. Family-owned, IICRC-certified, ${site.yearsInBusiness} years serving Raleigh, the Triangle, and Wilmington, NC.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About ${site.name}`,
    description: `Family-owned restoration in NC. ${site.yearsInBusiness} years. IICRC-certified.`,
    url: `${site.url}/about`,
    type: "website",
  },
};

const timeline = [
  {
    year: site.founded,
    title: "Started in Fuquay-Varina",
    body: "Kevin Franco opens Franco Restorations with a single work truck, a dehumidifier, and a promise: answer the phone, every time.",
  },
  {
    year: "2017",
    title: "IICRC-certified",
    body: "Team earns full IICRC Water, Fire, and Mold remediation certifications — the industry standard.",
  },
  {
    year: "2020",
    title: "Reconstruction division",
    body: "We add licensed carpentry, drywall, and flooring crews — so homeowners get one contractor from emergency to move-in ready.",
  },
  {
    year: "2023",
    title: "Wilmington expansion",
    body: "Crews and equipment staged in the Cape Fear region for fast hurricane response along the coast.",
  },
  {
    year: "Today",
    title: `${site.reviewCount} reviews · ${site.rating} / 5`,
    body: "Family-owned, locally based, NC-licensed. The same promise Kevin made on day one — and the same phone number.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden border-b border-navy-800">
        <div className="absolute inset-0">
          <img
            src={photos.crewHardHat}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(10,22,34,0.95) 0%, rgba(10,22,34,0.7) 60%, rgba(10,22,34,0.4) 100%), linear-gradient(180deg, rgba(10,22,34,0.3) 0%, rgba(10,22,34,0.85) 100%)",
            }}
            aria-hidden="true"
          />
        </div>

        <div className="container-px relative py-12 sm:py-16 lg:py-24">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "About" }]}
          />

          <div className="mt-7 max-w-3xl reveal">
            <span className="eyebrow">
              <StarIcon className="h-3.5 w-3.5" />
              Family-owned · NC-based · Since {site.founded}
            </span>
            <h1 className="mt-5 font-display text-[clamp(2.5rem,6vw,4.75rem)] font-bold uppercase leading-[0.92] tracking-tight text-white">
              Built different.
              <span className="block text-copper-400">Owner-operated.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-200">
              Franco Restorations is a family-owned, IICRC-certified restoration
              company. We answer every call ourselves. We roll our own crews.
              And we stay on your job — from the first emergency visit to the
              final walkthrough — because that&apos;s how you actually earn a
              4.9-star reputation.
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

      {/* ============ FOUNDER ============ */}
      <section className="section">
        <div className="container-px grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 reveal">
            <figure className="relative overflow-hidden border border-navy-800">
              <img
                src={photos.kevinOwner}
                alt={`${site.owner}, founder of ${site.name}`}
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
              <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy-975 via-navy-975/80 to-transparent p-5">
                <p className="font-display text-xl font-bold uppercase tracking-tight text-white">
                  {site.owner}
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-copper-300">
                  Founder · {site.certification}
                </p>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7 lg:pl-8 reveal">
            <span className="eyebrow">The story</span>
            <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              Ten years.<br />One promise.
            </h2>
            <div className="mt-6 space-y-4 prose-strong">
              <p>
                {site.owner} started Franco Restorations in {site.founded} out
                of a frustration shared by every homeowner who&apos;s ever been
                ghosted by a contractor. When someone&apos;s basement is flooded
                at midnight and they finally get a human on the phone, that
                human should sound like they actually intend to show up.
              </p>
              <p>
                So that&apos;s the rule. A real person answers. A crew actually
                rolls. We document everything for the insurance company so the
                claim actually moves. And then — the part most restoration
                companies skip — we stay and rebuild what was damaged. Same
                crew. Same number. Same accountability.
              </p>
              <p>
                {site.yearsInBusiness} years later we&apos;ve earned {site.reviewCount}{" "}
                five-star reviews across the Triangle and Wilmington. Same
                family. Same Fuquay-Varina HQ. Same phone number on day one.
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-px overflow-hidden border border-navy-800 bg-navy-800">
              {[
                { value: site.yearsInBusiness, label: "Years in NC" },
                { value: site.rating, label: "Star rating" },
                { value: "1 team", label: "Mitigation → rebuild" },
              ].map((s) => (
                <div key={s.label} className="bg-navy-975 p-4">
                  <dt className="font-display text-2xl font-bold uppercase tracking-tight text-copper-400">
                    {s.value}
                  </dt>
                  <dd className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-navy-300">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ============ VALUES ============ */}
      <section className="section border-y border-navy-800 bg-navy-950">
        <div className="container-px">
          <div className="max-w-2xl reveal">
            <span className="eyebrow">What we believe</span>
            <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              How we run.
            </h2>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden border border-navy-800 bg-navy-800 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: PhoneIcon,
                title: "Real answers, every call",
                body: "No answering service. No voicemail at 2am. A live dispatcher picks up 24/7/365.",
              },
              {
                icon: ClockIcon,
                title: "Fast is the whole job",
                body: "45-minute response across Raleigh, the Triangle, and Wilmington. Every minute of water damage compounds.",
              },
              {
                icon: ShieldIcon,
                title: "Insurance handled",
                body: "We document in carrier-ready format, meet your adjuster on-site, and keep the claim moving.",
              },
              {
                icon: CheckCircleIcon,
                title: "One crew, end to end",
                body: "Mitigation, contents, and rebuild by the same team. No five-contractor relay.",
              },
            ].map((v, i) => (
              <div key={i} className="bg-navy-975 p-6 reveal" style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                <span className="flex h-11 w-11 items-center justify-center border border-copper-500/40 bg-copper-500/10 text-copper-400">
                  <v.icon className="h-5 w-5" />
                </span>
                <p className="mt-4 font-display text-base font-bold uppercase tracking-tight text-white">
                  {v.title}
                </p>
                <p className="mt-1 text-sm text-navy-300">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TIMELINE ============ */}
      <section className="section">
        <div className="container-px">
          <div className="max-w-2xl reveal">
            <span className="eyebrow">The road here</span>
            <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              Built one job at a time.
            </h2>
          </div>

          <ol className="mt-10 relative border-l-2 border-navy-800 pl-6 sm:pl-10">
            {timeline.map((t, i) => (
              <li
                key={i}
                className="relative mb-9 last:mb-0 reveal"
                style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
              >
                <span
                  className="absolute -left-[1.92rem] top-1 flex h-4 w-4 items-center justify-center bg-copper-400 sm:-left-[3.05rem]"
                  aria-hidden="true"
                >
                  <span className="h-2 w-2 bg-navy-975" />
                </span>
                <p className="font-display text-2xl font-bold uppercase tracking-tight text-copper-400">
                  {t.year}
                </p>
                <p className="mt-1 font-display text-lg font-bold uppercase tracking-tight text-white">
                  {t.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-navy-300">
                  {t.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ CREDENTIALS ============ */}
      <section className="section border-t border-navy-800 bg-navy-950">
        <div className="container-px grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">Credentials</span>
            <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              Certified.<br />Licensed. Insured.
            </h2>
          </div>
          <div className="lg:col-span-7">
            <dl className="grid gap-px overflow-hidden border border-navy-800 bg-navy-800 sm:grid-cols-2">
              {[
                { label: "Certification", value: site.certification },
                { label: "License", value: site.license },
                { label: "Headquarters", value: `${site.headquarters.city}, ${site.headquarters.state}` },
                { label: "Hours", value: "24/7/365 — including holidays" },
              ].map((c) => (
                <div key={c.label} className="bg-navy-975 p-6">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.18em] text-copper-300">
                    {c.label}
                  </dt>
                  <dd className="mt-1.5 text-base font-semibold text-white">
                    {c.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex items-center gap-3 border border-navy-800 bg-navy-900/40 p-5">
              <MapPinIcon className="h-5 w-5 shrink-0 text-copper-400" />
              <p className="text-sm text-navy-200">
                Locally owned in Fuquay-Varina. Crews staged across the Triangle
                and Wilmington for fast response.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CallToAction variant="night" />
    </>
  );
}
