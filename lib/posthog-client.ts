import posthog from 'posthog-js';
import { LINK_SCANNER_SESSION_PROPERTY, withoutLinkScannerException } from '@/lib/link-scanner';
import { readCookieConsent } from '@/lib/cookie-consent';

let started = false;

export function startPosthogIfConsented(): void {
  if (started) return;
  if (readCookieConsent() !== 'accepted') return;

  const posthogToken = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
  if (!posthogToken) return;

  posthog.init(posthogToken, {
    api_host: '/ingest',
    ui_host: 'https://us.posthog.com',
    // Same defaults date as tensr-platform-web. `history_change` records the first
    // pageview once, then again only when the pathname changes. Do not also capture
    // pageviews from a Next.js route listener — that would double-count navigations.
    defaults: '2026-01-30',
    capture_pageview: 'history_change',
    capture_pageleave: true,
    autocapture: true,
    capture_performance: { web_vitals: true },
    capture_exceptions: true,
    // Cookie is set on .tensr.xyz so www.tensr.xyz and app.tensr.xyz share a distinct_id.
    cross_subdomain_cookie: true,
    persistence: 'localStorage+cookie',
    session_recording: {
      maskAllInputs: true,
    },
    before_send: event =>
      withoutLinkScannerException(event, () => {
        posthog.register_for_session({ [LINK_SCANNER_SESSION_PROPERTY]: true });
      }),
    debug: process.env.NODE_ENV === 'development',
  });
  started = true;
}

export function stopPosthog(): void {
  try {
    if (started) {
      posthog.opt_out_capturing();
      posthog.reset();
    }
  } catch {
    // Must not break the page if analytics teardown fails.
  }
  started = false;
}

export function captureLandingCtaSafe(location: string, label: string): void {
  if (readCookieConsent() !== 'accepted') return;
  try {
    posthog.capture('landing_cta_clicked', { location, label });
  } catch {
    // A failed analytics call must not block the click.
  }
}

/**
 * Free .sav viewer events. Props are counts and buckets only. Never pass file names, variable
 * names, labels or data.
 */
function captureSavViewer(event: string, properties?: Record<string, string | number>): void {
  if (readCookieConsent() !== 'accepted') return;
  try {
    posthog.capture(event, properties);
  } catch {
    // A failed analytics call must not block the tool.
  }
}

export function captureSavViewerLoaded(props: {
  variables: number;
  rows: number;
  size_bucket: string;
}): void {
  captureSavViewer('sav_viewer_loaded', props);
}

export function captureSavViewerDownload(props: {
  format: 'csv' | 'xlsx';
  answers: 'labels' | 'codes';
}): void {
  captureSavViewer('sav_viewer_download', props);
}

export function captureSavViewerOpenInTensr(): void {
  captureSavViewer('sav_viewer_open_in_tensr');
}
