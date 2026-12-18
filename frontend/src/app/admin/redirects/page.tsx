"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { adminApi } from "@/lib/api";
import type { RedirectRule } from "@/lib/types";

export default function AdminRedirectsPage() {
  const [rules, setRules] = useState<RedirectRule[]>([]);
  const [sourcePath, setSourcePath] = useState("");
  const [targetPath, setTargetPath] = useState("");
  const [statusCode, setStatusCode] = useState<301 | 302>(301);

  const loadRules = useCallback(() => {
    adminApi.listRedirects().then(setRules).catch(() => { });
  }, []);

  useEffect(() => {
    loadRules();
  }, [loadRules]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await adminApi.createRedirect({
      source_path: sourcePath,
      target_path: targetPath,
      status_code: statusCode,
      is_active: true,
    });
    setSourcePath("");
    setTargetPath("");
    loadRules();
  };

  const handleDelete = async (id: number) => {
    await adminApi.deleteRedirect(id);
    loadRules();
  };

  return (
    <AdminShell title="URL Redirects (SEO)">
      <form
        onSubmit={handleAdd}
        className="bg-canvas border border-black/10 rounded-2xl p-5 mb-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
      >
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">
            Legacy Path
          </label>
          <input
            type="text"
            required
            value={sourcePath}
            onChange={(e) => setSourcePath(e.target.value)}
            placeholder="/old-page.html"
            className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm font-mono"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">
            Target Path
          </label>
          <input
            type="text"
            required
            value={targetPath}
            onChange={(e) => setTargetPath(e.target.value)}
            placeholder="/new-page"
            className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm font-mono"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">
            Status
          </label>
          <select
            value={statusCode}
            onChange={(e) => setStatusCode(Number(e.target.value) as 301 | 302)}
            className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm bg-canvas"
          >
            <option value={301}>301 Permanent</option>
            <option value={302}>302 Temporary</option>
          </select>
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-dark-pill text-white text-sm font-medium cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Redirect
        </button>
      </form>

      <div className="bg-canvas border border-black/10 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-surface text-left text-xs uppercase tracking-wider text-muted border-b border-black/5">
            <tr>
              <th className="px-5 py-3">Source</th>
              <th className="px-5 py-3">Target</th>
              <th className="px-5 py-3">Code</th>
              <th className="px-5 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {rules.map((r) => (
              <tr key={r.id}>
                <td className="px-5 py-3 font-mono text-xs">{r.source_path}</td>
                <td className="px-5 py-3 font-mono text-xs">{r.target_path}</td>
                <td className="px-5 py-3">{r.status_code}</td>
                <td className="px-5 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => handleDelete(r.id)}
                    className="p-1.5 rounded-lg hover:bg-red-50 text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}

