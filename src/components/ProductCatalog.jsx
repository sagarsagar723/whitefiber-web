import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Layers,
  PackagePlus,
  Sparkles,
} from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

function ProductShowcaseCarousel({ product }) {
  const [slideIndex, setSlideIndex] = useState(0);

  const slides =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : [
          {
            src: product.image,
            width: product.imageWidth,
            height: product.imageHeight,
            label: product.shortName,
            alt: product.imageAlt || product.name,
          },
        ];

  const total = slides.length;
  const activeSlide = Math.min(slideIndex, total - 1);
  const current = slides[activeSlide];
  const hasMultiple = total > 1;

  const goPrev = () => {
    if (!hasMultiple) return;
    setSlideIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    if (!hasMultiple) return;
    setSlideIndex((prev) => (prev + 1) % total);
  };

  const handleKeyDown = (event) => {
    if (!hasMultiple) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`${product.name} showcase gallery`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B6B44] rounded-[18px]"
    >
      <div className="relative overflow-hidden rounded-[18px] border border-[#E2E5E0] bg-[#FAF8F4]">
        <div
          className="flex transition-transform duration-300 ease-out"
          style={{ transform: `translateX(-${activeSlide * 100}%)` }}
        >
          {slides.map((slide, idx) => (
            <img
              key={slide.src + idx}
              src={assetUrl(slide.src)}
              alt={slide.alt || product.name}
              width={slide.width}
              height={slide.height}
              loading={idx === 0 ? 'eager' : 'lazy'}
              className="aspect-[4/3] w-full shrink-0 object-cover select-none"
            />
          ))}
        </div>

        {/* Top Bar: Active Label & Slide Counter */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span className="glass-surface inline-flex items-center rounded-full border border-[#DCE0DA]/80 px-3 py-1 text-[11px] font-semibold text-[#141B17] shadow-sm">
            {current.label || product.shortName}
          </span>
          <span
            className="glass-surface inline-flex items-center rounded-full border border-[#DCE0DA]/80 px-2.5 py-1 font-mono text-[11px] font-bold text-[#1B6B44] shadow-sm"
            aria-live="polite"
          >
            {activeSlide + 1} / {total}
          </span>
        </div>

        {/* Prev / Next Overlay Controls */}
        <button
          type="button"
          onClick={goPrev}
          disabled={!hasMultiple}
          aria-label={`Previous ${product.shortName} image`}
          className={`glass-surface absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE0DA]/90 text-[#141B17] shadow-sm transition ${
            hasMultiple
              ? 'hover:border-[#1B6B44] hover:text-[#1B6B44] cursor-pointer'
              : 'opacity-45 cursor-not-allowed'
          }`}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={goNext}
          disabled={!hasMultiple}
          aria-label={`Next ${product.shortName} image`}
          className={`glass-surface absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE0DA]/90 text-[#141B17] shadow-sm transition ${
            hasMultiple
              ? 'hover:border-[#1B6B44] hover:text-[#1B6B44] cursor-pointer'
              : 'opacity-45 cursor-not-allowed'
          }`}
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        {/* Bottom Dot Indicators */}
        <div className="absolute inset-x-0 bottom-3 flex justify-center">
          <div className="glass-surface inline-flex items-center gap-1.5 rounded-full border border-[#DCE0DA]/80 px-2.5 py-1.5 shadow-sm">
            {slides.map((slide, idx) => {
              const selected = idx === activeSlide;
              return (
                <button
                  key={slide.src + idx}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`View ${slide.label || `image ${idx + 1}`}`}
                  aria-current={selected ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    selected
                      ? 'w-5 bg-[#1B6B44]'
                      : 'w-2 bg-[#B8C2BA] hover:bg-[#6E7D73]'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductCatalog({ sampleSelection, onToggleSample, onQuoteProduct }) {
  const [activeId, setActiveId] = useState(PRODUCT_CATEGORIES[0].id);
  const activeProduct =
    PRODUCT_CATEGORIES.find((category) => category.id === activeId) || PRODUCT_CATEGORIES[0];

  const isInSampleKit = sampleSelection.includes(activeProduct.name);

  return (
    <section id="products" className="bg-[#FAF8F4] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF4EF] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B6B44]">
              <Layers className="h-3.5 w-3.5" />
              Export Product Portfolio
            </span>
            <h2 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold text-[#141B17]">
              Four Core Biodegradable Product Lines
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#4D5952]">
              Select any line below to inspect technical export specs, barrier standards, and OEM
              printing options—or add categories directly to your sample kit.
            </p>
          </div>
          {sampleSelection.length > 0 && (
            <button
              type="button"
              onClick={() =>
                onQuoteProduct({
                  products: sampleSelection,
                  inquiryType: 'Sample Kit Request',
                })
              }
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#11221B] px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#1B6B44] transition cursor-pointer"
            >
              <PackagePlus className="h-4 w-4 text-[#84D8AA]" />
              Send Sample Kit Request ({sampleSelection.length} Selected)
            </button>
          )}
        </div>

        {/* Responsive Category Selector Grid (zero mobile overflow) */}
        <div
          role="tablist"
          aria-label="WhiteFiber Industries product categories"
          className="mt-8 grid grid-cols-2 gap-2.5 lg:grid-cols-4"
        >
          {PRODUCT_CATEGORIES.map((category) => {
            const active = category.id === activeProduct.id;
            return (
              <button
                key={category.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveId(category.id)}
                className={`rounded-[18px] border p-4 text-left transition cursor-pointer ${
                  active
                    ? 'border-[#1B6B44] bg-[#1B6B44] text-white shadow-md shadow-[#1B6B44]/15'
                    : 'border-[#E2E5E0] bg-white text-[#141B17] hover:border-[#1B6B44]/40'
                }`}
              >
                <div
                  className={`text-[11px] font-mono font-semibold uppercase tracking-wider ${
                    active ? 'text-[#A7E3C3]' : 'text-[#1B6B44]'
                  }`}
                >
                  {category.badge}
                </div>
                <div className="mt-1 font-display text-sm sm:text-base font-bold leading-snug">
                  {category.shortName}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Product Detail Panel */}
        <article
          key={activeProduct.id}
          role="tabpanel"
          className="mt-6 overflow-hidden rounded-[24px] border border-[#DCE0DA] bg-white shadow-sm"
        >
          <div className="grid lg:grid-cols-12">
            {/* Image + Itemized SKUs */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-[#F3F1EB] p-6">
              <ProductShowcaseCarousel key={activeProduct.id} product={activeProduct} />

              <div className="mt-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#4D5952]">
                  Available Product Formats
                </div>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                  {activeProduct.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 rounded-xl border border-[#E5E2DA] bg-white px-3 py-2 text-xs font-semibold text-[#141B17]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1B6B44]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Specs & Conversion Actions */}
            <div className="lg:col-span-7 p-6 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF4EF] px-3 py-1 text-xs font-semibold text-[#1B6B44]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {activeProduct.name}
                </div>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-[#141B17]">
                  {activeProduct.headline}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4D5952]">
                  {activeProduct.summary}
                </p>

                {/* Key Functional Highlights */}
                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {activeProduct.highlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="flex items-start gap-2 rounded-xl bg-[#FAF8F4] px-3.5 py-2.5 text-xs font-medium text-[#141B17]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B6B44]" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* B2B Spec Table */}
                <div className="mt-6 overflow-hidden rounded-[18px] border border-[#E5E2DA]">
                  <div className="bg-[#FAF8F4] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#4D5952] border-b border-[#E5E2DA]">
                    Technical &amp; Export Specifications
                  </div>
                  <dl className="divide-y divide-[#ECEAE3]">
                    {activeProduct.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-4 py-3 text-xs"
                      >
                        <dt className="font-semibold text-[#4D5952]">{spec.label}</dt>
                        <dd className="sm:col-span-2 font-semibold text-[#141B17]">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {/* Product-Level Lead-Gen CTAs */}
              <div className="mt-8 flex flex-col sm:flex-row gap-3 pt-6 border-t border-[#ECEAE3]">
                <button
                  type="button"
                  onClick={() =>
                    onQuoteProduct({
                      products: [activeProduct.name],
                      inquiryType: 'Bulk / Container Quote',
                    })
                  }
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1B6B44] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#145334] cursor-pointer"
                >
                  Get Quote for {activeProduct.shortName}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleSample(activeProduct.name)}
                  className={`inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold transition cursor-pointer ${
                    isInSampleKit
                      ? 'border-[#1B6B44] bg-[#EFF4EF] text-[#1B6B44]'
                      : 'border-[#DCE0DA] bg-white text-[#141B17] hover:border-[#1B6B44]'
                  }`}
                >
                  <PackagePlus className="h-4 w-4" />
                  {isInSampleKit ? 'Added to Sample Kit ✓' : 'Add to Sample Kit'}
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
