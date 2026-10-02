"use client";

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    dataLayer?: unknown[];
  }
}

/** Nazwy zdarzeń, które w GA4 oznaczysz jako konwersje (Admin → Zdarzenia kluczowe). */
export type TrackedEvent = "booking_success" | "cta_click" | "phone_click" | "waitlist_signup";

/** Bez zgody gtag nie jest załadowany, więc wywołanie jest po prostu pomijane. */
export function track(event: TrackedEvent, params: Record<string, string> = {}) {
  window.gtag?.("event", event, params);
}
