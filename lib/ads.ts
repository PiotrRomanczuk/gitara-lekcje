import type { TrackedEvent } from "./analytics";

/**
 * Google Ads: identyfikator konta (`AW-123456789`) i etykiety konwersji z panelu Ads
 * (Cele → Konwersje → konwersja → Konfiguracja tagu → „send_to: AW-…/ETYKIETA”).
 * NEXT_PUBLIC_ADS_CONVERSIONS = "booking_success:Etykieta1,waitlist_signup:Etykieta2".
 */
export const ADS_ID = process.env.NEXT_PUBLIC_ADS_ID;
const ADS_CONVERSIONS = process.env.NEXT_PUBLIC_ADS_CONVERSIONS;

const CONVERSION_EVENTS: readonly TrackedEvent[] = ["booking_success", "waitlist_signup", "phone_click"];

/** Tekst ze zmiennej → { zdarzenie: "AW-…/etykieta" }. Nieznane zdarzenia i puste etykiety są pomijane. */
export function parseConversions(adsId: string | undefined, raw: string | undefined): Partial<Record<TrackedEvent, string>> {
  if (!adsId || !/^AW-\d+$/.test(adsId) || !raw) return {};
  const result: Partial<Record<TrackedEvent, string>> = {};
  for (const pair of raw.split(",")) {
    const [event, label] = pair.split(":").map((part) => part.trim());
    if (!label || !/^[\w-]+$/.test(label)) continue;
    const known = CONVERSION_EVENTS.find((name) => name === event);
    if (known) result[known] = `${adsId}/${label}`;
  }
  return result;
}

export const adsConversions = parseConversions(ADS_ID, ADS_CONVERSIONS);
export const isAdsEnabled = Boolean(ADS_ID && /^AW-\d+$/.test(ADS_ID));
