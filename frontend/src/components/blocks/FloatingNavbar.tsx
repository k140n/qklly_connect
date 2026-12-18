"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, MessageSquare, X } from "lucide-react";
import type { GlobalSettings } from "@/lib/types";

export default function FloatingNavbar({
  settings,
}: {
  settings: GlobalSettings | null;
}) {
  const [open, setOpen] = useState(false);
  const links = settings?.navbar_links?.length
    ? settings.navbar_links
    : [
      { label: "Products", href: "/products" },
      { label: "Solutions", href: "/solutions" },
      { label: "Pricing", href: "/pricing" },
      { label: "Reviews", href: "/#reviews-1" },
      { label: "FAQ", href: "/#faq-1" },
    ];

  const ctaLabel = settings?.primary_cta_label || "Get Started";
  const ctaUrl = settings?.primary_cta_url || "https://connect.qklly.ai/register";

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 pointer-events-none">
      <div className="max-w-3xl mx-auto pointer-events-auto">
        <nav
          aria-label="Primary Navigation"
          className="bg-dark-pill/95 backdrop-blur-md text-white rounded-full px-3 py-2 shadow-xl border border-white/10 flex items-center justify-between gap-4"
        >
          <Link href="/" className="flex items-center gap-2.5 pl-1 shrink-0">
            <span className="h-7 w-7 rounded-lg bg-brand flex items-center justify-center shadow-sm">
              <MessageSquare className="w-3.5 h-3.5 text-white fill-white/20" />
            </span>
            <span className="font-semibold text-sm tracking-tight">
              {settings?.site_name || "Qklly Connect"}
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6 text-xs font-medium text-white/80">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-white transition"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={ctaUrl}
              className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-full bg-white text-dark-pill text-xs font-semibold hover:bg-white/90 transition"
            >
              {ctaLabel}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              className="md:hidden p-1.5 rounded-full hover:bg-white/10 cursor-pointer"
            >
              {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="mt-2 md:hidden bg-dark-pill text-white rounded-2xl p-4 border border-white/10 shadow-xl space-y-2">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-2 rounded-xl text-sm text-white/85 hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={ctaUrl}
              onClick={() => setOpen(false)}
              className="block text-center px-4 py-2.5 rounded-full bg-white text-dark-pill text-sm font-semibold mt-2"
            >
              {ctaLabel}
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}

