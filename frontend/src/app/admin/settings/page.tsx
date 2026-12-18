"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Save } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { adminApi } from "@/lib/api";
import type { GlobalSettings } from "@/lib/types";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<GlobalSettings | null>(null);
  const [navJson, setNavJson] = useState("");
  const [footerJson, setFooterJson] = useState("");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    adminApi
      .getSettings()
      .then((data) => {
        setSettings(data);
        setNavJson(JSON.stringify(data.navbar_links, null, 2));
        setFooterJson(JSON.stringify(data.footer_columns, null, 2));
      })
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Failed to load settings")
      );
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setError("");
    setNotice("");
    setSaving(true);
    try {
      const navbar_links = JSON.parse(navJson);
      const footer_columns = JSON.parse(footerJson);
      const updated = await adminApi.updateSettings({
        ...settings,
        navbar_links,
        footer_columns,
      });
      setSettings(updated);
      setNotice("Global settings saved and cache revalidated.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid JSON or save error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell
      title="Global Settings"
      actions={
        settings && (
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-pill text-white text-xs font-medium hover:opacity-90 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            {saving ? "Saving..." : "Save Settings"}
          </button>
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

      {!settings ? (
        <div className="text-sm text-muted">Loading settings...</div>
      ) : (
        <form onSubmit={handleSave} className="space-y-6">
          <div className="bg-canvas border border-black/10 rounded-2xl p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Site Name</label>
              <input
                type="text"
                value={settings.site_name}
                onChange={(e) =>
                  setSettings({ ...settings, site_name: e.target.value })
                }
                className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                WhatsApp Number (for Demo CTA)
              </label>
              <input
                type="text"
                value={settings.whatsapp_number}
                onChange={(e) =>
                  setSettings({ ...settings, whatsapp_number: e.target.value })
                }
                className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Primary CTA Label
              </label>
              <input
                type="text"
                value={settings.primary_cta_label}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    primary_cta_label: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Primary CTA URL
              </label>
              <input
                type="text"
                value={settings.primary_cta_url}
                onChange={(e) =>
                  setSettings({ ...settings, primary_cta_url: e.target.value })
                }
                className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">
                Default SEO Title
              </label>
              <input
                type="text"
                maxLength={70}
                value={settings.default_seo_title}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    default_seo_title: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">
                Default Meta Description
              </label>
              <textarea
                rows={2}
                maxLength={165}
                value={settings.default_meta_description}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    default_meta_description: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-canvas border border-black/10 rounded-2xl p-5">
              <label className="block text-sm font-medium mb-2">
                Navbar Links (JSON)
              </label>
              <textarea
                rows={10}
                value={navJson}
                onChange={(e) => setNavJson(e.target.value)}
                className="w-full rounded-xl border border-black/15 px-3 py-2 font-mono text-xs bg-surface/50"
              />
            </div>
            <div className="bg-canvas border border-black/10 rounded-2xl p-5">
              <label className="block text-sm font-medium mb-2">
                Footer Columns (JSON)
              </label>
              <textarea
                rows={10}
                value={footerJson}
                onChange={(e) => setFooterJson(e.target.value)}
                className="w-full rounded-xl border border-black/15 px-3 py-2 font-mono text-xs bg-surface/50"
              />
            </div>
          </div>
        </form>
      )}
    </AdminShell>
  );
}

