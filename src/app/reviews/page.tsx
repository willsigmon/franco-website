import type { Metadata } from "next";
import { site, reviews, photos } from "@/lib/site";
import { ReviewCard, Stars } from "@/components/ReviewCard";
import { CallToAction } from "@/components/CallToAction";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import {
  PhoneIcon,
  ShieldIcon,
  CheckCircleIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: `Reviews — ${site.rating} / 5 stars from NC homeowners`,
  description: `Read verified reviews from ${site.name} customers across Raleigh, the Triangle, and Wilmington, NC. ${site.rating}/5 stars from ${site.reviewCount} homeowners.`,
  alternates: { canonical: "/reviews" },
  openGraph: {
    title: `Reviews | ${site.name}`,
    description: `${site.rating} / 5 stars from ${site.reviewCount} NC homeowners.`,
    url: `${site.url}/reviews`,
    type: "website",
  },
};

export default function ReviewsPage() {
  const ratingCounts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }));
  const total = reviews.length;
  const avg = (reviews.reduce((sum, r) => sum + r.rating, 0) / total).toFixed(1);

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden border-b border-navy-800">
        <div className="absolute inset-0">
          <img
            src={photos.handshake}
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

        <div className="container-px relative py-12 sm:py-16 lg:py-20">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Reviews" }]} />

          <div className="mt-7 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7 reveal">
              <span className="eyebrow">
                {site.reviewCount} verified reviews
              </span>
              <h1 className="mt-5 font-display text-[clamp(2.5rem,6vw,4.75rem)] font-bold uppercase leading-[0.92] tracking-tight text-white">
                {site.rating} / 5 from<br />
                <span className="text-copper-400">NC homeowners.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-200">
                Real reviews from real customers across Raleigh, the Triangle,
                and Wilmington. We earn every star by answering the phone,
                showing up fast, and finishing the job.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="border-2 border-copper-500/30 bg-navy-900/60 p-6 backdrop-blur sm:p-8">
                <div className="flex items-end gap-5">
                  <p className="font-display text-6xl font-bold uppercase tracking-tight text-copper-400">
                    {avg}
                  </p>
                  <div className="pb-1">
                    <Stars rating={5} />
                    <p className="mt-1.5 text-xs uppercase tracking-[0.18em] text-navy-300">
                      {total} recent verified reviews
                    </p>
                  </div>
                </div>
                <ul className="mt-6 space-y-2">
                  {ratingCounts.map((rc) => (
                    <li key={rc.star} className="flex items-center gap-3 text-sm">
                      <span className="w-12 text-[11px] font-bold uppercase tracking-[0.16em] text-navy-300">
                        {rc.star} star
                      </span>
                      <div className="h-2 flex-1 overflow-hidden bg-navy-800">
                        <div
                          className="h-full bg-copper-400"
                          style={{ width: `${(rc.count / total) * 100}%` }}
                        />
                      </div>
                      <span className="w-6 text-right tabular-nums text-navy-400">
                        {rc.count}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex items-center gap-2 border-t border-navy-800 pt-5 text-[11px] font-bold uppercase tracking-[0.18em] text-navy-300">
                  <span className="inline-flex h-1.5 w-1.5 rounded-full bg-copper-400" aria-hidden="true" />
                  Verified across Google · BBB · Facebook
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ REVIEWS GRID ============ */}
      <section className="section">
        <div className="container-px">
          <div className="grid gap-px overflow-hidden border border-navy-800 bg-navy-800 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r, i) => (
              <div key={`${r.author}-${i}`} className="bg-navy-975">
                <ReviewCard review={r} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TRUST STATEMENT ============ */}
      <section className="section border-t border-navy-800 bg-navy-950">
        <div className="container-px">
          <div className="mx-auto max-w-3xl border-2 border-copper-500/30 bg-copper-500/[0.04] p-8 text-center sm:p-12">
            <ShieldIcon className="mx-auto h-12 w-12 text-copper-400" />
            <h2 className="mt-4 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
              We answer every call.
            </h2>
            <p className="mt-4 prose-quiet">
              The #1 thing customers tell us: we actually picked up the phone.
              A live dispatcher answers 24/7 — no queue, no voicemail, no
              answering service.
            </p>
            <ul className="mx-auto mt-7 grid max-w-md gap-3 text-left">
              {[
                "Live answer 24/7/365 — including holidays",
                `${site.responseTime} response across Triangle & Cape Fear`,
                "One contractor: mitigation, contents, and rebuild",
              ].map((line) => (
                <li key={line} className="flex items-start gap-3 text-sm text-navy-100">
                  <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-copper-400" />
                  {line}
                </li>
              ))}
            </ul>
            <a href={site.phoneHref} className="btn-emergency group mt-8">
              <PhoneIcon className="h-4 w-4" />
              Call {site.phone}
            </a>
          </div>
        </div>
      </section>

      <CallToAction variant="compact" />
    </>
  );
}
