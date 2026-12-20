import React from 'react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import { PageShell } from '../components/PageShell';
import { LegalPageLayout } from '../components/LegalPageLayout';
import { PRIVACY_SECTIONS } from '../data/legalData';
import { assetUrl } from '../utils/assetUrl';

function PrivacyPolicyPage() {
  return (
    <PageShell>
      {({ openCookieSettings }) => (
        <LegalPageLayout
          badge="GDPR & CCPA Compliant"
          title="Privacy Policy"
          intro="How WhiteFiber Industries collects, uses, and safeguards your B2B inquiry information and cookie preferences when you interact with whitefiber.in."
          sections={PRIVACY_SECTIONS}
          siblingLabel="Terms & Conditions"
          siblingHref={assetUrl('/terms-and-conditions/')}
          onOpenCookieSettings={openCookieSettings}
        />
      )}
    </PageShell>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PrivacyPolicyPage />
  </StrictMode>
);
