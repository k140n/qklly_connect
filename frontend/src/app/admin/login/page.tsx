"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { loginAdmin } from "@/lib/api";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await loginAdmin(username, password);
      router.replace("/admin");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface px-4">
      <div className="w-full max-w-md bg-canvas border border-black/10 rounded-3xl p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-10 w-10 rounded-xl bg-white border border-black/10 p-1 flex items-center justify-center shrink-0">
            <Image
              src="/images/qklly-icon.png"
              alt="Qklly Connect"
              width={40}
              height={40}
              className="w-full h-full object-contain"
            />
          </span>
          <div>
            <h1 className="text-xl font-semibold">Qklly CMS Admin</h1>
            <p className="text-xs text-muted">
              Sign in to manage pages, blocks, and SEO
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Username</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-dark-pill"
              placeholder="admin"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-dark-pill"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-dark-pill text-white py-2.5 text-sm font-medium hover:opacity-90 disabled:opacity-50 transition cursor-pointer"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}

