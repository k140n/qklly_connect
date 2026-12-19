"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  FileText,
  Image as ImageIcon,
  Inbox,
  LogOut,
  Repeat,
  Settings,
} from "lucide-react";
import { adminApi, clearTokens } from "@/lib/api";

const NAV_ITEMS = [
  { href: "/admin", label: "Pages", icon: FileText, exact: true },
  { href: "/admin/settings", label: "Global Settings", icon: Settings, exact: false },
  { href: "/admin/media", label: "Media Library", icon: ImageIcon, exact: false },
  { href: "/admin/redirects", label: "Redirects", icon: Repeat, exact: false },
  { href: "/admin/leads", label: "Leads", icon: Inbox, exact: false },
];

export default function AdminShell({
  title,
  actions,
  children,
}: {
  title: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<{ username: string } | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;
    adminApi
      .me()
      .then((u) => {
        if (active) {
          setUser(u);
          setChecking(false);
        }
      })
      .catch(() => {
        if (active) {
          router.replace("/admin/login");
        }
      });
    return () => {
      active = false;
    };
  }, [router]);

  const handleLogout = () => {
    clearTokens();
    router.replace("/admin/login");
  };

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface text-muted text-sm">
        Checking admin session...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-surface text-ink">
      <aside className="w-64 shrink-0 bg-dark-pill text-white flex flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-2.5 px-2 pb-6 border-b border-white/10">
            <span className="h-8 w-8 rounded-lg bg-white p-0.5 flex items-center justify-center shrink-0">
              <Image
                src="/images/qklly-icon.png"
                alt="Qklly Connect"
                width={32}
                height={32}
                className="w-full h-full object-contain"
              />
            </span>
            <div>
              <div className="font-semibold text-sm leading-tight">Qklly CMS</div>
              <div className="text-[11px] text-white/55">Admin Studio</div>
            </div>
          </div>

          <nav className="mt-5 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = item.exact
                ? pathname === item.href
                : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition ${isActive
                      ? "bg-white text-dark-pill font-medium"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                    }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-white/10 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-3 py-2 rounded-xl text-xs text-white/75 hover:bg-white/10 hover:text-white transition"
          >
            <span>View Live Site</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <div className="flex items-center justify-between px-3 py-2 text-xs text-white/60">
            <span>Signed in as {user?.username}</span>
            <button
              type="button"
              onClick={handleLogout}
              title="Sign out"
              className="text-white/70 hover:text-white cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 min-w-0 flex flex-col">
        <header className="bg-canvas border-b border-black/5 px-8 py-5 flex items-center justify-between gap-4">
          <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
          {actions && <div className="flex items-center gap-3">{actions}</div>}
        </header>
        <div className="p-8 max-w-6xl w-full">{children}</div>
      </main>
    </div>
  );
}

