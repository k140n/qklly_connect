"use client";

import { useCallback, useEffect, useState } from "react";
import { Copy, Trash2, Upload } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { adminApi } from "@/lib/api";
import type { MediaAsset } from "@/lib/types";

export default function AdminMediaPage() {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [title, setTitle] = useState("");
  const [altText, setAltText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const loadMedia = useCallback(() => {
    adminApi.listMedia().then(setAssets).catch(() => { });
  }, []);

  useEffect(() => {
    loadMedia();
  }, [loadMedia]);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("title", title || file.name);
      formData.append("alt_text", altText);
      formData.append("file", file);
      await adminApi.uploadMedia(formData);
      setTitle("");
      setAltText("");
      setFile(null);
      loadMedia();
    } finally {
      setUploading(false);
    }
  };

  const handleCopy = (asset: MediaAsset) => {
    navigator.clipboard.writeText(asset.url);
    setCopiedId(asset.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this media asset?")) return;
    await adminApi.deleteMedia(id);
    loadMedia();
  };

  return (
    <AdminShell title="Media Library">
      <form
        onSubmit={handleUpload}
        className="bg-canvas border border-black/10 rounded-2xl p-5 mb-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
      >
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Hero Mockup"
            className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">
            Alt Text (SEO)
          </label>
          <input
            type="text"
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            placeholder="Qklly shared inbox preview"
            className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">
            File
          </label>
          <input
            type="file"
            required
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="w-full text-xs"
          />
        </div>
        <button
          type="submit"
          disabled={uploading || !file}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-dark-pill text-white text-sm font-medium disabled:opacity-50 cursor-pointer"
        >
          <Upload className="w-4 h-4" />
          {uploading ? "Uploading..." : "Upload"}
        </button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {assets.map((asset) => (
          <div
            key={asset.id}
            className="bg-canvas border border-black/10 rounded-2xl overflow-hidden flex flex-col"
          >
            <div className="h-40 bg-surface flex items-center justify-center overflow-hidden">
              {asset.mime_type.startsWith("image/") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={asset.url}
                  alt={asset.alt_text || asset.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-xs text-muted">{asset.mime_type || "File"}</span>
              )}
            </div>
            <div className="p-4 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-sm font-medium truncate">{asset.title}</div>
                <div className="text-xs text-muted truncate">
                  {asset.alt_text || "No alt text"}
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopy(asset)}
                  className="p-2 rounded-lg hover:bg-black/5 text-xs cursor-pointer"
                  title="Copy URL"
                >
                  {copiedId === asset.id ? "Copied" : <Copy className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(asset.id)}
                  className="p-2 rounded-lg hover:bg-red-50 text-red-600 cursor-pointer"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}

