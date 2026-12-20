import React from 'react';
import { CheckCircle2, Factory, Shield } from 'lucide-react';
import { OEM_STEPS, WHY_PILLARS } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

export function OemAndQuality({ onOpenQuote }) {
  return (
    <section id="oem" className="bg-[#11221B] py-16 sm:py-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Top Section Header */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#84D8AA]">
              <Factory className="h-3.5 w-3.5" />
              OEM Private Label &amp; Quality Management
            </span>
            <h2 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold leading-tight">
              Built for Importers Who Cannot Afford Container Delays or Quality Drift
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#C5D3CB]">
              From raw pulp inspection and chlorine-free processing to custom brand printing and
              moisture-protected export palletization, our Morbi plant and quality management
              team verify every batch before container sealing.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {WHY_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-[18px] border border-white/10 bg-white/5 p-4"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#84D8AA]" />
                    <span>{pillar.title}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#B5C6BD]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Greener Future & Quality Visual */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[24px] border border-white/15 bg-[#193026]">
              <img
                src={assetUrl('/images/greener-future.jpg')}
                alt="Sustainable manufacturing and eco-friendly packaging commitment at WhiteFiber Industries"
                width={612}
                height={382}
                className="aspect-[16/10] w-full object-cover opacity-85"
              />
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#84D8AA]">
                  <Shield className="h-4 w-4" />
                  WhiteFiber Industries Quality Management
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#DCE5DF]">
                  Dedicated QC checks across GSM weight tolerance, liquid leak-testing, heat
                  stability, and food-contact hygiene ensure every export shipment mirrors your
                  approved physical sample.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Step OEM Workflow */}
        <div className="mt-14 border-t border-white/10 pt-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#84D8AA]">
                How OEM &amp; Bulk Ordering Works
              </p>
              <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold">
                From Sample Kit to Port Dispatch in 4 Clear Steps
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onOpenQuote({ inquiryType: 'OEM Private Label' })}
              className="self-start rounded-full bg-[#84D8AA] px-5 py-2.5 text-xs font-bold text-[#11221B] transition hover:bg-white cursor-pointer"
            >
              Start OEM Branding Inquiry
            </button>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {OEM_STEPS.map((item) => (
              <article
                key={item.step}
                className="rounded-[18px] border border-white/10 bg-white/[0.04] p-5"
              >
                <div className="font-mono text-sm font-bold text-[#84D8AA]">{item.step}</div>
                <h4 className="mt-2 font-display text-base font-bold text-white">{item.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-[#B5C6BD]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
