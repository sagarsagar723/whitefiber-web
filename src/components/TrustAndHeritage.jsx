import React from 'react';
import { Award, Building2, Globe2, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, COMPANY_INFO, HERO_METRICS } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

export function TrustAndHeritage() {
  return (
    <section id="heritage" className="bg-white py-16 sm:py-20 border-y border-[#E5E2DA]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Clean Metric Strip (replaces broken overlapping numbers) */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-[18px] border border-[#E5E2DA] bg-[#FAF8F4] p-6"
            >
              <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#1B6B44]">
                {metric.value}
              </div>
              <div className="mt-1.5 text-sm font-bold text-[#141B17]">{metric.label}</div>
              <div className="mt-1 text-xs text-[#5A6760]">{metric.detail}</div>
            </div>
          ))}
        </div>

        {/* Heritage & Certifications Grid */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EFF4EF] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B6B44]">
              <Building2 className="h-3.5 w-3.5" />
              Built on Strength, Grown on Trust
            </div>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-[#141B17]">
              Direct Manufacturing &amp; OEM Trading Excellence from Morbi
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4D5952]">
              WhiteFiber is a specialized biodegradable packaging manufacturing and OEM trading
              house in Morbi, Gujarat. We combine in-house production scale with strict
              international eco-compliance—giving global importers, retail chains, and hospitality
              brands reliable container turnarounds, custom OEM printing, and consistent batch
              quality.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[18px] border border-[#E5E2DA] bg-[#FAF8F4] p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1B6B44]">
                  <Globe2 className="h-4 w-4" />
                  Our Vision
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#4D5952]">
                  Make certified plastic-free packaging commercially effortless for global retail,
                  hospitality, and foodservice supply chains.
                </p>
              </div>
              <div className="rounded-[18px] border border-[#E5E2DA] bg-[#FAF8F4] p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1B6B44]">
                  <Award className="h-4 w-4" />
                  Our Mission
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#4D5952]">
                  Exceed importer expectations through responsive OEM customization, rigorous hygiene
                  checks, and reliable FOB/CIF delivery.
                </p>
              </div>
            </div>
          </div>

          {/* Certifications Card with Authentic FSC® C209630 Badge */}
          <div className="lg:col-span-6">
            <div className="rounded-[24px] border border-[#DCE0DA] bg-[#11221B] p-6 text-white">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#84D8AA]">
                    <ShieldCheck className="h-4 w-4" />
                    Compliance &amp; Certifications
                  </div>
                  <h3 className="mt-1 font-display text-xl font-bold">
                    Audit-Ready Eco Standards
                  </h3>
                </div>
                <div className="shrink-0 overflow-hidden rounded-xl bg-white p-2 w-24 sm:w-28">
                  <img
                    src={assetUrl('/images/fsc-badge.jpg')}
                    alt="FSC C209630 certification badge — The mark of responsible forestry"
                    width={1024}
                    height={1525}
                    className="h-auto w-full object-contain"
                  />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.code}
                    className="rounded-[18px] border border-white/10 bg-white/5 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#84D8AA]">
                        {cert.code}
                      </span>
                      <span className="text-xs font-semibold text-white">{cert.title}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#C5D3CB]">
                      {cert.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
