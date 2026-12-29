import { expect, test } from "@playwright/test";
import { ARTICLES } from "@/lib/articles";
import { EN_ARTICLES } from "@/lib/en-articles";

const CASES = [
  { path: `/poradnik/${ARTICLES.prices.slug}`, title: ARTICLES.prices.title },
  { path: `/en/${Object.values(EN_ARTICLES)[0].slug}`, title: Object.values(EN_ARTICLES)[0].title },
];

for (const { path, title } of CASES) {
  test(`${path}: jeden og:image i jeden og:image:alt z tytułem artykułu`, async ({ request }) => {
    const html = await (await request.get(path)).text();
    expect(html.match(/<meta property="og:image" /g)).toHaveLength(1);
    const alts = [...html.matchAll(/<meta property="og:image:alt" content="([^"]*)"/g)];
    expect(alts).toHaveLength(1);
    expect(alts[0][1].replaceAll("&amp;", "&")).toBe(title);
  });
}
