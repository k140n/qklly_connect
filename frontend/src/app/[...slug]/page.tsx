import { Suspense } from "react";
import { draftMode } from "next/headers";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import BlockRenderer from "@/components/blocks/BlockRenderer";
import DarkCtaFooter from "@/components/blocks/DarkCtaFooter";
import FloatingNavbar from "@/components/blocks/FloatingNavbar";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/components/seo/metadata";
import {
  fetchGlobalSettings,
  fetchPageBySlug,
  fetchRedirects,
} from "@/lib/api";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const cleanSlug = slug.join("/");
  const [page, settings] = await Promise.all([
    fetchPageBySlug(cleanSlug, false),
    fetchGlobalSettings(),
  ]);
  return buildPageMetadata(page, settings);
}

async function DynamicPageContent({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const cleanSlug = slug.join("/");
  const incomingPath = `/${cleanSlug}`;

  const redirects = await fetchRedirects();
  const match = redirects.find((r) => r.source_path === incomingPath);
  if (match) {
    if (match.status_code === 301) {
      permanentRedirect(match.target_path);
    }
    redirect(match.target_path);
  }

  const draft = await draftMode();
  const [page, settings] = await Promise.all([
    fetchPageBySlug(cleanSlug, draft.isEnabled),
    fetchGlobalSettings(),
  ]);

  if (!page) {
    notFound();
  }

  const blocks = page.blocks ?? [];
  const ctaBlock = blocks.find((b) => b.type === "cta_banner");

  return (
    <>
      <JsonLd page={page} settings={settings} />
      <FloatingNavbar settings={settings} />
      <main className="flex-1 pt-20">
        <BlockRenderer blocks={blocks} />
      </main>
      <DarkCtaFooter settings={settings} ctaData={ctaBlock?.data} />
    </>
  );
}

export default function DynamicCmsPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-canvas" />}>
      <DynamicPageContent params={params} />
    </Suspense>
  );
}

