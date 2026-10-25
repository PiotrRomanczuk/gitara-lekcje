// IndexNow: po wdrożeniu produkcji zgłasza Bingowi (i innym wyszukiwarkom IndexNow) podstrony,
// których <lastmod> w sitemapie jest świeży. Uruchamia go .github/workflows/indexnow.yml.
// Klucz nie jest tajny — leży publicznie w public/<klucz>.txt, tak wymaga protokół.

export const SITE = "https://gitarawarszawa.pl";
export const INDEXNOW_KEY = "42beadd176a716b8a706d6018de76988";
const ENDPOINT = "https://api.indexnow.org/indexnow";
/** Zapas na deploy kilka dni po zmianie treści (lastmod ustawia się ręcznie w app/sitemap.ts). */
export const RECENT_DAYS = 3;

/** @param {string} xml @returns {{ url: string, lastmod: string | null }[]} */
export function parseSitemap(xml) {
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].flatMap(([, block]) => {
    const url = block.match(/<loc>\s*([^<\s]+)\s*<\/loc>/)?.[1];
    if (!url) return [];
    return [{ url, lastmod: block.match(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/)?.[1] ?? null }];
  });
}

/**
 * Adresy z lastmod nie starszym niż `days` dni przed `now`. Bez lastmod — pomijane (nie wiemy, czy się zmieniły).
 * @param {{ url: string, lastmod: string | null }[]} entries @param {Date} now @param {number} days
 */
export function recentUrls(entries, now, days = RECENT_DAYS) {
  const since = now.getTime() - days * 24 * 60 * 60 * 1000;
  return entries.filter((e) => e.lastmod && Date.parse(e.lastmod) >= since).map((e) => e.url);
}

/** @param {string[]} urlList */
export function indexNowBody(urlList) {
  return { host: new URL(SITE).host, key: INDEXNOW_KEY, keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`, urlList };
}

async function main() {
  const isAll = process.argv.includes("--all");
  const response = await fetch(`${SITE}/sitemap.xml`);
  if (!response.ok) throw new Error(`sitemap: HTTP ${response.status}`);
  const entries = parseSitemap(await response.text());
  const urls = isAll ? entries.map((e) => e.url) : recentUrls(entries, new Date());
  if (urls.length === 0) {
    console.log(`[indexnow] brak zmian w ostatnich ${RECENT_DAYS} dniach (${entries.length} adresów w sitemapie)`);
    return;
  }
  const result = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(indexNowBody(urls)),
  });
  // 200 = przyjęte, 202 = przyjęte, klucz w trakcie weryfikacji. Reszta to błąd (np. 403 = zły klucz).
  console.log(`[indexnow] HTTP ${result.status}, zgłoszono ${urls.length}:\n${urls.join("\n")}`);
  if (result.status !== 200 && result.status !== 202) process.exitCode = 1;
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
