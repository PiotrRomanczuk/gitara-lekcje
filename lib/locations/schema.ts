import { site } from "../site";
import type { LocationMeta } from "./types";

/**
 * Usługa na stronie dojazdowej, wskazująca tę samą firmę co strona główna (`#business`).
 * Bez tego strony dzielnic nie mają w danych strukturalnych żadnego powiązania z LocalBusiness.
 */
export function locationServiceSchema(location: LocationMeta, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: location.h1,
    serviceType: "Indywidualne lekcje gry na gitarze dla dorosłych",
    url: `${site.url}${path}`,
    provider: { "@id": `${site.url}/#business` },
    ...(location.served.length ? { areaServed: location.served } : {}),
    offers: {
      "@type": "Offer",
      price: site.prices.single,
      priceCurrency: "PLN",
      description: `Lekcja ${site.prices.lessonMinutes} min, stacjonarnie`,
    },
  };
}
