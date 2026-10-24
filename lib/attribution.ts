/**
 * Skąd przyszła wizyta: parametry kampanii (UTM, identyfikatory kliknięcia Google Ads), pierwsza odwiedzona
 * podstrona i zewnętrzny referer. Trafia do rezerwacji w Cal.com i do wpisu na listę oczekujących, żeby przy
 * uczniu było widać, czy przyszedł z reklamy, z wyników organicznych czy z wizytówki — i z której dzielnicy.
 *
 * Trzymane w sessionStorage tylko na czas wizyty; dane wychodzą ze strony wyłącznie razem z rezerwacją
 * albo zapisem, które wysyła sam użytkownik.
 */

export const CAMPAIGN_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "gbraid",
  "wbraid",
] as const;

export const ATTRIBUTION_KEYS = [...CAMPAIGN_KEYS, "landing", "referrer"] as const;
export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type Attribution = Partial<Record<AttributionKey, string>>;

const STORAGE_KEY = "visit-source";
const MAX_LENGTH = 120;

const clean = (value: string | null | undefined) => value?.trim().slice(0, MAX_LENGTH) || undefined;

/** Referer tylko z innej domeny (np. google.com, facebook.com) — przejścia wewnątrz strony nic nie mówią. */
function externalHost(referrer: string, ownHost: string): string | undefined {
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, "");
    return host && host !== ownHost.replace(/^www\./, "") ? host : undefined;
  } catch {
    return undefined;
  }
}

/** Adres wejścia → źródło. `isCampaign` = w adresie był UTM albo identyfikator kliknięcia reklamy. */
export function parseAttribution(url: URL, referrer: string): { attribution: Attribution; isCampaign: boolean } {
  const attribution: Attribution = {};
  for (const key of CAMPAIGN_KEYS) {
    const value = clean(url.searchParams.get(key));
    if (value) attribution[key] = value;
  }
  const isCampaign = Object.keys(attribution).length > 0;
  attribution.landing = clean(url.pathname);
  const host = externalHost(referrer, url.hostname);
  if (host) attribution.referrer = host;
  return { attribution, isCampaign };
}

/** Nowe wejście z kampanii nadpisuje zapisane źródło; zwykłe wejście tylko uzupełnia, gdy nic jeszcze nie ma. */
export function nextAttribution(stored: Attribution | null, incoming: ReturnType<typeof parseAttribution>): Attribution {
  if (incoming.isCampaign || !stored) return incoming.attribution;
  return stored;
}

/** Tylko znane klucze i krótkie wartości — dane z sessionStorage albo formularza traktujemy jak niezaufane. */
export function sanitizeAttribution(input: Record<string, unknown>): Attribution {
  const result: Attribution = {};
  for (const key of ATTRIBUTION_KEYS) {
    const value = input[key];
    if (typeof value === "string" && clean(value)) result[key] = clean(value);
  }
  return result;
}

function read(): Attribution | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? sanitizeAttribution(JSON.parse(raw) as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

/** Wywoływane raz przy wejściu na stronę (components/consent/AttributionCapture). */
export function captureAttribution() {
  const next = nextAttribution(read(), parseAttribution(new URL(window.location.href), document.referrer));
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Zablokowany storage — źródło po prostu nie zostanie zapamiętane.
  }
}

export function getAttribution(): Attribution {
  return read() ?? {};
}

/**
 * Parametry dla Cal.com: `metadata[...]` trafia do rezerwacji i do webhooka (Strummy), a utm_* zostają też
 * w natywnym polu śledzenia rezerwacji w Cal.com.
 */
export function calAttributionParams(attribution: Attribution): Record<string, string> {
  const params: Record<string, string> = {};
  for (const [key, value] of Object.entries(attribution)) {
    if (!value) continue;
    params[`metadata[${key}]`] = value;
    if (key.startsWith("utm_")) params[key] = value;
  }
  return params;
}
