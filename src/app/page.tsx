import Link from "next/link";
import { site, services, serviceAreas, reviews, trustStats, photos } from "@/lib/site";
import { CallToAction } from "@/components/CallToAction";
import { ServiceGrid } from "@/components/ServiceGrid";
import { ReviewCard } from "@/components/ReviewCard";
import {
  PhoneIcon,
  ShieldIcon,
  ClockIcon,
  MapPinIcon,
  StarIcon,
  ArrowRightIcon,
  DropletIcon,
  CheckCircleIcon,
} from "@/components/icons";

export default function HomePage() {
  const featuredReviews = reviews.slice(0, 3);

  return (
    <>
      {/* ================== HERO — split layout with photo ================== */}
      <section className="relative overflow-hidden border-b border-navy-800 bg-navy-975">
        {/* Photo right */}
        <div className="absolute inset-0 lg:right-[42%] lg:left-0 lg:inset-y-0">
          <img
            src={photos.heroMain}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(10,22,34,0.55) 0%, rgba(10,22,34,0.85) 65%, rgba(10,22,34,1) 100%), linear-gradient(180deg, rgba(10,22,34,0.3) 0%, rgba(10,22,34,0.8) 100%)",
            }}
            aria-hidden="true"
          />
        </div>

        <div className="container-px relative grid items-stretch gap-10 py-12 lg:min-h-[680px] lg:grid-cols-12 lg:py-20">
          {/* Left: headline + CTAs */}
          <div className="lg:col-span-7 reveal">
            <span className="eyebrow">
              <span className="relative flex h-2 w-2">
                <span
                  className="absolute inline-flex h-full w-full rounded-full bg-copper-400 opacity-75 motion-safe:animate-pulse-ring"
                  aria-hidden="true"
                />
                <span
                  className="relative inline-flex h-2 w-2 rounded-full bg-copper-400"
                  aria-hidden="true"
                />
              </span>
              Live now · 24/7 Emergency Response
            </span>

            <h1 className="mt-6 font-display text-[clamp(2.5rem,6vw,4.75rem)] font-bold uppercase leading-[0.92] tracking-tight text-white">
              When disaster hits,
              <span className="block text-copper-400">a real crew</span>
              <span className="block">is on the way</span>
              <span className="block text-navy-300">
                in <span className="text-white">45 minutes.</span>
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-relaxed text-navy-200">
              Franco Restorations is a family-owned, IICRC-certified restoration
              company serving Raleigh, the Triangle, and Wilmington. Water, fire,
              mold, storm, contents, and full reconstruction — one crew, your
              insurance handled start to finish.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={site.phoneHref} className="btn-emergency group">
                <PhoneIcon className="h-5 w-5" />
                Call {site.phone}
              </a>
              <Link href="/contact" className="btn-secondary">
                Request a callback
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>

            {/* Quick proof bar */}
            <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-px overflow-hidden border border-navy-800 bg-navy-800 sm:grid-cols-4">
              {trustStats.map((s) => (
                <div key={s.label} className="bg-navy-950/85 p-4 backdrop-blur">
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

          {/* Right: emergency dispatch card */}
          <div className="lg:col-span-5 lg:pl-8 reveal" style={{ ["--reveal-delay" as string]: "120ms" }}>
            <div className="flex h-full flex-col justify-center gap-5 border-2 border-ember-500/50 bg-ember-600/[0.04] p-7 backdrop-blur-md sm:p-9">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.24em] text-ember-400">
                    Active emergency
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-tight text-white">
                    Talk to a real person
                  </h2>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-ember-500/50 text-ember-400">
                  <AlertPulse />
                </span>
              </div>

              <p className="text-sm leading-relaxed text-navy-200">
                Call now — a live dispatcher answers in three rings. We&apos;ll
                have a crew en route within minutes. No queue, no voicemail, no
                answering service.
              </p>

              <a href={site.phoneHref} className="btn-emergency group w-full justify-center text-base sm:text-lg">
                <PhoneIcon className="h-5 w-5" />
                {site.phone}
              </a>

              <ul className="space-y-3 border-t border-navy-800 pt-5 text-sm text-navy-100">
                {[
                  "Live answer 24/7/365 — including holidays",
                  "We coordinate with your insurance from day one",
                  "One contractor: mitigation, contents, and rebuild",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-copper-400" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================== TRUST STRIP ================== */}
      <section className="border-b border-navy-800 bg-navy-950">
        <div className="container-px grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: StarIcon, title: `${site.rating} / 5 stars`, body: `${site.reviewCount} verified reviews across Google, BBB & Facebook` },
            { icon: ShieldIcon, title: site.certification, body: "Industry-standard training for water, fire, and mold remediation" },
            { icon: ClockIcon, title: site.responseTime, body: "Target response across Raleigh, the Triangle, and Wilmington" },
            { icon: MapPinIcon, title: `${site.yearsInBusiness} years NC-based`, body: "Locally owned in Fuquay-Varina — not a national call center" },
          ].map((t, i) => (
            <div key={i} className="flex items-start gap-4 reveal" style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-copper-500/40 bg-copper-500/10 text-copper-400">
                <t.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-base font-bold uppercase tracking-tight text-white">
                  {t.title}
                </p>
                <p className="mt-1 text-sm text-navy-300">{t.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================== SERVICES BENTO ================== */}
      <section className="section">
        <div className="container-px">
          <div className="grid items-end gap-6 sm:grid-cols-2 reveal">
            <div>
              <span className="eyebrow">What we do</span>
              <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
                One crew.<br />The entire loss.
              </h2>
            </div>
            <p className="prose-quiet sm:justify-self-end sm:text-right sm:max-w-md">
              From the first emergency call to the final walkthrough, we handle
              every step — mitigation, contents, and reconstruction — so you have
              one number to call.
            </p>
          </div>

          <div className="mt-10 reveal">
            <ServiceGrid />
          </div>
        </div>
      </section>

      {/* ================== PROCESS ================== */}
      <section className="section border-y border-navy-800 bg-navy-950">
        <div className="container-px">
          <div className="max-w-2xl reveal">
            <span className="eyebrow">How it works</span>
            <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              From emergency<br />to move-in ready.
            </h2>
            <p className="mt-4 prose-quiet">
              We&apos;ve spent 10+ years refining a process that takes the burden
              off you and keeps the insurance claim moving.
            </p>
          </div>

          <ol className="mt-12 grid gap-px overflow-hidden border border-navy-800 bg-navy-800 md:grid-cols-2 lg:grid-cols-4">
            {[
              { step: "01", title: "Call 24/7", body: "Live dispatcher answers immediately and routes a crew to your address." },
              { step: "02", title: "We stabilize", body: "We stop the source — extract water, tarp the roof, board up, contain mold." },
              { step: "03", title: "Insurance handled", body: "We document everything and meet your adjuster on-site to scope the work." },
              { step: "04", title: "We rebuild", body: "The same crew rebuilds your home — framing, drywall, floors, finishes." },
            ].map((p, i) => (
              <li
                key={p.step}
                className="group relative flex flex-col gap-3 bg-navy-975 p-7 reveal"
                style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
              >
                <span className="font-display text-5xl font-bold text-copper-500/30">
                  {p.step}
                </span>
                <h3 className="font-display text-xl font-bold uppercase tracking-tight text-white">
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed text-navy-300">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================== BEFORE/AFTER CASE STUDY ================== */}
      <section className="section">
        <div className="container-px">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 reveal">
              <span className="eyebrow">Recent work</span>
              <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
                Basement rebuild.<br />Cary, NC.
              </h2>
              <p className="mt-5 prose-strong">
                Water heater burst at 11pm flooded a finished basement. We had a
                crew on-site in 38 minutes, extracted 2,400 gallons, dried the
                structure, and rebuilt — new framing, drywall, LVP, and trim.
              </p>
              <dl className="mt-8 grid grid-cols-3 gap-px overflow-hidden border border-navy-800 bg-navy-800">
                <Stat label="Response" value="38 min" />
                <Stat label="Water out" value="2,400 gal" />
                <Stat label="Rebuild" value="4 weeks" />
              </dl>
              <Link href="/reviews" className="btn-ghost mt-6 inline-flex">
                Read more reviews
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 lg:pl-8">
              <div className="grid gap-4 sm:grid-cols-2 reveal">
                <figure className="relative overflow-hidden border border-navy-800">
                  <img
                    src={photos.floodedRoom}
                    alt="Flooded finished basement before restoration"
                    className="aspect-[4/5] w-full object-cover"
                    loading="lazy"
                  />
                  <figcaption className="absolute left-3 top-3 bg-navy-975/90 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-ember-400">
                    Before
                  </figcaption>
                </figure>
                <figure className="relative overflow-hidden border border-navy-800 sm:mt-8">
                  <img
                    src={photos.hardwoodFloor}
                    alt="Finished basement after reconstruction"
                    className="aspect-[4/5] w-full object-cover"
                    loading="lazy"
                  />
                  <figcaption className="absolute left-3 top-3 bg-navy-975/90 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-copper-300">
                    After
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================== REVIEWS ================== */}
      <section className="section border-t border-navy-800 bg-navy-950">
        <div className="container-px">
          <div className="grid items-end gap-6 sm:grid-cols-2 reveal">
            <div>
              <span className="eyebrow">Why homeowners trust us</span>
              <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
                {site.rating} / 5 from<br />NC homeowners.
              </h2>
            </div>
            <p className="prose-quiet sm:justify-self-end sm:text-right sm:max-w-md">
              Real reviews from real customers across Raleigh, the Triangle, and
              Wilmington. We earn every star by answering the phone, showing up
              fast, and finishing the job.
            </p>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden border border-navy-800 bg-navy-800 sm:grid-cols-2 lg:grid-cols-3">
            {featuredReviews.map((r, i) => (
              <div key={`${r.author}-${i}`} className="bg-navy-975">
                <ReviewCard review={r} />
              </div>
            ))}
          </div>
          <div className="mt-8 reveal">
            <Link href="/reviews" className="btn-secondary">
              All reviews
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================== SERVICE AREAS ================== */}
      <section className="section">
        <div className="container-px">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="max-w-xl reveal">
              <span className="eyebrow">Where we work</span>
              <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
                Triangle HQ.<br />Cape Fear ready.
              </h2>
              <p className="mt-5 prose-quiet">
                From our Fuquay-Varina HQ we reach most of the Triangle within
                45 minutes. Our Wilmington crews are staged for fast hurricane
                response along the Cape Fear coast.
              </p>
              <div className="mt-7 grid gap-3">
                {serviceAreas.map((a) => (
                  <Link
                    key={a.slug}
                    href={`/service-areas/${a.slug}`}
                    className="group flex items-center justify-between border border-navy-800 bg-navy-900/40 p-5 transition hover:border-copper-500/60 hover:bg-navy-900"
                  >
                    <div>
                      <p className="font-display text-xl font-bold uppercase tracking-tight text-white">
                        {a.shortName}
                      </p>
                      <p className="mt-0.5 text-sm text-navy-300">{a.region}</p>
                    </div>
                    <ArrowRightIcon className="h-5 w-5 text-copper-400 transition group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Wilmington spotlight */}
            <Link
              href="/service-areas/wilmington"
              className="group relative overflow-hidden border border-navy-800 reveal"
              style={{ ["--reveal-delay" as string]: "120ms" }}
            >
              <img
                src={photos.wilmingtonSkyline}
                alt="Wilmington NC skyline along the Cape Fear River"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(10,22,34,0.4) 0%, rgba(10,22,34,0.95) 100%)",
                }}
                aria-hidden="true"
              />
              <div className="relative flex h-full min-h-[420px] flex-col justify-end p-8">
                <span className="eyebrow self-start">Coastal NC</span>
                <p className="mt-4 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
                  Wilmington &<br />Cape Fear.
                </p>
                <p className="mt-3 max-w-sm text-sm text-navy-200">
                  Hurricane staging, coastal mold, humidity damage. Crews ready
                  before the storm rolls in.
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-copper-300">
                  See Wilmington services
                  <ArrowRightIcon className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ================== CTA NIGHT ================== */}
      <CallToAction />

      {/* Keeps DropletIcon referenced for tree-shake safety */}
      <span className="sr-only">
        <DropletIcon className="h-4 w-4" />
        <StarIcon className="h-4 w-4" />
      </span>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-navy-975 p-4">
      <dt className="font-display text-xl font-bold uppercase tracking-tight text-copper-400">
        {value}
      </dt>
      <dd className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-navy-300">
        {label}
      </dd>
    </div>
  );
}

function AlertPulse() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <path
        d="M12 2L22 20H2L12 2z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      />
      <path d="M12 9v5M12 17v.5" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}
