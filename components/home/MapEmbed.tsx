"use client";

import { openConsentBanner, useConsent } from "@/lib/consent";
import { site } from "@/lib/site";

const grid =
  "bg-[image:repeating-linear-gradient(0deg,transparent_0_47px,#D3C8B2_47px_48px),repeating-linear-gradient(90deg,#E6DFD0_0_47px,#D3C8B2_47px_48px)]";

const copy = {
  pl: { title: "Mapa dojazdu", needsConsent: "MAPA: wymaga zgody na cookies", show: "Pokaż mapę" },
  en: { title: "Map", needsConsent: "MAP: needs cookie consent", show: "Show map" },
};

/** Mapa Google tylko po zgodzie na cookies; wcześniej rysunek planu z przyciskiem zgody. */
export function MapEmbed({ isEnglish = false }: { isEnglish?: boolean }) {
  const text = copy[isEnglish ? "en" : "pl"];
  const consent = useConsent();
  const canShowMap = consent === "granted" && Boolean(site.mapsEmbedUrl);

  if (canShowMap) {
    return (
      <iframe
        src={site.mapsEmbedUrl}
        title={`${text.title} — ${site.district}, ${site.city}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="min-h-[360px] w-full border-2 border-ink"
      />
    );
  }

  return (
    <div className="relative flex min-h-[360px] items-center justify-center border-2 border-ink">
      <div role="img" aria-label={text.title} className={`absolute inset-0 ${grid}`} />
      <span aria-hidden="true" className="relative size-5 rotate-45 border-[3px] border-ink bg-accent" />
      <p className="absolute bottom-4 left-4 m-0 flex flex-wrap items-center gap-2 bg-paper px-2.5 py-1.5 font-mono text-xs font-medium">
        {site.mapsEmbedUrl ? (
          <>
            {text.needsConsent}
            <button
              type="button"
              onClick={openConsentBanner}
              className="inline-flex min-h-11 cursor-pointer items-center border-0 bg-transparent px-2 font-mono text-xs font-semibold underline"
            >
              {text.show}
            </button>
          </>
        ) : (
          "MAPA: osadzenie Google Maps po zgodzie cookies"
        )}
      </p>
    </div>
  );
}
