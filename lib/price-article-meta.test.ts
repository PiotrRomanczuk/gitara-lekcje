import { describe, expect, it } from "vitest";
import { ARTICLES } from "./articles";
import { EN_ARTICLES } from "./en-articles";
import { site } from "./site";

/** Artykuł o cenach: <title> i opis pod kliknięcie (GSC 1.10–21.11: 159 wyświetleń, poz. 10,3, 0 kliknięć). */
describe.each([
  ["PL", ARTICLES.prices, `${site.prices.single} zł`],
  ["EN", EN_ARTICLES.prices, `${site.prices.single} PLN`],
] as const)("artykuł o cenach (%s)", (_, article, amount) => {
  const title = article.seoTitle ?? article.title;

  it("<title> ≤ 60 znaków i zawiera kwotę z lib/site.ts", () => {
    expect(title.length).toBeLessThanOrEqual(60);
    expect(title).toContain(amount);
  });

  it("opis ≤ 155 znaków, a pierwsze zdanie podaje kwotę z lib/site.ts", () => {
    expect(article.description.length).toBeLessThanOrEqual(155);
    expect(article.description.split(/(?<=\.)\s/)[0]).toContain(amount);
  });
});
