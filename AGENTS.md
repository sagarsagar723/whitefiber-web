# WhiteFiber Repository Guidelines for AI Agents

All new pages, routes, and major landing views added to this project must follow these technical SEO, accessibility, and social preview rules.

## 1. Required `<head>` Metadata (Every Page)
- **Unique `<title>`**: Keyword-focused, unique to the page, and strictly **under 60 characters** (except the approved homepage brand title `WhiteFiber | Biodegradable Product Manufacturer & OEM Trading House`).
- **Unique `<meta name="description">`**: Clear summary unique to the page and strictly **under 160 characters**.
- **Self-Referencing Canonical**: Include `<link rel="canonical" href="https://whitefiber.in/<page-path>" />` pointing to the page's canonical production URL.
- **Sitemap & Robots**: Add any new public URL to `public/sitemap.xml` and keep `public/robots.txt` accurate.
- **JSON-LD Schema**: Include valid `<script type="application/ld+json">` structured data (`Organization`, `WebSite`, or page-appropriate schema) matching visible page content.

## 2. Semantic HTML, Headings & Media
- **Semantic Landmarks**: Use `<header>`, `<main>`, `<article>`, and `<footer>` appropriately.
- **Heading Hierarchy**: Include **strictly one `<h1>`** per page, followed by logical `<h2>` and `<h3>` subheadings without skipping heading levels.
- **Images**: Every `<img>` must have descriptive `alt` text and explicit `width` and `height` attributes matching its intrinsic aspect ratio to prevent layout shift (CLS).

## 3. Open Graph & Twitter Card Previews (1200×630)
Every page must include complete social preview meta tags using an absolute image URL (`https://whitefiber.in/og-image.png` or a dedicated `1200x630` page banner in `public/`):
- **Open Graph**:
  - `og:title`
  - `og:description`
  - `og:type` (`website` or `article`)
  - `og:url` (canonical URL)
  - `og:site_name` (`WhiteFiber`)
  - `og:image` (`https://whitefiber.in/og-image.png`)
  - `og:image:width` (`1200`)
  - `og:image:height` (`630`)
  - `og:image:type` (`image/png`)
  - `og:image:alt`
- **Twitter / X Cards**:
  - `twitter:card` (`summary_large_image`)
  - `twitter:title`
  - `twitter:description`
  - `twitter:image` (`https://whitefiber.in/og-image.png`)
  - `twitter:image:alt`

## 4. Verification Before Finishing
- Run `npm.cmd run build` and verify there are zero errors.
- Verify rendered `<head>` tags, single `<h1>`, and image loading (`width`, `height`, `alt`, HTTP 200) in the live browser preview.
