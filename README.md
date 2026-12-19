# Towing & Roadside Assistance Website — Complete 25-Page Project

A Next.js App Router starter for a towing and roadside assistance business. The shared shell, all 25 requested marketing routes, legal-page placeholders, contact-request endpoint, SEO metadata, JSON-LD, sitemaps, crawler guidance and image manifest are included.

> **Launch status: implementation complete; not yet production-verified.** The business details are intentionally placeholders. All photographs and social graphics are temporary navy/orange image-slot placeholders, not company photos. A dependency-backed Next.js build and browser QA have not been completed because npm registry DNS resolution failed in this environment.

## Included routes

| # | Page | Route |
|---:|---|---|
| 1 | Home | `/` |
| 2 | About Us | `/about/` |
| 3 | Services Hub | `/services/` |
| 4 | Emergency Towing | `/emergency-towing/` |
| 5 | Flatbed Towing | `/flatbed-towing/` |
| 6 | Heavy-Duty Towing | `/heavy-duty-towing/` |
| 7 | Long-Distance Towing | `/long-distance-towing/` |
| 8 | Motorcycle Towing | `/motorcycle-towing/` |
| 9 | Accident Recovery & Winching | `/accident-recovery-winching/` |
| 10 | Roadside Assistance Hub | `/roadside-assistance/` |
| 11 | Jump Start & Battery Service | `/jump-start-battery-service/` |
| 12 | Flat Tire Change | `/flat-tire-change/` |
| 13 | Lockout Service | `/lockout-service/` |
| 14 | Fuel Delivery | `/fuel-delivery/` |
| 15 | Fleet & Commercial Accounts | `/fleet-commercial-towing/` |
| 16 | Service Areas Hub | `/service-areas/` |
| 17 | Location Draft 1 | `/towing-city-1/` |
| 18 | Location Draft 2 | `/towing-city-2/` |
| 19 | Location Draft 3 | `/towing-city-3/` |
| 20 | Towing Prices Guide | `/towing-prices/` |
| 21 | How It Works | `/how-it-works/` |
| 22 | FAQ | `/faq/` |
| 23 | Reviews & Case Studies | `/reviews/` |
| 24 | Blog / Roadside Safety Hub | `/blog/` |
| 25 | Contact / Request a Tow | `/contact/` |

Additional routes: `/privacy/`, `/terms/`, custom 404, `/api/tow-request`, `/sitemap.xml`, `/sitemap-images.xml`, `/robots.txt`, and `/llms.txt`.

## Technology

- Next.js App Router, React and TypeScript (versions declared in `package.json`).
- Shared header, footer, trust strip, mobile action bar, reusable marketing-page renderer and image placeholder component.
- One global stylesheet with CSS design tokens and responsive layouts.
- Per-page metadata, canonical URL support, Open Graph / Twitter metadata, BreadcrumbList, FAQPage, Service and ImageObject structured data where applicable.
- XML page sitemap, XML image sitemap, `robots.txt`, and `/llms.txt`.
- Contact request form posts to `/api/tow-request` and uses Resend when configured.

## Run locally

Use Node.js 20.9 or newer. From the project root:

```bash
npm install
npm run dev
```

Before release:

```bash
npm run build
npm run start
```

`npm install` could not complete in the authoring environment because DNS resolution for `registry.npmjs.org` failed (`EAI_AGAIN`). Therefore a full production build, actual Next.js type-check and browser run are **not claimed as passed**. See `QA-REPORT.md` for the exact validation results.

## Business details to replace

Edit `lib/site-config.ts`. Replace every bracketed value with owner-confirmed information:

- `[BUSINESS NAME]`
- `[PHONE]` — monitored dispatch number including country/area code
- `[CITY, STATE]`, `[CITY 2]`, `[CITY 3]`, `[CITY 4]`
- `address` — verified customer-facing address, or retain `Service-area business` if appropriate
- `[X]` years in business
- `[yes/no]` licensed and insured status — only after documentary verification
- `[XX minutes]` response-time estimate — only if supported by recent operational data
- `[CANONICAL WEBSITE URL]` — production HTTPS origin
- Google review URL and social profile URLs
- Geo coordinates only for an appropriate, verified public business location
- Accepted payment methods

Also verify which listed services the operator actually provides, the equipment and qualifications available, operating area, service limitations and dispatch hours. Remove unsupported services and claims rather than assuming every planned service is offered.

Do not invent founding dates, driver qualifications, fleet size, licence numbers, insurance policy details, response statistics, service radius, awards, reviews, customer stories or equipment capacities.

## Location pages — do not publish as local SEO pages yet

The three routes `/towing-city-1/`, `/towing-city-2/`, and `/towing-city-3/` are drafts. They deliberately emit `noindex, follow` and are excluded from the sitemaps. Replace the route names, page copy, navigation labels and internal links with real city names only after confirming local service availability, roads, neighborhoods, landmarks and response expectations. Add real or properly licensed images of those actual places. Remove `noindex` only when the city content is genuinely unique and verified.

## Image plan and replacing placeholders

Use `images-manifest.md` or `images-manifest.csv` as the complete image-slot inventory and prompt sheet. The manifest contains 289 placement rows representing 205 unique filenames. Repeated filenames are intentional shared assets; the global logo is stored at `public/brand/logo.svg`.

The files currently present in `public/images/` are deliberately marked navy/orange placeholders. They are **not** photographs of the company's trucks, drivers, staff, customers, jobs, roads or locations. Do not launch with a placeholder caption or alt text that could imply an actual company job.

Preferred source order:

1. Company-owned photos of actual trucks, drivers, yard, equipment and completed work. Sharp landscape phone photos are acceptable.
2. Commercially licensed stock from providers such as Unsplash, Pexels, Adobe Stock or Shutterstock. Verify the exact license and retain its record.
3. AI imagery only for generic illustrative scenes, textures, backgrounds and diagrams. Never label it as the company's own truck, driver, staff, customer, vehicle or completed job.

For image sources, do not include readable text, fake logos, license plates or watermarks. Add the approved company logo and vehicle lettering in post-production. City pages must use imagery of the actual named city; do not label generic scenes as local.

### Image specifications

- Hero desktop: 1920×1080; 1280×720 and 768×432 WebP variants; largest under 180 KB; separate 768×960 mobile crop.
- Section: 1200×800 WebP under 100 KB.
- Card: 800×600 WebP under 60 KB.
- Related/blog thumbnail: 600×400 WebP under 40 KB.
- Team portrait: 240×240 under 20 KB; real person and approved for use only.
- Open Graph: unique 1200×630 JPG per page under 300 KB.
- Brand set: approved logo SVG, 32×32 favicon, 180×180 Apple touch icon, 512×512 PNG.

The shared image component renders local WebP sources and a JPEG fallback in `<picture>`. Hero sources include the separate mobile crop plus responsive desktop widths and use eager loading / high fetch priority. Supporting images use lazy loading and asynchronous decoding. Preserve filenames, dimensions and all responsive sidecars when replacing the assets. Recompress with Squoosh or ShortPixel, strip unnecessary metadata and retest output sizes. The current files meet the declared dimensions and size caps but are placeholders, not the final image deliverable.

## Fonts and brand assets

The starter loads Sora and DM Sans from Google Fonts. For a stricter self-hosted performance setup, obtain properly licensed WOFF2 files, place them under `public/fonts/`, declare `@font-face` with `font-display: swap`, and preload the Sora heading face. Replace `public/brand/logo.svg` and the temporary favicon artwork with the approved business identity.

## Contact request form

The contact form posts to `app/api/tow-request/route.ts`. It validates required fields, truncates input lengths, includes a honeypot and sends a plain-text email via Resend when configured. Copy `.env.example` to `.env.local` and provide:

```env
RESEND_API_KEY=
TOW_REQUEST_TO_EMAIL=
TOW_REQUEST_FROM_EMAIL=
```

Use a verified Resend sender domain and an inbox monitored by dispatch. Test successful delivery and provider failure. Without credentials, the form shows a clear fallback message directing the visitor to call. Add production rate limiting, monitoring and abuse controls at the hosting / edge layer before launch. A submitted request is **not** dispatch confirmation; service, price and ETA must be confirmed directly with the customer.

## SEO, schema and publishing

- The 25 marketing routes have individual titles, meta descriptions, H1s, Quick Answers, FAQs, internal links and social-image references.
- Inner pages include breadcrumbs. FAQ structured data is generated for pages with FAQs; Service schema is used on relevant service pages; ImageObject is included for hero media. No Review or AggregateRating schema is emitted without real supplied review data.
- `sitemap.xml` and `sitemap-images.xml` require a verified HTTPS `websiteUrl` in `lib/site-config.ts`. Draft city routes are excluded until verified.
- `robots.txt` allows the listed reputable AI/search crawlers while disallowing `/api/`.
- `/llms.txt` summarizes the business and page map; replace its bracketed details before publication.
- The Privacy Notice and Website Terms are legal-review placeholders. Rewrite them for the actual operator, data flows, jurisdiction and service terms before publishing.
- Verify the correct Google Business Profile, map embed, review URL, phone number and service boundary.

## Required launch checklist

- [ ] Replace every bracketed field in `lib/site-config.ts` and `/public/llms.txt`.
- [ ] Confirm services, qualifications, equipment, service area, 24/7 phone coverage and payment methods.
- [ ] Replace all placeholder images with approved real/licensed assets; check every alt text, filename, size and responsive variant.
- [ ] Replace logo and favicon artwork; consider self-hosting the fonts.
- [ ] Verify all three city pages and remove `noindex` only after genuine local substantiation.
- [ ] Populate Reviews only with authentic customer feedback and permitted case studies; keep rating schema omitted unless eligible real data is supplied.
- [ ] Add an appropriately qualified blog author and reviewer; fact-check local roadside guidance.
- [ ] Configure Resend and add rate limiting / abuse monitoring.
- [ ] Rewrite and review Privacy Notice and Website Terms.
- [ ] Set the production HTTPS canonical domain; verify sitemap, robots, Open Graph and schema output.
- [ ] Run `npm install`, `npm run build`, and `npm run start` in a network-enabled environment.
- [ ] Browser-test all 25 routes on desktop/mobile; test phone links, mobile sticky bar, form delivery, broken links, map, keyboard focus, reduced motion and accessibility contrast.
- [ ] Test production performance and Core Web Vitals with final approved images and self-hosted fonts.

The website is a completed code/content scaffold, not a deployed or fully production-verified site until all launch checklist items relevant to the real business are completed.
