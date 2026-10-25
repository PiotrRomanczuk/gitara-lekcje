import { describe, expect, it } from "vitest";
import { indexNowBody, INDEXNOW_KEY, parseSitemap, recentUrls } from "./indexnow.mjs";

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url>
<loc>https://gitarawarszawa.pl</loc>
<lastmod>2026-10-15</lastmod>
</url>
<url>
<loc>https://gitarawarszawa.pl/lekcje-gitary/marki</loc>
<lastmod>2026-10-24</lastmod>
</url>
<url>
<loc>https://gitarawarszawa.pl/bez-daty</loc>
</url>
</urlset>`;

describe("parseSitemap", () => {
  it("reads every <url> with its lastmod", () => {
    expect(parseSitemap(xml)).toEqual([
      { url: "https://gitarawarszawa.pl", lastmod: "2026-10-15" },
      { url: "https://gitarawarszawa.pl/lekcje-gitary/marki", lastmod: "2026-10-24" },
      { url: "https://gitarawarszawa.pl/bez-daty", lastmod: null },
    ]);
  });
});

describe("recentUrls", () => {
  it("keeps only pages changed within the window and skips pages without lastmod", () => {
    expect(recentUrls(parseSitemap(xml), new Date("2026-10-25T20:00:00Z"))).toEqual([
      "https://gitarawarszawa.pl/lekcje-gitary/marki",
    ]);
  });

  it("returns nothing when no page changed recently", () => {
    expect(recentUrls(parseSitemap(xml), new Date("2026-11-30T00:00:00Z"))).toEqual([]);
  });
});

describe("indexNowBody", () => {
  it("points the key location at the file in public/", () => {
    expect(indexNowBody(["https://gitarawarszawa.pl/x"])).toEqual({
      host: "gitarawarszawa.pl",
      key: INDEXNOW_KEY,
      keyLocation: `https://gitarawarszawa.pl/${INDEXNOW_KEY}.txt`,
      urlList: ["https://gitarawarszawa.pl/x"],
    });
  });
});
