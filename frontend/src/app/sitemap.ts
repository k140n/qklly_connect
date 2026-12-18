import type { MetadataRoute } from "next";
import { fetchSitemapPages } from "@/lib/api";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://qklly.ai";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = await fetchSitemapPages();
  if (pages.length === 0) {
    return [
      {
        url: `${SITE_URL}/`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 1,
      },
    ];
  }

  return pages.map((p) => ({
    url: p.is_homepage ? `${SITE_URL}/` : `${SITE_URL}/${p.slug}`,
    lastModified: new Date(p.updated_at),
    changeFrequency: p.is_homepage ? "daily" : "weekly",
    priority: p.is_homepage ? 1.0 : 0.8,
  }));
}

