'use client';

import { openCookieSettings } from '@/lib/cookie-consent';

export function CookieSettingsLink() {
  return (
    <button
      type="button"
      onClick={() => openCookieSettings()}
      className="text-inherit cursor-pointer bg-transparent p-0 text-[14px] leading-4.5"
    >
      Cookie settings
    </button>
  );
}
