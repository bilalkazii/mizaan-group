import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";

import { businesses } from "@/lib/businesses";
import { siteConfig } from "@/lib/site";

async function getLastModified() {
  "use cache";
  cacheLife("max");
  return new Date();
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = await getLastModified();

  const staticPages: {
    url: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }[] = [
    { url: "/", priority: 1, changeFrequency: "monthly" },
    { url: "/businesses", priority: 0.9, changeFrequency: "monthly" },
    { url: "/about", priority: 0.8, changeFrequency: "yearly" },
    { url: "/leadership", priority: 0.6, changeFrequency: "yearly" },
    { url: "/impact", priority: 0.7, changeFrequency: "yearly" },
    { url: "/news", priority: 0.6, changeFrequency: "weekly" },
    { url: "/careers", priority: 0.6, changeFrequency: "weekly" },
    { url: "/contact", priority: 0.7, changeFrequency: "yearly" },
    { url: "/privacy", priority: 0.2, changeFrequency: "yearly" },
    { url: "/terms", priority: 0.2, changeFrequency: "yearly" },
  ];

  const staticRoutes: MetadataRoute.Sitemap = staticPages.map((route) => ({
    ...route,
    url: `${siteConfig.url}${route.url}`,
    lastModified: now,
  }));

  const businessRoutes: MetadataRoute.Sitemap = businesses.map((business) => ({
    url: `${siteConfig.url}/businesses/${business.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...businessRoutes];
}
