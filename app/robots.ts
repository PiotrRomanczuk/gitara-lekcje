import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** Dopóki site.isLaunched = false, wyszukiwarki dostają zakaz (strona ma jeszcze placeholdery). */
export default function robots(): MetadataRoute.Robots {
  if (!site.isLaunched) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` };
}
