import type { MetadataRoute } from "next";
import { SEO_PAGES_15, SITE_CONFIG } from "@/data/seo-architecture";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-17T12:00:00Z");

  return SEO_PAGES_15.map((page) => {
    const url = page.slug === "/" ? `${SITE_CONFIG.siteUrl}/` : `${SITE_CONFIG.siteUrl}${page.slug}`;
    const priority =
      page.pageNumber <= 3 ? 1.0 : page.pageNumber === 15 || page.pageNumber === 6 ? 0.9 : 0.85;

    return {
      url,
      lastModified,
      changeFrequency: page.pageNumber <= 3 || page.pageNumber === 15 ? "weekly" : "monthly",
      priority,
    };
  });
}
