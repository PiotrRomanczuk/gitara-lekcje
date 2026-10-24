"use client";

import { adsConversions } from "./ads";

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    dataLayer?: unknown[];
  }
}

/** Nazwy zdarzeń, które w GA4 oznaczysz jako konwersje (Admin → Zdarzenia kluczowe). */
export type TrackedEvent = "booking_success" | "cta_click" | "phone_click" | "waitlist_signup";

/**
 * Bez zgody gtag nie jest załadowany, więc wywołanie jest po prostu pomijane.
 * Zdarzenia z etykietą w NEXT_PUBLIC_ADS_CONVERSIONS idą też jako konwersja Google Ads.
 */
export function track(event: TrackedEvent, params: Record<string, string> = {}) {
  window.gtag?.("event", event, params);
  const sendTo = adsConversions[event];
  if (sendTo) window.gtag?.("event", "conversion", { send_to: sendTo });
}
