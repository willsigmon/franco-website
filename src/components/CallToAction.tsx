import Link from "next/link";
import { site } from "@/lib/site";
import { PhoneIcon, ArrowRightIcon, CheckCircleIcon } from "@/components/icons";

type CTAProps = {
  title?: string;
  body?: string;
  variant?: "split" | "compact" | "night";
};

export function CallToAction({
  title = "Need a crew on the way — right now?",
  body = "Call now and a live dispatcher will route a crew to your address — usually within 45 minutes. We coordinate with your insurance from the first call.",
  variant = "night",
}: CTAProps) {
  if (variant === "compact") {
    return (
      <section className="section">
        <div className="container-px">
          <div className="relative overflow-hidden border-2 border-copper-500/40 bg-navy-900 p-8 text-center sm:p-12">
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(148,170,193,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,170,193,0.06) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
              aria-hidden="true"
            />
            <div className="relative">
              <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
                {title}
              </h2>
              <p className="mx-auto mt-3 max-w-2xl prose-quiet">{body}</p>
              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a href={site.phoneHref} className="btn-primary">
                  <PhoneIcon className="h-4 w-4" />
                  Call {site.phone}
                </a>
                <Link href="/contact" className="btn-secondary">
                  Request callback <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === "split") {
    return (
      <section className="section">
        <div className="container-px">
          <div className="grid overflow-hidden border border-navy-800 lg:grid-cols-2">
            <div className="bg-navy-900 p-8 sm:p-12 lg:p-14">
              <span className="eyebrow">Available 24/7/365</span>
              <h2 className="mt-4 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 prose-quiet">{body}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={site.phoneHref} className="btn-primary">
                  <PhoneIcon className="h-4 w-4" />
                  Call {site.phone}
                </a>
                <Link href="/contact" className="btn-secondary">
                  Request callback <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="relative hidden bg-navy-950 lg:block">
              <div className="relative flex h-full flex-col justify-center gap-5 p-12">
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

  // Night — full-bleed photo with dark navy overlay, white-on-amber emergency CTA
  return (
    <section className="section">
      <div className="container-px">
        <div className="relative overflow-hidden">
          {/* Photo bg */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1600&q=80"
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(10,22,34,0.85) 0%, rgba(10,22,34,0.95) 100%), linear-gradient(115deg, rgba(204,105,19,0.22) 0%, transparent 50%)",
              }}
              aria-hidden="true"
            />
          </div>

          <div className="relative grid items-center gap-8 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
            <div>
              <span className="eyebrow">Live dispatch — 24/7/365</span>
              <h2 className="mt-4 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl lg:text-5xl">
                Disaster doesn&apos;t wait.<br />
                <span className="text-copper-400">Neither do we.</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-navy-200">
                {body}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={site.phoneHref} className="btn-emergency group">
                  <PhoneIcon className="h-4 w-4" />
                  Call {site.phone}
                </a>
                <Link href="/contact" className="btn-secondary">
                  Request callback <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <ul className="grid gap-3 lg:justify-self-end">
              {[
                "Real person answers — no answering service",
                "45-min response across Triangle & Cape Fear",
                "Insurance claim handled from day one",
                "Same crew: mitigation, contents, rebuild",
              ].map((line) => (
                <li
                  key={line}
                  className="flex items-center gap-3 border border-navy-800 bg-navy-975/70 px-4 py-3 backdrop-blur-sm"
                >
                  <CheckCircleIcon className="h-5 w-5 shrink-0 text-copper-400" />
                  <span className="text-sm text-navy-100">{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-l-2 border-copper-500 pl-4">
      <p className="font-display text-2xl font-bold uppercase tracking-tight text-white">
        {value}
      </p>
      <p className="text-xs uppercase tracking-[0.18em] text-navy-300">{label}</p>
    </div>
  );
}
