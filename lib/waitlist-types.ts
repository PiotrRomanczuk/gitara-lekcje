// Bez zod: ten plik importuje formularz w przeglądarce, a schemat (lib/waitlist.ts) zostaje tylko na serwerze.
export const WHO_OPTIONS = ["Dziecko", "Ja (dorosły)", "Ktoś inny"] as const;

export type WaitlistField = "name" | "contact" | "rodo";

/** Wpisane wartości wracają do formularza — React 19 czyści pola po akcji. */
export type WaitlistValues = { name: string; contact: string; when: string; rodo: boolean };

export type WaitlistState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<WaitlistField, string>>; values: WaitlistValues }
  | { status: "failed"; values: WaitlistValues }
  | { status: "sent"; name: string };
