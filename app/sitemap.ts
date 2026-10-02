import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const pages = [
  { path: "", priority: 1 },
  { path: "/lekcje-gitary-dla-dzieci", priority: 0.8 },
  { path: "/poradnik/ile-kosztuja-lekcje-gitary", priority: 0.6 },
  { path: "/polityka-prywatnosci", priority: 0.1 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({ url: `${site.url}${page.path}`, priority: page.priority }));
}
