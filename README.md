# Al Tamimi Travels

A complete, production-ready website for **Al Tamimi Travels**, a Kerala travel agency based in Mukkom, Kozhikode. The site presents 33 destinations, 10 customisable holiday packages, experiences, a photo gallery, FAQs and WhatsApp-first enquiry flows.

**Tagline:** _Explore Kerala. Experience Happiness._

---

## Tech stack

- **Next.js 16** (App Router, Turbopack)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **Lucide React** icons
- **next/font** — Fraunces (display) + Manrope (body)
- No backend or database. Enquiries are composed into a pre-filled WhatsApp message.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm start
```

> On Windows PowerShell, use `npm.cmd run dev` / `npm.cmd run build` if script execution is blocked.

## Project structure

```
src/
  app/
    page.tsx                 Homepage
    destinations/            33 destination pages (static)
    packages/                10 package pages (static)
    experiences/             Kerala experiences
    gallery/                 Filterable gallery + lightbox
    plan-your-trip/          Trip planner + enquiry form
    about/                   Story and values
    contact/                 Contact details, map, enquiry form
    faq/                     FAQs with FAQPage structured data
    image-credits/           Photography attribution
    opengraph-image.tsx      Generated social share image
    icon.svg                 Favicon / app icon
    sitemap.ts, robots.ts    SEO routes
  components/                Reusable UI and page sections
  data/                      Site, destinations, packages, experiences, FAQs, gallery, credits
public/images/               56 locally hosted Kerala photographs
```

## Editing content

| What | Where |
| --- | --- |
| Business name, phone, WhatsApp, address, hours, socials | `src/data/site.ts` |
| Destinations (names, descriptions, tips, images) | `src/data/destinations.ts` |
| Packages (itineraries, inclusions, filters) | `src/data/packages.ts` |
| Experiences | `src/data/experiences.ts` |
| Testimonials | `src/data/testimonials.ts` |
| FAQs | `src/data/faqs.ts` |
| Gallery images and categories | `src/data/gallery.ts` |
| Image attribution | `src/data/image-credits.json` |

### WhatsApp enquiries

All CTAs and forms open `https://wa.me/918606544005` with a pre-filled message. Package pages include the package name and duration automatically. The enquiry form opens WhatsApp in a new tab and shows a fallback link if the popup is blocked.

To change the number, update `whatsappNumber` and `phone` in `src/data/site.ts`.

### Prices

Prices are intentionally **not hard-coded**. Package cards and detail pages show **“Get best price”** / **“Request a quote”**, with every quote built around dates, hotel category and group size. If you later add fixed pricing, update `PackageCard`, the package detail sidebar and `EnquiryForm` copy consistently.

## Before going live — content checklist

- [ ] **Domain:** canonical URLs, Open Graph URLs, sitemap and robots use `https://altamimitravels.com`. Update `siteUrl` in `src/app/layout.tsx`, `BASE_URL` in `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/packages/[slug]/page.tsx` and `src/app/destinations/[slug]/page.tsx` if your domain differs.
- [ ] **Social links:** `src/data/site.ts` currently points to `instagram.com/altamimitravels`, `facebook.com/altamimitravels` and a generic Tripadvisor URL. Replace with the real profiles.
- [ ] **Testimonials:** The six reviews are **plausible sample content**, not verified guest reviews. Replace them with real, permissioned reviews before publishing.
- [ ] **Photography:** All images are openly licensed Kerala photographs from Wikimedia Commons, credited on `/image-credits`. Replace with your own trip photography when available; keep attribution if you retain any Commons images.
- [ ] **Business details:** Confirm the exact street address, opening hours, map pin and any registration/licence details.
- [ ] **Email:** No email address is shown because none was supplied. Add one to `site.ts` and the footer/contact page if available.
- [ ] **Analytics:** Add your analytics provider (e.g. Vercel Analytics, Plausible, GA4) in `src/app/layout.tsx`.

## SEO

- Per-page titles, descriptions and canonical URLs
- `TravelAgency` JSON-LD in the root layout
- `TouristTrip` JSON-LD on package pages
- `TouristDestination` JSON-LD on destination pages
- `FAQPage` JSON-LD on `/faq`
- `sitemap.xml` and `robots.txt`
- Generated Open Graph image
- Static generation for all 43 detail pages

## Accessibility & performance

- Mobile-first responsive layouts
- Skip-to-content link, visible focus states and semantic landmarks
- Keyboard-accessible gallery lightbox and FAQ accordion
- `prefers-reduced-motion` support
- Locally hosted images with `next/image` sizing, AVIF/WebP output and lazy loading below the fold
- Floating call and WhatsApp actions on every page

## Deployment

The site deploys to any platform that supports Next.js. On Vercel:

1. Push the repository to GitHub.
2. Import the project in Vercel.
3. Set the production domain.
4. Add analytics/monitoring if required.

No environment variables are needed for the current build.

## Notes

- `dynamicParams = false` on destination and package detail routes means only the slugs in the data files are generated.
- The `/destinations` and `/packages` listings read filter state from the URL, so they render dynamically; all individual detail pages are pre-rendered.
- Gallery photographs are illustrative of Kerala, not photographs of Al Tamimi Travels' own hotels, vehicles or guests.
