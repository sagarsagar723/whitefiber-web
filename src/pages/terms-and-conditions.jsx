import React from 'react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import { PageShell } from '../components/PageShell';
import { LegalPageLayout } from '../components/LegalPageLayout';
import { TERMS_SECTIONS } from '../data/legalData';
import { assetUrl } from '../utils/assetUrl';

function TermsPage() {
  return (
    <PageShell>
      {({ openCookieSettings }) => (
        <LegalPageLayout
          badge="B2B Trade & Website Terms"
          title="Terms & Conditions"
          intro="Commercial and website usage terms governing RFQ inquiries, OEM private-label manufacturing requests, and international supply quotations from WhiteFiber Industries."
          sections={TERMS_SECTIONS}
          siblingLabel="Privacy Policy"
          siblingHref={assetUrl('/privacy-policy/')}
          onOpenCookieSettings={openCookieSettings}
        />
      )}
    </PageShell>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TermsPage />
  </StrictMode>
);
