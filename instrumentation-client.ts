import { COOKIE_CONSENT_EVENT, readCookieConsent, type CookieConsent } from '@/lib/cookie-consent';
import { startPosthogIfConsented, stopPosthog } from '@/lib/posthog-client';

function applyConsent(value: CookieConsent | null): void {
  if (value === 'accepted') {
    startPosthogIfConsented();
    return;
  }
  stopPosthog();
}

applyConsent(readCookieConsent());

window.addEventListener(COOKIE_CONSENT_EVENT, event => {
  const detail = (event as CustomEvent<CookieConsent | 'open'>).detail;
  if (detail === 'accepted' || detail === 'rejected') {
    applyConsent(detail);
  }
});
