import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { QuoteModal } from './QuoteModal';
import { CatalogModal } from './CatalogModal';
import { FloatingActions } from './FloatingActions';
import { CookieConsent } from './CookieConsent';

export function PageShell({
  children,
  sampleSelection = [],
  quoteModalState,
  setQuoteModalState,
  onOpenQuote,
}) {
  const [internalQuoteState, setInternalQuoteState] = useState({
    isOpen: false,
    products: [],
    inquiryType: 'Bulk / Container Quote',
  });
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [cookiePromptSignal, setCookiePromptSignal] = useState(0);

  const activeQuoteState = quoteModalState || internalQuoteState;
  const setActiveQuoteState = setQuoteModalState || setInternalQuoteState;

  const handleOpenQuote =
    onOpenQuote ||
    (({ products = [], inquiryType = 'Bulk / Container Quote' } = {}) => {
      setActiveQuoteState({
        isOpen: true,
        products: products.length > 0 ? products : sampleSelection,
        inquiryType,
      });
    });

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#141B17] print:min-h-0 print:bg-white">
      <Navbar
        sampleCount={sampleSelection.length}
        onOpenQuote={handleOpenQuote}
        onOpenCatalog={() => setCatalogOpen(true)}
      />

      <main className={`flex-1 ${catalogOpen ? 'no-print' : ''}`}>
        {typeof children === 'function'
          ? children({
              openQuote: handleOpenQuote,
              openCatalog: () => setCatalogOpen(true),
              openCookieSettings: () => setCookiePromptSignal((n) => n + 1),
            })
          : children}
      </main>

      <Footer
        onOpenQuote={handleOpenQuote}
        onOpenCookieSettings={() => setCookiePromptSignal((n) => n + 1)}
      />
      <FloatingActions onOpenQuote={handleOpenQuote} />
      <CookieConsent forceOpenSignal={cookiePromptSignal} />

      <QuoteModal
        isOpen={activeQuoteState.isOpen}
        onClose={() => setActiveQuoteState((prev) => ({ ...prev, isOpen: false }))}
        initialProducts={activeQuoteState.products}
        initialInquiryType={activeQuoteState.inquiryType}
      />

      <CatalogModal
        isOpen={catalogOpen}
        onClose={() => setCatalogOpen(false)}
        onOpenQuote={handleOpenQuote}
      />
    </div>
  );
}
