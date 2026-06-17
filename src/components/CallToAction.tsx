import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { site } from "@/lib/site";

type CTAProps = {
  title?: string;
  body?: string;
  variant?: "split" | "compact";
};

export function CallToAction({
  title = "Need a restoration crew on the way?",
  body = "Call now and a live dispatcher will route a crew to your address — usually within 45 minutes. We coordinate with your insurance from the first call.",
  variant = "split",
}: CTAProps) {
  if (variant === "compact") {
    return (
      <section className="section">
        <div className="container-px">
          <div className="overflow-hidden rounded-2xl border border-copper-500/30 bg-hero-radial bg-navy-900 p-8 text-center sm:p-12">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">{title}</h2>
            <p className="mx-auto mt-3 max-w-2xl prose-quiet">{body}</p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={site.phoneHref} className="btn-primary">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {site.phone}
              </a>
              <Link href="/contact" className="btn-secondary">
                Request callback <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container-px">
        <div className="grid overflow-hidden rounded-3xl border border-navy-800 bg-navy-900 lg:grid-cols-2">
          <div className="bg-hero-radial p-8 sm:p-12 lg:p-14">
            <span className="eyebrow">Available 24/7/365</span>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">{title}</h2>
            <p className="mt-4 prose-quiet">{body}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={site.phoneHref} className="btn-primary">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {site.phone}
              </a>
              <Link href="/contact" className="btn-secondary">
                Request callback <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="relative hidden bg-navy-950 lg:block">
            <div className="absolute inset-0 bg-gradient-to-br from-copper-500/10 via-transparent to-navy-900" />
            <div className="relative flex h-full flex-col justify-center gap-4 p-12">
              <Stat label="Avg. response time" value={site.responseTime} />
              <Stat label="Google rating" value={`${site.rating} / 5`} />
              <Stat label="Years restoring NC homes" value={site.yearsInBusiness} />
              <Stat label="Certification" value={site.certification} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-l-2 border-copper-500 pl-4">
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-sm text-navy-300">{label}</p>
    </div>
  );
}
