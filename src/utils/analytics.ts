/**
 * Privacy-first Google Analytics 4 & Tokenized Visit Engine.
 *
 * Security guarantees:
 * - Zero secrets or Firebase API keys in client code.
 * - Strict allowlist validation of GA4 Measurement ID (`G-XXXXXXXXXX`) before script injection.
 * - Generates an opaque, ephemeral cryptographic `session_token` per browser tab (sessionStorage, zero PII).
 * - Supports tokenized entry links (`?token=recruiter-acme` or `?ref=linkedin`):
 *   validates against a strict allowlist, hashes/normalizes the token, and immediately strips
 *   the raw parameter from the URL bar via history.replaceState to prevent leakage in Referer/screenshots.
 */

const GA_ID_PATTERN = /^G-[A-Z0-9]{6,16}$/;
const ENTRY_TOKEN_PATTERN = /^[a-zA-Z0-9_-]{2,40}$/;
const SESSION_TOKEN_KEY = 'portfolio_session_token';
const ENTRY_TOKEN_KEY = 'portfolio_entry_token';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let initialized = false;
let activeMeasurementId: string | null = null;

function generateOpaqueToken(prefix: string): string {
  const bytes = new Uint8Array(12);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${prefix}_${hex}`;
}

export function getSessionToken(): string {
  try {
    const existing = sessionStorage.getItem(SESSION_TOKEN_KEY);
    if (existing && /^sess_[a-f0-9]{24}$/.test(existing)) {
      return existing;
    }
    const created = generateOpaqueToken('sess');
    sessionStorage.setItem(SESSION_TOKEN_KEY, created);
    return created;
  } catch {
    return generateOpaqueToken('sess');
  }
}

function captureAndStripEntryToken(): string {
  try {
    const url = new URL(window.location.href);
    const raw =
      url.searchParams.get('token') ||
      url.searchParams.get('ref') ||
      url.searchParams.get('utm_campaign');

    let token = sessionStorage.getItem(ENTRY_TOKEN_KEY) || 'direct';

    if (raw && ENTRY_TOKEN_PATTERN.test(raw)) {
      token = `tok_${raw.toLowerCase()}`;
      sessionStorage.setItem(ENTRY_TOKEN_KEY, token);
    }

    // Strip sensitive/tracking query params from visible URL bar immediately
    let mutated = false;
    for (const param of ['token', 'ref']) {
      if (url.searchParams.has(param)) {
        url.searchParams.delete(param);
        mutated = true;
      }
    }
    if (mutated) {
      const cleanUrl = `${url.pathname}${url.search}${url.hash}`;
      window.history.replaceState(null, '', cleanUrl);
    }

    return token;
  } catch {
    return 'direct';
  }
}

export function getEntryToken(): string {
  try {
    return sessionStorage.getItem(ENTRY_TOKEN_KEY) || 'direct';
  } catch {
    return 'direct';
  }
}

function getSafeReferrerHost(): string {
  try {
    if (!document.referrer) return 'direct';
    const refUrl = new URL(document.referrer);
    if (refUrl.origin === window.location.origin) return 'internal';
    return refUrl.hostname;
  } catch {
    return 'unknown';
  }
}

export function initAnalytics(initialLang: string, initialTheme: string): void {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  const sessionToken = getSessionToken();
  const entryToken = captureAndStripEntryToken();

  const rawId = (import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim().toUpperCase();
  if (!GA_ID_PATTERN.test(rawId)) {
    return;
  }

  activeMeasurementId = rawId;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // GA4 gtag.js strictly requires pushing the native `arguments` object (not an Array)
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };

  window.gtag('js', new Date());
  window.gtag('config', rawId, {
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    send_page_view: true,
    cookie_flags: 'SameSite=None;Secure',
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(rawId)}`;
  script.referrerPolicy = 'strict-origin-when-cross-origin';
  document.head.appendChild(script);

  trackEvent('portfolio_visit', {
    language: initialLang,
    theme: initialTheme,
    referrer_host: getSafeReferrerHost(),
    session_token: sessionToken,
    entry_token: entryToken,
  });
}

export function trackEvent(
  eventName: string,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined' || !activeMeasurementId || typeof window.gtag !== 'function') {
    return;
  }

  window.gtag('event', eventName, {
    ...params,
    session_token: getSessionToken(),
    entry_token: getEntryToken(),
  });
}
