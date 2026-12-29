import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ARTICLES, articleList } from "@/lib/articles";
import { enArticleList } from "@/lib/en-articles";
import { articleOgAlt, articleOgCard, headlineSize, OG_CARDS } from "@/lib/og";

const APP = join(process.cwd(), ".next/server/app");
const isBuilt = existsSync(join(APP, "index.html"));

const ROUTES: { name: string; html: string; image: string; path: string; title?: string }[] = [
  { name: "/", html: "index.html", image: "opengraph-image.body", path: "/opengraph-image" },
  { name: "/en", html: "en.html", image: "en/opengraph-image.body", path: "/en/opengraph-image" },
  ...articleList.map((a) => ({ name: `/poradnik/${a.slug}`, html: `poradnik/${a.slug}.html`, image: `poradnik/${a.slug}/opengraph-image.body`, path: `/poradnik/${a.slug}/opengraph-image`, title: a.title })),
  ...enArticleList.map((a) => ({ name: `/en/${a.slug}`, html: `en/${a.slug}.html`, image: `en/${a.slug}/opengraph-image.body`, path: `/en/${a.slug}/opengraph-image`, title: a.title })),
];

describe("karty OG", () => {
  it("teksty nie zawierają cen ani godzin", () => {
    for (const card of Object.values(OG_CARDS)) {
      expect(JSON.stringify(card)).not.toMatch(/\d+\s*(zł|PLN)|\d{1,2}:\d{2}/);
    }
  });
});

describe("karty OG artykułów", () => {
  it("tytuł dosłownie z danych, eyebrow i subline wg języka", () => {
    const pl = articleOgCard("pl", ARTICLES.prices.title);
    expect(pl).toEqual({ eyebrow: "Poradnik", headline: ARTICLES.prices.title, subline: OG_CARDS.pl.subline });
    const en = articleOgCard("en", "Some title");
    expect(en).toEqual({ eyebrow: "Guide", headline: "Some title", subline: OG_CARDS.en.subline });
  });

  it("alt karty to tytuł artykułu, a bez tytułu alt strony głównej danego języka", () => {
    expect(articleOgAlt("pl", ARTICLES.prices.title)).toBe(ARTICLES.prices.title);
    expect(articleOgAlt("pl")).toBe(OG_CARDS.pl.alt);
    expect(articleOgAlt("en", "")).toBe(OG_CARDS.en.alt);
  });

  it("długi tytuł dostaje mniejszą czcionkę, krótki największą", () => {
    expect(headlineSize("Krótki tytuł")).toBe(132);
    expect(headlineSize("x".repeat(50))).toBe(84);
    expect(headlineSize("x".repeat(80))).toBe(64);
  });
});

// Wymaga wcześniejszego `npm run build` (lokalnie bez builda testy są pomijane, w CI brak builda to błąd).
describe.skipIf(!isBuilt && !process.env.CI)("OG po buildzie", () => {
  for (const route of ROUTES) {
    it(`${route.name}: meta og:image 1200×630 wskazuje wygenerowany obraz`, () => {
      const html = readFileSync(join(APP, route.html), "utf8");
      const meta = (property: string) => html.match(new RegExp(`<meta property="${property}" content="([^"]*)"`))?.[1];
      expect(meta("og:image")).toMatch(new RegExp(`${route.path}(\\?[0-9a-f]+)?$`));
      expect(meta("og:image:width")).toBe("1200");
      expect(meta("og:image:height")).toBe("630");
      expect(html.match(/<meta property="og:image" /g)).toHaveLength(1);
      expect(html.match(/<meta property="og:image:alt" /g)).toHaveLength(1);
      if (route.title) expect(meta("og:image:alt")).toBe(route.title);
    });

    it(`${route.name}: obraz to PNG 1200×630`, () => {
      const png = readFileSync(join(APP, route.image));
      expect(png.subarray(1, 4).toString()).toBe("PNG");
      expect(png.readUInt32BE(16)).toBe(1200);
      expect(png.readUInt32BE(20)).toBe(630);
      const meta = JSON.parse(readFileSync(join(APP, `${route.image.replace(".body", "")}.meta`), "utf8"));
      expect(meta.headers["content-type"]).toBe("image/png");
    });
  }
});
