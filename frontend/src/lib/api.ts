import type {
  GlobalSettings,
  LeadItem,
  MediaAsset,
  PageDetail,
  PageListItem,
  RedirectRule,
  SitemapEntry,
} from "./types";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://127.0.0.1:8000/api";

const TOKEN_STORAGE_KEY = "qklly_admin_tokens";

export interface AuthTokens {
  access: string;
  refresh: string;
}

export function getStoredTokens(): AuthTokens | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(TOKEN_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AuthTokens) : null;
  } catch {
    return null;
  }
}

export function storeTokens(tokens: AuthTokens) {
  if (typeof window !== "undefined") {
    localStorage.setItem(TOKEN_STORAGE_KEY, JSON.stringify(tokens));
  }
}

export function clearTokens() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
}

// ---------------------------------------------------------------------------
// Public Fetchers (used by Next.js Server Components)
// ---------------------------------------------------------------------------

export async function fetchHomePage(preview = false): Promise<PageDetail | null> {
  try {
    const url = `${API_BASE}/cms/pages/home/${preview ? "?preview=1" : ""}`;
    const res = await fetch(url, {
      next: { tags: ["cms", "home"], revalidate: 3600 },
    });
    if (!res.ok) return null;
    return (await res.json()) as PageDetail;
  } catch {
    return null;
  }
}

export async function fetchPageBySlug(slug: string, preview = false): Promise<PageDetail | null> {
  try {
    const clean = slug.replace(/^\/+|\/+$/g, "");
    const url = `${API_BASE}/cms/pages/by-slug/${encodeURIComponent(clean)}/${preview ? "?preview=1" : ""}`;
    const res = await fetch(url, {
      next: { tags: ["cms", `page:${clean}`], revalidate: 3600 },
    });
    if (!res.ok) return null;
    return (await res.json()) as PageDetail;
  } catch {
    return null;
  }
}

export async function fetchGlobalSettings(): Promise<GlobalSettings | null> {
  try {
    const res = await fetch(`${API_BASE}/cms/settings/`, {
      next: { tags: ["cms", "settings"], revalidate: 3600 },
    });
    if (!res.ok) return null;
    return (await res.json()) as GlobalSettings;
  } catch {
    return null;
  }
}

export async function fetchSitemapPages(): Promise<SitemapEntry[]> {
  try {
    const res = await fetch(`${API_BASE}/cms/sitemap/`, {
      next: { tags: ["cms"], revalidate: 3600 },
    });
    if (!res.ok) return [];
    return (await res.json()) as SitemapEntry[];
  } catch {
    return [];
  }
}

export async function fetchRedirects(): Promise<RedirectRule[]> {
  try {
    const res = await fetch(`${API_BASE}/cms/redirects/`, {
      next: { tags: ["cms", "redirects"], revalidate: 3600 },
    });
    if (!res.ok) return [];
    return (await res.json()) as RedirectRule[];
  } catch {
    return [];
  }
}

export async function submitLead(payload: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  source_page?: string;
  message?: string;
}) {
  const res = await fetch(`${API_BASE}/cms/leads/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error("Unable to submit inquiry. Please try again.");
  }
  return res.json();
}

// ---------------------------------------------------------------------------
// Authenticated Admin Client
// ---------------------------------------------------------------------------

export async function loginAdmin(username: string, password: string): Promise<AuthTokens> {
  const res = await fetch(`${API_BASE}/auth/token/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) {
    throw new Error("Invalid username or password.");
  }
  const tokens = (await res.json()) as AuthTokens;
  storeTokens(tokens);
  return tokens;
}

async function refreshAccessToken(refresh: string): Promise<string | null> {
  const res = await fetch(`${API_BASE}/auth/token/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh }),
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { access: string };
  storeTokens({ access: data.access, refresh });
  return data.access;
}

export async function adminFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const tokens = getStoredTokens();
  if (!tokens?.access) {
    throw new Error("UNAUTHORIZED");
  }

  const doRequest = (accessToken: string) => {
    const headers = new Headers(init.headers);
    headers.set("Authorization", `Bearer ${accessToken}`);
    if (!(init.body instanceof FormData) && !headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }
    return fetch(`${API_BASE}${path}`, { ...init, headers });
  };

  let res = await doRequest(tokens.access);
  if (res.status === 401 && tokens.refresh) {
    const newAccess = await refreshAccessToken(tokens.refresh);
    if (newAccess) {
      res = await doRequest(newAccess);
    } else {
      clearTokens();
      throw new Error("UNAUTHORIZED");
    }
  }

  if (res.status === 401 || res.status === 403) {
    clearTokens();
    throw new Error("UNAUTHORIZED");
  }

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed (${res.status})`);
  }

  if (res.status === 204) {
    return undefined as T;
  }
  return (await res.json()) as T;
}

export const adminApi = {
  me: () => adminFetch<{ id: number; username: string; email: string }>("/cms/admin/me/"),
  listPages: () => adminFetch<PageListItem[]>("/cms/admin/pages/"),
  getPage: (id: number | string) => adminFetch<PageDetail>(`/cms/admin/pages/${id}/`),
  createPage: (payload: Partial<PageDetail>) =>
    adminFetch<PageDetail>("/cms/admin/pages/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updatePage: (id: number | string, payload: Partial<PageDetail>) =>
    adminFetch<PageDetail>(`/cms/admin/pages/${id}/`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  deletePage: (id: number | string) =>
    adminFetch<void>(`/cms/admin/pages/${id}/`, { method: "DELETE" }),
  publishPage: (id: number | string) =>
    adminFetch<{ page: PageDetail; revalidated: boolean }>(
      `/cms/admin/pages/${id}/publish/`,
      { method: "POST" }
    ),
  unpublishPage: (id: number | string) =>
    adminFetch<{ page: PageDetail; revalidated: boolean }>(
      `/cms/admin/pages/${id}/unpublish/`,
      { method: "POST" }
    ),
  duplicatePage: (id: number | string) =>
    adminFetch<PageDetail>(`/cms/admin/pages/${id}/duplicate/`, { method: "POST" }),
  getSettings: () => adminFetch<GlobalSettings>("/cms/admin/settings/"),
  updateSettings: (payload: Partial<GlobalSettings>) =>
    adminFetch<GlobalSettings>("/cms/admin/settings/", {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  listMedia: () => adminFetch<MediaAsset[]>("/cms/admin/media/"),
  uploadMedia: (formData: FormData) =>
    adminFetch<MediaAsset>("/cms/admin/media/", {
      method: "POST",
      body: formData,
    }),
  deleteMedia: (id: number) =>
    adminFetch<void>(`/cms/admin/media/${id}/`, { method: "DELETE" }),
  listRedirects: () => adminFetch<RedirectRule[]>("/cms/admin/redirects/"),
  createRedirect: (payload: Partial<RedirectRule>) =>
    adminFetch<RedirectRule>("/cms/admin/redirects/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  deleteRedirect: (id: number) =>
    adminFetch<void>(`/cms/admin/redirects/${id}/`, { method: "DELETE" }),
  listLeads: () => adminFetch<LeadItem[]>("/cms/admin/leads/"),
};

