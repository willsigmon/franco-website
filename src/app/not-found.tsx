import Link from "next/link";
import { site } from "@/lib/site";
import { PhoneIcon, ArrowLeftIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148,170,193,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,170,193,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />
      <div className="container-px relative flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <p className="font-display text-[clamp(5rem,15vw,10rem)] font-bold uppercase leading-none tracking-tight text-copper-500/40">
          404
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
          That page took on water.
        </h1>
        <p className="mt-4 max-w-xl prose-quiet">
          We couldn&apos;t find the page you were looking for — but we can still
          help with your restoration. Head back home or call us any time.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn-secondary">
            <ArrowLeftIcon className="h-4 w-4" />
            Back home
          </Link>
          <a href={site.phoneHref} className="btn-emergency group">
            <PhoneIcon className="h-4 w-4" />
            Call {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
