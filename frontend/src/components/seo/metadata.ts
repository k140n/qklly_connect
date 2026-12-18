import type { Metadata } from "next";
import type { GlobalSettings, PageDetail } from "@/lib/types";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://qklly.ai";

export function buildPageMetadata(
  page: PageDetail | null,
  settings: GlobalSettings | null
): Metadata {
  const title =
    page?.seo_title ||
    page?.title ||
    settings?.default_seo_title ||
    "Qklly Connect — AI-Powered WhatsApp Business Automation";

  const description =
    page?.meta_description ||
    settings?.default_meta_description ||
    "Automate marketing, sales, and customer support on Official WhatsApp Business API with Qklly Connect.";

  const canonical =
    page?.canonical_url ||
    (page?.is_homepage ? `${SITE_URL}/` : page ? `${SITE_URL}/${page.slug}` : SITE_URL);

  const ogTitle = page?.og_title || title;
  const ogDescription = page?.og_description || description;
  const ogImage = page?.og_image || settings?.default_og_image || undefined;

  return {
    title,
    description,
    alternates: { canonical },
    robots: {
      index: page ? !page.no_index : true,
      follow: page ? !page.no_follow : true,
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonical,
      siteName: settings?.site_name || "Qklly Connect",
      type: "website",
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

