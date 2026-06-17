import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";
import { EmergencyBanner } from "@/components/EmergencyBanner";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd, localBusinessJsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

const display = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — 24/7 Emergency Restoration in NC`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "water damage restoration Raleigh",
    "fire damage restoration NC",
    "mold remediation Raleigh",
    "storm damage Wilmington",
    "emergency restoration Triangle",
    "Franco Restorations",
    "IICRC certified restoration",
    "Wilmington hurricane restoration",
    "Triangle reconstruction contractor",
  ],
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  publisher: site.legalName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — 24/7 Emergency Restoration`,
    description: site.description,
    images: [
      {
        url: "/og-default.jpg",
        width: 1200,
        height: 630,
        alt: `${site.name} — 24/7 Emergency Restoration in NC`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — 24/7 Emergency Restoration`,
    description: site.description,
  },
  alternates: { canonical: "/" },
  category: "restoration services",
};

export const viewport = {
  themeColor: "#0a1622",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="flex min-h-screen flex-col">
        <JsonLd data={localBusinessJsonLd()} />
        <EmergencyBanner />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ScrollReveal />
      </body>
    </html>
  );
}

/* Inline scroll-reveal — opt-in, gated by reduced motion via globals.css. */
function ScrollReveal() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
(function () {
  if (typeof window === "undefined") return;
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
  );
  var run = function () {
    document.querySelectorAll(".reveal:not(.is-visible)").forEach(function (el) {
      io.observe(el);
    });
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
`,
      }}
    />
  );
}
