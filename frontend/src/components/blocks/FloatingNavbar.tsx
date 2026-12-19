"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MOTION_EASE } from "@/components/ui/MotionPrimitives";
import type { GlobalSettings } from "@/lib/types";

export default function FloatingNavbar({
  settings,
}: {
  settings: GlobalSettings | null;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
        <motion.nav
          aria-label="Primary Navigation"
          initial={prefersReduced ? false : { y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: MOTION_EASE }}
          className={`bg-dark-pill/95 backdrop-blur-md text-white rounded-full flex items-center justify-between gap-4 border transition-all duration-300 ${
            scrolled
              ? "px-2.5 py-1.5 shadow-2xl border-white/15 scale-[0.985]"
              : "px-3 py-2 shadow-xl border-white/10 scale-100"
          }`}
        >
          <Link href="/" className="flex items-center gap-2.5 pl-1 shrink-0">
            <span className="h-7 w-7 rounded-lg bg-white flex items-center justify-center shadow-sm p-0.5 shrink-0">
              <Image
                src="/images/qklly-icon.png"
                alt={settings?.site_name || "Qklly Connect"}
                width={28}
                height={28}
                className="w-full h-full object-contain"
                priority
              />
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
              className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-full bg-white text-dark-pill text-xs font-semibold hover:bg-white/90 hover:scale-[1.03] active:scale-[0.98] transition"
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
        </motion.nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: MOTION_EASE }}
              className="mt-2 md:hidden bg-dark-pill text-white rounded-2xl p-4 border border-white/10 shadow-xl space-y-2 origin-top"
            >
              {links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block px-3 py-2 rounded-xl text-sm text-white/85 hover:bg-white/10 transition"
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
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
