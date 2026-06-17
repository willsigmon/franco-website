import { site } from "@/lib/site";

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EmergencyService",
    name: site.name,
    legalName: site.legalName,
    description: site.description,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    priceRange: "$$",
    areaServed: [
      {
        "@type": "City",
        name: "Raleigh",
      },
      { "@type": "City", name: "Cary" },
      { "@type": "City", name: "Durham" },
      { "@type": "City", name: "Chapel Hill" },
      { "@type": "City", name: "Apex" },
      { "@type": "City", name: "Wilmington" },
      { "@type": "City", name: "Fuquay-Varina" },
      { "@type": "State", name: "North Carolina" },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: site.headquarters.city,
      addressRegion: site.headquarters.state,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 35.5837,
      longitude: -78.8008,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.rating,
      reviewCount: site.reviewCount,
      bestRating: "5",
      worstRating: "1",
    },
    founder: { "@type": "Person", name: site.owner },
    knowsAbout: [
      "Water damage restoration",
      "Fire and smoke damage",
      "Mold remediation",
      "Storm damage",
      "Contents restoration",
      "Reconstruction",
    ],
    hasCredential: site.certification,
  };
}

export function serviceJsonLd(params: {
  name: string;
  description: string;
  areaServed?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: params.name,
    name: params.name,
    description: params.description,
    provider: {
      "@type": "EmergencyService",
      name: site.name,
      telephone: site.phone,
      url: site.url,
    },
    areaServed: (params.areaServed ?? ["Raleigh, NC", "Wilmington, NC"]).map((name) => ({
      "@type": "City",
      name,
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
