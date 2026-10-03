import type { FaqItem } from "./content";
import { site } from "./site";

/** Uzupełnione profile (wizytówka Google, social media) — po nich Google łączy stronę z wizytówką w Mapach. */
function businessProfiles(): string[] {
  const { googleProfile, instagram, youtube } = site.links;
  return [googleProfile, instagram, youtube].filter(Boolean);
}

/** Lokalna działalność + nauczyciel — to, co Google łączy z wizytówką w Mapach. */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: `Nauka gry na gitarze — ${site.teacherName}`,
    description: `Indywidualne, stacjonarne lekcje gry na gitarze dla młodzieży i dorosłych ${site.districtLocative} (${site.address.street}), ${site.city}.`,
    url: site.url,
    ...(businessProfiles().length ? { sameAs: businessProfiles() } : {}),
    ...(site.phoneHref ? { telephone: site.phoneHref.replace("tel:", "") } : {}),
    priceRange: `${site.prices.single} zł / ${site.prices.lessonMinutes} min`,
    availableLanguage: ["pl", "en"],
    areaServed: `${site.district}, ${site.city}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      ...(site.address.postalCode ? { postalCode: site.address.postalCode } : {}),
      addressLocality: site.city,
      addressCountry: "PL",
    },
    founder: {
      "@type": "Person",
      name: site.teacherName,
      jobTitle: "Nauczyciel gry na gitarze",
      image: `${site.url}/images/piotr-romanczuk-gitara.jpg`,
      knowsAbout: ["gitara akustyczna", "gitara elektryczna", "teoria muzyki", "tabulatury"],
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

type ArticleSchemaInput = { title: string; description: string; path: string; dateModified: string; image: string };

export function articleSchema(input: ArticleSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    url: `${site.url}${input.path}`,
    dateModified: input.dateModified,
    image: `${site.url}${input.image}`,
    author: { "@type": "Person", name: site.teacherName, url: site.links.homepage },
    publisher: { "@id": `${site.url}/#business` },
  };
}
