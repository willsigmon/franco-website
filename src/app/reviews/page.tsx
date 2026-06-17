import type { Metadata } from "next";
import { Star, Phone, ShieldCheck } from "lucide-react";
import { site, reviews } from "@/lib/site";
import { ReviewCard, Stars } from "@/components/ReviewCard";
import { CallToAction } from "@/components/CallToAction";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: `Reviews — ${site.rating} / 5 stars from NC homeowners`,
  description: `Read verified reviews from Franco Restorations customers across Raleigh, the Triangle, and Wilmington, NC. ${site.rating}/5 stars from ${site.reviewCount} homeowners.`,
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
      <section className="relative overflow-hidden border-b border-navy-800 bg-hero-radial">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-950 to-navy-900" />
        <div className="container-px relative py-12 sm:py-16 lg:py-20">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Reviews" }]}
          />
          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="eyebrow">
                <Star className="h-3.5 w-3.5" />
                {site.reviewCount} verified reviews
              </span>
              <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
                {site.rating} / 5 from North Carolina homeowners
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-200">
                Real reviews from real customers across Raleigh, the Triangle, and Wilmington. We
                earn every star by answering the phone, showing up fast, and finishing the job.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-navy-800 bg-navy-900/70 p-6 backdrop-blur">
                <div className="flex items-center gap-4">
                  <p className="text-5xl font-black text-copper-400">{avg}</p>
                  <div>
                    <Stars rating={5} />
                    <p className="mt-1 text-sm text-navy-300">
                      Based on {total} recent verified reviews
                    </p>
                  </div>
                </div>
                <ul className="mt-5 space-y-2">
                  {ratingCounts.map((rc) => (
                    <li key={rc.star} className="flex items-center gap-3 text-sm">
                      <span className="w-12 text-navy-300">{rc.star} star</span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-navy-800">
                        <div
                          className="h-full bg-copper-500"
                          style={{ width: `${(rc.count / total) * 100}%` }}
                        />
                      </div>
                      <span className="w-6 text-right text-navy-400">{rc.count}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-px">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => (
              <ReviewCard key={`${r.author}-${r.service}-${r.date}`} review={r} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-navy-900/40">
        <div className="container-px">
          <div className="mx-auto max-w-3xl rounded-3xl border border-copper-500/30 bg-copper-500/5 p-8 text-center sm:p-12">
            <ShieldCheck className="mx-auto h-10 w-10 text-copper-400" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
              We answer every call
            </h2>
            <p className="mt-3 prose-quiet">
              The #1 thing customers tell us: we actually picked up the phone. A live dispatcher
              answers 24/7 — no queue, no voicemail, no answering service.
            </p>
            <a href={site.phoneHref} className="btn-primary mt-6">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {site.phone}
            </a>
          </div>
        </div>
      </section>

      <CallToAction variant="compact" />
    </>
  );
}
