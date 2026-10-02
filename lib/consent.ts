"use client";

import { useSyncExternalStore } from "react";

/** null = jeszcze nie wybrano (pokazujemy baner). */
export type Consent = "granted" | "denied" | null;

const STORAGE_KEY = "cookie-consent";
const CHANGE_EVENT = "consent-change";
const OPEN_EVENT = "consent-open";

/** Zapasowa kopia wyboru, gdy localStorage jest niedostępny. */
let memory: Consent = null;

function read(): Consent {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function setConsent(value: Exclude<Consent, null>) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Prywatne okno / zablokowany storage — wybór obowiązuje do przeładowania.
  }
  memory = value;
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Na serwerze zwraca "denied", żeby nic zależnego od zgody nie renderowało się przed hydracją. */
export function useConsent(): Consent {
  return useSyncExternalStore(subscribe, () => read() ?? memory, () => "denied");
}

/** Link „Ustawienia cookies” w stopce otwiera baner ponownie. */
export function openConsentBanner() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onConsentBannerOpen(handler: () => void) {
  window.addEventListener(OPEN_EVENT, handler);
  return () => window.removeEventListener(OPEN_EVENT, handler);
}
