import { Suspense } from "react";
import { draftMode } from "next/headers";
import BlockRenderer from "@/components/blocks/BlockRenderer";
import DarkCtaFooter from "@/components/blocks/DarkCtaFooter";
import FloatingNavbar from "@/components/blocks/FloatingNavbar";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/components/seo/metadata";
import { fetchGlobalSettings, fetchHomePage } from "@/lib/api";

  export async function generateMetadata() {
    const [page, settings] = await Promise.all([
      fetchHomePage(false),
      fetchGlobalSettings(),
    ]);
    return buildPageMetadata(page, settings);
  }

  async function HomeContent() {
    const draft = await draftMode();
    const [page, settings] = await Promise.all([
      fetchHomePage(draft.isEnabled),
      fetchGlobalSettings(),
    ]);

    const blocks = page?.blocks ?? [];
    const ctaBlock = blocks.find((b) => b.type === "cta_banner");

    return (
          <>
            <JsonLd page={page} settings={settings} />
            <FloatingNavbar settings={settings} />
            <main className="flex-1">
              {blocks.length > 0 ? (
                <BlockRenderer blocks={blocks} />
              ) : (
                <section className="pt-36 pb-24 text-center px-4">
                  <h1 className="font-editorial text-5xl text-ink">
                    Qklly Connect
                  </h1>
                  <p className="mt-4 text-muted">
                    Start the Django CMS backend or publish your Home page in{" "}
                    <a href="/admin" className="underline text-ink">
                      /admin
                    </a>
                    .
                  </p>
                </section>
              )}
            </main>
          <DarkCtaFooter settings={settings} ctaData={ctaBlock?.data} />
        </>
        );
}

        export default function HomePage() {
  return (
        <Suspense fallback={<div className="min-h-screen bg-canvas" />}>
          <HomeContent />
        </Suspense>
        );
}
