import React from 'react';
import { ArrowLeft, Mail, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { LEGAL_EFFECTIVE_DATE } from '../data/legalData';
import { assetUrl } from '../utils/assetUrl';

export function LegalPageLayout({
  badge,
  title,
  intro,
  sections,
  siblingLabel,
  siblingHref,
  onOpenCookieSettings,
}) {
  return (
    <section className="bg-[#FAF8F4] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <a
          href={assetUrl('/')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B6B44] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to WhiteFiber Industries Home
        </a>

        <div className="mt-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1B6B44]/20 bg-[#EFF4EF] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B6B44]">
            <ShieldCheck className="h-3.5 w-3.5" />
            {badge}
          </span>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#141B17]">
            {title}
          </h1>
          <p className="mt-2 text-xs font-mono text-[#5A6760]">
            Effective Date: {LEGAL_EFFECTIVE_DATE} • Last Updated: {LEGAL_EFFECTIVE_DATE}
          </p>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4D5952]">{intro}</p>
        </div>

        {/* Section Jump Links */}
        <nav aria-label="Legal document sections" className="mt-6 flex flex-wrap gap-2">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="rounded-full border border-[#DCE0DA] bg-white px-3 py-1.5 text-xs font-semibold text-[#2E3A33] transition hover:border-[#1B6B44] hover:text-[#1B6B44]"
            >
              {section.title}
            </a>
          ))}
        </nav>

        {/* Main Legal Article */}
        <article className="mt-8 space-y-8 rounded-[24px] border border-[#DCE0DA] bg-white p-6 shadow-sm">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#141B17]">
                {section.title}
              </h2>
              <div className="mt-2.5 space-y-3 text-sm leading-relaxed text-[#4D5952]">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#4D5952]">
                  {section.bullets.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B6B44]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Action Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E5E2DA] pt-6">
            <div className="text-xs text-[#4D5952]">
              <div className="font-bold text-[#141B17]">Questions or Compliance Requests?</div>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="mt-1 inline-flex items-center gap-1.5 font-semibold text-[#1B6B44] hover:underline"
              >
                <Mail className="h-3.5 w-3.5" />
                {COMPANY_INFO.email}
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {onOpenCookieSettings && (
                <button
                  type="button"
                  onClick={onOpenCookieSettings}
                  className="rounded-full border border-[#DCE0DA] bg-[#FAF8F4] px-4 py-2 text-xs font-semibold text-[#141B17] transition hover:border-[#1B6B44] cursor-pointer"
                >
                  Manage Cookie Preferences
                </button>
              )}
              <a
                href={siblingHref}
                className="rounded-full bg-[#1B6B44] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#145334]"
              >
                Read {siblingLabel}
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
