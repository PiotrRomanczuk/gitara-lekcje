"use client";

import { getCalApi } from "@calcom/embed-react";
import { track } from "./analytics";
import { calAttributionParams, getAttribution } from "./attribution";
import { trackCalFunnel } from "./cal-funnel";

/** Osobne przestrzenie nazw: kalendarz w treści strony i okno (modal) otwierane z przycisków „Umów”. */
export const CAL_INLINE = "gitara-lekcja";
export const CAL_POPUP = "gitara-lekcja-popup";
const calConfig = { layout: "month_view", theme: "light" } as const;

/** Konfiguracja kalendarza + źródło wizyty (UTM, gclid, pierwsza podstrona) jako parametry rezerwacji. */
export function bookingConfig(): Record<string, string> {
  return { ...calConfig, ...calAttributionParams(getAttribution()) };
}

/** Kolory z tokenów w app/globals.css — Cal.com renderuje się w iframe, więc klasy Tailwind tam nie docierają. */
const calLightVars = {
  "cal-brand": "#c42f17",
  "cal-brand-emphasis": "#a82712",
  "cal-brand-text": "#ffffff",
  "cal-text": "#17322a",
  "cal-text-emphasis": "#17322a",
  "cal-text-subtle": "#2b4a40",
  "cal-text-muted": "#8c968f",
  "cal-bg": "#f7f3ea",
  "cal-bg-emphasis": "#e2daca",
  "cal-bg-subtle": "#efe9dc",
  "cal-bg-muted": "#f7f3ea",
  "cal-border": "#cfc5b0",
  "cal-border-subtle": "#cfc5b0",
  "cal-border-emphasis": "#17322a",
  // Ramkę daje kontener na stronie — bez tego kalendarz ma podwójne obramowanie.
  "cal-border-booker-width": "0px",
  radius: "0px",
};

type CalApi = Awaited<ReturnType<typeof getCalApi>>;
const ready = new Map<string, Promise<CalApi>>();

/** Jedna konfiguracja na przestrzeń nazw: wygląd + booking_success i lejek kalendarza (bez podwójnego liczenia). */
export function initCal(namespace: string): Promise<CalApi> {
  const existing = ready.get(namespace);
  if (existing) return existing;
  const api = getCalApi({ namespace }).then((cal) => {
    // Te same zmienne dla „dark”: jeśli profil Cal.com wymusi ciemny motyw, kalendarz i tak zostaje w kolorach strony.
    cal("ui", { theme: "light", cssVarsPerTheme: { light: calLightVars, dark: calLightVars }, hideEventTypeDetails: false });
    cal("on", { action: "bookingSuccessfulV2", callback: () => track("booking_success") });
    trackCalFunnel(cal, namespace === CAL_POPUP ? "popup" : "inline");
    return cal;
  });
  ready.set(namespace, api);
  return api;
}
