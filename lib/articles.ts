/**
 * Rejestr artykułów poradnika — jedno źródło dla stron, listy /poradnik, sitemap i linków wewnętrznych.
 * Frazy docelowe pochodzą z analizy w docs/2026-10-02-analiza-fraz-i-domen.md.
 */
export type ArticleMeta = {
  slug: string;
  title: string;
  description: string;
  updated: string;
  readMinutes: number;
};

export const ARTICLES = {
  prices: {
    slug: "ile-kosztuja-lekcje-gitary",
    title: "Ile kosztują lekcje gitary w Warszawie?",
    description:
      "Aktualne ceny lekcji gitary w Warszawie (2026): nauczyciele prywatni, korepetytorzy i kursy online — i na co zwrócić uwagę poza ceną.",
    updated: "2026-10-02",
    readMinutes: 4,
  },
  duration: {
    slug: "ile-trwa-nauka-gry-na-gitarze",
    title: "Ile trwa nauka gry na gitarze? Realny plan krok po kroku",
    description:
      "Ile trwa nauka gry na gitarze od zera: pierwsza piosenka, chwyty barré, granie ze słuchu. Orientacyjny plan na rok i co naprawdę przyspiesza postępy.",
    updated: "2026-10-02",
    readMinutes: 6,
  },
  adults: {
    slug: "nauka-gry-na-gitarze-dla-doroslych",
    title: "Nauka gry na gitarze dla dorosłych — czy po 30 i 40 warto zaczynać?",
    description:
      "Czy w wieku 30 albo 40 lat można nauczyć się grać na gitarze? Przewagi dorosłych, typowe trudności i plan na pierwszy miesiąc nauki.",
    updated: "2026-10-02",
    readMinutes: 5,
  },
} satisfies Record<string, ArticleMeta>;

export const articleList: ArticleMeta[] = [ARTICLES.duration, ARTICLES.adults, ARTICLES.prices];

export const articlePath = (article: ArticleMeta) => `/poradnik/${article.slug}`;
