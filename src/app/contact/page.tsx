import type { Metadata } from "next";
import { Phone, Mail, Clock, MapPin, ShieldCheck, MessageSquare } from "lucide-react";
import { site } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Contact — 24/7 Emergency Restoration",
  description: `Contact ${site.name} for 24/7 emergency restoration across Raleigh, the Triangle, and Wilmington, NC. Call ${site.phone} any time.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact ${site.name}`,
    description: `24/7 emergency restoration. Call ${site.phone} any time.`,
    url: `${site.url}/contact`,
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-navy-800 bg-hero-radial">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-950 to-navy-900" />
        <div className="container-px relative py-12 sm:py-16 lg:py-20">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
          <div className="mt-6 max-w-3xl">
            <span className="eyebrow">
              <MessageSquare className="h-3.5 w-3.5" />
              We answer 24/7
            </span>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
              Let&apos;s get a crew on the way
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-navy-200">
              For an active emergency, calling is always fastest. Otherwise, send us the details and
              our dispatcher will reach out shortly.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-px grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-bold text-white">Call us — we&apos;ll answer</h2>
            <p className="mt-3 prose-quiet">
              Every call is answered by a real person, 24/7/365. For active emergencies, calling is
              the fastest path to a crew on the way.
            </p>

            <a
              href={site.phoneHref}
              className="mt-6 flex items-center gap-4 rounded-2xl border border-copper-500/40 bg-copper-500/10 p-5 transition hover:bg-copper-500/20"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-copper-500 text-navy-950">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wider text-copper-300">
                  24/7 Emergency
                </span>
                <span className="block text-xl font-bold text-white">{site.phone}</span>
              </span>
            </a>

            <ul className="mt-8 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-copper-400" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Email</p>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-navy-200 transition hover:text-copper-300"
                  >
                    {site.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 text-copper-400" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Hours</p>
                  <p className="text-navy-200">{site.hours}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-copper-400" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Headquarters</p>
                  <p className="text-navy-200">
                    {site.headquarters.city}, {site.headquarters.state} — serving the Triangle &amp;
                    Wilmington
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 text-copper-400" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Credentials</p>
                  <p className="text-navy-200">
                    {site.certification} · {site.license}
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold text-white">Send us the details</h2>
            <p className="mt-3 prose-quiet">
              Fill this out and our dispatcher will reach out shortly. For active emergencies right
              now, call us directly.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
