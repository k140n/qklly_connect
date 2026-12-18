import Link from "next/link";
import { ArrowRight, CheckCircle2, Search, Send, Sparkles } from "lucide-react";

export default function HeroShowcase({
  data,
}: {
  data: Record<string, unknown>;
}) {
  const eyebrow = (data.eyebrow as string) || "Meta Official Partner";
  const headline =
    (data.headline as string) ||
    "AI WhatsApp Automation That Turns Chats Into Sales";
  const subheadline = (data.subheadline as string) || "";
  const primaryCta = (data.primary_cta as { label: string; href: string }) || {
    label: "Get Started Free",
    href: "https://connect.qklly.ai/register",
  };
  const secondaryCta = (data.secondary_cta as { label: string; href: string }) || {
    label: "Book a Demo",
    href: "https://wa.me/917994177751",
  };
  const channels = (data.floating_channels as string[]) || [
    "WhatsApp",
    "Instagram",
    "Shopify",
    "Zoho",
  ];

  return (
    <section className="relative pt-28 pb-16 overflow-hidden bg-gradient-to-b from-[#6CC4F2] via-[#BDE4FA] to-[#FFFFFF]">
      {/* Rolling Green Hills Silhouette at bottom of Hero */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-56 pointer-events-none"
      >
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            d="M0,160 C320,70 560,210 920,130 C1180,75 1340,140 1440,110 L1440,240 L0,240 Z"
            fill="#6DB66D"
            fillOpacity="0.35"
          />
          <path
            d="M0,195 C380,120 720,235 1120,155 C1290,120 1390,165 1440,150 L1440,240 L0,240 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-white/60 text-xs font-semibold text-dark-pill mb-5 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-whatsapp" />
          {eyebrow}
        </div>

        <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl leading-[1.02] text-dark-pill max-w-4xl mx-auto">
          {headline}
        </h1>

        {subheadline && (
          <p className="mt-5 text-base sm:text-lg text-dark-pill/80 max-w-2xl mx-auto leading-relaxed">
            {subheadline}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={primaryCta.href}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-dark-pill text-white text-sm font-semibold hover:opacity-90 transition shadow-lg"
          >
            {primaryCta.label}
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href={secondaryCta.href}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/90 text-dark-pill text-sm font-semibold border border-black/10 hover:bg-white transition"
          >
            {secondaryCta.label}
          </Link>
        </div>

        {/* Centerpiece 3-Column Qklly Shared Inbox Mockup + Floating Channel Pills */}
        <div className="relative mt-14 max-w-5xl mx-auto">
          {/* Floating Tilted Channel Badges */}
          {channels[0] && (
            <div className="hidden lg:flex absolute -left-8 top-14 -rotate-6 z-20 items-center gap-2 px-4 py-2.5 rounded-2xl bg-white shadow-xl border border-black/5 text-xs font-semibold">
              <span className="h-3 w-3 rounded-full bg-whatsapp" />
              {channels[0]}
            </div>
          )}
          {channels[1] && (
            <div className="hidden lg:flex absolute -left-4 bottom-24 rotate-6 z-20 items-center gap-2 px-4 py-2.5 rounded-2xl bg-white shadow-xl border border-black/5 text-xs font-semibold">
              <span className="h-3 w-3 rounded-full bg-brand" />
              {channels[1]}
            </div>
          )}
          {channels[2] && (
            <div className="hidden lg:flex absolute -right-8 top-16 rotate-6 z-20 items-center gap-2 px-4 py-2.5 rounded-2xl bg-white shadow-xl border border-black/5 text-xs font-semibold">
              <span className="h-3 w-3 rounded-full bg-emerald-600" />
              {channels[2]}
            </div>
          )}
          {channels[3] && (
            <div className="hidden lg:flex absolute -right-4 bottom-20 -rotate-6 z-20 items-center gap-2 px-4 py-2.5 rounded-2xl bg-white shadow-xl border border-black/5 text-xs font-semibold">
              <span className="h-3 w-3 rounded-full bg-blue-600" />
              {channels[3]}
            </div>
          )}

          {/* Desktop App Card */}
          <div className="bg-white rounded-3xl shadow-2xl border border-black/10 overflow-hidden text-left">
            {/* Top App Bar */}
            <div className="px-5 py-3 border-b border-black/5 flex items-center justify-between bg-surface/60">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-3 text-xs font-semibold text-ink">
                  Qklly Connect — Shared Team Inbox
                </span>
              </div>
              <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-lg bg-white border border-black/10 text-xs text-muted">
                <Search className="w-3.5 h-3.5" />
                <span>Ask AnswerNode</span>
                <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-surface">
                  ⌘K
                </kbd>
              </div>
            </div>

            {/* 3-Column Inbox Layout */}
            <div className="grid grid-cols-1 md:grid-cols-12 min-h-[340px]">
              {/* Left Thread List */}
              <div className="md:col-span-3 border-r border-black/5 p-3 space-y-2 bg-surface/30">
                <div className="text-xs font-semibold px-2 py-1 text-muted">
                  Your Inbox (7)
                </div>
                {[
                  { name: "Riya Sharma", msg: "Interested in Plus plan...", active: true, channel: "WhatsApp" },
                  { name: "Arjun Mehta", msg: "Track order #QK-4921", active: false, channel: "Shopify" },
                  { name: "Neha Kapoor", msg: "Need Blue Tick setup", active: false, channel: "Instagram" },
                ].map((t) => (
                  <div
                    key={t.name}
                    className={`p-2.5 rounded-xl border text-xs ${t.active
                        ? "bg-white border-black/10 shadow-sm"
                        : "border-transparent hover:bg-white/60"
                      }`}
                  >
                    <div className="flex items-center justify-between font-semibold">
                      <span>{t.name}</span>
                      <span className="text-[10px] text-whatsapp font-medium">
                        {t.channel}
                      </span>
                    </div>
                    <div className="text-muted truncate mt-0.5">{t.msg}</div>
                  </div>
                ))}
              </div>

              {/* Center Active Conversation */}
              <div className="md:col-span-6 p-4 flex flex-col justify-between bg-white">
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-black/5">
                    <div className="text-xs font-semibold">Riya Sharma • +91 98••• 4210</div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      <Sparkles className="w-3 h-3" /> AI Active
                    </span>
                  </div>

                  <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-surface px-3.5 py-2.5 text-xs text-ink">
                    Hi! Can Qklly send automated Shopify cart recovery messages on our Official WhatsApp number?
                  </div>

                  <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-bubble px-3.5 py-2.5 text-xs text-ink space-y-1.5">
                    <div className="font-semibold text-[11px] text-brand flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Qklly AI AnswerNode
                    </div>
                    <p>
                      Yes! Our Plus plan (₹1,999/mo) connects natively with Shopify for abandoned cart reminders, order updates, and 5,00,000 broadcasts/month. Want to book a quick demo?
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 p-2 rounded-xl border border-black/10 bg-surface/40">
                  <span className="text-xs text-muted flex-1 px-2">
                    Reply or type / for WhatsApp templates...
                  </span>
                  <span className="h-7 w-7 rounded-lg bg-brand text-white flex items-center justify-center">
                    <Send className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* Right Customer CRM Sidebar */}
              <div className="hidden md:block md:col-span-3 border-l border-black/5 p-4 bg-surface/30 space-y-3 text-xs">
                <div className="font-semibold">Contact Profile</div>
                <div className="p-3 rounded-xl bg-white border border-black/5 space-y-1.5">
                  <div className="font-medium">Riya Sharma</div>
                  <div className="text-muted">Zoho CRM • Qualified</div>
                  <div className="flex items-center gap-1 text-emerald-700 pt-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Opted-in</span>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white border border-black/5 space-y-1">
                  <div className="text-[11px] text-muted uppercase">Tags</div>
                  <div className="flex flex-wrap gap-1 pt-1">
                    <span className="px-2 py-0.5 rounded-full bg-surface text-[11px]">
                      CTWA Lead
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-surface text-[11px]">
                      Shopify
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

