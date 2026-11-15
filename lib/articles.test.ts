import { describe, expect, it } from "vitest";
import { articleList } from "./articles";

/** Google ucina tytuł ok. 60 znaków, a opis ok. 155 (crawl 2026-10-25: 13 tytułów i 7 opisów było za długich). */
const SUFFIX = " | Piotr Romańczuk";

describe("article metadata length", () => {
  it.each(articleList.map((a) => [a.slug, a] as const))("%s: <title> fits in 60 characters", (_, article) => {
    const title = article.seoTitle ?? `${article.title}${SUFFIX}`;
    expect(title.length).toBeLessThanOrEqual(60);
  });

  it.each(articleList.map((a) => [a.slug, a] as const))("%s: description fits in 155 characters", (_, article) => {
    expect(article.description.length).toBeLessThanOrEqual(155);
  });
});

describe("article image", () => {
  it.each(articleList.map((a) => [a.slug, a] as const))("%s: image has non-empty alt text", (_, article) => {
    expect(article.image.alt.trim().length).toBeGreaterThan(0);
  });
});
