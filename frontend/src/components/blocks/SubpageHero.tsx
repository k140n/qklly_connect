import Link from "next/link";
import { ArrowLeftRight, ArrowRight, ChevronRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/MotionPrimitives";

interface Crumb {
  label: string;
  href?: string;
}

interface CtaLink {
  label: string;
  href: string;
}

interface StatItem {
  value: string;
  label: string;
}

export default function SubpageHero({
  data,
}: {
  data: Record<string, unknown>;
}) {
  const eyebrow = (data.eyebrow as string) || "";
  const headline = (data.headline as string) || "Page Title";
  const subheadline = (data.subheadline as string) || "";
  const breadcrumbs = (data.breadcrumbs as Crumb[]) || [];
  const primaryCta = data.primary_cta as CtaLink | undefined;
  const secondaryCta = data.secondary_cta as CtaLink | undefined;
  const stats = (data.stats as StatItem[]) || [];
  const imageUrl = (data.image_url as string) || "";
  const imageAlt = (data.image_alt as string) || headline;
  const imageVariant = (data.image_variant as string) || "illustration";
  const imageLabel = (data.image_label as string) || "";

  const isIntegrationLogo =
    imageVariant === "integration_logo" && Boolean(imageUrl || imageLabel);
  const isSplitHero = Boolean(imageUrl) && !isIntegrationLogo;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-glow/70 via-canvas to-canvas pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[780px] rounded-full bg-sky-glow/80 blur-3xl"
      />

      <div
        className={`relative mx-auto px-4 sm:px-6 ${
          isSplitHero ? "max-w-6xl" : "max-w-5xl text-center"
        }`}
      >
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className={`mb-6 inline-flex flex-wrap items-center gap-1.5 text-xs text-muted ${
              isSplitHero ? "justify-start" : "justify-center"
            }`}
          >
            {breadcrumbs.map((crumb, idx) => (
              <span
                key={`${crumb.label}-${idx}`}
                className="inline-flex items-center gap-1.5"
              >
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-60" />}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-ink transition">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-ink font-medium">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {isSplitHero ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <ScrollReveal direction="up" className="lg:col-span-6 space-y-5">
              {eyebrow && (
                <div className="text-xs font-bold uppercase tracking-[0.08em] text-brand">
                  {eyebrow}
                </div>
              )}
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.4rem] text-ink leading-[1.08] tracking-[-0.02em]">
                {headline}
              </h1>
              {subheadline && (
                <p className="max-w-xl text-base sm:text-lg text-muted leading-relaxed">
                  {subheadline}
                </p>
              )}
              {(primaryCta || secondaryCta) && (
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  {primaryCta && (
                    <Link
                      href={primaryCta.href}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-dark-pill text-white text-sm font-semibold hover:opacity-90 transition"
                    >
                      {primaryCta.label}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                  {secondaryCta && (
                    <Link
                      href={secondaryCta.href}
                      className="inline-flex items-center px-6 py-3 rounded-full bg-white text-ink border border-black/10 text-sm font-semibold hover:bg-surface transition"
                    >
                      {secondaryCta.label}
                    </Link>
                  )}
                </div>
              )}
            </ScrollReveal>

            <ScrollReveal
              direction="left"
              delay={0.08}
              scale={0.97}
              className="lg:col-span-6"
            >
              <div className="rounded-3xl bg-white border border-black/5 shadow-lg p-3 sm:p-4">
                <img
                  src={imageUrl}
                  alt={imageAlt}
                  className="w-full h-auto max-h-[380px] object-contain rounded-2xl mx-auto"
                />
              </div>
            </ScrollReveal>
          </div>
        ) : (
          <ScrollReveal direction="up" className="space-y-5">
            {isIntegrationLogo && (
              <div className="mb-2 inline-flex items-center justify-center gap-3.5">
                <div className="h-14 w-14 rounded-2xl bg-white border border-black/8 shadow-sm p-2.5 flex items-center justify-center">
                  <img
                    src="/images/qklly-icon.png"
                    alt="Qklly Connect"
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="h-8 w-8 rounded-full bg-white/90 border border-black/5 text-muted flex items-center justify-center shadow-xs">
                  <ArrowLeftRight className="w-4 h-4" />
                </span>
                <div className="h-14 w-14 rounded-2xl bg-white border border-black/8 shadow-sm p-2.5 flex items-center justify-center">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={imageAlt}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <span className="text-xl font-bold text-dark-pill">
                      {imageLabel}
                    </span>
                  )}
                </div>
              </div>
            )}

            {eyebrow && (
              <div className="text-xs font-bold uppercase tracking-[0.08em] text-brand">
                {eyebrow}
              </div>
            )}
            <h1 className="font-editorial text-4xl sm:text-6xl text-ink leading-[1.08] tracking-[-0.02em]">
              {headline}
            </h1>
            {subheadline && (
              <p className="max-w-2xl mx-auto text-base sm:text-lg text-muted leading-relaxed">
                {subheadline}
              </p>
            )}

            {(primaryCta || secondaryCta) && (
              <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                {primaryCta && (
                  <Link
                    href={primaryCta.href}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-dark-pill text-white text-sm font-semibold hover:opacity-90 transition"
                  >
                    {primaryCta.label}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
                {secondaryCta && (
                  <Link
                    href={secondaryCta.href}
                    className="inline-flex items-center px-6 py-3 rounded-full bg-white text-ink border border-black/10 text-sm font-semibold hover:bg-surface transition"
                  >
                    {secondaryCta.label}
                  </Link>
                )}
              </div>
            )}
          </ScrollReveal>
        )}

        {stats.length > 0 && (
          <div className="pt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto text-center">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white/85 backdrop-blur border border-black/5 px-4 py-4 shadow-sm"
              >
                <div className="font-mono text-2xl font-bold text-ink">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
