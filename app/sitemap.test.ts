import { describe, expect, it } from "vitest";
import { articleList } from "@/lib/articles";
import sitemap from "./sitemap";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

describe("sitemap", () => {
  const entries = sitemap();

  it("każdy wpis ma prawdziwą datę ISO zamiast daty builda i nie ma priority", () => {
    for (const entry of entries) {
      expect(entry.lastModified).toMatch(ISO_DATE);
      expect(entry).not.toHaveProperty("priority");
    }
  });

  it("artykuły biorą datę z rejestru, a /poradnik — najnowszą z nich", () => {
    const byUrl = new Map(entries.map((entry) => [entry.url, entry.lastModified]));
    const newest = [...articleList].map((a) => a.updated).sort().at(-1);
    expect(byUrl.get("https://gitarawarszawa.pl/poradnik")).toBe(newest);
    for (const article of articleList) {
      expect(byUrl.get(`https://gitarawarszawa.pl/poradnik/${article.slug}`)).toBe(article.updated);
    }
  });

  it("zawiera regulamin i politykę prywatności", () => {
    const urls = entries.map((entry) => entry.url);
    expect(urls).toContain("https://gitarawarszawa.pl/regulamin");
    expect(urls).toContain("https://gitarawarszawa.pl/polityka-prywatnosci");
  });
});
