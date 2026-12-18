"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, MessageSquare, Star } from "lucide-react";
import { submitLead } from "@/lib/api";
import type { GlobalSettings } from "@/lib/types";

export default function DarkCtaFooter({
  settings,
  ctaData,
}: {
  settings: GlobalSettings | null;
  ctaData?: Record<string, unknown>;
}) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const heading =
    (ctaData?.heading as string) || "Ready to put WhatsApp on autopilot?";
  const placeholder =
    (ctaData?.placeholder as string) || "Enter your work email";
  const ctaLabel = (ctaData?.cta_label as string) || "Try for free";
  const ratingLabel =
    (ctaData?.rating_label as string) ||
    "Trusted by growing teams across India & globally";

  const footerColumns = settings?.footer_columns?.length
    ? settings.footer_columns
    : [
      {
        title: "Platform",
        links: [
          { label: "WhatsApp Business API", href: "/products" },
          { label: "Pricing", href: "/pricing" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About Us", href: "/about" },
          { label: "Privacy Policy", href: "/privacy" },
        ],
      },
    ];

  const badges = settings?.trust_badges?.length
    ? settings.trust_badges
    : ["Meta Business Partner", "GDPR", "ISO Certified", "DPDP Certified"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      await submitLead({
        name: email.split("@")[0] || "Website Lead",
        email,
        source_page: typeof window !== "undefined" ? window.location.pathname : "/",
      });
      setSubmitted(true);
      setEmail("");
    } catch {
      // Fallback: open WhatsApp demo if backend is unreachable
      window.open(
        `https://wa.me/${settings?.whatsapp_number || "917994177751"}`,
        "_blank"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="relative bg-dark-cta text-white pt-20 overflow-hidden">
      {/* Moody atmospheric dark green hills glow */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% 10%, rgba(45, 74, 52, 0.55) 0%, rgba(22, 25, 23, 0.95) 65%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top Dark CTA Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 items-end">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-white">
              {heading}
            </h2>

            {submitted ? (
              <div className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-white/10 border border-white/15 text-sm text-emerald-300">
                <CheckCircle2 className="w-4 h-4" />
                Thanks! Our team will reach out shortly.
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="max-w-md flex items-center gap-2 p-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={placeholder}
                  className="flex-1 bg-transparent px-4 py-2 text-sm text-white placeholder:text-white/50 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2.5 rounded-full bg-white text-dark-pill text-xs font-semibold hover:bg-white/90 transition shrink-0 cursor-pointer"
                >
                  {submitting ? "Sending..." : ctaLabel}
                </button>
              </form>
            )}

            <div className="flex items-center gap-3 text-xs text-white/70">
              <div className="flex items-center gap-0.5 text-brand">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span>{ratingLabel}</span>
            </div>
          </div>

          <div className="lg:col-span-5 lg:text-right space-y-3">
            <div className="text-xs uppercase tracking-wider text-white/55">
              Connect via Channels & AI
            </div>
            <div className="flex flex-wrap lg:justify-end gap-2">
              {["WhatsApp API", "Instagram DM", "AnswerNode AI", "Shopify", "Zoho"].map(
                (pill) => (
                  <span
                    key={pill}
                    className="px-3.5 py-2 rounded-full bg-white/10 border border-white/10 text-xs text-white/85"
                  >
                    {pill}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* White Rounded-Top Footer Card */}
        <div className="bg-canvas text-ink rounded-t-[2rem] px-6 sm:px-10 pt-10 pb-8 shadow-2xl overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-black/5">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <div className="text-xs font-semibold uppercase tracking-wider text-muted mb-4">
                  {col.title}
                </div>
                <ul className="space-y-2.5 text-sm">
                  {col.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="text-ink/80 hover:text-ink transition"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Compliance Badges */}
          <div className="py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-muted">
            <div className="flex flex-wrap items-center gap-2">
              {badges.map((b) => (
                <span
                  key={b}
                  className="px-3 py-1 rounded-full bg-surface border border-black/5 font-medium text-ink/75"
                >
                  {b}
                </span>
              ))}
            </div>
            <div>
              © {new Date().getFullYear()} {settings?.site_name || "Qklly Connect"}. All rights reserved.
            </div>
          </div>

          {/* Giant Wordmark */}
          <div className="pt-6 flex items-center justify-center gap-3 sm:gap-5 select-none">
            <span className="h-10 w-10 sm:h-16 sm:w-16 lg:h-20 lg:w-20 rounded-xl sm:rounded-2xl bg-brand flex items-center justify-center shrink-0">
              <MessageSquare className="w-5 h-5 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-white fill-white/20" />
            </span>
            <span className="font-sans font-bold tracking-tighter whitespace-nowrap text-[clamp(2.25rem,8.5vw,6.25rem)] leading-none text-dark-pill">
              {settings?.site_name || "Qklly Connect"}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

