import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { RfqForm } from './RfqForm';

export function QuoteModal({ isOpen, onClose, initialProducts = [], initialInquiryType }) {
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
      aria-label="Request Export Quote"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 glass-backdrop no-print"
    >
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[18px] border border-[#DCE0DA] bg-white p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quote modal"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE0DA] bg-[#FAF8F4] text-[#141B17] hover:bg-[#EFF4EF] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pr-10 mb-5">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#1B6B44]">
            WhiteFiber Industries Export Desk
          </span>
          <h3 className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#141B17]">
            Request Factory-Direct Quote or Sample Kit
          </h3>
          <p className="mt-1 text-xs text-[#4D5952]">
            Share your requirements below—we’ll prepare your custom FOB/CIF pricing and courier options.
          </p>
        </div>

        <RfqForm
          compact
          initialProducts={initialProducts}
          initialInquiryType={initialInquiryType}
        />
      </div>
    </div>
  );
}
