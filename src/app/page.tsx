import Link from "next/link";
import {
  Phone,
  ShieldCheck,
  Clock,
  Star,
  Droplets,
  CheckCircle2,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { site, services, serviceAreas, reviews, trustStats } from "@/lib/site";
import { CallToAction } from "@/components/CallToAction";
import { ServiceGrid, ServiceAreaGrid } from "@/components/ServiceGrid";
import { ReviewCard, Stars } from "@/components/ReviewCard";
import { ServiceIcon } from "@/components/ServiceIcon";

export default function HomePage() {
  const featuredReviews = reviews.slice(0, 6);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero-radial">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-950 to-navy-900" />
        <div className="container-px relative grid items-center gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <span className="eyebrow">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-copper-400 opacity-75 animate-pulse-ring" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-copper-500" />
              </span>
              24/7 emergency response — Raleigh · Triangle · Wilmington
            </span>

            <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              When disaster hits,{" "}
              <span className="bg-gradient-to-r from-copper-300 to-copper-500 bg-clip-text text-transparent">
                a real crew is on the way
              </span>{" "}
              in 45 minutes.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-200">
              Franco Restorations is a family-owned, IICRC-certified restoration company serving
              Raleigh, the Triangle, and Wilmington. Water, fire, mold, storm, contents, and full
              reconstruction — coordinated directly with your insurance, start to finish.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={site.phoneHref} className="btn-emergency">
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call {site.phone}
              </a>
              <Link href="/contact" className="btn-secondary">
                Request a callback <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {trustStats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-navy-800 bg-navy-900/60 p-4 text-center backdrop-blur"
                >
                  <dt className="text-2xl font-black text-copper-400">{s.value}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-wider text-navy-300">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-navy-800 bg-navy-900/70 p-8 shadow-2xl backdrop-blur">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-white">Active emergency?</h2>
                <Stars rating={5} />
              </div>
              <p className="mt-3 text-sm text-navy-200">
                Call now — a live dispatcher will have a crew en route within minutes. No queue, no
                voicemail, no answering service.
              </p>
              <a href={site.phoneHref} className="btn-primary mt-5 w-full justify-center text-lg">
                <Phone className="h-5 w-5" aria-hidden="true" />
                {site.phone}
              </a>
              <ul className="mt-6 space-y-3 text-sm text-navy-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-copper-400" aria-hidden="true" />
                  Live answer 24/7/365 — including holidays
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-copper-400" aria-hidden="true" />
                  We coordinate with your insurance from day one
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-copper-400" aria-hidden="true" />
                  One contractor: mitigation, contents, and rebuild
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-navy-800 bg-navy-900/40">
        <div className="container-px grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Star, title: `${site.rating} / 5 stars`, body: `${site.reviewCount} verified reviews across Google, Facebook & BBB` },
            { icon: ShieldCheck, title: site.certification, body: "Industry-standard training for water, fire, and mold remediation" },
            { icon: Clock, title: site.responseTime, body: "Target response across Raleigh, the Triangle, and Wilmington" },
            { icon: MapPin, title: `${site.yearsInBusiness} years NC-based`, body: "Locally owned in Fuquay-Varina — not a national call center" },
          ].map((t, i) => (
            <div key={i} className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-copper-500/15 text-copper-400 ring-1 ring-inset ring-copper-500/30">
                <t.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-bold text-white">{t.title}</p>
                <p className="mt-0.5 text-sm text-navy-300">{t.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="section">
        <div className="container-px">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">What we do</span>
              <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
                One crew for the entire loss
              </h2>
              <p className="mt-3 prose-quiet">
                From the first emergency call to the final walkthrough, we handle every step —
                mitigation, contents, and reconstruction — so you have one number to call.
              </p>
            </div>
            <Link href="/services/emergency-services" className="btn-ghost">
              All services <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10">
            <ServiceGrid />
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section bg-navy-900/40">
        <div className="container-px">
          <div className="max-w-2xl">
            <span className="eyebrow">How it works</span>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              From emergency to move-in ready
            </h2>
            <p className="mt-3 prose-quiet">
              We&apos;ve spent 10+ years refining a process that takes the burden off you and keeps the
              insurance claim moving.
            </p>
          </div>
          <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Call 24/7",
                body: "Live dispatcher answers immediately and routes a crew to your address.",
              },
              {
                step: "02",
                title: "We stabilize",
                body: "We stop the source — extract water, tarp the roof, board up, contain mold.",
              },
              {
                step: "03",
                title: "Insurance handled",
                body: "We document everything and meet your adjuster on-site to scope the work.",
              },
              {
                step: "04",
                title: "We rebuild",
                body: "The same crew rebuilds your home — framing, drywall, floors, finishes.",
              },
            ].map((p, i) => (
              <li key={i} className="card relative">
                <span className="text-3xl font-black text-copper-500/40">{p.step}</span>
                <h3 className="mt-2 text-lg font-bold text-white">{p.title}</h3>
                <p className="mt-2 prose-quiet">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section">
        <div className="container-px">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">Why homeowners trust us</span>
              <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
                {site.rating} / 5 stars from {site.reviewCount} NC homeowners
              </h2>
            </div>
            <Link href="/reviews" className="btn-ghost">
              All reviews <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredReviews.map((r) => (
              <ReviewCard key={r.author + r.service} review={r} />
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE AREAS */}
      <section className="section bg-navy-900/40">
        <div className="container-px grid gap-10 lg:grid-cols-2">
          <div className="max-w-xl">
            <span className="eyebrow">Where we work</span>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Locally based. Across the Triangle &amp; Cape Fear.
            </h2>
            <p className="mt-3 prose-quiet">
              From our Fuquay-Varina HQ we reach most of the Triangle within 45 minutes. Our
              Wilmington crews are staged for fast hurricane response along the Cape Fear coast.
            </p>
            <div className="mt-6 space-y-4">
              {serviceAreas.map((a) => (
                <Link
                  key={a.slug}
                  href={`/service-areas/${a.slug}`}
                  className="flex items-center justify-between rounded-xl border border-navy-800 bg-navy-900/60 p-4 transition hover:border-copper-500/60 hover:bg-navy-900"
                >
                  <div>
                    <p className="font-bold text-white">{a.name}</p>
                    <p className="text-sm text-navy-300">{a.region}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-copper-400" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-navy-800 bg-navy-900/60 p-8">
            <h3 className="text-lg font-bold text-white">Cities we serve</h3>
            <div className="mt-5 space-y-6">
              {serviceAreas.map((a) => (
                <div key={a.slug}>
                  <p className="text-sm font-semibold uppercase tracking-wider text-copper-300">
                    {a.shortName}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {a.cities.map((c) => (
                      <li
                        key={c}
                        className="rounded-full border border-navy-700 bg-navy-950/60 px-3 py-1 text-xs text-navy-200"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-2 rounded-lg bg-copper-500/10 p-4 text-sm text-copper-200">
              <Droplets className="h-4 w-4 shrink-0" aria-hidden="true" />
              Don&apos;t see your town? Call us — we cover most of central &amp; coastal NC.
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CallToAction />

      {/* ICON GRID HIDDEN — keep ServiceIcon referenced for type-safety */}
      <span className="sr-only">
        <ServiceIcon name="droplets" className="h-4 w-4" />
      </span>
    </>
  );
}
