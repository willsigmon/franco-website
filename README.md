# Franco Restorations — Website Refresh

A separate, modern Next.js 14 (App Router) marketing site for **Franco Restorations**, a family-owned, IICRC-certified restoration company serving Raleigh, the Triangle, and Wilmington, NC.

This project is intentionally isolated from `frankos-web/`, `frankos-ios/`, and `app/` — it touches none of them.

---

## Tech stack

- **Next.js 14.2** (App Router, TypeScript)
- **Tailwind CSS 3.4** with a custom navy + copper palette
- **lucide-react** for icons
- No images required — gradients, icons, and CSS only
- Zero runtime backend dependencies

## Getting started

```bash
cd frankos-website
npm install
npm run dev      # http://localhost:3000
```

### Production build

```bash
npm run build
npm run start
```

`npm run build` is verified to pass cleanly (see build report below).

### Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Next.js dev server on :3000 |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (next/core-web-vitals) |

## Project structure

```
frankos-website/
├── README.md
├── package.json
├── next.config.mjs
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
├── .eslintrc.json
├── .gitignore
├── next-env.d.ts
├── public/                       # (placeholder for future assets)
└── src/
    ├── app/
    │   ├── layout.tsx            # Root layout: metadata, header, footer, JSON-LD LocalBusiness
    │   ├── page.tsx              # Home
    │   ├── globals.css           # Tailwind layers + design tokens
    │   ├── not-found.tsx         # Custom 404
    │   ├── robots.ts             # robots.txt
    │   ├── sitemap.ts            # sitemap.xml
    │   ├── api/
    │   │   └── contact/route.ts  # POST stub (validates + console.log + success)
    │   ├── services/
    │   │   ├── page.tsx          # Redirects to /services/emergency-services
    │   │   └── [slug]/page.tsx   # All 7 service detail pages (SSG)
    │   ├── service-areas/
    │   │   ├── page.tsx          # Redirects to /service-areas/raleigh-triangle
    │   │   └── [slug]/page.tsx   # Raleigh/Triangle + Wilmington landing pages
    │   ├── reviews/page.tsx      # Reviews hub
    │   └── contact/page.tsx      # Contact info + form
    ├── components/
    │   ├── Header.tsx
    │   ├── Footer.tsx
    │   ├── EmergencyBanner.tsx   # Red urgency banner on every page
    │   ├── CallToAction.tsx
    │   ├── ContactForm.tsx       # Client component, submits to /api/contact
    │   ├── ReviewCard.tsx
    │   ├── ServiceGrid.tsx
    │   ├── ServiceIcon.tsx       # lucide-react icon map
    │   ├── FAQList.tsx           # Accessible <details> FAQ block
    │   ├── Breadcrumbs.tsx
    │   └── JsonLd.tsx            # JSON-LD helpers (LocalBusiness, Service, FAQ, Breadcrumb)
    └── lib/
        ├── site.ts               # ALL content: services, areas, reviews, nav, trust stats
        └── contact.ts            # Server-side validation for the contact form
```

## Pages

| Route | Description |
| --- | --- |
| `/` | Hero with emergency CTA, trust signals, services grid, 4-step process, recent reviews, service-area map |
| `/services/water-damage-restoration` | Full service page with process, FAQs, related services |
| `/services/fire-damage-restoration` | … |
| `/services/mold-remediation` | … |
| `/services/storm-damage` | … |
| `/services/contents-restoration` | … |
| `/services/repairs-reconstruction` | … |
| `/services/emergency-services` | … |
| `/service-areas/wilmington` | Wilmington & Cape Fear mini landing |
| `/service-areas/raleigh-triangle` | Raleigh & Triangle mini landing |
| `/reviews` | All reviews + rating breakdown |
| `/contact` | Contact info + validated form posting to `/api/contact` |
| `/sitemap.xml` / `/robots.txt` | Auto-generated |
| `*` | Custom 404 |

## SEO

- Per-page `title`, `description`, canonical, and OpenGraph in `generateMetadata`
- **JSON-LD `EmergencyService` (LocalBusiness)** on every page via `layout.tsx`
- **JSON-LD `Service`** + **`FAQPage`** + **`BreadcrumbList`** on each service page
- Semantic H1/H2 hierarchy, descriptive alt text / aria labels, breadcrumb navigation
- Sitemap + robots generated at build time
- AIO-friendly: each service has a clear process and a 4-question FAQ with concise answers

## Design rationale

- **Brand palette.** Deep navy (`navy-950` → `navy-900`) for the primary surfaces and warm copper (`copper-400` → `copper-600`) as the action color. Navy communicates trust and stability; copper adds warmth and urgency without the generic "AI purple" the brief explicitly called out.
- **Restoration vibe.** Hero uses a soft radial gradient (copper glow + navy) instead of photography, so the page feels intentional even without images. The red emergency banner + pulsing dot in the hero reinforce urgency.
- **Calm under pressure.** Generous whitespace, rounded cards, and a restrained type scale keep the site feeling calm and competent — exactly the emotional register you want when a homeowner is mid-disaster.
- **Conversion-focused.** The phone number `(984) 280-1212` is in the header on every page (tel: link), repeated in the emergency banner, and in every hero CTA. The contact form is short and grouped logically.
- **Insurance-forward messaging.** Every page reinforces that we coordinate directly with the carrier — a primary differentiator for this customer profile.

## Contact form (`/api/contact`)

Stubbed server-side route in `src/app/api/contact/route.ts`:

1. Validates required fields (name, phone, damage type, urgency) server-side.
2. `console.log`s the payload — wire this up to your CRM, Resend, or dispatch system.
3. Returns `{ ok: true, id }` on success or `{ ok: false, errors: [...] }` on validation failure.

The client `ContactForm.tsx` component handles loading, success, and error states.

## Brand facts wired in

- **Phone:** (984) 280-1212 — tel: link in header, footer, every CTA, every hero
- **HQ:** Fuquay-Varina, NC (Raleigh / Triangle)
- **Rating:** 4.9/5 from 320+ reviews
- **Response:** 45 minutes or less, 24/7/365
- **Certifications:** IICRC, NC Licensed Restoration Contractor
- **Years:** 10+ in business
- **Service areas:** Raleigh, Cary, Durham, Chapel Hill, Apex, Wake Forest, Holly Springs, Knightdale, Fuquay-Varina, Morrisville, Garner, Clayton + Wilmington, Wrightsville Beach, Carolina Beach, Kure Beach, Leland, Southport, Hampstead, Castle Hayne, Porters Neck, Ogden

## Build status

`npm run build` passes cleanly (statically generated). See the build report in the deliverables summary.
