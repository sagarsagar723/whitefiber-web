import React, { useState } from 'react';
import { Link, useInRouterContext } from 'react-router-dom';
import { Menu, Phone, Mail, FileText, ArrowUpRight, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY_INFO } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

const NAV_LINKS = [
  { label: 'Products', href: '/#products' },
  { label: 'OEM & Quality', href: '/#oem' },
  { label: 'Global Export', href: '/#export' },
  { label: 'About Heritage', href: '/#heritage' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Blog', href: '/#blog' },
];

function NavItemLink({ href, className, onClick, children, ...props }) {
  const inRouter = useInRouterContext();
  if (inRouter) {
    return (
      <Link to={href} className={className} onClick={onClick} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={assetUrl(href)} className={className} onClick={onClick} {...props}>
      {children}
    </a>
  );
}

export function Navbar({ onOpenQuote, onOpenCatalog, sampleCount }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full no-print">
      {/* Top B2B Utility Bar */}
      <div className="hidden lg:block bg-[#11221B] text-[#DCE5DF] text-xs border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#84D8AA]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#84D8AA]" />
              {COMPANY_INFO.fscCode} • EN 13432 • BPI Compliant
            </span>
            <span className="text-white/30">|</span>
            <span>Manufacturing &amp; OEM Trading House • Morbi, Gujarat, India</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`tel:${COMPANY_INFO.hqPhone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition"
            >
              <Phone className="h-3.5 w-3.5 text-[#84D8AA]" />
              {COMPANY_INFO.hqPhone}
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition"
            >
              <Mail className="h-3.5 w-3.5 text-[#84D8AA]" />
              {COMPANY_INFO.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <nav
        aria-label="Primary navigation"
        className="border-b border-[#E5E2DA] glass-nav"
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6">
          <NavItemLink href="/" aria-label="WhiteFiber Home" className="shrink-0">
            <BrandLogo compact />
          </NavItemLink>

          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <NavItemLink
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-[#2E3A33] transition hover:text-[#1B6B44]"
              >
                {item.label}
              </NavItemLink>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenCatalog}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4D8D1] bg-white px-4 py-2 text-xs font-semibold text-[#141B17] transition hover:border-[#1B6B44] hover:text-[#1B6B44] cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" />
              Spec Catalog
            </button>
            <button
              type="button"
              onClick={() => onOpenQuote({ inquiryType: sampleCount > 0 ? 'Sample Kit Request' : 'Bulk / Container Quote' })}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1B6B44] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#145334] cursor-pointer"
            >
              {sampleCount > 0 ? `Request Quote (${sampleCount})` : 'Get Export Quote'}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-[10px] border border-[#DCE0DA] bg-white text-[#141B17] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E5E2DA] glass-surface px-4 py-4 shadow-lg">
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((item) => (
                <NavItemLink
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-[10px] px-3 py-2.5 text-sm font-semibold text-[#141B17] hover:bg-[#EFF4EF] hover:text-[#1B6B44]"
                >
                  {item.label}
                </NavItemLink>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#ECEAE3] pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCatalog();
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#DCE0DA] bg-white px-3 py-2.5 text-xs font-semibold text-[#141B17]"
              >
                <FileText className="h-3.5 w-3.5" />
                Spec Catalog
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenQuote({ inquiryType: 'Bulk / Container Quote' });
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1B6B44] px-3 py-2.5 text-xs font-semibold text-white"
              >
                Get Quote
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
