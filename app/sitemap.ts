import type { MetadataRoute } from "next";
import { articleList, articlePath, latestArticleUpdate } from "@/lib/articles";
import { latestLocationUpdate, LOCATIONS_PATH, locationList, locationPath } from "@/lib/locations";
import { EN_PATH } from "@/lib/en";
import { enArticleList, enArticlePath } from "@/lib/en-articles";
import { site, YOUTH_PATH } from "@/lib/site";

/**
 * Daty ostatniej istotnej zmiany treści (ISO). Google czyta tylko <lastmod> — priority
 * i changefreq ignoruje — więc podajemy prawdziwą datę, nie datę builda.
 * Po zmianie treści strony statycznej zaktualizuj datę tutaj; artykuły biorą `updated` z rejestru.
 */
const PAGE_UPDATED = {
  home: "2026-10-15",
  youth: "2026-10-02",
  terms: "2026-10-12",
  privacy: "2026-10-24",
  en: "2026-10-15",
} as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; updated: string }[] = [
    { path: "", updated: PAGE_UPDATED.home },
    { path: YOUTH_PATH, updated: PAGE_UPDATED.youth },
    { path: EN_PATH, updated: PAGE_UPDATED.en },
    ...enArticleList.map((article) => ({ path: enArticlePath(article), updated: article.updated })),
    { path: "/poradnik", updated: latestArticleUpdate() },
    ...articleList.map((article) => ({ path: articlePath(article), updated: article.updated })),
    { path: LOCATIONS_PATH, updated: latestLocationUpdate() },
    ...locationList.map((location) => ({ path: locationPath(location), updated: location.updated })),
    { path: "/regulamin", updated: PAGE_UPDATED.terms },
    { path: "/polityka-prywatnosci", updated: PAGE_UPDATED.privacy },
  ];
  return pages.map((page) => ({ url: `${site.url}${page.path}`, lastModified: page.updated }));
}
