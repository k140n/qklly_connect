"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Copy, Edit3, ExternalLink, Plus, Trash2 } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { adminApi } from "@/lib/api";
import type { PageListItem, PageType } from "@/lib/types";

const PAGE_TYPES: PageType[] = [
  "landing",
  "feature",
  "solution",
  "integration",
  "pricing",
  "product",
  "blog",
  "legal",
  "home",
];

export default function AdminPagesDashboard() {
  const router = useRouter();
  const [pages, setPages] = useState<PageListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newSlug, setNewSlug] = useState("");
  const [newType, setNewType] = useState<PageType>("landing");
  const [error, setError] = useState("");

  const loadPages = useCallback(async () => {
    setLoading(true);
    try {
      const data = await adminApi.listPages();
      setPages(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load pages");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPages();
  }, [loadPages]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const created = await adminApi.createPage({
        title: newTitle,
        slug: newSlug || newTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        page_type: newType,
        status: "draft",
        blocks: [],
      });
      setShowCreate(false);
      setNewTitle("");
      setNewSlug("");
      router.push(`/admin/pages/${created.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create page");
    }
  };

  const handleDuplicate = async (id: number) => {
    const clone = await adminApi.duplicatePage(id);
    router.push(`/admin/pages/${clone.id}`);
  };

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    await adminApi.deletePage(id);
    loadPages();
  };

  return (
    <AdminShell
      title="Pages"
      actions={
        <button
          type="button"
          onClick={() => setShowCreate(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-pill text-white text-sm font-medium hover:opacity-90 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          New Page
        </button>
      }
    >
      {error && (
        <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          {error}
        </div>
      )}

      {showCreate && (
        <form
          onSubmit={handleCreate}
          className="mb-6 bg-canvas border border-black/10 rounded-2xl p-5 space-y-4"
        >
          <div className="text-sm font-semibold">Create New Page</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              required
              placeholder="Page Title (e.g. WhatsApp Broadcast)"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="rounded-xl border border-black/15 px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              placeholder="Slug (e.g. features/broadcast)"
              value={newSlug}
              onChange={(e) => setNewSlug(e.target.value)}
              className="rounded-xl border border-black/15 px-3 py-2 text-sm"
            />
            <select
              value={newType}
              onChange={(e) => setNewType(e.target.value as PageType)}
              className="rounded-xl border border-black/15 px-3 py-2 text-sm bg-canvas"
            >
              {PAGE_TYPES.map((pt) => (
                <option key={pt} value={pt}>
                  {pt}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="px-4 py-2 rounded-full bg-dark-pill text-white text-sm font-medium cursor-pointer"
            >
              Create & Edit
            </button>
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="px-4 py-2 rounded-full border border-black/15 text-sm cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="bg-canvas border border-black/10 rounded-2xl overflow-hidden">
        {loading ? (
          <div className="p-8 text-sm text-muted">Loading pages...</div>
        ) : pages.length === 0 ? (
          <div className="p-8 text-sm text-muted">No pages found.</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-surface text-left text-xs uppercase tracking-wider text-muted border-b border-black/5">
              <tr>
                <th className="px-5 py-3">Title & Slug</th>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3">Blocks</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {pages.map((p) => {
                const liveHref = p.is_homepage ? "/" : `/${p.slug}`;
                return (
                  <tr key={p.id} className="hover:bg-surface/40">
                    <td className="px-5 py-3.5">
                      <Link
                        href={`/admin/pages/${p.id}`}
                        className="font-medium hover:underline"
                      >
                        {p.title}
                      </Link>
                      <div className="text-xs text-muted font-mono">
                        {liveHref}
                      </div>
                    </td>
                    <td className="px-5 py-3.5 capitalize text-muted">
                      {p.page_type}
                    </td>
                    <td className="px-5 py-3.5 text-muted">{p.block_count}</td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${p.status === "published"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-amber-50 text-amber-700 border border-amber-200"
                          }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/admin/pages/${p.id}`}
                          title="Edit"
                          className="p-2 rounded-lg hover:bg-black/5"
                        >
                          <Edit3 className="w-4 h-4" />
                        </Link>
                        <Link
                          href={liveHref}
                          target="_blank"
                          title="View live"
                          className="p-2 rounded-lg hover:bg-black/5"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDuplicate(p.id)}
                          title="Duplicate"
                          className="p-2 rounded-lg hover:bg-black/5 cursor-pointer"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        {!p.is_homepage && (
                          <button
                            type="button"
                            onClick={() => handleDelete(p.id, p.title)}
                            title="Delete"
                            className="p-2 rounded-lg hover:bg-red-50 text-red-600 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </AdminShell>
  );
}
