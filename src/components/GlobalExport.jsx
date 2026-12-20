import React, { useState } from 'react';
import { Anchor, ArrowRight, Globe2, Ship } from 'lucide-react';
import { COMPANY_INFO, EXPORT_REGIONS } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

export function GlobalExport({ onOpenQuote }) {
  const [selectedRegion, setSelectedRegion] = useState(EXPORT_REGIONS[0]);

  return (
    <section id="export" className="bg-white py-16 sm:py-24 border-b border-[#E5E2DA]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF4EF] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B6B44]">
              <Globe2 className="h-3.5 w-3.5" />
              Global Export Network
            </span>
            <h2 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold text-[#141B17]">
              Shipping Sustainable Packaging Across 6 Continents
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4D5952]">
              Located in Morbi along National Highway 8A with rapid road connectivity to{' '}
              <strong className="text-[#141B17]">{COMPANY_INFO.nearestPorts}</strong>, we
              support both FOB and CIF container terms with complete export documentation.
            </p>

            {/* Interactive Region Selector */}
            <div className="mt-6 flex flex-wrap gap-2">
              {EXPORT_REGIONS.map((region) => {
                const active = region.id === selectedRegion.id;
                return (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => setSelectedRegion(region)}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'border-[#1B6B44] bg-[#1B6B44] text-white'
                        : 'border-[#DCE0DA] bg-[#FAF8F4] text-[#2E3A33] hover:border-[#1B6B44]/50'
                    }`}
                  >
                    {region.name}
                  </button>
                );
              })}
            </div>

            {/* Selected Region Detail Card */}
            <article className="mt-5 rounded-[18px] border border-[#DCE0DA] bg-[#FAF8F4] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#141B17]">
                  {selectedRegion.name} Export Desk
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF4EF] px-3 py-1 font-mono text-[11px] font-semibold text-[#1B6B44]">
                  <Anchor className="h-3 w-3" />
                  {selectedRegion.terms}
                </span>
              </div>
              <p className="mt-3 text-sm text-[#4D5952]">{selectedRegion.focus}</p>
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#E5E2DA] pt-4">
                <div className="text-xs text-[#4D5952]">
                  <span className="font-semibold text-[#141B17]">Primary Buyers:</span>{' '}
                  {selectedRegion.buyers}
                </div>
                <button
                  type="button"
                  onClick={() => onOpenQuote({ inquiryType: 'Bulk / Container Quote' })}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B6B44] hover:underline cursor-pointer"
                >
                  Request CIF Quote
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[24px] border border-[#E5E2DA] bg-[#FAF8F4] shadow-sm">
              <img
                src={assetUrl('/images/export-facility.jpg')}
                alt="Global container export logistics from WhiteFiber Industries Morbi Gujarat"
                width={760}
                height={443}
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="grid grid-cols-3 divide-x divide-[#E5E2DA] bg-white p-4 text-center">
                <div>
                  <div className="flex items-center justify-center gap-1 text-xs font-bold text-[#1B6B44]">
                    <Ship className="h-3.5 w-3.5" />
                    FOB / CIF
                  </div>
                  <div className="mt-1 text-[11px] text-[#5A6760]">Flexible Incoterms</div>
                </div>
                <div>
                  <div className="text-xs font-bold text-[#141B17]">12–28 Days</div>
                  <div className="mt-1 text-[11px] text-[#5A6760]">Stock &amp; OEM Lead Time</div>
                </div>
                <div>
                  <div className="text-xs font-bold text-[#141B17]">20ft &amp; 40ft HQ</div>
                  <div className="mt-1 text-[11px] text-[#5A6760]">Mixed-SKU Loading</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
