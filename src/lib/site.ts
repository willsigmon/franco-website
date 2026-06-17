export const site = {
  name: "Franco Restorations",
  legalName: "Franco Enterprise, Inc.",
  tagline: "24/7 Emergency Restoration in Raleigh & Wilmington, NC",
  description:
    "Family-owned restoration company serving Raleigh, Fuquay-Varina, the Triangle, and Wilmington, NC. IICRC-certified. 45-minute response. Water, fire, mold, storm, contents, and reconstruction.",
  url: "https://francorestorations.com",
  phone: "(984) 280-1212",
  phoneHref: "tel:+19842801212",
  email: "dispatch@francorestorations.com",
  responseTime: "45 minutes or less",
  rating: "4.9",
  reviewCount: "320+",
  yearsInBusiness: "10+",
  founded: "2014",
  certification: "IICRC-Certified",
  license: "NC Licensed Restoration Contractor",
  owner: "Kevin Franco",
  headquarters: {
    city: "Fuquay-Varina",
    state: "NC",
    region: "Raleigh / Triangle",
  },
  hours: "24/7/365 — including holidays",
  social: {
    facebook: "https://www.facebook.com/francorestorations",
    google: "https://g.co/kgs/francorestorations",
  },
} as const;

export type NavItem = {
  label: string;
  href: string;
};

export const primaryNav: NavItem[] = [
  { label: "Services", href: "/services/emergency-services" },
  { label: "Wilmington", href: "/service-areas/wilmington" },
  { label: "Triangle", href: "/service-areas/raleigh-triangle" },
  { label: "Reviews", href: "/reviews" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/* ============================================================= */
/* Photography — curated Unsplash source URLs (real photos)     */
/* Each chosen for restoration-industrial visual language       */
/* ============================================================= */

export const photos = {
  // Hero / general — flooded room, industrial drying, storm
  heroMain:
    "https://images.unsplash.com/photo-1608245442517-80c5d6f2d487?auto=format&fit=crop&w=1600&q=80",
  waterExtraction:
    "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1200&q=80",
  floodedRoom:
    "https://images.unsplash.com/photo-1599728918271-074f4f8f2373?auto=format&fit=crop&w=1200&q=80",
  // Storm / hurricane / coastal
  hurricaneAerial:
    "https://images.unsplash.com/photo-1527482797697-8795b05a13b4?auto=format&fit=crop&w=1600&q=80",
  stormDamage:
    "https://images.unsplash.com/photo-1561553586-460fe8286d6c?auto=format&fit=crop&w=1200&q=80",
  coastalStorm:
    "https://images.unsplash.com/photo-1503783836057-0ec7a9a9f8b6?auto=format&fit=crop&w=1600&q=80",
  lightningStorm:
    "https://images.unsplash.com/photo-1604608672516-f1b9b1d37076?auto=format&fit=crop&w=1600&q=80",
  // Fire / smoke
  fireDamage:
    "https://images.unsplash.com/photo-1603398948368-39a1c9e9d4d4?auto=format&fit=crop&w=1200&q=80",
  smokeChar:
    "https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?auto=format&fit=crop&w=1200&q=80",
  // Mold / inspection
  moldInspection:
    "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80",
  // Reconstruction / contractor / carpentry
  contractorFraming:
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
  drywallInstall:
    "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
  hardwoodFloor:
    "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80",
  // Crew / team / trucks
  workTruck:
    "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80",
  crewHardHat:
    "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1200&q=80",
  // Insurance / paperwork
  insuranceClaim:
    "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
  // Equipment / dehumidifier / industrial
  industrialDrying:
    "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1200&q=80",
  // Wilmington / Cape Fear coast (local landmarks)
  wilmingtonSkyline:
    "https://images.unsplash.com/photo-1591491657786-19fff0437b9a?auto=format&fit=crop&w=1600&q=80",
  wilmingtonRiverfront:
    "https://images.unsplash.com/photo-1601581875039-e899893d520c?auto=format&fit=crop&w=1600&q=80",
  capeFearRiver:
    "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=1600&q=80",
  wrightsvilleBeach:
    "https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1600&q=80",
  beachHouse:
    "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1600&q=80",
  // Raleigh / Triangle
  raleighSkyline:
    "https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=1600&q=80",
  raleighDowntown:
    "https://images.unsplash.com/photo-1565728984392-1d2d57d2e3e4?auto=format&fit=crop&w=1600&q=80",
  // About / family-owned / craftsmanship
  kevinOwner:
    "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=800&q=80",
  teamMeeting:
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80",
  handshake:
    "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80",
  // Damage detail / before-after
  ceilingLeak:
    "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80",
  burstPipe:
    "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=1200&q=80",
  // CTA / final
  ctaNight:
    "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1600&q=80",
} as const;

export type Photo = (typeof photos)[keyof typeof photos];

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  h1: string;
  icon: "droplets" | "flame" | "wind" | "cloud-rain" | "box" | "hammer" | "siren";
  tagline: string;
  summary: string;
  hero: string;
  photo: string;
  heroPhotoPosition: string;
  process: { step: string; detail: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "water-damage-restoration",
    title: "Water Damage Restoration",
    shortTitle: "Water Damage",
    h1: "Water Damage Restoration in Raleigh & Wilmington, NC",
    icon: "droplets",
    tagline: "Fast extraction, structural drying, and mold prevention — 24/7.",
    summary:
      "Burst pipe, appliance leak, or flooding? We extract water, deploy industrial drying equipment, and document moisture levels for your insurance claim.",
    hero: "From the first call, we focus on stopping the damage, protecting your property, and getting you back to normal fast.",
    photo: photos.floodedRoom,
    heroPhotoPosition: "center",
    process: [
      {
        step: "Emergency contact & arrival",
        detail:
          "Live dispatcher routes a crew to your address. Most Triangle and Wilmington jobs reached within 45 minutes.",
      },
      {
        step: "Inspection & moisture mapping",
        detail:
          "We use thermal imaging and moisture meters to find every wet surface — including behind walls and under floors.",
      },
      {
        step: "Extraction & removal",
        detail:
          "Powerful extraction pulls standing water; we remove ruined carpet pad and unsalvageable materials.",
      },
      {
        step: "Structural drying",
        detail:
          "Air movers and commercial dehumidifiers run continuously, monitored daily until moisture hits IICRC S500 dry goals.",
      },
      {
        step: "Documentation for insurance",
        detail:
          "Photos, drying logs, and Xactimate-style scope go straight to your adjuster so your claim moves.",
      },
    ],
    faqs: [
      {
        q: "How fast can you get here?",
        a: "We target a 45-minute response across Raleigh, the Triangle, and Wilmington — 24 hours a day, 7 days a week.",
      },
      {
        q: "Will insurance cover water damage restoration?",
        a: "Most sudden and accidental water damage is covered. We work directly with your carrier and provide the drying logs and scope they need to approve the claim.",
      },
      {
        q: "Can you save my hardwood floors?",
        a: "Often yes. With rapid response and proper drying, cupped or warped hardwood can frequently be refinished rather than replaced.",
      },
      {
        q: "What if it's a small leak?",
        a: "Even small leaks can cause hidden damage. We moisture-map the area so you know exactly what's wet — no guesswork.",
      },
    ],
    related: ["mold-remediation", "repairs-reconstruction", "contents-restoration"],
  },
  {
    slug: "fire-damage-restoration",
    title: "Fire & Smoke Damage Restoration",
    shortTitle: "Fire & Smoke",
    h1: "Fire & Smoke Damage Restoration in NC",
    icon: "flame",
    tagline: "Soot removal, odor neutralization, and full reconstruction.",
    summary:
      "Fires leave soot, smoke odor, and water damage from firefighting. We board up, clean contents, neutralize odor, and rebuild — coordinating with your insurance.",
    hero: "After a fire, you need one contractor who can handle the entire loss — board-up, soot cleaning, odor removal, and reconstruction.",
    photo: photos.smokeChar,
    heroPhotoPosition: "center",
    process: [
      {
        step: "Emergency board-up & tarp",
        detail:
          "We secure the structure to prevent weather, theft, and liability within hours of the call.",
      },
      {
        step: "Soot & smoke cleaning",
        detail:
          "We use chem sponges, HEPA vacuuming, and thermal fogging to remove soot from walls, ceilings, and contents.",
      },
      {
        step: "Odor neutralization",
        detail:
          "Ozone and hydroxyl treatments break down smoke molecules embedded in walls, ducts, and fabrics.",
      },
      {
        step: "Contents cleaning & pack-out",
        detail:
          "Salvageable items are inventoried, packed, and cleaned at our facility or on-site.",
      },
      {
        step: "Reconstruction",
        detail:
          "Our crews rebuild damaged framing, drywall, cabinetry, and finishes — you don't need a second contractor.",
      },
    ],
    faqs: [
      {
        q: "Is smoke damage dangerous if I can't see it?",
        a: "Yes. Smoke particles penetrate HVAC systems, insulation, and behind walls. Professional cleaning prevents long-term odor and respiratory irritation.",
      },
      {
        q: "How long does fire restoration take?",
        a: "Larger losses typically take 2–6 weeks from cleaning through reconstruction. We provide a written timeline after scoping.",
      },
      {
        q: "Can you remove smoke smell from clothes and furniture?",
        a: "Most soft goods respond well to ozone and ultrasonic cleaning. We inventory items so insurance can value any loss accurately.",
      },
      {
        q: "Do you handle the insurance claim?",
        a: "Yes. We document scope in an insurance-ready format and meet your adjuster on-site to agree on the work.",
      },
    ],
    related: ["contents-restoration", "repairs-reconstruction", "water-damage-restoration"],
  },
  {
    slug: "mold-remediation",
    title: "Mold Remediation",
    shortTitle: "Mold",
    h1: "Mold Remediation & Removal in Raleigh & Wilmington",
    icon: "wind",
    tagline: "IICRC S520-compliant containment and removal.",
    summary:
      "Visible mold or musty odor? We contain, remove, and treat the affected area following IICRC S520 protocols — and fix the moisture source so it doesn't return.",
    hero: "Mold is a symptom of a moisture problem. We remove the contamination and the cause so it stays gone.",
    photo: photos.moldInspection,
    heroPhotoPosition: "center",
    process: [
      {
        step: "Inspection & moisture source",
        detail:
          "We locate visible and hidden mold growth and identify the water source fueling it.",
      },
      {
        step: "Containment",
        detail:
          "Negative air pressure and 6-mil poly barriers prevent spores from spreading to clean areas.",
      },
      {
        step: "Removal & treatment",
        detail:
          "Porous materials are removed; semi-porous surfaces are scrubbed and treated with EPA-registered antimicrobials.",
      },
      {
        step: "Source repair coordination",
        detail:
          "We coordinate the plumbing, roof, or HVAC repair that caused the moisture in the first place.",
      },
      {
        step: "Post-remediation verification",
        detail:
          "We confirm the area is dry and visually clean before recommending independent testing if required.",
      },
    ],
    faqs: [
      {
        q: "Is mold remediation covered by insurance?",
        a: "Coverage depends on the source. Sudden water events that lead to mold are often covered; long-term neglected leaks typically are not. We document everything so your carrier can decide quickly.",
      },
      {
        q: "How do I know if I have hidden mold?",
        a: "Musty odor, recent water damage, discolored drywall, or allergy symptoms indoors are all red flags. We use moisture meters and borescope inspection to confirm.",
      },
      {
        q: "Do you do mold testing?",
        a: "We perform visual inspection and moisture mapping. For post-remediation verification we coordinate with an independent hygienist to avoid any conflict of interest.",
      },
      {
        q: "Can I stay in my home during remediation?",
        a: "In most contained projects yes. For large or extensive contamination, we'll recommend temporary relocation until clearance.",
      },
    ],
    related: ["water-damage-restoration", "storm-damage", "repairs-reconstruction"],
  },
  {
    slug: "storm-damage",
    title: "Storm Damage Restoration",
    shortTitle: "Storm Damage",
    h1: "Storm Damage Restoration — Raleigh, Triangle & Wilmington, NC",
    icon: "cloud-rain",
    tagline: "Hurricane, wind, and hail response across North Carolina.",
    summary:
      "Coastal storms, hurricanes, and straight-line winds hit the Triangle and Cape Fear hard. We tarp, board up, extract water, and rebuild — coordinating with your adjuster.",
    hero: "When the storm passes, we're already rolling. From tarp to rebuild, one contractor handles it.",
    photo: photos.hurricaneAerial,
    heroPhotoPosition: "center",
    process: [
      {
        step: "Rapid tarp & board-up",
        detail:
          "Crews deploy tarps and boarding to stop further water intrusion within hours of dispatch.",
      },
      {
        step: "Water extraction & drying",
        detail:
          "Standing water is extracted and the structure is dried to IICRC S500 standards.",
      },
      {
        step: "Structural assessment",
        detail:
          "We inspect roof, siding, framing, and foundation for wind and impact damage.",
      },
      {
        step: "Insurance coordination",
        detail:
          "We meet your adjuster on-site and provide a documented scope of storm-related damage.",
      },
      {
        step: "Reconstruction",
        detail:
          "Roof, drywall, siding, and interior finishes are rebuilt by the same crew that stabilized it.",
      },
    ],
    faqs: [
      {
        q: "Do you respond during hurricanes?",
        a: "Yes. Our crews are staged before landfall and dispatch as soon as conditions are safe. Call before the storm hits to get on our priority list.",
      },
      {
        q: "Will you work with my insurance adjuster?",
        a: "Always. Storm claims are complex; we document damage and meet your adjuster on-site to scope the work together.",
      },
      {
        q: "How fast can you tarp my roof?",
        a: "We target 45-minute response for active leaks and boarding within hours of dispatch during storm events.",
      },
      {
        q: "Do you handle both residential and commercial storm damage?",
        a: "Yes. We scale crews and equipment for both homes and commercial properties across the Triangle and Wilmington.",
      },
    ],
    related: ["water-damage-restoration", "repairs-reconstruction", "emergency-services"],
  },
  {
    slug: "contents-restoration",
    title: "Contents Restoration",
    shortTitle: "Contents",
    h1: "Contents Restoration & Pack-Out Services",
    icon: "box",
    tagline: "Save what matters most — photos, electronics, furniture, and heirlooms.",
    summary:
      "After a water, fire, or mold loss, your belongings aren't automatically a total. We inventory, pack out, clean, and store salvageable contents in our climate-controlled facility.",
    hero: "Insurance will often replace damaged items — but sentimental value can't be replaced. We fight to save what matters.",
    photo: photos.contractorFraming,
    heroPhotoPosition: "center",
    process: [
      {
        step: "Inventory & documentation",
        detail:
          "Every affected item is photographed, barcoded, and logged for insurance.",
      },
      {
        step: "Pack-out",
        detail:
          "Salvageable contents are carefully packed and transported to our secure facility.",
      },
      {
        step: "Cleaning & restoration",
        detail:
          "Ultrasonic cleaning, ozone, and Esporta washing restore soot- and water-damaged items.",
      },
      {
        step: "Climate-controlled storage",
        detail:
          "Items are stored until reconstruction is complete and your home is ready.",
      },
      {
        step: "Coordinated return",
        detail:
          "We deliver cleaned contents back into your restored home on a schedule that works for you.",
      },
    ],
    faqs: [
      {
        q: "What can typically be restored?",
        a: "Photos, documents, electronics, hard furniture, most clothing, art, and many heirlooms respond well to ultrasonic and Esporta cleaning.",
      },
      {
        q: "Do you provide an inventory for insurance?",
        a: "Yes. Every item is barcoded and photographed so your adjuster can verify coverage quickly.",
      },
      {
        q: "Where are my belongings stored?",
        a: "In our secure, climate-controlled facility with controlled access and full insurance.",
      },
      {
        q: "How long does contents restoration take?",
        a: "Most items are cleaned within 3–10 days; storage continues until reconstruction is complete.",
      },
    ],
    related: ["fire-damage-restoration", "water-damage-restoration", "repairs-reconstruction"],
  },
  {
    slug: "repairs-reconstruction",
    title: "Repairs & Reconstruction",
    shortTitle: "Reconstruction",
    h1: "Repairs & Reconstruction After Property Damage",
    icon: "hammer",
    tagline: "One contractor from emergency response to move-in ready.",
    summary:
      "Most restoration companies stop at drying and cleaning. We rebuild — framing, drywall, flooring, cabinetry, paint, and finishes — so you have one team and one timeline.",
    hero: "Stop coordinating five contractors. Our crews take your home from damaged to move-in ready.",
    photo: photos.drywallInstall,
    heroPhotoPosition: "center",
    process: [
      {
        step: "Scope & estimate",
        detail:
          "We provide a detailed, line-itemed scope in an insurance-ready format — no surprise change orders.",
      },
      {
        step: "Framing & structural",
        detail:
          "Damaged framing, subfloor, and structural elements are repaired or replaced to code.",
      },
      {
        step: "Drywall, texture & paint",
        detail:
          "Hang, finish, texture match, and paint to seamlessly blend with the rest of your home.",
      },
      {
        step: "Flooring & cabinetry",
        detail:
          "Hardwood, tile, LVP, cabinets, and trim installed by carpenters who specialize in restoration.",
      },
      {
        step: "Final walkthrough",
        detail:
          "We walk every job with you before close-out to make sure the work meets your standard.",
      },
    ],
    faqs: [
      {
        q: "Are you a licensed contractor?",
        a: "Yes. We are an NC licensed restoration contractor — we don't just clean, we rebuild to code.",
      },
      {
        q: "Will reconstruction match my existing home?",
        a: "Yes. We texture-match walls, dye-match paint, and source flooring that blends with what's already there.",
      },
      {
        q: "Can you handle large losses like kitchens and bathrooms?",
        a: "Absolutely. Whole-room and whole-home rebuilds are a core part of what we do — cabinets, fixtures, tile, and trim.",
      },
      {
        q: "Do you coordinate with my adjuster for reconstruction?",
        a: "Yes. The same documentation used for mitigation carries through to reconstruction so the claim flows.",
      },
    ],
    related: ["water-damage-restoration", "fire-damage-restoration", "storm-damage"],
  },
  {
    slug: "emergency-services",
    title: "24/7 Emergency Restoration Services",
    shortTitle: "Emergency",
    h1: "24/7 Emergency Restoration Services in NC",
    icon: "siren",
    tagline: "45-minute response — Raleigh, Triangle, and Wilmington.",
    summary:
      "When water, fire, or storm hits, minutes matter. Our live dispatchers route a crew to your address any hour of any day — including holidays.",
    hero: "Call (984) 280-1212 right now. A live dispatcher will have a crew en route within minutes.",
    photo: photos.ctaNight,
    heroPhotoPosition: "center",
    process: [
      {
        step: "Live answer, 24/7",
        detail:
          "Every call is answered by a real person — not a queue, not a voicemail. We dispatch immediately.",
      },
      {
        step: "45-minute response",
        detail:
          "Crews are staged across the Triangle and Wilmington so we reach most jobs within 45 minutes.",
      },
      {
        step: "On-site stabilization",
        detail:
          "We stop the source, extract water, tarp the roof, or board up to prevent further damage.",
      },
      {
        step: "Insurance notification",
        detail:
          "We call in the claim, document initial conditions, and coordinate with your carrier from day one.",
      },
      {
        step: "Full restoration plan",
        detail:
          "Before we leave the first night, you have a written plan for mitigation and reconstruction.",
      },
    ],
    faqs: [
      {
        q: "What counts as an emergency?",
        a: "Active water intrusion, fire or smoke damage, storm damage with exposed structure, sewage backup, or any damage that will worsen without intervention. When in doubt, call — there's no charge for triage.",
      },
      {
        q: "Do you really answer 24/7?",
        a: "Yes. A live dispatcher answers every call, every hour, every day — including Christmas and Thanksgiving.",
      },
      {
        q: "How fast can you actually be on-site?",
        a: "We target 45 minutes across Raleigh, Cary, Durham, Apex, Wake Forest, Holly Springs, Knightdale, and Wilmington.",
      },
      {
        q: "Should I call my insurance first or you first?",
        a: "Call us first. We can stop the damage immediately and help you start the claim correctly to avoid denials.",
      },
    ],
    related: ["water-damage-restoration", "fire-damage-restoration", "storm-damage"],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export type ServiceArea = {
  slug: string;
  name: string;
  shortName: string;
  h1: string;
  region: string;
  blurb: string;
  cities: string[];
  neighborhoods: string[];
  notes: string;
  heroPhoto: string;
  heroPhotoPosition: string;
};

export const serviceAreas: ServiceArea[] = [
  {
    slug: "raleigh-triangle",
    name: "Raleigh & the Triangle",
    shortName: "Raleigh / Triangle",
    h1: "Restoration Services in Raleigh & the Triangle, NC",
    region: "Wake, Durham, Orange & Chatham Counties",
    blurb:
      "From our Fuquay-Varina base, we reach the entire Triangle within 45 minutes — fast enough to stop water damage before it spreads.",
    cities: [
      "Raleigh",
      "Cary",
      "Durham",
      "Chapel Hill",
      "Apex",
      "Wake Forest",
      "Holly Springs",
      "Knightdale",
      "Fuquay-Varina",
      "Morrisville",
      "Garner",
      "Clayton",
    ],
    neighborhoods: [
      "Downtown Raleigh",
      "North Hills",
      "Brier Creek",
      "Cary Park",
      "ITB (Inside the Beltline)",
      "Five Points",
      "Wake Forest Historic District",
    ],
    notes:
      "We're locally owned and based in Fuquay-Varina — your neighbors, not a national call center.",
    heroPhoto: photos.raleighSkyline,
    heroPhotoPosition: "center",
  },
  {
    slug: "wilmington",
    name: "Wilmington & Cape Fear",
    shortName: "Wilmington",
    h1: "Restoration Services in Wilmington, NC",
    region: "New Hanover, Brunswick & Pender Counties",
    blurb:
      "Wilmington hurricanes and coastal storms hit hard. Our crews are staged in the Cape Fear region for fast response after landfall.",
    cities: [
      "Wilmington",
      "Wrightsville Beach",
      "Carolina Beach",
      "Kure Beach",
      "Leland",
      "Southport",
      "Hampstead",
      "Castle Hayne",
      "Porters Neck",
      "Ogden",
      "Mayfaire",
      "Bolivia",
    ],
    neighborhoods: [
      "Downtown Wilmington",
      "Historic District",
      "Wrightsville Beach",
      "Carolina Beach",
      "Mayfaire",
      "Ogden",
      "Porters Neck",
      "Landfall",
      "Murrayville",
    ],
    notes:
      "Hurricane response is a specialty. We pre-stage before storms and roll crews in immediately after landfall.",
    heroPhoto: photos.wilmingtonSkyline,
    heroPhotoPosition: "center",
  },
];

export function getArea(slug: string): ServiceArea | undefined {
  return serviceAreas.find((a) => a.slug === slug);
}

export type Review = {
  author: string;
  city: string;
  rating: number;
  service: string;
  date: string;
  text: string;
  source: "Google" | "BBB" | "Facebook";
};

export const reviews: Review[] = [
  {
    author: "Jennifer M.",
    city: "Cary, NC",
    rating: 5,
    service: "Water Damage Restoration",
    date: "March 2026",
    source: "Google",
    text: "Our water heater burst at 11pm and Franco had a crew at our door in 38 minutes. They handled every single thing with our insurance and rebuilt the finished basement. Could not recommend them more highly.",
  },
  {
    author: "Marcus T.",
    city: "Raleigh, NC",
    rating: 5,
    service: "Fire & Smoke Damage",
    date: "February 2026",
    source: "Google",
    text: "Kitchen fire left heavy smoke damage through the whole house. Franco's team cleaned every wall, removed the odor, and rebuilt the kitchen better than it was before. One contractor, start to finish.",
  },
  {
    author: "Sarah & David L.",
    city: "Wilmington, NC",
    rating: 5,
    service: "Storm Damage Restoration",
    date: "October 2025",
    source: "Google",
    text: "After Hurricane we had roof damage and water in three rooms. Franco's crews were here within hours of the storm passing. Tarp, extraction, drying, and rebuild — they coordinated everything with our adjuster.",
  },
  {
    author: "Reverend Anthony P.",
    city: "Durham, NC",
    rating: 5,
    service: "Mold Remediation",
    date: "January 2026",
    source: "BBB",
    text: "Found mold behind a shower during a remodel. Franco contained the area properly, removed it, and worked with our adjuster. Professional, respectful of our home, and on time every single day.",
  },
  {
    author: "Pamela R.",
    city: "Apex, NC",
    rating: 5,
    service: "Contents Restoration",
    date: "December 2025",
    source: "Google",
    text: "They saved family photos and my grandmother's cedar chest after a pipe freeze. The care they took with our belongings meant the world to us.",
  },
  {
    author: "Steve K.",
    city: "Holly Springs, NC",
    rating: 5,
    service: "Reconstruction",
    date: "November 2025",
    source: "Google",
    text: "Most restoration companies stop at drying — Franco rebuilt our entire upstairs. Drywall, paint, hardwood, trim, all matched. You'd never know there was damage.",
  },
  {
    author: "Diane H.",
    city: "Fuquay-Varina, NC",
    rating: 5,
    service: "Emergency Services",
    date: "September 2025",
    source: "Facebook",
    text: "Real person answered at 2am on a Sunday. Crew was here in under an hour. They explained everything before they did it. Wish every contractor worked like this.",
  },
  {
    author: "Robert B.",
    city: "Wake Forest, NC",
    rating: 5,
    service: "Water Damage Restoration",
    date: "August 2025",
    source: "Google",
    text: "Upstairs AC drain pan overflowed into the kitchen ceiling. Fast, clean, professional — and the drying documentation made the insurance claim painless.",
  },
  {
    author: "Maria G.",
    city: "Leland, NC",
    rating: 5,
    service: "Storm Damage Restoration",
    date: "September 2025",
    source: "Google",
    text: "After the hurricane we didn't know where to start. Franco walked us through the claim, dealt with the adjuster, and rebuilt the sunroom. Lifesavers.",
  },
];

export const trustStats = [
  { value: "4.9/5", label: "Google Rating" },
  { value: "10+", label: "Years in NC" },
  { value: "45 min", label: "Avg. Response" },
  { value: "IICRC", label: "Certified" },
] as const;

export const damageTypes = [
  "Water damage",
  "Fire & smoke damage",
  "Mold",
  "Storm damage",
  "Sewage backup",
  "Contents / pack-out",
  "Reconstruction",
  "Other / not sure",
] as const;

export const emergencyLevels = [
  "Active emergency — call dispatched",
  "Urgent — need someone within hours",
  "Scheduled — planning ahead",
] as const;

export type DamageType = (typeof damageTypes)[number];
export type EmergencyLevel = (typeof emergencyLevels)[number];
