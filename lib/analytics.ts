"use client";

import { adsConversions } from "./ads";

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    dataLayer?: unknown[];
  }
}

/**
 * booking_success, waitlist_signup, phone_click oznaczysz w GA4 jako zdarzenia kluczowe (Admin → Zdarzenia kluczowe).
 * calendar_* to kroki lejka kalendarza (lib/cal-funnel) — do eksploracji „Lejek”, nie konwersje;
 * calendar_error = kalendarz nie wczytał się w czasie (zapasowy blok z telefonem i linkiem).
 */
export type TrackedEvent =
  | "booking_success"
  | "cta_click"
  | "phone_click"
  | "sms_click"
  | "waitlist_signup"
  | "waitlist_failed"
  | "calendar_view"
  | "calendar_interact"
  | "calendar_close"
  | "calendar_error";

/**
 * Bez zgody gtag nie jest załadowany, więc wywołanie jest po prostu pomijane.
 * Zdarzenia z etykietą w NEXT_PUBLIC_ADS_CONVERSIONS idą też jako konwersja Google Ads.
 */
export function track(event: TrackedEvent, params: Record<string, string> = {}) {
  window.gtag?.("event", event, params);
  const sendTo = adsConversions[event];
  if (sendTo) window.gtag?.("event", "conversion", { send_to: sendTo });
}
