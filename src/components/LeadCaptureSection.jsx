import React from 'react';
import { Factory, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { RfqForm } from './RfqForm';
import { WhatsAppIcon } from './WhatsAppIcon';

export function LeadCaptureSection({ sampleSelection }) {
  const whatsappDirect = `https://wa.me/${COMPANY_INFO.hqPhoneRaw}?text=${encodeURIComponent(
    'Hello WhiteFiber Industries Export Desk, we would like to request FOB/CIF pricing and product details.'
  )}`;

  return (
    <section id="contact" className="bg-white py-16 sm:py-24 border-t border-[#E5E2DA]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Direct Export Desk & Trust */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF4EF] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B6B44]">
                Direct Export Desk
              </span>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold text-[#141B17]">
                Request Pricing, Samples or OEM Customization
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4D5952]">
                Whether you need a single mixed-SKU 20ft trial container or private-label supply
                across multiple markets, our Morbi export team responds within 24 business hours.
              </p>

              {/* Quick Direct Channels */}
              <div className="mt-7 space-y-3">
                <a
                  href={whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-[18px] border border-[#1B6B44]/25 bg-[#EFF4EF] p-4 transition hover:border-[#1B6B44]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B6B44] text-white">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#141B17]">WhatsApp Export Desk</div>
                      <div className="text-xs text-[#4D5952]">{COMPANY_INFO.hqPhone} • Instant B2B Chat</div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#1B6B44]">Chat Now →</span>
                </a>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  <div className="rounded-[18px] border border-[#E5E2DA] bg-[#FAF8F4] p-4">
                    <div className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 shrink-0 text-[#1B6B44]" />
                      <div className="text-xs font-semibold text-[#4D5952]">Headquarters Line</div>
                    </div>
                    <div className="mt-2.5 space-y-2 pl-6">
                      {COMPANY_INFO.hqPhones.map((phone) => (
                        <div key={phone.raw} className="flex items-center justify-between gap-3">
                          <a
                            href={`tel:+${phone.raw}`}
                            className="text-sm font-bold text-[#141B17] hover:text-[#1B6B44] transition"
                          >
                            {phone.display}
                          </a>
                          <a
                            href={`https://wa.me/${phone.raw}?text=${encodeURIComponent(
                              'Hello WhiteFiber Industries Headquarters, we would like to inquire about biodegradable export products.'
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Chat on WhatsApp at ${phone.display}`}
                            title={`WhatsApp ${phone.display}`}
                            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#25D366]/15 text-[#1B6B44] transition hover:bg-[#25D366] hover:text-white"
                          >
                            <WhatsAppIcon className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[18px] border border-[#E5E2DA] bg-[#FAF8F4] p-4 transition hover:border-[#1B6B44]/40">
                    <div className="flex items-center gap-3 text-xs font-semibold text-[#4D5952]">
                      <Factory className="h-4 w-4 text-[#1B6B44]" />
                      <span>Manufacturing Plant Line</span>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between gap-2 pl-7">
                      <a
                        href={`tel:${COMPANY_INFO.plantPhone.replace(/\s+/g, '')}`}
                        className="text-sm font-bold text-[#141B17] hover:text-[#1B6B44] transition"
                      >
                        {COMPANY_INFO.plantPhone}
                      </a>
                      <a
                        href={`https://wa.me/${COMPANY_INFO.plantPhoneRaw}?text=${encodeURIComponent('Hello WhiteFiber Industries Manufacturing Plant, we would like to inquire about biodegradable export products.')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Chat on WhatsApp at ${COMPANY_INFO.plantPhone}`}
                        title={`Chat on WhatsApp (${COMPANY_INFO.plantPhone})`}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#25D366]/15 text-[#1B6B44] hover:bg-[#25D366] hover:text-white transition"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="flex items-center gap-3 rounded-[18px] border border-[#E5E2DA] bg-[#FAF8F4] p-4 transition hover:border-[#1B6B44]/40"
                  >
                    <Mail className="h-4 w-4 text-[#1B6B44]" />
                    <div>
                      <div className="text-xs font-semibold text-[#4D5952]">Export Inquiries Email</div>
                      <div className="text-sm font-bold text-[#141B17]">{COMPANY_INFO.email}</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-[18px] border border-[#E5E2DA] bg-[#FAF8F4] p-4 text-xs text-[#4D5952]">
              <div className="flex items-center gap-1.5 font-bold text-[#141B17]">
                <MapPin className="h-3.5 w-3.5 text-[#1B6B44]" />
                Morbi, Gujarat Export Hub
              </div>
              <p className="mt-1">HQ: {COMPANY_INFO.hqAddress}</p>
              <p className="mt-0.5">Plant: {COMPANY_INFO.plantAddress}</p>
            </div>
          </div>

          {/* Right: Smart International RFQ Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] border border-[#DCE0DA] bg-white p-6 shadow-sm">
              <div className="mb-5 border-b border-[#ECEAE3] pb-4">
                <h3 className="font-display text-xl font-bold text-[#141B17]">
                  Get a Custom FOB / CIF Quote
                </h3>
                <p className="mt-1 text-xs text-[#5A6760]">
                  International phone numbers &amp; WhatsApp contacts supported across all countries.
                </p>
              </div>
              <RfqForm initialProducts={sampleSelection} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
