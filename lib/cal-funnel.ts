"use client";

import type { getCalApi } from "@calcom/embed-react";
import { track } from "./analytics";

type CalApi = Awaited<ReturnType<typeof getCalApi>>;
export type CalPlacement = "inline" | "popup";
type Step = "none" | "viewed" | "interacted" | "booked";

/**
 * Kolejny krok lejka po zdarzeniu z iframe Cal.com (nazwy sprawdzone na produkcji 2026-10-24):
 * `bookerViewed` = kalendarz z terminami na ekranie, `__routeChanged` = wybór dnia albo godziny
 * (Cal.com nie odróżnia ich zdarzeniem), `bookingSuccessfulV2` = rezerwacja.
 */
export function nextStep(step: Step, calEvent: string): Step {
  if (step === "none" && (calEvent === "bookerViewed" || calEvent === "bookerReopened")) return "viewed";
  if (step === "viewed" && calEvent === "__routeChanged") return "interacted";
  if (calEvent === "bookingSuccessfulV2") return "booked";
  return step;
}

const STEP_EVENTS = { viewed: "calendar_view", interacted: "calendar_interact" } as const;

/**
 * Lejek rezerwacji w GA4: calendar_view → calendar_interact → booking_success.
 * Okno zamknięte bez rezerwacji → calendar_close z krokiem, na którym ktoś zrezygnował
 * („viewed” = nie znalazł terminu, „interacted” = odpadł przy godzinie albo formularzu).
 */
export function trackCalFunnel(cal: CalApi, placement: CalPlacement) {
  let step: Step = "none";
  cal("on", {
    action: "*",
    callback: (e) => {
      const next = nextStep(step, e.detail.type);
      if (next === step) return;
      step = next;
      // Kalendarz w treści ładuje się ~800 px przed ekranem, więc jego widok liczy BookingCalendar (połowa na ekranie).
      if (next === "viewed" && placement === "inline") return;
      if (next === "viewed" || next === "interacted") track(STEP_EVENTS[next], { placement });
    },
  });
  if (placement !== "popup") return;

  // Okno Cal.com wysyła zwykłe zdarzenie DOM „close” (bez bąbelkowania) — łapiemy je w fazie capture.
  document.addEventListener(
    "close",
    (e) => {
      if ((e.target as Element | null)?.tagName !== "CAL-MODAL-BOX") return;
      if (step === "viewed" || step === "interacted") track("calendar_close", { placement, step });
      step = "none";
    },
    true,
  );
}
