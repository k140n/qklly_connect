"use client";

import type { PageDetail, SchemaType } from "@/lib/types";

const SCHEMA_TYPES: SchemaType[] = [
  "WebPage",
  "SoftwareApplication",
  "FAQPage",
  "Article",
];

export default function SeoPanel({
  page,
  onChange,
}: {
  page: PageDetail;
  onChange: (patch: Partial<PageDetail>) => void;
}) {
  const previewTitle = page.seo_title || page.title || "Untitled Page";
  const previewDesc =
    page.meta_description ||
    "Add a concise meta description (120–160 chars) to improve search click-through rate.";
  const previewUrl = page.is_homepage
    ? "https://qklly.ai/"
    : `https://qklly.ai/${page.slug}`;

  return (
    <div className="space-y-6">
      {/* Google SERP Preview */}
      <div className="bg-canvas border border-black/10 rounded-2xl p-5">
        <div className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">
          Google Search Preview
        </div>
        <div className="max-w-xl space-y-1">
          <div className="text-xs text-emerald-700 truncate">{previewUrl}</div>
          <div className="text-lg text-blue-700 font-medium leading-snug">
            {previewTitle}
          </div>
          <p className="text-sm text-gray-600 line-clamp-2">{previewDesc}</p>
        </div>
      </div>

      {/* Core SEO Fields */}
      <div className="bg-canvas border border-black/10 rounded-2xl p-6 space-y-5">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-sm font-medium">SEO Title</label>
            <span
              className={`text-xs ${(page.seo_title?.length || 0) > 65 ? "text-brand" : "text-muted"
                }`}
            >
              {page.seo_title?.length || 0} / 70
            </span>
          </div>
          <input
            type="text"
            maxLength={70}
            value={page.seo_title}
            onChange={(e) => onChange({ seo_title: e.target.value })}
            placeholder="Qklly Connect — AI WhatsApp Business Automation"
            className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-dark-pill"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-sm font-medium">Meta Description</label>
            <span
              className={`text-xs ${(page.meta_description?.length || 0) > 160
                  ? "text-brand"
                  : "text-muted"
                }`}
            >
              {page.meta_description?.length || 0} / 165
            </span>
          </div>
          <textarea
            rows={3}
            maxLength={165}
            value={page.meta_description}
            onChange={(e) => onChange({ meta_description: e.target.value })}
            placeholder="Summarize this page for search engines..."
            className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-dark-pill"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">
              Canonical URL (optional)
            </label>
            <input
              type="url"
              value={page.canonical_url}
              onChange={(e) => onChange({ canonical_url: e.target.value })}
              placeholder="https://qklly.ai/pricing"
              className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-dark-pill"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">
              Structured Data (JSON-LD)
            </label>
            <select
              value={page.structured_data_type}
              onChange={(e) =>
                onChange({ structured_data_type: e.target.value as SchemaType })
              }
              className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm bg-canvas focus:outline-none focus:ring-2 focus:ring-dark-pill"
            >
              {SCHEMA_TYPES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-black/5">
          <div>
            <label className="block text-sm font-medium mb-1.5">
              OpenGraph Title
            </label>
            <input
              type="text"
              maxLength={95}
              value={page.og_title}
              onChange={(e) => onChange({ og_title: e.target.value })}
              placeholder="Defaults to SEO Title"
              className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-dark-pill"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">
              OpenGraph Image URL
            </label>
            <input
              type="url"
              value={page.og_image}
              onChange={(e) => onChange({ og_image: e.target.value })}
              placeholder="Paste URL from Media Library"
              className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-dark-pill"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">
            OpenGraph Description
          </label>
          <textarea
            rows={2}
            maxLength={200}
            value={page.og_description}
            onChange={(e) => onChange({ og_description: e.target.value })}
            placeholder="Defaults to Meta Description"
            className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-dark-pill"
          />
        </div>

        <div className="flex items-center gap-6 pt-2">
          <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={page.no_index}
              onChange={(e) => onChange({ no_index: e.target.checked })}
              className="rounded border-black/20"
            />
            <span>noindex (hide from search engines)</span>
          </label>
          <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={page.no_follow}
              onChange={(e) => onChange({ no_follow: e.target.checked })}
              className="rounded border-black/20"
            />
            <span>nofollow</span>
          </label>
        </div>
      </div>
    </div>
  );
}

