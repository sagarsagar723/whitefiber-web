import React, { useEffect } from 'react';
import { Printer, X, ArrowRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CERTIFICATIONS, COMPANY_INFO, PRODUCT_CATEGORIES } from '../data/siteData';

export function CatalogModal({ isOpen, onClose, onOpenQuote }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="WhiteFiber Industries B2B Product Specification Catalog"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 glass-backdrop print:static print:block print:bg-white print:p-0 print:[backdrop-filter:none]"
    >
      <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[18px] border border-[#DCE0DA] bg-white p-6 shadow-2xl print:flex print:min-h-[99vh] print:max-h-none print:max-w-none print:flex-col print:justify-between print:overflow-visible print:rounded-none print:border-0 print:px-9 print:py-7 print:shadow-none">
        <div>
          <div className="flex items-start justify-between gap-4 border-b border-[#E5E2DA] pb-5 print:pb-3.5">
            <div>
              <BrandLogo compact />
              <p className="mt-2.5 font-display text-sm font-bold text-[#141B17] print:mt-2 print:text-[13px]">
                WhiteFiber Industries | Biodegradable Packaging Manufacturer - INDIA
              </p>
              <p className="mt-0.5 text-xs text-[#4D5952] print:text-[11px]">
                B2B Export Specification Dossier • Morbi, Gujarat, India
              </p>
            </div>
            <div className="flex items-center gap-2 no-print">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE0DA] bg-[#FAF8F4] px-4 py-2 text-xs font-semibold text-[#141B17] hover:border-[#1B6B44] cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                Print / Save PDF
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close spec catalog"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE0DA] bg-[#FAF8F4] text-[#141B17] hover:bg-[#EFF4EF] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="hidden print:block text-right text-[11px] leading-relaxed text-[#4D5952]">
              <div className="font-bold text-[#141B17]">Global Export Desk</div>
              <div>{COMPANY_INFO.email}</div>
              <div>{COMPANY_INFO.hqPhone} • whitefiber.in</div>
            </div>
          </div>

          {/* Certifications Strip */}
          <div className="mt-6 grid gap-3 sm:grid-cols-3 print:mt-3.5 print:grid-cols-3 print:gap-2.5">
            {CERTIFICATIONS.map((c) => (
              <div key={c.code} className="rounded-xl border border-[#E5E2DA] bg-[#FAF8F4] p-3.5 print:px-3 print:py-2.5">
                <div className="font-mono text-xs font-bold text-[#1B6B44] print:text-[11px]">{c.code}</div>
                <div className="mt-0.5 text-xs font-bold text-[#141B17] print:text-[11px]">{c.title}</div>
              </div>
            ))}
          </div>

          {/* Product Summary Cards */}
          <div className="mt-6 space-y-5 print:mt-3.5 print:space-y-2.5">
            {PRODUCT_CATEGORIES.map((cat) => (
              <article
                key={cat.id}
                className="rounded-[18px] border border-[#E5E2DA] bg-white p-5 print:break-inside-avoid print:rounded-[12px] print:p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#141B17] print:text-[15px] print:leading-snug">
                    {cat.name}
                  </h3>
                  <span className="rounded-full bg-[#EFF4EF] px-2.5 py-1 text-[11px] font-semibold text-[#1B6B44] print:px-2.5 print:py-0.5 print:text-[10.5px]">
                    {cat.badge}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#4D5952] print:mt-1 print:text-[11px] print:leading-relaxed">
                  {cat.summary}
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2 text-xs print:mt-2 print:grid-cols-2 print:gap-1.5 print:text-[11px]">
                  {cat.specs.map((s) => (
                    <div key={s.label} className="rounded-lg bg-[#FAF8F4] px-3 py-2 print:px-2.5 print:py-1.5">
                      <span className="font-semibold text-[#4D5952]">{s.label}: </span>
                      <span className="font-bold text-[#141B17]">{s.value}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Footer CTA (Screen) */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[18px] bg-[#11221B] p-5 text-white no-print">
          <div>
            <div className="font-display text-base font-bold">Need Custom Sizes or Container Pricing?</div>
            <div className="text-xs text-[#C5D3CB]">
              HQ: {COMPANY_INFO.hqPhone} • {COMPANY_INFO.email}
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenQuote({ inquiryType: 'Bulk / Container Quote' });
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#84D8AA] px-5 py-2.5 text-xs font-bold text-[#11221B] hover:bg-white cursor-pointer"
          >
            Request Official Quotation
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Full-Page Footer Card (Print / PDF) */}
        <div className="hidden print:flex items-center justify-between gap-4 rounded-xl bg-[#11221B] px-5 py-3.5 mt-4 text-white">
          <div>
            <div className="font-display text-xs font-bold">
              WhiteFiber Industries — Sustainable Living • Factory-Direct Global Exports
            </div>
            <div className="mt-0.5 text-[10.5px] text-[#C5D3CB]">
              Ports: {COMPANY_INFO.nearestPorts} • Mixed-SKU 20ft FCL &amp; 40ft HQ Containers
            </div>
          </div>
          <div className="text-right text-[10.5px]">
            <div className="font-semibold text-[#84D8AA]">{COMPANY_INFO.email} • {COMPANY_INFO.plantEmail}</div>
            <div className="mt-0.5 text-[#DCE5DF]">HQ: {COMPANY_INFO.hqPhone} • https://whitefiber.in</div>
          </div>
        </div>
      </div>
    </div>
  );
}
