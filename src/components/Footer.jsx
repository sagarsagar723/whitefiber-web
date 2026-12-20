import React from 'react';
import { Link, useInRouterContext } from 'react-router-dom';
import { Factory, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY_INFO } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';
import { WhatsAppIcon } from './WhatsAppIcon';

function FooterNavLink({ href, className, children }) {
  const inRouter = useInRouterContext();
  if (inRouter) {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={assetUrl(href)} className={className}>
      {children}
    </a>
  );
}

export function Footer({ onOpenQuote, onOpenCookieSettings }) {
  return (
    <footer className="bg-[#11221B] text-[#DCE5DF] pb-24 lg:pb-12 pt-16 no-print">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Top Conversion Banner */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 rounded-[24px] border border-white/10 bg-white/[0.04] p-6 mb-12">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#84D8AA]">
              Partner With WhiteFiber Industries
            </p>
            <h2 className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-white">
              Ready to Source Certified Plastic-Free Packaging?
            </h2>
            <p className="mt-1.5 text-sm text-[#B5C6BD]">
              Request custom OEM artwork dielines, container load estimates, or sample kits directly
              from Morbi, Gujarat.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenQuote({ inquiryType: 'Bulk / Container Quote' })}
            className="shrink-0 rounded-full bg-[#84D8AA] px-6 py-3.5 text-sm font-bold text-[#11221B] transition hover:bg-white cursor-pointer"
          >
            Request Export Quote
          </button>
        </div>

        {/* Main Footer Grid */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 border-b border-white/10 pb-12">
          <div>
            <BrandLogo dark />
            <p className="mt-4 text-xs leading-relaxed text-[#B5C6BD]">
              Specialized manufacturing and OEM trading house for biodegradable sugarcane bagasse
              tableware, plastic-free paper cups, virgin kraft bags, and chlorine-free tissue
              products.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider">
              Headquarters
            </h3>
            <ul className="mt-4 space-y-3 text-xs text-[#B5C6BD]">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#84D8AA]" />
                <span>{COMPANY_INFO.hqAddress}</span>
              </li>
              {COMPANY_INFO.hqPhones.map((phone) => (
                <li key={phone.raw} className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-[#84D8AA]" />
                  <a
                    href={`tel:+${phone.raw}`}
                    className="hover:text-white transition"
                  >
                    {phone.display}
                  </a>
                  <a
                    href={`https://wa.me/${phone.raw}?text=${encodeURIComponent(
                      'Hello WhiteFiber Industries Headquarters, we would like to inquire about biodegradable export products.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${phone.display}`}
                    title={`WhatsApp ${phone.display}`}
                    className="inline-flex items-center justify-center text-[#25D366] hover:text-white transition"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex items-center gap-2 hover:text-white transition"
                >
                  <Mail className="h-4 w-4 text-[#84D8AA]" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider">
              Manufacturing Plant
            </h3>
            <ul className="mt-4 space-y-3 text-xs text-[#B5C6BD]">
              <li className="flex items-start gap-2">
                <Factory className="mt-0.5 h-4 w-4 shrink-0 text-[#84D8AA]" />
                <span>{COMPANY_INFO.plantAddress}</span>
              </li>
              <li className="flex items-center gap-2">
                <a
                  href={`tel:${COMPANY_INFO.plantPhone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 hover:text-white transition"
                >
                  <Phone className="h-4 w-4 text-[#84D8AA]" />
                  <span>{COMPANY_INFO.plantPhone}</span>
                </a>
                <a
                  href={`https://wa.me/${COMPANY_INFO.plantPhoneRaw}?text=${encodeURIComponent('Hello WhiteFiber Industries Manufacturing Plant, we would like to inquire about biodegradable export products.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${COMPANY_INFO.plantPhone}`}
                  title={`Chat on WhatsApp (${COMPANY_INFO.plantPhone})`}
                  className="inline-flex items-center justify-center rounded-full p-1 text-[#25D366] hover:bg-white/10 transition"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.plantEmail}`}
                  className="inline-flex items-center gap-2 hover:text-white transition"
                >
                  <Mail className="h-4 w-4 text-[#84D8AA]" />
                  <span>{COMPANY_INFO.plantEmail}</span>
                </a>
              </li>
              <li className="text-[#84D8AA]">Ports: {COMPANY_INFO.nearestPorts}</li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider">
              Export &amp; Quality
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-[#B5C6BD]">
              <li className="font-semibold text-white">100% Biodegradable Fiber</li>
              <li>PFAS-Free &amp; Plastic-Free</li>
              <li>FOB Mundra &amp; Pipavav</li>
              <li>Mixed-SKU 20ft / 40ft FCL</li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8CA196]">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <FooterNavLink href="/#products" className="hover:text-white transition">Products</FooterNavLink>
            <FooterNavLink href="/#oem" className="hover:text-white transition">OEM Process</FooterNavLink>
            <FooterNavLink href="/#export" className="hover:text-white transition">Global Export</FooterNavLink>
            <FooterNavLink href="/#blog" className="hover:text-white transition">Blog</FooterNavLink>
            <FooterNavLink href="/#contact" className="hover:text-white transition">Contact</FooterNavLink>
            <a href={assetUrl('/privacy-policy/')} className="hover:text-white transition">Privacy Policy</a>
            <a href={assetUrl('/terms-and-conditions/')} className="hover:text-white transition">Terms &amp; Conditions</a>
            <a href={assetUrl('/sitemap/')} className="hover:text-white transition">Sitemap</a>
            {onOpenCookieSettings && (
              <button
                type="button"
                onClick={onOpenCookieSettings}
                className="hover:text-white transition cursor-pointer"
              >
                Cookie Settings
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
