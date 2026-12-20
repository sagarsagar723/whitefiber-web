import React, { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Hero } from './components/Hero';
import { TrustAndHeritage } from './components/TrustAndHeritage';
import { ProductCatalog } from './components/ProductCatalog';
import { OemAndQuality } from './components/OemAndQuality';
import { GlobalExport } from './components/GlobalExport';
import { FaqSection } from './components/FaqSection';
import { BlogSection } from './components/BlogSection';
import { LeadCaptureSection } from './components/LeadCaptureSection';
import { PageShell } from './components/PageShell';
import { SEO } from './components/SEO';

const HOME_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://whitefiber.in/#organization',
      name: 'WhiteFiber Industries',
      alternateName: 'White Fiber',
      url: 'https://whitefiber.in/',
      logo: 'https://whitefiber.in/images/whitefiber-logo.png',
      image: 'https://whitefiber.in/og-image.png',
      description:
        'Biodegradable product manufacturer and OEM trading house in Morbi, Gujarat, India exporting PFAS-free sugarcane bagasse tableware, plastic-free aqueous paper cups, virgin and recycled kraft paper bags, and chlorine-free tissue products to the USA, Europe, and Middle East.',
      areaServed: [
        'United States',
        'United Kingdom',
        'European Union',
        'United Arab Emirates',
        'Saudi Arabia',
        'Qatar',
        'Oman',
        'Middle East',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'WhiteFiber Industries Biodegradable Export Packaging Catalog',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Sugarcane Bagasse Tableware' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Biodegradable Aqueous Paper Cups' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Virgin & Kraft Paper Bags' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Hospitality & Retail Tissue Paper' } },
        ],
      },
      email: 'export@whitefiber.in',
      telephone: '+91-97279-74535',
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'export desk',
          telephone: '+91-97279-74535',
          email: 'export@whitefiber.in',
          areaServed: 'Worldwide',
        },
        {
          '@type': 'ContactPoint',
          contactType: 'sales',
          telephone: '+91-99790-27910',
          email: 'sales@whitefiber.in',
          areaServed: 'Worldwide',
        },
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Shop No. 34, Titanium Plaza, 8A-NH, At. Lalpar',
        addressLocality: 'Morbi',
        addressRegion: 'Gujarat',
        postalCode: '363642',
        addressCountry: 'IN',
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://whitefiber.in/#website',
      url: 'https://whitefiber.in/',
      name: 'WhiteFiber Industries',
      description:
        'Sustainable Living — Biodegradable Product Manufacturer & OEM Trading House crafting plastic-free bagasse tableware, aqueous paper cups, kraft bags, and chlorine-free tissues.',
      publisher: {
        '@id': 'https://whitefiber.in/#organization',
      },
    },
  ],
};

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 40);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const [sampleSelection, setSampleSelection] = useState([]);
  const [quoteModalState, setQuoteModalState] = useState({
    isOpen: false,
    products: [],
    inquiryType: 'Bulk / Container Quote',
  });

  const handleToggleSample = (productName) => {
    setSampleSelection((prev) =>
      prev.includes(productName)
        ? prev.filter((item) => item !== productName)
        : [...prev, productName]
    );
  };

  const handleOpenQuote = ({ products = [], inquiryType = 'Bulk / Container Quote' } = {}) => {
    setQuoteModalState({
      isOpen: true,
      products: products.length > 0 ? products : sampleSelection,
      inquiryType,
    });
  };

  const renderHomeContent = (openCatalog) => (
    <>
      <SEO
        title="WhiteFiber Industries | Biodegradable Product Manufacturer & OEM Trading House"
        description="Biodegradable packaging manufacturer & OEM exporter in India—PFAS-free bagasse, plastic-free cups, kraft bags & tissues for USA, EU & Middle East."
        path="/"
        ogType="website"
        ogImageAlt="WhiteFiber Industries — Sustainable Living | Biodegradable Product Manufacturer & OEM Trading House"
        jsonLd={HOME_SCHEMA}
      />
      <Hero onOpenQuote={handleOpenQuote} onOpenCatalog={openCatalog} />
      <TrustAndHeritage />
      <ProductCatalog
        sampleSelection={sampleSelection}
        onToggleSample={handleToggleSample}
        onQuoteProduct={handleOpenQuote}
      />
      <OemAndQuality onOpenQuote={handleOpenQuote} />
      <GlobalExport onOpenQuote={handleOpenQuote} />
      <FaqSection />
      <BlogSection onOpenQuote={handleOpenQuote} onOpenCatalog={openCatalog} />
      <LeadCaptureSection sampleSelection={sampleSelection} />
    </>
  );

  return (
    <PageShell
      sampleSelection={sampleSelection}
      quoteModalState={quoteModalState}
      setQuoteModalState={setQuoteModalState}
      onOpenQuote={handleOpenQuote}
    >
      {({ openCatalog }) => (
        <>
          <ScrollManager />
          <Routes>
            <Route path="/" element={renderHomeContent(openCatalog)} />
            <Route path="*" element={renderHomeContent(openCatalog)} />
          </Routes>
        </>
      )}
    </PageShell>
  );
}
