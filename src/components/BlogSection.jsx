import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  PackageCheck,
  X,
} from 'lucide-react';
import { BLOG_POSTS, getBlogPostBySlug } from '../data/blogData';
import { SEO } from './SEO';
import { assetUrl } from '../utils/assetUrl';

const CATEGORIES = ['All', ...new Set(BLOG_POSTS.map((post) => post.category))];

export function BlogSection({ onOpenQuote, onOpenCatalog }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activePost, setActivePost] = useState(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollTrackRef = useRef(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('article');
    if (slug) {
      const matched = getBlogPostBySlug(slug);
      if (matched) setActivePost(matched);
    }
  }, []);

  useEffect(() => {
    if (!activePost) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activePost]);

  const filteredPosts =
    activeCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeCategory);

  const updateScrollButtons = useCallback(() => {
    const el = scrollTrackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [filteredPosts, updateScrollButtons]);

  const handleSelectCategory = (category) => {
    setActiveCategory(category);
    if (scrollTrackRef.current) {
      scrollTrackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const scrollByAmount = (direction) => {
    const el = scrollTrackRef.current;
    if (!el) return;
    const step = Math.max(320, Math.round(el.clientWidth * 0.78));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const jumpToSection = (sectionId) => {
    setActivePost(null);
    window.setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <section id="blog" className="bg-[#FAF8F4] py-16 sm:py-24 border-t border-[#E5E2DA]">
      {activePost && (
        <SEO
          title={activePost.seoTitle}
          description={activePost.metaDescription}
          path={`/?article=${activePost.slug}`}
          ogType="article"
          ogImageAlt={`${activePost.title} — WhiteFiber Industries`}
          article={{
            headline: activePost.title,
            image: activePost.image,
            datePublished: activePost.datePublished,
            dateModified: activePost.dateModified,
            category: activePost.category,
            keywords: activePost.keywords,
          }}
        />
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF4EF] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B6B44]">
              <BookOpen className="h-3.5 w-3.5" />
              Importers &amp; Buyers Guide
            </span>
            <h2 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold text-[#141B17]">
              Biodegradable Packaging Engineering &amp; Sourcing Guides
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#4D5952]">
              Practical production notes from our Morbi facility covering OEM export logistics,
              compliance certifications, PFAS-free sugarcane bagasse, aqueous paper cups, kraft
              bags, and hospitality tissues.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start lg:self-end shrink-0">
            <span className="font-mono text-xs font-semibold text-[#5A6760] mr-1">
              {filteredPosts.length} {filteredPosts.length === 1 ? 'Guide' : 'Guides'}
            </span>
            <button
              type="button"
              onClick={() => scrollByAmount(-1)}
              disabled={!canScrollLeft}
              aria-label="Scroll articles left"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE0DA] bg-white text-[#141B17] shadow-sm transition hover:border-[#1B6B44] hover:text-[#1B6B44] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(1)}
              disabled={!canScrollRight}
              aria-label="Scroll articles right"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE0DA] bg-white text-[#141B17] shadow-sm transition hover:border-[#1B6B44] hover:text-[#1B6B44] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          className="mt-7 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter guides by category"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleSelectCategory(category)}
                className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? 'border-[#1B6B44] bg-[#1B6B44] text-white'
                    : 'border-[#DCE0DA] bg-white text-[#4D5952] hover:border-[#1B6B44]/50 hover:text-[#141B17]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Horizontal Scrolling Articles Track */}
        <div
          ref={scrollTrackRef}
          onScroll={updateScrollButtons}
          tabIndex={0}
          aria-label="Horizontal scrolling packaging guides"
          className="mt-6 flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [scrollbar-width:thin] [scrollbar-color:#1B6B44_#EAE6DC]"
        >
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="w-[84vw] sm:w-[350px] lg:w-[376px] shrink-0 snap-start flex flex-col overflow-hidden rounded-[24px] border border-[#DCE0DA] bg-white shadow-sm transition hover:border-[#1B6B44]/40 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setActivePost(post)}
                className="block w-full overflow-hidden bg-[#F3F1EB] text-left cursor-pointer"
                aria-label={`Read guide: ${post.title}`}
              >
                <img
                  src={assetUrl(post.image)}
                  alt={post.imageAlt}
                  width={post.imageWidth}
                  height={post.imageHeight}
                  loading="lazy"
                  className="aspect-[3/2] w-full object-cover transition duration-300 hover:scale-[1.02]"
                />
              </button>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="rounded-full bg-[#EFF4EF] px-2.5 py-1 font-semibold text-[#1B6B44]">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#5A6760]">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#141B17]">
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      className="text-left hover:text-[#1B6B44] transition cursor-pointer"
                    >
                      {post.title}
                    </button>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#4D5952]">{post.excerpt}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#ECEAE3] pt-4 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[#5A6760]">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.datePublished}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActivePost(post)}
                    className="inline-flex items-center gap-1 font-bold text-[#1B6B44] hover:underline cursor-pointer"
                  >
                    Read Full Guide
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Long-Form Article Reader Modal */}
      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePost.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActivePost(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 glass-backdrop no-print"
        >
          <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[18px] border border-[#DCE0DA] bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setActivePost(null)}
              aria-label="Close article"
              className="sticky top-4 float-right mr-4 mt-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE0DA] bg-white text-[#141B17] shadow-sm hover:bg-[#EFF4EF] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <article className="p-6">
              <div className="flex flex-wrap items-center gap-3 text-xs pr-10">
                <span className="rounded-full bg-[#EFF4EF] px-3 py-1 font-semibold text-[#1B6B44]">
                  {activePost.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[#5A6760]">
                  <Calendar className="h-3.5 w-3.5" />
                  Published {activePost.datePublished}
                </span>
                <span className="inline-flex items-center gap-1 text-[#5A6760]">
                  <Clock className="h-3.5 w-3.5" />
                  {activePost.readTime}
                </span>
              </div>

              <h2 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141B17] leading-tight">
                {activePost.title}
              </h2>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4D5952]">
                {activePost.excerpt}
              </p>

              <div className="mt-3 text-xs font-semibold text-[#2E3A33]">
                By {activePost.author} • Morbi, Gujarat, India
              </div>

              <div className="mt-6 overflow-hidden rounded-[18px] border border-[#E5E2DA] bg-[#F3F1EB]">
                <img
                  src={assetUrl(activePost.image)}
                  alt={activePost.imageAlt}
                  width={activePost.imageWidth}
                  height={activePost.imageHeight}
                  className="aspect-[3/2] w-full object-cover"
                />
              </div>

              <div className="mt-8 space-y-7">
                {activePost.sections.map((section) => (
                  <section key={section.heading}>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#141B17]">
                      {section.heading}
                    </h3>
                    <div className="mt-2.5 space-y-3 text-sm sm:text-base leading-relaxed text-[#4D5952]">
                      {section.paragraphs.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
                    {section.bullets && (
                      <ul className="mt-3.5 space-y-2 rounded-[18px] border border-[#E5E2DA] bg-[#FAF8F4] p-5 text-sm leading-relaxed text-[#2E3A33]">
                        {section.bullets.map((bullet, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B6B44]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              {/* Internal Links & Conversion Actions */}
              <div className="mt-8 rounded-[18px] border border-[#1B6B44]/20 bg-[#EFF4EF] p-6">
                <h3 className="font-display text-lg font-bold text-[#141B17]">
                  Source {activePost.relatedProductLine} Direct from WhiteFiber Industries
                </h3>
                <p className="mt-1.5 text-sm text-[#4D5952]">
                  Review full GSM specs in our{' '}
                  <button
                    type="button"
                    onClick={() => jumpToSection('products')}
                    className="font-semibold text-[#1B6B44] underline underline-offset-2 cursor-pointer"
                  >
                    product catalog
                  </button>
                  , explore{' '}
                  <button
                    type="button"
                    onClick={() => jumpToSection('oem')}
                    className="font-semibold text-[#1B6B44] underline underline-offset-2 cursor-pointer"
                  >
                    custom OEM private-label printing
                  </button>
                  , or check{' '}
                  <button
                    type="button"
                    onClick={() => jumpToSection('export')}
                    className="font-semibold text-[#1B6B44] underline underline-offset-2 cursor-pointer"
                  >
                    FOB Mundra / CIF export shipping
                  </button>
                  .
                </p>

                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const line = activePost.relatedProductLine;
                      setActivePost(null);
                      onOpenQuote({
                        products: [line],
                        inquiryType: 'Bulk / Container Quote',
                      });
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1B6B44] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#145334] cursor-pointer"
                  >
                    <PackageCheck className="h-4 w-4" />
                    Request Quote for {activePost.relatedProductLine}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActivePost(null);
                      onOpenCatalog();
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-[#1B6B44]/30 bg-white px-5 py-2.5 text-xs font-semibold text-[#141B17] transition hover:border-[#1B6B44] cursor-pointer"
                  >
                    <FileText className="h-4 w-4 text-[#1B6B44]" />
                    View Spec Sheet
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpToSection('contact')}
                    className="inline-flex items-center gap-1.5 px-2 py-2.5 text-xs font-semibold text-[#1B6B44] hover:underline cursor-pointer"
                  >
                    Go to Export RFQ Form
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Switch to Other Guides */}
              <div className="mt-8 border-t border-[#E5E2DA] pt-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#5A6760]">
                  Related Importers &amp; Buyers Guides
                </h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {BLOG_POSTS.filter((item) => item.slug !== activePost.slug)
                    .slice(0, 4)
                    .map((item) => (
                      <button
                        key={item.slug}
                        type="button"
                        onClick={() => setActivePost(item)}
                        className="rounded-[10px] border border-[#DCE0DA] bg-[#FAF8F4] p-3.5 text-left transition hover:border-[#1B6B44] cursor-pointer"
                      >
                        <div className="text-[11px] font-semibold text-[#1B6B44]">
                          {item.category}
                        </div>
                        <div className="mt-1 text-xs font-bold text-[#141B17]">{item.title}</div>
                      </button>
                    ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      )}
    </section>
  );
}
