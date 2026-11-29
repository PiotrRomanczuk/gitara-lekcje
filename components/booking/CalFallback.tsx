import { site } from "@/lib/site";

/** Zapasowy blok, gdy osadzony kalendarz się nie wczytał: ten sam link rezerwacji i telefon z lib/site.ts. */
export function CalFallback() {
  return (
    <div role="alert" data-testid="cal-fallback" className="m-0 p-6 text-ink">
      <p className="m-0 mb-3">Kalendarz się nie wczytał — zarezerwuj na cal.com albo zadzwoń.</p>
      <p className="m-0 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
        <a href={`https://cal.com/${site.calLink}`} className="underline" target="_blank" rel="noopener noreferrer">
          Zarezerwuj na cal.com
        </a>
        {site.phoneHref ? (
          <a href={site.phoneHref} className="underline">
            Zadzwoń: {site.phoneDisplay}
          </a>
        ) : null}
      </p>
    </div>
  );
}
