"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ArrowLeft, CheckCircle2, Eye, Globe, Save } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import BlockEditor from "@/components/admin/BlockEditor";
import SeoPanel from "@/components/admin/SeoPanel";
import { adminApi } from "@/lib/api";
import type { PageDetail, PageType } from "@/lib/types";

function AdminPageEditorInner() {
  const params = useParams<{ id: string }>();
  const pageId = params.id;

  const [page, setPage] = useState<PageDetail | null>(null);
  const [activeTab, setActiveTab] = useState<"blocks" | "seo">("blocks");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    adminApi
      .getPage(pageId)
      .then(setPage)
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Failed to load page")
      );
  }, [pageId]);

  const patchPage = (patch: Partial<PageDetail>) => {
    setPage((prev) => (prev ? { ...prev, ...patch } : prev));
  };

  const handleSave = async () => {
    if (!page) return;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const updated = await adminApi.updatePage(page.id, {
        title: page.title,
        slug: page.slug,
        page_type: page.page_type,
        is_homepage: page.is_homepage,
        seo_title: page.seo_title,
        meta_description: page.meta_description,
        canonical_url: page.canonical_url,
        og_title: page.og_title,
        og_description: page.og_description,
        og_image: page.og_image,
        no_index: page.no_index,
        no_follow: page.no_follow,
        structured_data_type: page.structured_data_type,
        blocks: page.blocks,
      });
      setPage(updated);
      setNotice("Changes saved.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async () => {
    if (!page) return;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      await adminApi.updatePage(page.id, {
        title: page.title,
        slug: page.slug,
        page_type: page.page_type,
        is_homepage: page.is_homepage,
        seo_title: page.seo_title,
        meta_description: page.meta_description,
        canonical_url: page.canonical_url,
        og_title: page.og_title,
        og_description: page.og_description,
        og_image: page.og_image,
        no_index: page.no_index,
        no_follow: page.no_follow,
        structured_data_type: page.structured_data_type,
        blocks: page.blocks,
      });
      const res = await adminApi.publishPage(page.id);
      setPage(res.page);
      setNotice(
        res.revalidated
          ? "Published & Next.js cache revalidated."
          : "Published to PostgreSQL."
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Publish failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell
      title={page ? `Edit: ${page.title}` : "Edit Page"}
      actions={
        page && (
          <>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-black/15 text-xs font-medium hover:bg-surface"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Pages
            </Link>
            <Link
              href={page.is_homepage ? "/" : `/${page.slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-black/15 text-xs font-medium hover:bg-surface"
            >
              <Eye className="w-3.5 h-3.5" />
              View
            </Link>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-black/15 bg-canvas text-xs font-medium hover:bg-surface cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              Save
            </button>
            <button
              type="button"
              onClick={handlePublish}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-dark-pill text-white text-xs font-medium hover:opacity-90 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              {page.status === "published" ? "Update & Publish" : "Publish"}
            </button>
          </>
        )
      }
    >
      {error && (
        <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          {error}
        </div>
      )}
      {notice && (
        <div className="mb-4 flex items-center gap-2 text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
          <CheckCircle2 className="w-4 h-4" />
          {notice}
        </div>
      )}

      {!page ? (
        <div className="text-sm text-muted">Loading page...</div>
      ) : (
        <div className="space-y-6">
          {/* Page Identity Bar */}
          <div className="bg-canvas border border-black/10 rounded-2xl p-5 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                Page Title
              </label>
              <input
                type="text"
                value={page.title}
                onChange={(e) => patchPage({ title: e.target.value })}
                className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                Slug
              </label>
              <input
                type="text"
                value={page.slug}
                disabled={page.is_homepage}
                onChange={(e) => patchPage({ slug: e.target.value })}
                className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm font-mono disabled:bg-surface"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                Page Type
              </label>
              <select
                value={page.page_type}
                onChange={(e) =>
                  patchPage({ page_type: e.target.value as PageType })
                }
                className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm bg-canvas"
              >
                <option value="home">home</option>
                <option value="landing">landing</option>
                <option value="pricing">pricing</option>
                <option value="product">product</option>
                <option value="solution">solution</option>
                <option value="feature">feature</option>
                <option value="integration">integration</option>
                <option value="legal">legal</option>
                <option value="blog">blog</option>
              </select>
            </div>
            <div className="flex flex-col justify-end">
              <div className="text-xs text-muted mb-1">Status</div>
              <span
                className={`inline-flex w-fit items-center px-3 py-1.5 rounded-full text-xs font-medium ${page.status === "published"
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-amber-50 text-amber-700 border border-amber-200"
                  }`}
              >
                {page.status}
              </span>
            </div>
          </div>

          {/* Tabs: Sections vs SEO */}
          <div className="flex items-center gap-2 border-b border-black/10">
            <button
              type="button"
              onClick={() => setActiveTab("blocks")}
              className={`px-4 py-2.5 text-sm font-medium border-b-2 transition cursor-pointer ${activeTab === "blocks"
                  ? "border-dark-pill text-ink"
                  : "border-transparent text-muted hover:text-ink"
                }`}
            >
              Page Sections ({page.blocks.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("seo")}
              className={`px-4 py-2.5 text-sm font-medium border-b-2 transition cursor-pointer ${activeTab === "seo"
                  ? "border-dark-pill text-ink"
                  : "border-transparent text-muted hover:text-ink"
                }`}
            >
              SEO & Metadata
            </button>
          </div>

          {activeTab === "blocks" ? (
            <BlockEditor
              blocks={page.blocks}
              onChange={(blocks) => patchPage({ blocks })}
            />
          ) : (
            <SeoPanel page={page} onChange={patchPage} />
          )}
        </div>
      )}
    </AdminShell>
  );
}

export default function AdminPageEditor() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-surface text-sm text-muted">
          Loading editor...
        </div>
      }
    >
      <AdminPageEditorInner />
    </Suspense>
  );
}