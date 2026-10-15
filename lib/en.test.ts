import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { ARTICLES } from "./articles";
import { enFaq, enMeta, enTransit } from "./en";
import { articleLanguages, enArticleList, enTranslationOf } from "./en-articles";
import { site } from "./site";

describe("strona /en", () => {
  it("title ≤ 60 i description ≤ 160 znaków", () => {
    expect(enMeta.title.length).toBeLessThanOrEqual(60);
    expect(enMeta.description.length).toBeLessThanOrEqual(160);
  });

  it("ceny i godziny biorą się z lib/site.ts, nie są przepisane ręcznie", () => {
    const text = enFaq.map((item) => item.a).join(" ");
    expect(text).toContain(`${site.prices.single} PLN`);
    expect(text).toContain(`${site.prices.monthly} PLN`);
    expect(text).toContain(site.openingHours[0].opens);
  });

  it("czasy dojazdu zgadzają się z regułą metra (Świętokrzyska 10 min, Kabaty 39 min)", () => {
    expect(enTransit[0].text).toContain("10 min");
    expect(enTransit.at(-1)?.text).toContain("39 min");
  });

  it("/en jest w sitemapie", () => {
    expect(sitemap().map((entry) => entry.url)).toContain(`${site.url}/en`);
  });
});

describe("artykuły po angielsku", () => {
  it("tytuł ≤ 60, description ≤ 160, a każdy wskazuje istniejący artykuł PL", () => {
    for (const article of enArticleList) {
      expect(article.title.length, article.slug).toBeLessThanOrEqual(60);
      expect(article.description.length, article.slug).toBeLessThanOrEqual(160);
      expect(ARTICLES[article.plKey]).toBeDefined();
    }
  });

  it("hreflang działa w obie strony: PL → EN i EN → PL", () => {
    const prices = enTranslationOf("prices");
    expect(prices && articleLanguages(prices)).toEqual({
      pl: "/poradnik/ile-kosztuja-lekcje-gitary",
      en: "/en/guitar-lesson-prices-warsaw",
      "x-default": "/poradnik/ile-kosztuja-lekcje-gitary",
    });
    expect(enTranslationOf("chordF")).toBeUndefined();
  });

  it("artykuły EN są w sitemapie", () => {
    const urls = sitemap().map((entry) => entry.url);
    for (const article of enArticleList) expect(urls).toContain(`${site.url}/en/${article.slug}`);
  });
});
