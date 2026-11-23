/**
 * Bezpiecznik listy oczekujących (2026-11-23). Gdy grafik jest pełny, formularz zastępuje rezerwację,
 * więc wpis bez adresu odbiorcy przepadłby po cichu (app/actions/waitlist.ts tylko loguje błąd).
 * Wywoływany z next.config.ts: `next build` pada, zanim taka strona trafi na produkcję.
 */
type WaitlistGuardInput = { isScheduleFull: boolean; webhookUrl: string | undefined };

const isHttpsUrl = (value: string) => {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
};

export function assertWaitlistDeliverable({ isScheduleFull, webhookUrl }: WaitlistGuardInput): void {
  if (!isScheduleFull) return;
  const url = webhookUrl?.trim() ?? "";
  if (!url) {
    throw new Error(
      "site.isScheduleFull jest true, ale WAITLIST_WEBHOOK_URL jest pusty: wpisy z listy oczekujących przepadłyby. " +
        "Ustaw WAITLIST_WEBHOOK_URL na adres https:// albo przywróć isScheduleFull: false w lib/site.ts.",
    );
  }
  if (!isHttpsUrl(url)) {
    throw new Error(
      "site.isScheduleFull jest true, ale WAITLIST_WEBHOOK_URL nie jest poprawnym adresem https://. " +
        "Popraw zmienną środowiskową albo przywróć isScheduleFull: false w lib/site.ts.",
    );
  }
}
