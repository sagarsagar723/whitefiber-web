import React from 'react';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

export function FloatingActions({ onOpenQuote }) {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.hqPhoneRaw}?text=${encodeURIComponent(
    'Hi WhiteFiber Industries team, I am interested in bulk/OEM eco-packaging pricing.'
  )}`;

  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with WhiteFiber Industries Export Desk"
        className="fixed bottom-6 right-6 z-40 hidden lg:inline-flex items-center gap-2.5 rounded-full bg-[#1B6B44]/90 px-4 py-3 text-xs font-bold text-white shadow-xl shadow-[#11221B]/30 [backdrop-filter:blur(20px)_saturate(180%)] transition hover:bg-[#145334] no-print"
      >
        <MessageCircle className="h-4 w-4" />
        WhatsApp Export Desk
      </a>

      {/* Mobile Sticky Bottom Conversion Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex lg:hidden border-t border-[#DCE0DA] glass-surface p-2.5 shadow-lg no-print">
        <div className="grid w-full grid-cols-2 gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#1B6B44]/25 bg-[#EFF4EF] py-2.5 text-xs font-bold text-[#1B6B44]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => onOpenQuote({ inquiryType: 'Bulk / Container Quote' })}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1B6B44] py-2.5 text-xs font-bold text-white"
          >
            Get Quote
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </>
  );
}
