import type { MetadataRoute } from "next";
import { gotras } from "@/data/gotras";
import { getArticles } from "@/lib/articles";
import { siteUrl, staticRoutes } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getArticles();

  return [
    ...staticRoutes.map((route) => ({ url: `${siteUrl}${route}` })),
    ...gotras.map((gotra) => ({ url: `${siteUrl}/gotras/${gotra.slug}` })),
    ...articles.map((article) => ({
      url: `${siteUrl}/stories/${article.slug}`,
      lastModified: article.date || undefined,
    })),
  ];
}
