import type { MetadataRoute } from "next";
import { ARTICLE_PATH, site, YOUTH_PATH } from "@/lib/site";

const pages = [
  { path: "", priority: 1 },
  { path: YOUTH_PATH, priority: 0.8 },
  { path: ARTICLE_PATH, priority: 0.6 },
  { path: "/polityka-prywatnosci", priority: 0.1 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({ url: `${site.url}${page.path}`, priority: page.priority }));
}
