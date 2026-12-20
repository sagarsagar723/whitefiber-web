import React from 'react';
import { ArrowRight, CheckCircle2, FileDown, PackageCheck, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

export function Hero({ onOpenQuote, onOpenCatalog }) {
  return (
    <section id="top" className="relative overflow-hidden bg-[#FAF8F4] pt-8 pb-14 sm:pt-12 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy & Conversion Panel */}
          <div className="lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#1B6B44]/20 bg-[#EFF4EF] px-3.5 py-1.5 text-xs font-semibold text-[#1B6B44]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Manufacturing &amp; OEM Trading House</span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-[#141B17] sm:text-5xl lg:leading-[1.1]">
              Plastic-Free Packaging Engineered for{' '}
              <span className="text-[#1B6B44]">Global Trade</span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4D5952] sm:text-lg">
              Direct from our Morbi, Gujarat manufacturing plant to importers, supermarket brands,
              and hospitality chains worldwide—certified sugarcane bagasse tableware, plastic-free
              paper cups, virgin kraft bags, and chlorine-free tissues.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenQuote({ inquiryType: 'Bulk / Container Quote' })}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1B6B44] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#1B6B44]/20 transition hover:bg-[#145334] cursor-pointer"
              >
                Get Bulk / OEM Quote
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenQuote({ inquiryType: 'Sample Kit Request' })}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#141B17]/15 bg-white px-5 py-3.5 text-sm font-semibold text-[#141B17] transition hover:border-[#1B6B44] hover:text-[#1B6B44] cursor-pointer"
              >
                <PackageCheck className="h-4 w-4 text-[#1B6B44]" />
                Order Sample Kit
              </button>

              <button
                type="button"
                onClick={onOpenCatalog}
                className="inline-flex items-center justify-center gap-1.5 px-2 py-2 text-xs font-semibold text-[#4D5952] underline underline-offset-4 hover:text-[#1B6B44] cursor-pointer"
              >
                <FileDown className="h-3.5 w-3.5" />
                View Spec Sheet
              </button>
            </div>

            {/* Trust Verification Strip */}
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-[#E5E2DA] pt-6 sm:grid-cols-3">
              {[
                '100% Sugarcane & Virgin Fiber',
                'PFAS-Free Food Contact',
                'No PE / PLA Cup Lining',
                '60–90 Day Compostable',
                'Custom OEM Branding',
                'FOB Mundra / CIF Global',
              ].map((badge) => (
                <div key={badge} className="flex items-center gap-2 text-xs font-medium text-[#2E3A33]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1B6B44]" />
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Editorial Photography */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[24px] border border-[#E5E2DA] bg-[#EAE6DC] shadow-xl">
              <img
                src={assetUrl('/images/hero-packaging.jpg')}
                alt="WhiteFiber Industries eco-friendly packaging collection including virgin kraft bags, sugarcane bagasse clamshells, ripple paper cups, and facial tissues"
                width={1376}
                height={768}
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#11221B]/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3 rounded-[18px] border border-white/15 glass-dark p-4 text-white">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#84D8AA]">
                    Mixed-SKU Container Ready
                  </p>
                  <p className="mt-0.5 text-sm font-semibold">
                    Combine Bagasse, Paper Cups, Kraft Bags &amp; Tissues in One FCL
                  </p>
                </div>
                <a
                  href="#products"
                  className="shrink-0 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#11221B] transition hover:bg-[#EFF4EF]"
                >
                  Explore 4 Lines
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
