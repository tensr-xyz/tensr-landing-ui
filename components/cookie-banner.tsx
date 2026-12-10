'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import {
  COOKIE_CONSENT_EVENT,
  readCookieConsent,
  writeCookieConsent,
  type CookieConsent,
} from '@/lib/cookie-consent';
import { startPosthogIfConsented, stopPosthog } from '@/lib/posthog-client';

function subscribeConsent(onStoreChange: () => void) {
  const handler = () => onStoreChange();
  window.addEventListener(COOKIE_CONSENT_EVENT, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(COOKIE_CONSENT_EVENT, handler);
    window.removeEventListener('storage', handler);
  };
}

/** Hide the banner during SSR/hydration; client snapshot decides after mount. */
function getServerConsentSnapshot(): CookieConsent {
  return 'rejected';
}

export function CookieBanner() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    readCookieConsent,
    getServerConsentSnapshot
  );
  const [forceOpen, setForceOpen] = useState(false);

  useEffect(() => {
    const onConsent = (event: Event) => {
      const detail = (event as CustomEvent<CookieConsent | 'open'>).detail;
      if (detail === 'open') {
        setForceOpen(true);
        return;
      }
      if (detail === 'accepted' || detail === 'rejected') {
        setForceOpen(false);
      }
    };

    window.addEventListener(COOKIE_CONSENT_EVENT, onConsent);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, onConsent);
  }, []);

  const choose = (value: CookieConsent) => {
    writeCookieConsent(value);
    if (value === 'accepted') startPosthogIfConsented();
    else stopPosthog();
    setForceOpen(false);
  };

  const visible = forceOpen || consent === null;
  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie settings"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#14473A] bg-[#F9F4EB] px-5 py-4 text-[#14473A] shadow-[0_-8px_24px_rgba(20,71,58,0.08)] lg:px-10"
    >
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-end justify-between gap-4">
        <div className="min-w-0 max-w-[720px] flex-1">
          <p className="text-[16px] leading-5 font-medium">Cookies</p>
          <p className="mt-1 text-[15px] leading-5.5 text-[#3D6A5E]">
            We use essential cookies to keep the site working. Analytics cookies (PostHog) are off
            until you accept. You can change this any time from Cookie settings in the footer.{' '}
            <a href="/privacy#cookies" className="underline">
              Privacy policy
            </a>
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => choose('rejected')}
            className="border border-[#14473A] px-5 py-3 text-[16px] leading-5"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => choose('accepted')}
            className="bg-[#14473A] px-5 py-3 text-[16px] leading-5 text-[#F9F4EB]"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
