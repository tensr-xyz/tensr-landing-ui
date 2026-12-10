export const COOKIE_CONSENT_KEY = 'tensr_cookie_consent';
export const COOKIE_CONSENT_EVENT = 'tensr:cookie-consent';

export type CookieConsent = 'accepted' | 'rejected';

export function readCookieConsent(): CookieConsent | null {
  if (typeof window === 'undefined') return null;
  try {
    const value = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (value === 'accepted' || value === 'rejected') return value;
  } catch {
    // Private mode / blocked storage — treat as no decision.
  }
  return null;
}

export function writeCookieConsent(value: CookieConsent): void {
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, value);
  } catch {
    // Ignore write failures; preference just won't persist.
  }
  window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_EVENT, { detail: value }));
}

export function openCookieSettings(): void {
  window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_EVENT, { detail: 'open' }));
}
