import type { FaqItem } from "./content";
import { site } from "./site";

/** Lokalna działalność + nauczyciel — to, co Google łączy z wizytówką w Mapach. */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: `Lekcje gry na gitarze — ${site.teacherName}`,
    description: `Indywidualne, stacjonarne lekcje gry na gitarze dla dzieci i dorosłych w ${site.district}, ${site.city}.`,
    url: site.url,
    telephone: site.phoneHref.replace("tel:", ""),
    priceRange: `${site.prices.single} zł`,
    areaServed: `${site.district}, ${site.city}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.city,
      addressCountry: "PL",
    },
    founder: {
      "@type": "Person",
      name: site.teacherName,
      jobTitle: "Nauczyciel gry na gitarze",
      sameAs: [site.links.homepage],
    },
  };
}

export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function articleSchema(input: { title: string; description: string; path: string; dateModified: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    url: `${site.url}${input.path}`,
    dateModified: input.dateModified,
    author: { "@type": "Person", name: site.teacherName, url: site.links.homepage },
    publisher: { "@id": `${site.url}/#business` },
  };
}
