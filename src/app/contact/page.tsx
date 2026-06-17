import type { Metadata } from "next";
import { site } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import {
  PhoneIcon,
  MailIcon,
  ClockIcon,
  MapPinIcon,
  ShieldIcon,
  MessageIcon,
} from "@/components/icons";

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
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden border-b border-navy-800 bg-navy-975">
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(148,170,193,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,170,193,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
          aria-hidden="true"
        />

        <div className="container-px relative py-12 sm:py-16 lg:py-20">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
          <div className="mt-7 max-w-3xl reveal">
            <span className="eyebrow">
              <MessageIcon className="h-3.5 w-3.5" />
              We answer 24/7
            </span>
            <h1 className="mt-5 font-display text-[clamp(2.5rem,6vw,4.75rem)] font-bold uppercase leading-[0.92] tracking-tight text-white">
              Let&apos;s get a crew<br />
              <span className="text-copper-400">on the way.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-200">
              For an active emergency, calling is always fastest. Otherwise,
              send us the details and our dispatcher will reach out shortly.
            </p>
          </div>
        </div>
      </section>

      {/* ============ CONTACT BODY ============ */}
      <section className="section">
        <div className="container-px grid gap-12 lg:grid-cols-12">
          {/* LEFT: contact methods */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
              Call us —<br />we&apos;ll answer.
            </h2>
            <p className="mt-3 prose-quiet">
              Every call is answered by a real person, 24/7/365. For active
              emergencies, calling is the fastest path to a crew on the way.
            </p>

            <a
              href={site.phoneHref}
              className="mt-7 flex items-center gap-5 border-2 border-copper-500/40 bg-copper-500/[0.04] p-5 transition hover:bg-copper-500/[0.08]"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center border border-copper-500/60 bg-copper-500 text-navy-975">
                <PhoneIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-[11px] font-black uppercase tracking-[0.24em] text-copper-300">
                  24/7 Emergency
                </span>
                <span className="block font-display text-2xl font-bold uppercase tracking-tight text-white">
                  {site.phone}
                </span>
              </span>
            </a>

            <ul className="mt-8 space-y-5">
              <ContactRow
                icon={MailIcon}
                title="Email"
                value={site.email}
                href={`mailto:${site.email}`}
              />
              <ContactRow
                icon={ClockIcon}
                title="Hours"
                value={site.hours}
              />
              <ContactRow
                icon={MapPinIcon}
                title="Headquarters"
                value={`${site.headquarters.city}, ${site.headquarters.state} — serving the Triangle & Wilmington`}
              />
              <ContactRow
                icon={ShieldIcon}
                title="Credentials"
                value={`${site.certification} · ${site.license}`}
              />
            </ul>

            {/* Map */}
            <figure className="mt-8 overflow-hidden border border-navy-800">
              <iframe
                title="Map of Franco Restorations service area — Raleigh, Triangle, and Wilmington, NC"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-80.05%2C33.95%2C-77.85%2C36.15&layer=mapnik&marker=35.5837%2C-78.8008"
                className="aspect-[4/3] w-full bg-navy-900"
                loading="lazy"
              />
              <figcaption className="bg-navy-950 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-navy-400">
                Triangle HQ in {site.headquarters.city} · Crews staged in Wilmington
              </figcaption>
            </figure>
          </div>

          {/* RIGHT: form */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
              Send us<br />the details.
            </h2>
            <p className="mt-3 prose-quiet">
              Fill this out and our dispatcher will reach out shortly. For
              active emergencies right now, call us directly.
            </p>
            <div className="mt-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactRow({
  icon: Icon,
  title,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <li className="flex items-start gap-3.5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-copper-500/30 bg-copper-500/5 text-copper-400">
        <Icon className="h-5 w-5" />
      </span>
      <div className="pt-1">
        <p className="text-[11px] font-black uppercase tracking-[0.18em] text-copper-300">
          {title}
        </p>
        <p className="mt-0.5 text-sm text-navy-100">{value}</p>
      </div>
    </li>
  );

  if (href) {
    return <a href={href} className="block transition hover:opacity-80">{inner}</a>;
  }
  return inner;
}
