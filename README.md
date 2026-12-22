# POONAM INDUSTRIES — Corporate Website

A complete, luxury dark-themed industrial corporate website for **Poonam Industries** (Delhi, est. 1988 as *Sagar Scooter Syndicate*), built with **Next.js (App Router)**, **React**, **Tailwind CSS**, **Framer Motion**, **React Hook Form**, and **Zod**.

---

## 1. Project Introduction

This application presents Poonam Industries' two-wheeler plastic painted body and lighting component portfolio across a responsive, multi-page corporate website with dynamic product detail routes, interactive catalogue filtering, searchable compatibility listings, and validated backend enquiry endpoints.

### Truthfulness & Data Integrity
- Core identity, origin year (`1988`), former name (*Sagar Scooter Syndicate*), Delhi industrial addresses, contact phone/email, quality motto, mission, vision, and the six product lines are derived from publicly available Poonam Industries company information (`poonamindustries.co`).
- Unverified details (polymer grades, nominal wall thickness, SKU part codes, monthly capacity, certifications like ISO/IATF, office hours, social media URLs, and legal registration numbers) are **never fabricated** — they are explicitly displayed as clearly labelled editable placeholders in `data/company.js`, `data/products.js`, and `data/brands.js`.
- All third-party two-wheeler brand and model names are referenced strictly for aftermarket fitment compatibility, with clear disclaimers stating no official OEM affiliation or authorization is claimed.

---

## 2. Technology Stack

- **Framework:** Next.js 15 (App Router)
- **UI:** React 19
- **Styling:** Tailwind CSS 3.4 + luxury dark automotive-blue industrial system (`#07090D` / `#0D131D` / `#141D29` / `#1A2635` / `#398BFF` / `#7DB9FF` / `#C6CFDA` + `Plus Jakarta Sans` headings + `Inter` body + `JetBrains Mono` refs)
- **Motion:** Framer Motion (respects `prefers-reduced-motion`)
- **Forms & Validation:** React Hook Form + Zod (client & server validation)
- **Icons:** Lucide React
- **Backend:** Next.js Route Handlers (`POST /api/contact`, `POST /api/export-enquiry`)

---

## 3. Project Structure

Next.js App Router requires route entry files under `app/.../` to be named `page.js`. To keep every page view cleanly organized in one place with descriptive names, all full page views live under `components/pages/` and `app/.../page.js` acts as a thin metadata & routing wrapper.

```text
app/
  layout.js                 # Root layout, Google Fonts (Barlow Condensed + Inter), Navbar & Footer
  globals.css               # Design tokens, display typography utilities, reduced-motion
  page.js                   # Thin route wrapper -> HomePage
  not-found.js              # Custom 404 page
  about/page.js             # Thin route wrapper -> AboutPage
  products/page.js          # Thin route wrapper -> ProductsCataloguePage
  products/[slug]/page.js   # Dynamic SSG wrapper -> ProductDetailPage
  manufacturing/page.js     # Thin route wrapper -> ManufacturingPage
  brands/page.js            # Thin route wrapper -> BrandsPage
  contact/page.js           # Thin route wrapper -> ContactPage
  export-enquiry/page.js    # Thin route wrapper -> ExportEnquiryPage
  privacy-policy/page.js    # Thin route wrapper -> PrivacyPolicyPage
  terms/page.js             # Thin route wrapper -> TermsPage
  api/
    contact/route.js        # POST /api/contact route handler
    export-enquiry/route.js # POST /api/export-enquiry route handler

components/
  pages/                    # All named full-page views in one folder
    HomePage.jsx
    AboutPage.jsx
    ProductsCataloguePage.jsx
    ProductDetailPage.jsx
    ManufacturingPage.jsx
    BrandsPage.jsx
    ContactPage.jsx
    ExportEnquiryPage.jsx
    PrivacyPolicyPage.jsx
    TermsPage.jsx
  common/                   # AnimatedSection, Button, Container, Logo, PageHero, SectionHeading
  layout/                   # Navbar, MobileMenu, Footer
  home/                     # HeroSection, CapabilitiesStrip, QualityBanner, AboutPreview, FeaturedProducts, ManufacturingPreview, WhyChooseUs, BrandsPreview, EnquiryCTAs
  products/                 # ProductCard, ProductCatalogueClient, ProductDetails
  brands/                   # BrandsDirectory
  forms/                    # ContactForm, ExportEnquiryForm

data/
  company.js                # Single source of truth for company profile, strengths, mission, vision, QA, contact
  products.js               # Single source of truth for all 6 product lines & specs
  brands.js                 # Single source of truth for aftermarket brands & compatibility disclaimer

lib/
  validations.js            # Shared Zod schemas & error formatter
  enquiry-storage.js        # Local JSONL persistence + optional Webhook / Resend email integration
  utils.js                  # Classname helper & input sanitizer

public/images/              # Generated illustrative industrial visuals & SVG product placeholders
.env.example                # Documented optional environment variables
```

---

## 4. Installation Instructions

```bash
npm install
```

Copy `.env.example` to `.env.local` if you want to configure live webhook or email integrations:

```bash
cp .env.example .env.local
```

---

## 5. Development Server Instructions

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 6. Build & Production Instructions

```bash
npm run lint
npm run build
npm run start
```

---

## 7. Environment Variable Setup

See `.env.example`:

| Variable | Purpose | Required |
| --- | --- | --- |
| `RESEND_API_KEY` | Enables transactional email delivery via Resend REST API | Optional |
| `ENQUIRY_FROM_EMAIL` | Verified sender email address | Optional |
| `ENQUIRY_TO_EMAIL` | Recipient inbox for contact & export enquiries | Optional |
| `ENQUIRY_WEBHOOK_URL` | Forwards JSON enquiry records to a CRM / Slack / Sheets webhook | Optional |
| `ENQUIRY_WEBHOOK_SECRET` | Secret header (`x-webhook-secret`) sent with webhook requests | Optional |
| `ENQUIRY_STORAGE_DIR` | Overrides default local JSONL log path (`.data/enquiries.jsonl`) | Optional |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for Next.js metadata | Optional |

---

## 8. API Endpoint Documentation

### `POST /api/contact`
Validates and records domestic/business enquiries.

**Request JSON:**
```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "phone": "+91 9810012345",
  "company": "Apex Two-Wheeler Spares",
  "subject": "Wholesale Enquiry",
  "message": "Please share details on headlight visors and mudguards."
}
```

**Success Response (`201 Created`):**
```json
{
  "success": true,
  "message": "...",
  "referenceId": "ENQ-20261222-A1B2C3",
  "receivedAt": "2026-12-22T05:45:00.000Z",
  "mode": "local_development_log"
}
```

**Validation Error (`422 Unprocessable Entity`):**
```json
{
  "success": false,
  "message": "Please correct the highlighted fields and resubmit.",
  "errors": { "email": "Please enter a valid email address." }
}
```

### `POST /api/export-enquiry`
Validates and records international export procurement requests.

**Request JSON:**
```json
{
  "fullName": "Tariq Al-Mansoor",
  "businessEmail": "procurement@example.com",
  "companyName": "Gulf Moto Parts LLC",
  "country": "United Arab Emirates",
  "phone": "+971 501234567",
  "productOfInterest": "Headlight Visors",
  "estimatedQuantity": "1000 units",
  "message": "Please share MOQ, packing details, and FOB pricing options."
}
```

**Success Response (`201 Created`):** returns `referenceId` prefixed with `EXP-`.

Both endpoints return `400` on malformed JSON, `422` on Zod validation failures, `405` on `GET`, and `500` if no storage/dispatch channel succeeds. **Fake success messages are never returned.**

---

## 9. Image Source & Asset Notes

No official high-resolution Poonam Industries photography was supplied in the workspace. All local assets stored in `public/images/` are clearly labelled illustrative/placeholder visuals:

- `hero-manufacturing.jpg` — AI-generated dark luxury injection-molding industrial visual (illustrative).
- `about-factory.jpg` — AI-generated CNC tooling / engineering floor visual (illustrative).
- `manufacturing-paintshop.jpg` — AI-generated automated PU spray booth visual (illustrative).
- `manufacturing-qc.jpg` — AI-generated quality inspection bench visual (illustrative).
- `bg-about-heritage.jpg` — AI-generated architectural manufacturing interior backdrop (illustrative).
- `bg-brands-contours.jpg` — AI-generated glossy fairing contours macro backdrop (illustrative).
- `bg-export-logistics.jpg` — AI-generated industrial dispatch & export logistics bay backdrop (illustrative).
- `product-visors.jpg` — AI-generated glossy black headlight visor concept render (illustrative).
- `product-mudguards.jpg` — AI-generated metallic black front mudguard concept render (illustrative).
- `product-side-panels.jpg` — AI-generated glossy black side body panels concept render (illustrative).
- `product-tail-panels.jpg` — AI-generated obsidian-black rear tail panel concept render (illustrative).
- `product-headlights.jpg` — AI-generated motorcycle headlight assembly concept render (illustrative).
- `product-indicators.jpg` — AI-generated amber-lens turn indicators concept render (illustrative).

*(All 10 site visuals are cohesive dark-studio illustrative renders stored locally in `public/images/` for fast, zero-broken-link loading; replace with verified Poonam Industries photography when available.)*

---

## 10. Completed Functionality

- Sticky glass navigation bar with active indicators, Export link, Get in Touch CTA, and accessible slide-in mobile drawer
- Home page featuring hero, company introduction, strengths, all 6 featured products, manufacturing preview, why choose us, brands preview, dual enquiry CTAs, and complete footer
- Full multi-page architecture: `/`, `/about`, `/products`, `/products/[slug]` (6 static-generated dynamic routes), `/manufacturing`, `/brands`, `/contact`, `/export-enquiry`, `/privacy-policy`, `/terms`, and custom 404
- Category filtering and model/keyword search on `/products` and `/brands`
- Client + server Zod validation with field-level error states, loading spinners, success reference IDs, and error banners
- Real Node.js backend route handlers persisting enquiries to `.data/enquiries.jsonl` with optional Resend email and webhook dispatch
- Responsive industrial dark UI (`#0F1215` / `#15191E` / `#1B2026` charcoal + `#B2DC24` volt accent + `Barlow Condensed` bold display typography) with scroll progress bar, animated counters, interactive category tabs, expandable process stage selector, and reduced-motion-aware Framer Motion animations

---

## 11. Known Limitations

- **Email / Database Credentials:** No live SMTP, Resend API key, or database credentials were provided. By default, enquiries persist to `.data/enquiries.jsonl` on disk. For serverless production hosting (e.g., Vercel), configure `RESEND_API_KEY` + `ENQUIRY_TO_EMAIL` or `ENQUIRY_WEBHOOK_URL` (or connect a managed database in `lib/enquiry-storage.js`).
- **Official Assets & Technical Data:** Replace the illustrative images and `[Editable Placeholder]` specs/notices in `data/products.js` and `data/company.js` with verified client-approved datasheets, certificates, legal policies, and product photography.
- **Social Links:** Intentionally omitted until verified official profile URLs are supplied.

---

## 12. Quick Local Verification

1. Start the dev or production server (`npm run dev` or `npm run start`).
2. Visit `/`, `/about`, `/products`, `/products/headlight-visors` (and the other 5 product slugs), `/manufacturing`, `/brands`, `/contact`, and `/export-enquiry`.
3. Submit both forms and confirm HTTP `201` responses with unique `ENQ-` / `EXP-` reference IDs written to `.data/enquiries.jsonl`.
