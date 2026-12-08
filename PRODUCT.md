# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Overseas distributors & wholesalers:** Sourcing bulk 20ft FCL, 40ft HQ, and recurring container loads across Europe & UK, North America, Middle East (GCC), Southeast Asia, Australia & NZ, and Africa.
- **Cafe, restaurant & hospitality chains:** Ordering custom-printed OEM packaging (hot/cold cups, napkins, takeaway containers, carrier bags).
- **Supermarket & retail brands:** Sourcing certified private-label packaging and tissue lines meeting local plastic-ban and compostability rules.
- **New trial buyers:** Evaluating physical GSM weight, food-contact rigidity, and print finish via curated sample kits before committing to container orders.

## Product Purpose

WhiteFiber is a B2B showcase and RFQ lead-generation site for Morbi, Gujarat-based biodegradable product manufacturing and OEM trading house WhiteFiber. Success means qualifying international importers and brand buyers to inspect technical product specifications and submit complete export quote or sample kit inquiries via the RFQ form, WhatsApp export desk, or direct email.

## Positioning

- **Single-line-of-supply truly biodegradable portfolio:** All four core eco-friendly product lines—sugarcane bagasse tableware, plastic-free aqueous-coated paper cups, FSC® C209630 virgin/recycled kraft bags, and chlorine-free tissue products—consolidated into mixed-SKU containers from a single supplier.
- **Plastic-free & certified compliance:** Beverage cups use water-based aqueous barrier dispersion (zero PE or PLA plastic lining), backed by FSC® C209630, EN 13432 (60–90 day compostability), and BPI compliance.
- **Port-proximate Morbi export execution:** Direct factory dispatch from Morbi, Gujarat (8A-NH, Lalpar) via Mundra and Pipavav ports on FOB or CIF terms, with custom OEM flexo/offset printing and 12–28 day lead times.

## Operating Context

- Buyers evaluate compliance (EN 13432, BPI, FSC® C209630), GSM/ply weights, MOQs (such as 50,000 cups/size, 25,000 bags/size, or 1 × 20ft/40ft HQ mixed-SKU containers), and shipping terms (FOB Mundra/Pipavav or CIF destination port).
- Inquiries are routed directly to the Morbi export desk (`export@whitefiber.in`, HQ line `+91 97279 74535`, WhatsApp export desk) and manufacturing plant sales (`sales@whitefiber.in`, `+91 99790 27910`).
- New pages and routes must follow technical SEO, semantic HTML (`<header>`, `<main>`, `<article>`, `<footer>`, strictly one `<h1>`), and Open Graph (`1200×630`) standards defined in `AGENTS.md`.

## Capabilities and Constraints

- **Product categories:** Sugarcane Bagasse Tableware, Biodegradable Paper Cups, Virgin & Kraft Paper Bags, and Tissue Paper Products (`src/data/siteData.js`).
- **Lead capture:** Interactive RFQ form (`src/components/RfqForm.jsx`) both inline and in a quote modal, supporting all 242 countries/territories (`src/data/countries.js`) for international dialing codes and required Destination Country & Company/Brand Name fields, generating pre-filled WhatsApp and email drafts.
- **Spec catalog:** Printable/save-as-PDF specification modal (`src/components/CatalogModal.jsx`).
- **Undecided / excluded:** No live e-commerce checkout or public unit pricing; quotes are custom FOB/CIF based on SKU mix, print colors, and container volume.

## Brand Commitments

- **Brand identity:** `WhiteFiber` — `SUSTAINABLE LIVING` (`whitefiber.in`).
- **Standalone brand positioning:** Present WhiteFiber purely as its own standalone manufacturing and OEM trading house brand (no Pixel Ceramic / trading-arm mentions).
- **Approved assets:** Official logo (`public/images/whitefiber-logo.png`), FSC® C209630 badge (`public/images/fsc-badge.jpg`), product and export photography (`public/images/*.jpg`), and 1200×630 Open Graph banner (`public/og-image.png`).

## Evidence on Hand

- Real contact endpoints: `export@whitefiber.in`, `sales@whitefiber.in`, `+91 97279 74535`, `+91 99790 27910`, and Morbi HQ & plant addresses.
- Verified certification identifiers: `FSC® C209630`, `EN 13432`, `BPI Compliant`.
- Real product specification tables and export port coverage (`src/data/siteData.js`).
- **Absences (do not fabricate):** No named customer testimonials, third-party audit PDFs, unit prices, or unverified volume claims beyond existing site metrics.

## Product Principles

1. **Single-source eco clarity:** Make mixed-SKU consolidation across all four biodegradable lines effortless to understand and quote.
2. **Compliance-first buyer confidence:** Surface real certification standards (FSC® C209630, EN 13432, BPI) and PE/PLA-free barrier specs without vague greenwashing.
3. **Zero-friction international RFQ:** Keep every path—inline form, modal, WhatsApp, email, spec sheet—fast and unambiguous for overseas B2B buyers.
4. **Standalone WhiteFiber authority:** Present WhiteFiber directly as a trusted Morbi manufacturing and export partner without relying on legacy parent-company branding.

## Accessibility & Inclusion

- Maintain single-`<h1>` semantic document structure, keyboard-accessible dialogs/tabs/accordions, descriptive `alt` text with explicit `width`/`height` attributes on all images, and clear inline validation messages on required RFQ fields.
