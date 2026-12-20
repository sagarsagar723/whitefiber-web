import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import { COMPANY_INFO, COUNTRY_CODES, PRODUCT_CATEGORIES, WORLD_COUNTRIES } from '../data/siteData';

const INQUIRY_TYPES = [
  'Bulk / Container Quote',
  'OEM Private Label',
  'Sample Kit Request',
  'Distributor Partnership',
];

const VOLUMES = [
  'Sample Kit / Trial Order',
  '1 × 20ft FCL Container',
  '1 × 40ft HQ Container',
  'Monthly Recurring Containers',
];

export function RfqForm({
  initialProducts = [],
  initialInquiryType = 'Bulk / Container Quote',
  compact = false,
  onSuccess,
}) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [dialCountryIso, setDialCountryIso] = useState('US');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [inquiryType, setInquiryType] = useState(initialInquiryType);
  const [volume, setVolume] = useState(VOLUMES[1]);
  const [selectedProducts, setSelectedProducts] = useState(
    initialProducts.length > 0 ? initialProducts : ['Sugarcane Bagasse Tableware']
  );
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState('');

  useEffect(() => {
    if (initialProducts.length > 0) {
      setSelectedProducts(initialProducts);
    }
  }, [initialProducts]);

  useEffect(() => {
    if (initialInquiryType) {
      setInquiryType(initialInquiryType);
    }
  }, [initialInquiryType]);

  const toggleProduct = (productName) => {
    setSelectedProducts((prev) =>
      prev.includes(productName)
        ? prev.length > 1
          ? prev.filter((item) => item !== productName)
          : prev
        : [...prev, productName]
    );
  };

  const selectedDialCountry =
    COUNTRY_CODES.find((c) => c.iso === dialCountryIso) || COUNTRY_CODES[0];

  const buildSummaryText = (refCode) => {
    return [
      `WhiteFiber Industries B2B Inquiry (${refCode})`,
      `Type: ${inquiryType}`,
      `Name: ${name}${company ? ` (${company})` : ''}`,
      `Email: ${email}`,
      `Phone / WhatsApp: ${selectedDialCountry.code} ${phone}`,
      country ? `Destination: ${country}` : null,
      `Products: ${selectedProducts.join(', ')}`,
      `Volume: ${volume}`,
      message ? `Notes: ${message}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const digitsOnly = phone.replace(/[\s\-().]/g, '');
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!company.trim()) {
      setError('Please enter your company or brand name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid business email address.');
      return;
    }
    if (digitsOnly.length < 7 || digitsOnly.length > 15 || !/^\d+$/.test(digitsOnly)) {
      setError('Please enter a valid international phone or WhatsApp number (7–15 digits).');
      return;
    }
    if (!country.trim()) {
      setError('Please select a destination country.');
      return;
    }

    const refCode = `WF-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);
    if (onSuccess) onSuccess(refCode);
  };

  if (submittedRef) {
    const summary = buildSummaryText(submittedRef);
    const whatsappUrl = `https://wa.me/${COMPANY_INFO.hqPhoneRaw}?text=${encodeURIComponent(summary)}`;
    const mailtoUrl = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
      `[RFQ ${submittedRef}] ${inquiryType} - ${company || name}`
    )}&body=${encodeURIComponent(summary)}`;

    return (
      <div className="rounded-[18px] border border-[#1B6B44]/25 bg-[#EFF4EF] p-6 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#1B6B44] text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1B6B44]">
          RFQ Prepared • Ref #{submittedRef}
        </p>
        <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#141B17]">
          Your Export Specification Is Ready
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#4D5952]">
          Send your pre-filled inquiry directly to our Morbi export desk on WhatsApp or Email for
          same-day FOB/CIF pricing and sample dispatch.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1B6B44] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#145334]"
          >
            <MessageCircle className="h-4 w-4" />
            Send via WhatsApp Desk
          </a>
          <a
            href={mailtoUrl}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#141B17]/15 bg-white px-6 py-3 text-sm font-semibold text-[#141B17] transition hover:bg-[#FAF8F4]"
          >
            <Mail className="h-4 w-4" />
            Open Email Draft
          </a>
        </div>

        <button
          type="button"
          onClick={() => setSubmittedRef('')}
          className="mt-5 text-xs font-medium text-[#4D5952] underline underline-offset-4 hover:text-[#141B17]"
        >
          Edit or submit another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#4D5952] mb-2">
          Inquiry Type
        </label>
        <div className="grid grid-cols-2 gap-2">
          {INQUIRY_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setInquiryType(type)}
              className={`rounded-[10px] border px-3 py-2 text-left text-xs font-semibold transition ${
                inquiryType === type
                  ? 'border-[#1B6B44] bg-[#EFF4EF] text-[#1B6B44]'
                  : 'border-[#E2E5E0] bg-white text-[#4D5952] hover:border-[#1B6B44]/40'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#4D5952] mb-2">
          Product Lines Needed
        </label>
        <div className="flex flex-wrap gap-2">
          {PRODUCT_CATEGORIES.map((cat) => {
            const active = selectedProducts.includes(cat.name);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => toggleProduct(cat.name)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-[#1B6B44] bg-[#1B6B44] text-white'
                    : 'border-[#DCE0DA] bg-[#FAF8F4] text-[#4D5952] hover:border-[#1B6B44]/50'
                }`}
              >
                {cat.shortName}
              </button>
            );
          })}
        </div>
      </div>

      <div className={`grid gap-3.5 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'}`}>
        <div>
          <label htmlFor="rfq-name" className="block text-xs font-semibold text-[#141B17] mb-1">
            Your Name *
          </label>
          <input
            id="rfq-name"
            type="text"
            required
            placeholder="e.g. Aarav Patel"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-[#DCE0DA] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141B17] placeholder:text-[#8A948E] focus:border-[#1B6B44] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="rfq-company" className="block text-xs font-semibold text-[#141B17] mb-1">
            Company / Brand Name *
          </label>
          <input
            id="rfq-company"
            type="text"
            required
            placeholder="e.g. GreenMart Distributors LLC"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full rounded-xl border border-[#DCE0DA] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141B17] placeholder:text-[#8A948E] focus:border-[#1B6B44] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="rfq-email" className="block text-xs font-semibold text-[#141B17] mb-1">
            Business Email *
          </label>
          <input
            id="rfq-email"
            type="email"
            required
            placeholder="purchasing@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-[#DCE0DA] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141B17] placeholder:text-[#8A948E] focus:border-[#1B6B44] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="rfq-phone" className="block text-xs font-semibold text-[#141B17] mb-1">
            Phone / WhatsApp (International Supported) *
          </label>
          <div className="flex gap-2">
            <select
              aria-label="Country dialing code"
              value={dialCountryIso}
              onChange={(e) => setDialCountryIso(e.target.value)}
              className="w-36 shrink-0 rounded-xl border border-[#DCE0DA] bg-[#FAF8F4] px-2.5 py-2.5 text-xs font-medium text-[#141B17] focus:border-[#1B6B44] focus:bg-white focus:outline-none"
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c.iso} value={c.iso}>
                  {c.label}
                </option>
              ))}
            </select>
            <input
              id="rfq-phone"
              type="tel"
              required
              placeholder="555 234 5678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-[#DCE0DA] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141B17] placeholder:text-[#8A948E] focus:border-[#1B6B44] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="rfq-country" className="block text-xs font-semibold text-[#141B17] mb-1">
            Destination Country *
          </label>
          <select
            id="rfq-country"
            required
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className={`w-full rounded-xl border border-[#DCE0DA] bg-[#FAF8F4] px-3.5 py-2.5 text-sm focus:border-[#1B6B44] focus:bg-white focus:outline-none ${
              country ? 'text-[#141B17]' : 'text-[#8A948E]'
            }`}
          >
            <option value="">Select destination country</option>
            {WORLD_COUNTRIES.map((c) => (
              <option key={c.iso} value={c.name} className="text-[#141B17]">
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="rfq-volume" className="block text-xs font-semibold text-[#141B17] mb-1">
            Estimated Order Volume
          </label>
          <select
            id="rfq-volume"
            value={volume}
            onChange={(e) => setVolume(e.target.value)}
            className="w-full rounded-xl border border-[#DCE0DA] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141B17] focus:border-[#1B6B44] focus:bg-white focus:outline-none"
          >
            {VOLUMES.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1">
          <label htmlFor="rfq-message" className="block text-xs font-semibold text-[#141B17]">
            Specs, Sizes, Printing or Target Price Notes
          </label>
          <span className="font-mono text-[11px] text-[#6B7670]">{message.length}/600</span>
        </div>
        <textarea
          id="rfq-message"
          rows={compact ? 2 : 3}
          maxLength={600}
          placeholder="Tell us product sizes (e.g., 8oz ripple cup, 3-comp bagasse tray), custom logo colors, or target CIF port..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-xl border border-[#DCE0DA] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141B17] placeholder:text-[#8A948E] focus:border-[#1B6B44] focus:bg-white focus:outline-none"
        />
      </div>

      {error && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
          {error}
        </div>
      )}

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1B6B44] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#145334] cursor-pointer"
      >
        <Send className="h-4 w-4" />
        Request Export Quote &amp; Spec Sheet
      </button>
      <p className="text-center text-[11px] text-[#6B7670]">
        Direct factory response within 24 business hours • Morbi, Gujarat (IST)
      </p>
    </form>
  );
}
