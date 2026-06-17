import type { Metadata } from "next";
import "./globals.css";
import { EmergencyBanner } from "@/components/EmergencyBanner";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd, localBusinessJsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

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
  themeColor: "#0e1a2b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <JsonLd data={localBusinessJsonLd()} />
        <EmergencyBanner />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
