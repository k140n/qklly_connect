"use client";

import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { adminApi } from "@/lib/api";
import type { LeadItem } from "@/lib/types";

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<LeadItem[]>([]);

  useEffect(() => {
    adminApi.listLeads().then(setLeads).catch(() => { });
  }, []);

  return (
    <AdminShell title="Captured Leads">
      <div className="bg-canvas border border-black/10 rounded-2xl overflow-hidden">
        {leads.length === 0 ? (
          <div className="p-8 text-sm text-muted">No leads captured yet.</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-surface text-left text-xs uppercase tracking-wider text-muted border-b border-black/5">
              <tr>
                <th className="px-5 py-3">Name</th>
                <th className="px-5 py-3">Email / Phone</th>
                <th className="px-5 py-3">Company</th>
                <th className="px-5 py-3">Source</th>
                <th className="px-5 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {leads.map((lead) => (
                <tr key={lead.id}>
                  <td className="px-5 py-3 font-medium">{lead.name}</td>
                  <td className="px-5 py-3">
                    <div>{lead.email}</div>
                    {lead.phone && (
                      <div className="text-xs text-muted">{lead.phone}</div>
                    )}
                  </td>
                  <td className="px-5 py-3 text-muted">{lead.company || "—"}</td>
                  <td className="px-5 py-3 font-mono text-xs text-muted">
                    {lead.source_page}
                  </td>
                  <td className="px-5 py-3 text-xs text-muted">
                    {new Date(lead.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminShell>
  );
}

