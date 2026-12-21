"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MOTION_EASE } from "@/components/ui/MotionPrimitives";
import type { GlobalSettings, NavLink } from "@/lib/types";

export default function FloatingNavbar({
  settings,
}: {
  settings: GlobalSettings | null;
}) {
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const hoverOpenedAtRef = useRef<number>(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  const links: NavLink[] = settings?.navbar_links?.length
    ? settings.navbar_links
    : [
        { label: "Products", href: "/products" },
        { label: "Solutions", href: "/solutions" },
        { label: "Pricing", href: "/pricing" },
        { label: "Reviews", href: "/#reviews-1" },
        { label: "FAQ", href: "/#faq-1" },
      ];

  const ctaLabel = settings?.primary_cta_label || "Book a Demo";
  const ctaUrl =
    settings?.primary_cta_url ||
    `https://wa.me/${settings?.whatsapp_number || "917994177751"}`;

  const activeItem = links.find(
    (item) => item.label === activeDropdown && item.groups?.length
  );

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 pointer-events-none">
      <div
        ref={navRef}
        className="max-w-5xl mx-auto pointer-events-auto relative"
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <motion.nav
          aria-label="Primary Navigation"
          initial={prefersReduced ? false : { y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: MOTION_EASE }}
          className={`bg-dark-pill/95 backdrop-blur-md text-white rounded-full flex items-center justify-between gap-4 border transition-all duration-300 ${
            scrolled
              ? "px-3 py-1.5 shadow-2xl border-white/15 scale-[0.99]"
              : "px-3.5 py-2 shadow-xl border-white/10 scale-100"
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
            <span className="font-semibold text-sm tracking-tight whitespace-nowrap">
              {settings?.site_name || "Qklly Connect"}
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-5 text-xs font-medium text-white/80">
            {links.map((item) =>
              item.groups?.length ? (
                <button
                  key={item.label}
                  type="button"
                  aria-expanded={activeDropdown === item.label}
                  onMouseEnter={() => {
                    if (activeDropdown !== item.label) {
                      hoverOpenedAtRef.current = Date.now();
                      setActiveDropdown(item.label);
                    }
                  }}
                  onClick={() => {
                    if (
                      activeDropdown === item.label &&
                      Date.now() - hoverOpenedAtRef.current < 300
                    ) {
                      return;
                    }
                    setActiveDropdown((cur) =>
                      cur === item.label ? null : item.label
                    );
                  }}
                  className={`inline-flex items-center gap-1 py-1 hover:text-white transition cursor-pointer ${
                    activeDropdown === item.label ? "text-white" : ""
                  }`}
                >
                  {item.label}
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      activeDropdown === item.label ? "rotate-180" : ""
                    }`}
                  />
                </button>
              ) : (
                <Link
                  key={item.href + item.label}
                  href={item.href}
                  onMouseEnter={() => setActiveDropdown(null)}
                  className="hover:text-white transition py-1"
                >
                  {item.label}
                </Link>
              )
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="https://connect.qklly.ai/login"
              className="hidden sm:inline-flex items-center px-3 py-1.5 text-xs font-medium text-white/80 hover:text-white transition"
            >
              Log in
            </Link>
            <Link
              href={ctaUrl}
              className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-full bg-white text-dark-pill text-xs font-semibold hover:bg-white/90 hover:scale-[1.03] active:scale-[0.98] transition whitespace-nowrap"
            >
              {ctaLabel}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="lg:hidden p-1.5 rounded-full hover:bg-white/10 cursor-pointer"
            >
              {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </motion.nav>

        {/* Desktop Mega-Menu Panel */}
        <AnimatePresence>
          {activeItem && activeItem.groups && (
            <motion.div
              key={activeItem.label}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: -6, pointerEvents: "none" }
              }
              transition={{ duration: 0.18, ease: MOTION_EASE }}
              className="hidden lg:block absolute inset-x-0 top-full pt-2"
            >
              <div className="bg-white text-ink rounded-2xl border border-black/10 shadow-2xl p-6">
              <div
                className={`grid gap-6 ${
                  activeItem.groups.length >= 4
                    ? "grid-cols-4"
                    : activeItem.groups.length === 3
                      ? "grid-cols-3"
                      : "grid-cols-2"
                }`}
              >
                {activeItem.groups.map((group) => (
                  <div key={group.title} className="space-y-2.5">
                    <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-brand">
                      {group.title}
                    </div>
                    <ul className="space-y-1.5">
                      {group.links.map((link) => (
                        <li key={link.href + link.label}>
                          <Link
                            href={link.href}
                            onClick={() => setActiveDropdown(null)}
                            className="block text-sm text-ink/80 hover:text-ink hover:translate-x-0.5 transition"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {activeItem.all_link && (
                <div className="mt-5 pt-4 border-t border-black/5 flex items-center justify-between">
                  <Link
                    href={activeItem.all_link.href}
                    onClick={() => setActiveDropdown(null)}
                    className="text-xs font-semibold text-brand hover:underline"
                  >
                    {activeItem.all_link.label} →
                  </Link>
                </div>
              )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, y: -8, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: -8, scale: 0.98 }
              }
              transition={{ duration: 0.2, ease: MOTION_EASE }}
              className="mt-2 lg:hidden bg-dark-pill text-white rounded-2xl p-4 border border-white/10 shadow-xl space-y-1 origin-top max-h-[75vh] overflow-y-auto"
            >
              {links.map((item) =>
                item.groups?.length ? (
                  <div key={item.label} className="border-b border-white/5 pb-1">
                    <button
                      type="button"
                      aria-expanded={mobileExpanded === item.label}
                      onClick={() =>
                        setMobileExpanded((cur) =>
                          cur === item.label ? null : item.label
                        )
                      }
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-white/90 hover:bg-white/10 transition cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileExpanded === item.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileExpanded === item.label && (
                      <div className="px-3 pb-2 space-y-3">
                        {item.groups.map((group) => (
                          <div key={group.title} className="space-y-1">
                            <div className="text-[11px] font-bold uppercase tracking-wider text-white/50 pt-1">
                              {group.title}
                            </div>
                            {group.links.map((link) => (
                              <Link
                                key={link.href + link.label}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="block py-1 text-sm text-white/80 hover:text-white"
                              >
                                {link.label}
                              </Link>
                            ))}
                          </div>
                        ))}
                        {item.all_link && (
                          <Link
                            href={item.all_link.href}
                            onClick={() => setOpen(false)}
                            className="block pt-1 text-xs font-semibold text-white hover:underline"
                          >
                            {item.all_link.label} →
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.href + item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block px-3 py-2.5 rounded-xl text-sm text-white/85 hover:bg-white/10 transition"
                  >
                    {item.label}
                  </Link>
                )
              )}
              <div className="pt-2 flex flex-col gap-2">
                <Link
                  href="https://connect.qklly.ai/login"
                  onClick={() => setOpen(false)}
                  className="block text-center px-4 py-2 rounded-full border border-white/20 text-white text-sm font-medium"
                >
                  Log in
                </Link>
                <Link
                  href={ctaUrl}
                  onClick={() => setOpen(false)}
                  className="block text-center px-4 py-2.5 rounded-full bg-white text-dark-pill text-sm font-semibold"
                >
                  {ctaLabel}
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
