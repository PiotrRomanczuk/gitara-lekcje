import { ARTICLES, articlePath, type ArticleKey, type ArticleMeta } from "./articles";
import { EN_PATH } from "./en";
import { site } from "./site";

/**
 * Angielskie wersje wybranych artykułów — tylko tematy z lokalnym kontekstem (Warszawa), gdzie po angielsku
 * jest mała konkurencja. Każdy wskazuje polski odpowiednik (`plKey`) dla hreflang. Zdjęcia jak w wersji PL.
 */
export type EnArticleMeta = ArticleMeta & { plKey: ArticleKey };

const imageOf = (key: ArticleKey, alt: string) => ({ src: ARTICLES[key].image.src, alt });

export const EN_ARTICLES = {
  prices: {
    plKey: "prices",
    slug: "guitar-lesson-prices-warsaw",
    title: "How Much Do Guitar Lessons Cost in Warsaw? (2026)",
    seoTitle: `Guitar Lessons in Warsaw: ${site.prices.single} PLN for ${site.prices.lessonMinutes} min`,
    description: `Guitar lessons in Warsaw cost about 50–150 PLN per hour; mine are ${site.prices.single} PLN. Compare teachers and online courses, and what changes the price.`,
    updated: "2026-10-15",
    readMinutes: 4,
    image: imageOf("prices", "Honey-coloured Les Paul style electric guitar"),
  },
  firstGuitar: {
    plKey: "firstGuitar",
    slug: "buying-first-guitar-warsaw",
    title: "Buying Your First Guitar in Warsaw: Which Type and Budget",
    description:
      "Acoustic, classical or electric? What a beginner guitar costs in Poland in PLN, how to check one in a shop, and what to avoid when buying in Warsaw.",
    updated: "2026-11-24",
    readMinutes: 6,
    image: imageOf("firstGuitar", "Acoustic guitars hanging on a wall in a music shop"),
  },
  adults: {
    plKey: "adults",
    slug: "learning-guitar-as-an-adult",
    title: "Learning Guitar as an Adult: Is It Too Late at 30, 40, 50?",
    description:
      "Can you learn guitar at 30, 40 or 50? What adults do better than kids, the usual obstacles, and a simple plan for your first month of lessons in Warsaw.",
    updated: "2026-10-15",
    readMinutes: 5,
    image: imageOf("adults", "Adult man playing an acoustic guitar"),
  },
} satisfies Record<string, EnArticleMeta>;

export type EnArticleKey = keyof typeof EN_ARTICLES;

export const enArticleList: EnArticleMeta[] = Object.values(EN_ARTICLES);

export const enArticlePath = (article: Pick<ArticleMeta, "slug">) => `${EN_PATH}/${article.slug}`;

export function findEnArticleKey(slug: string): EnArticleKey | undefined {
  return (Object.keys(EN_ARTICLES) as EnArticleKey[]).find((key) => EN_ARTICLES[key].slug === slug);
}

/** Angielski odpowiednik polskiego artykułu (do hreflang na stronie PL). */
export function enTranslationOf(plKey: ArticleKey): EnArticleMeta | undefined {
  return enArticleList.find((article) => article.plKey === plKey);
}

/** hreflang dla pary artykułów; x-default = wersja polska. */
export function articleLanguages(article: EnArticleMeta) {
  const pl = articlePath(ARTICLES[article.plKey]);
  return { pl, en: enArticlePath(article), "x-default": pl };
}
