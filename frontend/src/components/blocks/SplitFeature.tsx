import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

export default function SplitFeature({
  data,
}: {
  data: Record<string, unknown>;
}) {
  const eyebrow = (data.eyebrow as string) || "AI ANSWER-NODE";
  const heading =
    (data.heading as string) || "AI chatbot that sells while you sleep";
  const description = (data.description as string) || "";
  const bullets = (data.bullets as string[]) || [];
  const cta = (data.cta as { label: string; href: string }) || {
    label: "Try for free",
    href: "https://connect.qklly.ai/register",
  };
  const secondaryCta = data.secondary_cta as
    | { label: string; href: string }
    | undefined;
  const imageUrl = (data.image_url as string) || "";
  const imageAlt = (data.image_alt as string) || heading;

  return (
    <section className="py-20 bg-canvas">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <ScrollReveal direction="right" className="lg:col-span-6 space-y-6">
          <div className="text-xs font-bold uppercase tracking-[0.08em] text-brand">
            {eyebrow}
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl text-ink leading-tight">
            {heading}
          </h2>
          {description && (
            <p className="text-base text-muted leading-relaxed">{description}</p>
          )}

          <StaggerGroup stagger={0.07} className="space-y-3">
            {bullets.map((b) => (
              <StaggerItem key={b} className="flex items-start gap-3 text-sm text-ink">
                <span className="mt-0.5 h-5 w-5 rounded-full bg-sky-glow text-dark-pill flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <span>{b}</span>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link
              href={cta.href}
              className="inline-flex items-center px-6 py-3 rounded-full bg-dark-pill text-white text-sm font-semibold hover:opacity-90 transition"
            >
              {cta.label}
            </Link>
            {secondaryCta?.label && secondaryCta?.href && (
              <Link
                href={secondaryCta.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-brand transition"
              >
                <span>{secondaryCta.label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </ScrollReveal>

        <ScrollReveal direction="left" delay={0.1} scale={0.97} className="lg:col-span-6">
          <div className="relative bg-surface rounded-3xl p-6 sm:p-8 border border-black/5">
            {imageUrl ? (
              <div className="bg-white rounded-2xl p-3 shadow-md border border-black/5 overflow-hidden">
                <img
                  src={imageUrl}
                  alt={imageAlt}
                  loading="lazy"
                  className="w-full h-auto max-h-[380px] object-contain rounded-xl mx-auto"
                />
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-5 shadow-md border border-black/5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="h-9 w-9 rounded-full bg-brand text-white flex items-center justify-center text-xs font-bold">
                      AI
                    </span>
                    <div>
                      <div className="text-sm font-semibold">AnswerNode Bot</div>
                      <div className="text-xs text-whatsapp">Online • 24/7</div>
                    </div>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-sky-glow font-medium">
                    WhatsApp Flow
                  </span>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="bg-surface rounded-xl p-3">
                    Customer: &ldquo;Send me your catalog for skincare kits.&rdquo;
                  </div>
                  <div className="bg-bubble rounded-xl p-3 space-y-1">
                    <div className="font-semibold flex items-center gap-1 text-brand">
                      <Sparkles className="w-3 h-3" /> Sent Interactive Catalog
                    </div>
                    <p className="text-ink/85">
                      3 matching kits shared with instant WhatsApp Pay checkout link.
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-black/5 text-xs text-muted">
                  <span>Voice Note • 0:31</span>
                  <span className="px-2.5 py-1 rounded-full bg-red-600 text-white font-medium">
                    Transcribed
                  </span>
                </div>
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

