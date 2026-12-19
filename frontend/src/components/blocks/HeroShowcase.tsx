import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Bell,
  Bot,
  CheckCircle2,
  Home,
  Inbox,
  MapPin,
  MoreHorizontal,
  Plus,
  Search,
  Send,
  Settings,
  SlidersHorizontal,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import {
  HeroChatBubble,
  HeroCopyReveal,
  HeroHillsLayer,
  HeroShowcaseStage,
} from "./HeroMotion";

const INBOX_THREADS = [
  {
    name: "Riya Sharma",
    initials: "RS",
    avatarBg: "bg-amber-100 text-amber-800",
    time: "24s",
    msg: "Hi Riya! How can I help with your order?",
    channel: "WhatsApp",
    dotColor: "bg-[#25D366]",
    active: true,
  },
  {
    name: "Arjun Mehta",
    initials: "AM",
    avatarBg: "bg-sky-100 text-sky-800",
    time: "3m",
    msg: "Tracking link for #QK-4921 sent via Shopify",
    channel: "Shopify",
    dotColor: "bg-[#95BF47]",
    active: false,
  },
  {
    name: "Neha Kapoor",
    initials: "NK",
    avatarBg: "bg-pink-100 text-pink-800",
    time: "12m",
    msg: "Can we automate Instagram DM replies?",
    channel: "Instagram",
    dotColor: "bg-gradient-to-tr from-[#fdf497] via-[#fd5949] to-[#d6249f]",
    active: false,
  },
  {
    name: "Kabir Verma",
    initials: "KV",
    avatarBg: "bg-emerald-100 text-emerald-800",
    time: "1h",
    msg: "Lead synced to Zoho CRM as Qualified",
    channel: "Zoho",
    dotColor: "bg-[#226DB4]",
    active: false,
  },
];

const QUEUED_THREADS = [
  {
    name: "Priya Nair",
    initials: "PN",
    avatarBg: "bg-violet-100 text-violet-800",
    time: "4h",
    msg: "Need Blue Tick verification setup...",
  },
  {
    name: "Rohan Das",
    initials: "RD",
    avatarBg: "bg-orange-100 text-orange-800",
    time: "5h",
    msg: "Interested in 5L broadcast limit...",
  },
];

const SHARED_MEDIA_SWATCHES = [
  "from-sky-200 via-blue-100 to-indigo-200",
  "from-emerald-200 via-teal-100 to-cyan-200",
  "from-amber-200 via-orange-100 to-rose-200",
  "from-violet-200 via-purple-100 to-pink-200",
  "from-lime-200 via-emerald-100 to-green-200",
  "from-slate-700 via-slate-600 to-slate-800",
];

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

  return (
    <section className="relative pt-28 pb-24 sm:pb-32 overflow-x-clip overflow-y-hidden bg-gradient-to-b from-[#6CC4F2] via-[#BDE4FA] to-[#E9F6FC]">
      {/* Soft Cloud Glows in Sky Backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden z-0"
      >
        <div className="absolute -left-24 top-20 h-64 w-[520px] rounded-full bg-white/45 blur-3xl" />
        <div className="absolute right-[-100px] top-12 h-72 w-[560px] rounded-full bg-white/40 blur-3xl" />
        <div className="absolute left-1/2 -translate-x-1/2 top-44 h-80 w-[780px] rounded-full bg-white/35 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <HeroCopyReveal delay={0}>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/85 backdrop-blur-sm border border-white/70 text-xs font-semibold text-dark-pill mb-5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-whatsapp animate-pulse" />
            {eyebrow}
          </div>
        </HeroCopyReveal>

        <HeroCopyReveal delay={0.06}>
          <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl leading-[1.02] text-dark-pill max-w-4xl mx-auto">
            {headline}
          </h1>
        </HeroCopyReveal>

        {subheadline && (
          <HeroCopyReveal delay={0.12}>
            <p className="mt-5 text-base sm:text-lg text-dark-pill/80 max-w-2xl mx-auto leading-relaxed">
              {subheadline}
            </p>
          </HeroCopyReveal>
        )}

        <HeroCopyReveal delay={0.18}>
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
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/90 text-dark-pill text-sm font-semibold border border-white/80 shadow-sm hover:bg-white transition"
            >
              {secondaryCta.label}
            </Link>
          </div>
        </HeroCopyReveal>

        {/* Centerpiece Frosted Sky-Blue Dashboard + Orbiting Flying App Icons */}
        <HeroShowcaseStage>
          <div className="rounded-[28px] bg-[#C9E3F0]/75 backdrop-blur-md p-2 sm:p-3 border border-white/85 shadow-[0_32px_80px_-20px_rgba(14,53,78,0.28),0_12px_28px_-12px_rgba(14,53,78,0.14)] text-left">
            {/* Top App Chrome Bar */}
            <div className="px-3 sm:px-4 pb-2.5 pt-1 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 shrink-0">
                <Image
                  src="/images/qklly-icon.png"
                  alt="Qklly"
                  width={26}
                  height={26}
                  className="rounded-lg shadow-sm"
                />
                <span className="text-sm font-bold text-dark-pill tracking-tight">
                  Qklly Connect
                </span>
              </div>

              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 border border-white text-xs text-muted w-full max-w-[260px] shadow-xs">
                <Search className="w-3.5 h-3.5 shrink-0" />
                <span className="flex-1 truncate">Ask a question</span>
                <kbd className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-surface text-ink/70">
                  ⌘K
                </kbd>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="hidden md:flex h-7 w-7 rounded-full bg-white/90 border border-white items-center justify-center shadow-xs">
                  <Sparkles className="w-3.5 h-3.5 text-brand" />
                </span>
                <div className="hidden sm:flex items-center -space-x-1.5">
                  <span className="h-6 w-6 rounded-full bg-amber-200 ring-2 ring-white text-[9px] font-bold flex items-center justify-center text-amber-900">
                    A
                  </span>
                  <span className="h-6 w-6 rounded-full bg-sky-200 ring-2 ring-white text-[9px] font-bold flex items-center justify-center text-sky-900">
                    R
                  </span>
                  <span className="h-6 w-6 rounded-full bg-emerald-200 ring-2 ring-white text-[9px] font-bold flex items-center justify-center text-emerald-900">
                    N
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-dark-pill text-white text-[11px] font-semibold shadow-sm">
                  <Plus className="w-3 h-3" /> Invite
                </span>
                <span className="hidden sm:flex h-7 w-7 rounded-full bg-white/90 border border-white items-center justify-center text-dark-pill/70 shadow-xs">
                  <Bell className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Inner 4-Column White Dashboard Surface */}
            <div className="flex rounded-[20px] bg-white border border-white/90 overflow-hidden shadow-sm min-h-[380px] sm:min-h-[420px]">
              {/* Col 1: Slim Left Icon Rail */}
              <div className="hidden sm:flex flex-col items-center justify-between w-12 py-4 border-r border-black/5 bg-surface/40 shrink-0">
                <div className="flex flex-col items-center gap-2.5">
                  <span className="h-8 w-8 rounded-xl flex items-center justify-center text-muted hover:bg-white transition">
                    <Home className="w-4 h-4" />
                  </span>
                  <span className="h-8 w-8 rounded-xl bg-dark-pill text-white flex items-center justify-center shadow-sm">
                    <Inbox className="w-4 h-4" />
                  </span>
                  <span className="h-8 w-8 rounded-xl flex items-center justify-center text-muted hover:bg-white transition">
                    <Users className="w-4 h-4" />
                  </span>
                  <span className="h-8 w-8 rounded-xl flex items-center justify-center text-muted hover:bg-white transition">
                    <Bot className="w-4 h-4" />
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <span className="h-8 w-8 rounded-xl flex items-center justify-center text-muted hover:bg-white transition">
                    <Settings className="w-4 h-4" />
                  </span>
                </div>
              </div>

              {/* Col 2: Thread List */}
              <div className="w-full sm:w-[220px] lg:w-[248px] border-r border-black/5 p-3 flex flex-col bg-white shrink-0">
                <div className="flex items-center justify-between mb-2.5 px-1">
                  <span className="text-xs font-bold text-ink">
                    Your Inbox <span className="text-muted font-medium">(7)</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" />
                    WhatsApp
                  </span>
                </div>

                <div className="flex items-center gap-1.5 mb-2.5">
                  <div className="flex-1 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-surface border border-black/5 text-[11px] text-muted">
                    <Search className="w-3 h-3" />
                    <span>Search here...</span>
                  </div>
                  <span className="h-7 w-7 rounded-lg border border-black/5 bg-surface flex items-center justify-center text-muted">
                    <SlidersHorizontal className="w-3 h-3" />
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-1 p-0.5 rounded-lg bg-surface mb-2.5 text-[10px] font-semibold text-center">
                  <span className="py-1 rounded-md bg-white text-ink shadow-xs">
                    Inbox
                  </span>
                  <span className="py-1 text-muted">Unread</span>
                  <span className="py-1 text-muted">Archive</span>
                </div>

                <div className="space-y-1">
                  {INBOX_THREADS.map((t) => (
                    <div
                      key={t.name}
                      className={`p-2 rounded-xl flex items-start gap-2.5 transition ${
                        t.active
                          ? "bg-sky-glow/70 border border-sky-soft/70"
                          : "border border-transparent hover:bg-surface/70"
                      }`}
                    >
                      <div className="relative shrink-0">
                        <div
                          className={`h-8 w-8 rounded-full flex items-center justify-center text-[10px] font-bold ${t.avatarBg}`}
                        >
                          {t.initials}
                        </div>
                        <span
                          className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full ring-2 ring-white ${t.dotColor}`}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[11px] font-semibold text-ink truncate">
                            {t.name}
                          </span>
                          <span className="text-[9px] text-muted shrink-0">
                            {t.time}
                          </span>
                        </div>
                        <p className="text-[10px] text-muted truncate mt-0.5">
                          {t.msg}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-3 pt-2.5 border-t border-black/5">
                  <div className="text-[10px] font-semibold text-ink/80 px-1 mb-1.5">
                    Queued (3)
                  </div>
                  <div className="space-y-1">
                    {QUEUED_THREADS.map((q) => (
                      <div
                        key={q.name}
                        className="p-1.5 rounded-lg flex items-center gap-2 opacity-80"
                      >
                        <div
                          className={`h-6 w-6 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0 ${q.avatarBg}`}
                        >
                          {q.initials}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-semibold text-ink truncate">
                              {q.name}
                            </span>
                            <span className="text-[9px] text-muted">
                              {q.time}
                            </span>
                          </div>
                          <p className="text-[9px] text-muted truncate">
                            {q.msg}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Col 3: Active Conversation */}
              <div className="hidden md:flex flex-1 flex-col bg-white min-w-0">
                <div className="px-4 py-2.5 border-b border-black/5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="h-8 w-8 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-[10px] font-bold shrink-0">
                      RS
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1 text-xs font-semibold text-ink truncate">
                        Riya Sharma
                        <BadgeCheck className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                      </div>
                      <div className="text-[10px] text-muted flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" />
                        WhatsApp • #QK-112
                      </div>
                    </div>
                  </div>
                  <MoreHorizontal className="w-4 h-4 text-muted shrink-0" />
                </div>

                <div className="flex-1 p-4 space-y-3 bg-gradient-to-b from-surface/25 to-white overflow-hidden">
                  <div className="text-center text-[10px] text-muted">
                    Chat Started: Today, 02:14 PM
                  </div>

                  {/* Customer Message */}
                  <HeroChatBubble side="left" delay={0.42} className="flex items-start gap-2 max-w-[82%]">
                    <div className="h-6 w-6 rounded-full bg-amber-100 text-amber-800 text-[9px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      RS
                    </div>
                    <div className="rounded-2xl rounded-tl-sm bg-surface px-3 py-2 text-[11px] text-ink leading-relaxed">
                      Hi! Can Qklly send automated Shopify cart recovery messages on our official WhatsApp number?
                    </div>
                  </HeroChatBubble>

                  {/* AI Handoff / Reply */}
                  <HeroChatBubble side="right" delay={0.72} className="flex items-start justify-end gap-2">
                    <div className="max-w-[78%] space-y-1 text-right">
                      <div className="text-[9px] font-semibold text-brand flex items-center justify-end gap-1">
                        <Sparkles className="w-2.5 h-2.5" /> Qklly AI
                      </div>
                      <div className="rounded-2xl rounded-tr-sm bg-[#FFF1EC] border border-[#FF4419]/15 px-3 py-2 text-[11px] text-ink text-left leading-relaxed">
                        Yes! Connecting Shopify takes under 2 minutes with automated order updates and recovery reminders.
                      </div>
                    </div>
                    <Image
                      src="/images/qklly-icon.png"
                      alt="Qklly AI"
                      width={24}
                      height={24}
                      className="rounded-full shrink-0 mt-3.5"
                    />
                  </HeroChatBubble>

                  {/* Agent Reply */}
                  <HeroChatBubble side="right" delay={1.02} className="flex items-start justify-end gap-2">
                    <div className="max-w-[82%] rounded-2xl rounded-tr-sm bg-bubble px-3 py-2 text-[11px] text-ink leading-relaxed">
                      Hi Riya 👋 I&apos;ve enabled the Plus plan preview and synced your store catalog to WhatsApp!
                    </div>
                    <div className="h-6 w-6 rounded-full bg-dark-pill text-white text-[9px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      Y
                    </div>
                  </HeroChatBubble>

                  {/* Customer Followup */}
                  <HeroChatBubble side="left" delay={1.32} className="flex items-start gap-2 max-w-[76%]">
                    <div className="h-6 w-6 rounded-full bg-amber-100 text-amber-800 text-[9px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      RS
                    </div>
                    <div className="rounded-2xl rounded-tl-sm bg-surface px-3 py-2 text-[11px] text-ink leading-relaxed">
                      Awesome, also pushing qualified leads directly to Zoho CRM.
                    </div>
                  </HeroChatBubble>
                </div>

                {/* Composer */}
                <div className="px-4 py-2.5 border-t border-black/5 bg-white flex items-center gap-2">
                  <div className="flex-1 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface/70 border border-black/5 text-[11px] text-muted">
                    <span className="truncate">Reply or type / for WhatsApp templates...</span>
                  </div>
                  <span className="h-8 w-8 rounded-xl bg-brand text-white flex items-center justify-center shadow-sm shrink-0">
                    <Send className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* Col 4: Contact Profile Panel */}
              <div className="hidden lg:flex flex-col w-[220px] border-l border-black/5 p-3.5 bg-white shrink-0">
                <div className="flex items-center justify-between text-muted mb-3">
                  <span className="text-[11px] font-semibold text-ink">
                    Contact
                  </span>
                  <X className="w-3.5 h-3.5" />
                </div>

                <div className="text-center pb-3.5 border-b border-black/5">
                  <div className="h-14 w-14 mx-auto rounded-full bg-gradient-to-br from-amber-200 to-orange-300 text-amber-950 font-bold text-base flex items-center justify-center shadow-sm ring-4 ring-surface">
                    RS
                  </div>
                  <div className="mt-2.5 flex items-center justify-center gap-1 text-xs font-bold text-ink">
                    Riya Sharma
                    <BadgeCheck className="w-3.5 h-3.5 text-sky-500" />
                  </div>
                  <div className="text-[10px] text-muted mt-0.5">
                    riya@brandstore.in
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1 text-[10px] text-muted">
                    <MapPin className="w-3 h-3" /> Bengaluru, India
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-semibold">
                    <CheckCircle2 className="w-3 h-3" /> Opted-in • Zoho Synced
                  </div>
                </div>

                <div className="pt-3 flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-semibold text-ink">
                      Shared Media
                    </span>
                    <span className="text-[10px] text-muted">View all</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {SHARED_MEDIA_SWATCHES.map((grad, idx) => (
                      <div
                        key={grad}
                        className={`aspect-square rounded-lg bg-gradient-to-br ${grad} flex items-center justify-center text-[10px] font-bold text-white shadow-inner`}
                      >
                        {idx === SHARED_MEDIA_SWATCHES.length - 1 ? "5+" : ""}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </HeroShowcaseStage>
      </div>

      {/* Foreground Lush Green Rolling Hills Overlapping Bottom of Mockup */}
      <HeroHillsLayer>
        <div className="relative w-full">
          <Image
            src="/images/hero-hills.png"
            alt=""
            width={1344}
            height={478}
            priority
            className="block w-full h-[195px] sm:h-[260px] lg:h-[300px] xl:h-[325px] object-cover object-top drop-shadow-[0_-10px_28px_rgba(30,75,20,0.16)]"
          />
          {/* Clean white ground band blending into LogoStrip below */}
          <div className="w-full h-5 bg-white" />
        </div>
      </HeroHillsLayer>
    </section>
  );
}
