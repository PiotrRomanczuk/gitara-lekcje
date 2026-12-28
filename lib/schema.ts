import type { FaqItem } from "./content";
import { servedAreas } from "./locations";
import { site } from "./site";

/** Uzupełnione profile (wizytówka Google, social media) — po nich Google łączy stronę z wizytówką w Mapach. */
function businessProfiles(): string[] {
  const { googleProfile, instagram, youtube } = site.links;
  return [googleProfile, instagram, youtube].filter(Boolean);
}

const ORG_ID = `${site.url}/#organization`;
const LOGO_URL = `${site.url}/logo.svg`;
const BUSINESS_NAME = `Nauka gry na gitarze — ${site.teacherName}`;

/** Organizacja z logo — Google bierze stąd logo do panelu wiedzy i wyników (raport „Logo” w GSC). */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: BUSINESS_NAME,
    url: site.url,
    logo: { "@type": "ImageObject", url: LOGO_URL, width: 512, height: 512 },
    ...(businessProfiles().length ? { sameAs: businessProfiles() } : {}),
  };
}

export type BreadcrumbItem = { name: string; path: string };

/** Ścieżka nawigacyjna (Strona główna → Poradnik → Artykuł) — raport „Nawigacja okruszkowa” w GSC. */
export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

/** Lokalna działalność + nauczyciel — to, co Google łączy z wizytówką w Mapach. */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: BUSINESS_NAME,
    description: `Indywidualne, stacjonarne lekcje gry na gitarze dla dorosłych ${site.districtLocative} (${site.address.street}), ${site.city}.`,
    url: site.url,
    logo: LOGO_URL,
    image: `${site.url}/images/piotr-romanczuk-gitara.jpg`,
    parentOrganization: { "@id": ORG_ID },
    ...(businessProfiles().length ? { sameAs: businessProfiles() } : {}),
    ...(site.phoneHref ? { telephone: site.phoneHref.replace("tel:", "") } : {}),
    priceRange: `${site.prices.single} zł / ${site.prices.lessonMinutes} min`,
    availableLanguage: ["pl", "en"],
    areaServed: [`${site.district}, ${site.city}`, "Praga", site.city, ...servedAreas],
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      ...(site.address.postalCode ? { postalCode: site.address.postalCode } : {}),
      addressLocality: site.city,
      addressCountry: "PL",
    },
    geo: { "@type": "GeoCoordinates", ...site.address.geo },
    hasMap: site.mapsUrl,
    openingHoursSpecification: site.openingHours.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: slot.days,
      opens: slot.opens,
      closes: slot.closes,
    })),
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

export function courseSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Lekcje gry na gitarze dla dorosłych — od zera, po przerwie i po nauce z YouTube",
    description: "Indywidualna nauka gry na gitarze akustycznej, klasycznej i elektrycznej dla dorosłych: od zera, po latach przerwy albo po samodzielnej nauce. Akordy, bicie, tabulatury i teoria muzyki w praktyce, pod ulubione piosenki.",
    provider: {
      "@id": `${site.url}/#business`
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "onsite",
      location: {
        "@type": "Place",
        name: site.teacherName,
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.city,
          addressCountry: "PL"
        }
      }
    }
  };
}

