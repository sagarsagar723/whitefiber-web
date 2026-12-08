import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS } from '../data/siteData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-[#FAF8F4] py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF4EF] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B6B44]">
            <HelpCircle className="h-3.5 w-3.5" />
            Buyer &amp; Importer FAQ
          </span>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-[#141B17]">
            Common Questions Before Placing an Export Order
          </h2>
        </div>

        <div className="mt-8 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <article
                key={item.q}
                className="overflow-hidden rounded-[18px] border border-[#DCE0DA] bg-white"
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm sm:text-base font-bold text-[#141B17] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#1B6B44] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div className="border-t border-[#ECEAE3] px-5 py-4 text-sm leading-relaxed text-[#4D5952]">
                    {item.a}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
