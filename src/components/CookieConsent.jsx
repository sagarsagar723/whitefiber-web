import React, { useEffect, useState } from 'react';
import { Cookie, Settings2, ShieldCheck, X } from 'lucide-react';
import { assetUrl } from '../utils/assetUrl';

const STORAGE_KEY = 'whitefiber_cookie_consent_v1';

const DEFAULT_PREFERENCES = {
  essential: true,
  analytics: false,
  marketing: false,
};

function readStoredConsent() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return null;
    return {
      essential: true,
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
    };
  } catch {
    return null;
  }
}

export function CookieConsent({ forceOpenSignal = 0 }) {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [preferences, setPreferences] = useState(DEFAULT_PREFERENCES);

  useEffect(() => {
    const stored = readStoredConsent();
    if (stored) {
      setPreferences(stored);
      setVisible(false);
    } else {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    if (forceOpenSignal > 0) {
      const stored = readStoredConsent();
      if (stored) setPreferences(stored);
      setShowDetails(true);
      setVisible(true);
    }
  }, [forceOpenSignal]);

  const saveConsent = (nextPrefs) => {
    const payload = {
      essential: true,
      analytics: Boolean(nextPrefs.analytics),
      marketing: Boolean(nextPrefs.marketing),
      updatedAt: new Date().toISOString(),
      version: 1,
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota / private-mode restrictions cleanly
    }
    setPreferences({
      essential: true,
      analytics: payload.analytics,
      marketing: payload.marketing,
    });
    setShowDetails(false);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie consent and privacy preferences"
      className="fixed bottom-16 lg:bottom-5 left-3 right-3 sm:left-5 sm:right-auto sm:max-w-lg z-50 rounded-[18px] border border-[#DCE0DA] glass-surface p-5 shadow-2xl shadow-[#11221B]/20 no-print"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1B6B44]">
          <Cookie className="h-4 w-4 shrink-0" />
          <span>Privacy &amp; Cookie Preferences</span>
        </div>
        {readStoredConsent() && (
          <button
            type="button"
            onClick={() => {
              setShowDetails(false);
              setVisible(false);
            }}
            aria-label="Close cookie preferences"
            className="rounded-[10px] p-1 text-[#5A6760] hover:bg-[#FAF8F4] hover:text-[#141B17] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <p className="mt-2 text-xs leading-relaxed text-[#4D5952]">
        We use essential storage to keep this site and your RFQ preferences working. Optional
        analytics or marketing cookies stay off unless you opt in (GDPR &amp; CCPA). We never sell
        your personal data. Read our{' '}
        <a href={assetUrl('/privacy-policy/')} className="font-semibold text-[#1B6B44] underline underline-offset-2">
          Privacy Policy
        </a>{' '}
        and{' '}
        <a href={assetUrl('/terms-and-conditions/')} className="font-semibold text-[#1B6B44] underline underline-offset-2">
          Terms &amp; Conditions
        </a>
        .
      </p>

      {showDetails && (
        <div className="mt-3 space-y-2 rounded-xl border border-[#E5E2DA] bg-[#FAF8F4] p-3 text-xs">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="font-bold text-[#141B17] flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#1B6B44]" />
                Strictly Necessary
              </div>
              <div className="text-[11px] text-[#5A6760]">
                Required to save your consent choice and RFQ form state.
              </div>
            </div>
            <span className="rounded-full bg-[#EFF4EF] px-2.5 py-0.5 text-[10px] font-bold text-[#1B6B44]">
              Always On
            </span>
          </div>

          <label className="flex items-center justify-between gap-3 border-t border-[#E5E2DA] pt-2 cursor-pointer">
            <div>
              <div className="font-bold text-[#141B17]">Analytics</div>
              <div className="text-[11px] text-[#5A6760]">
                Helps understand aggregate product catalog usage.
              </div>
            </div>
            <input
              type="checkbox"
              checked={preferences.analytics}
              onChange={(e) => setPreferences((p) => ({ ...p, analytics: e.target.checked }))}
              className="h-4 w-4 accent-[#1B6B44] cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between gap-3 border-t border-[#E5E2DA] pt-2 cursor-pointer">
            <div>
              <div className="font-bold text-[#141B17]">Marketing &amp; Attribution</div>
              <div className="text-[11px] text-[#5A6760]">
                Measures campaign effectiveness across B2B regions.
              </div>
            </div>
            <input
              type="checkbox"
              checked={preferences.marketing}
              onChange={(e) => setPreferences((p) => ({ ...p, marketing: e.target.checked }))}
              className="h-4 w-4 accent-[#1B6B44] cursor-pointer"
            />
          </label>
        </div>
      )}

      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => saveConsent({ essential: true, analytics: true, marketing: true })}
          className="rounded-full bg-[#1B6B44] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#145334] cursor-pointer"
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={() => saveConsent({ essential: true, analytics: false, marketing: false })}
          className="rounded-full border border-[#DCE0DA] bg-[#FAF8F4] px-4 py-2 text-xs font-semibold text-[#141B17] transition hover:border-[#1B6B44] cursor-pointer"
        >
          Reject Non-Essential
        </button>
        {showDetails ? (
          <button
            type="button"
            onClick={() => saveConsent(preferences)}
            className="rounded-full border border-[#1B6B44] bg-[#EFF4EF] px-4 py-2 text-xs font-semibold text-[#1B6B44] transition hover:bg-[#1B6B44] hover:text-white cursor-pointer"
          >
            Save Preferences
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowDetails(true)}
            className="inline-flex items-center gap-1 px-2 py-2 text-xs font-semibold text-[#4D5952] underline underline-offset-4 hover:text-[#1B6B44] cursor-pointer"
          >
            <Settings2 className="h-3.5 w-3.5" />
            Customize
          </button>
        )}
      </div>
    </aside>
  );
}
