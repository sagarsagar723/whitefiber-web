import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowLeft, ArrowUpRight, FileCode2, Globe2, Layers, ShieldCheck } from 'lucide-react';
import '../index.css';
import { PageShell } from '../components/PageShell';
import { PRODUCT_CATEGORIES } from '../data/siteData';
import { BLOG_POSTS } from '../data/blogData';
import { assetUrl } from '../utils/assetUrl';

const SITE_PAGES = [
  {
    title: 'WhiteFiber Industries Home',
    href: '/',
    description: 'Overview of biodegradable packaging manufacturing, OEM private label, global export network, buyer guides, and RFQ form.',
  },
  {
    title: 'Privacy Policy',
    href: '/privacy-policy/',
    description: 'How WhiteFiber Industries handles B2B inquiry data, cookie consent preferences, and GDPR / CCPA rights.',
  },
  {
    title: 'Terms & Conditions',
    href: '/terms-and-conditions/',
    description: 'Commercial and website terms covering RFQ inquiries, OEM artwork IP, and FOB/CIF export supply.',
  },
  {
    title: 'HTML Sitemap',
    href: '/sitemap/',
    description: 'Complete directory of WhiteFiber Industries pages, product sections, and search engine crawl files.',
  },
];

const HOME_SECTIONS = [
  { label: 'Export Product Portfolio', href: '/#products' },
  { label: 'OEM Private Label & Quality Management', href: '/#oem' },
  { label: 'Global Export Network', href: '/#export' },
  { label: 'Heritage & Eco Certifications', href: '/#heritage' },
  { label: 'Buyer & Importer FAQ', href: '/#faq' },
  { label: 'Packaging & Buyer Guides (Blog)', href: '/#blog' },
  { label: 'Request Export Quote (RFQ)', href: '/#contact' },
];

const CRAWL_FILES = [
  { label: 'XML Sitemap (sitemap.xml)', href: '/sitemap.xml', detail: 'Machine-readable standard XML index for search engines' },
  { label: 'AI Agent Context (llms.txt)', href: '/llms.txt', detail: 'Structured product, export & certification summary for AI assistants' },
  { label: 'Full AI Product Catalog (llms-full.txt)', href: '/llms-full.txt', detail: 'Complete specs, MOQs & USA/Europe/Middle East compliance reference' },
  { label: 'Robots Directive (robots.txt)', href: '/robots.txt', detail: 'Crawler permissions and sitemap discovery pointer' },
  { label: 'Social Preview Banner (og-image.png)', href: '/og-image.png', detail: '1200×630 Open Graph & Twitter Card share image' },
];

function SitemapPage() {
  return (
    <PageShell>
      <section className="bg-[#FAF8F4] py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <a
            href={assetUrl('/')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B6B44] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to WhiteFiber Industries Home
          </a>

          <div className="mt-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1B6B44]/20 bg-[#EFF4EF] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B6B44]">
              <Globe2 className="h-3.5 w-3.5" />
              Site Directory &amp; Index
            </span>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#141B17]">
              Website Sitemap
            </h1>
            <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#4D5952]">
              Explore every public page, biodegradable packaging category, legal policy, and
              search-engine indexing file on whitefiber.in.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <article className="rounded-[24px] border border-[#DCE0DA] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1B6B44]">
                <Globe2 className="h-4 w-4" />
                <span>Public Pages</span>
              </div>
              <h2 className="mt-2 font-display text-xl font-bold text-[#141B17]">
                Core Website &amp; Legal Pages
              </h2>
              <ul className="mt-4 space-y-3">
                  {SITE_PAGES.map((page) => (
                  <li key={page.href} className="rounded-[18px] border border-[#E5E2DA] bg-[#FAF8F4] p-3.5">
                    <a
                      href={assetUrl(page.href)}
                      className="inline-flex items-center gap-1 text-sm font-bold text-[#1B6B44] hover:underline"
                    >
                      {page.title}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <p className="mt-1 text-xs text-[#4D5952]">{page.description}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-[#E5E2DA] pt-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#5A6760]">
                  Manufacturing &amp; Buyer Guides
                </h3>
                <ul className="mt-2.5 space-y-2 text-xs font-semibold text-[#141B17]">
                  {BLOG_POSTS.map((post) => (
                    <li key={post.slug}>
                      <a href={assetUrl(`/?article=${post.slug}#blog`)} className="hover:text-[#1B6B44] hover:underline">
                        {post.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <div className="space-y-6">
              <article className="rounded-[24px] border border-[#DCE0DA] bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1B6B44]">
                  <Layers className="h-4 w-4" />
                  <span>Product &amp; Export Sections</span>
                </div>
                <h2 className="mt-2 font-display text-xl font-bold text-[#141B17]">
                  Product Lines &amp; Sections
                </h2>
                <ul className="mt-4 space-y-2">
                  {HOME_SECTIONS.map((sec) => (
                    <li key={sec.href}>
                      <a
                        href={assetUrl(sec.href)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141B17] hover:text-[#1B6B44] hover:underline"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#1B6B44]" />
                        {sec.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 border-t border-[#E5E2DA] pt-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#5A6760]">
                    Four Biodegradable Product Categories
                  </h3>
                  <ul className="mt-2 grid grid-cols-2 gap-2 text-xs font-semibold text-[#141B17]">
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <li key={cat.id} className="rounded-xl bg-[#FAF8F4] px-3 py-2">
                        <a href={assetUrl('/#products')} className="hover:text-[#1B6B44]">
                          {cat.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>

              <article className="rounded-[24px] border border-[#DCE0DA] bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1B6B44]">
                  <FileCode2 className="h-4 w-4" />
                  <span>Search Engine Indexing Files</span>
                </div>
                <h2 className="mt-2 font-display text-xl font-bold text-[#141B17]">
                  XML Sitemap &amp; Crawler Files
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {CRAWL_FILES.map((file) => (
                    <li key={file.href} className="rounded-xl border border-[#E5E2DA] bg-[#FAF8F4] px-3.5 py-2.5">
                      <a
                        href={assetUrl(file.href)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#1B6B44] hover:underline"
                      >
                        <ShieldCheck className="h-3.5 w-3.5" />
                        {file.label}
                      </a>
                      <p className="mt-0.5 text-[11px] text-[#5A6760]">{file.detail}</p>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SitemapPage />
  </StrictMode>
);
