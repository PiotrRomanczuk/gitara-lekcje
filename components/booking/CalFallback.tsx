import { site } from "@/lib/site";

export type FallbackLocale = "pl" | "en";

const copy = {
  pl: { body: "Kalendarz się nie wczytał — zarezerwuj na cal.com albo zadzwoń.", book: "Zarezerwuj na cal.com", call: "Zadzwoń:" },
  en: { body: "The calendar did not load — book on cal.com or call.", book: "Book on cal.com", call: "Call:" },
};

/** Zapasowy blok, gdy osadzony kalendarz się nie wczytał: ten sam link rezerwacji i telefon z lib/site.ts. */
export function CalFallback({ locale = "pl" }: { locale?: FallbackLocale }) {
  const t = copy[locale];
  return (
    <div role="alert" data-testid="cal-fallback" className="m-0 p-6 text-ink">
      <p className="m-0 mb-3">{t.body}</p>
      <p className="m-0 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
        <a href={`https://cal.com/${site.calLink}`} className="underline" target="_blank" rel="noopener noreferrer">
          {t.book}
        </a>
        {site.phoneHref ? (
          <a href={site.phoneHref} className="underline">
            {t.call} {site.phoneDisplay}
          </a>
        ) : null}
      </p>
    </div>
  );
}
