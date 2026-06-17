import Link from "next/link";
import { Phone, ArrowLeft } from "lucide-react";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="bg-hero-radial">
      <div className="container-px flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="text-7xl font-black text-copper-500">404</p>
        <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
          That page took on water.
        </h1>
        <p className="mt-4 max-w-xl prose-quiet">
          We couldn&apos;t find the page you were looking for — but we can still help with your
          restoration. Head back home or call us any time.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn-secondary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back home
          </Link>
          <a href={site.phoneHref} className="btn-primary">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
