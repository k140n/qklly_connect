"use client";

import Link from "next/link";
import { useRef } from "react";
import { CheckCircle2 } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  MOTION_EASE,
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
  VIEWPORT_CONFIG,
} from "@/components/ui/MotionPrimitives";

export default function WorkflowSteps({
  data,
}: {
  data: Record<string, unknown>;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 82%", "center 48%"],
  });
  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const eyebrow = (data.eyebrow as string) || "HOW IT WORKS";
  const heading = (data.heading as string) || "Onboarding, zero guesswork";
  const steps =
    (data.steps as {
      step: string;
      title: string;
      description: string;
      image_url?: string;
      image_alt?: string;
    }[]) || [];
  const cta = (data.cta as { label: string; href: string }) || {
    label: "Get Started",
    href: "https://connect.qklly.ai/register",
  };

  return (
    <section ref={sectionRef} className="relative py-20 overflow-hidden">
      <div aria-hidden className="absolute inset-0 sky-ambient-glow pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-bold uppercase tracking-[0.08em] text-brand mb-3">
            {eyebrow}
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl text-ink">
            {heading}
          </h2>
        </ScrollReveal>

        <div className="relative">
          {/* Scroll-drawn desktop connector line behind step cards */}
          <div
            aria-hidden
            className="hidden lg:block absolute left-10 right-10 top-[76px] h-[2px] rounded-full bg-black/8 overflow-hidden pointer-events-none"
          >
            {prefersReduced ? (
              <div className="h-full w-full bg-brand/60" />
            ) : (
              <motion.div
                style={{ scaleX: lineScaleX, transformOrigin: "left center" }}
                className="h-full w-full bg-gradient-to-r from-dark-pill via-brand to-whatsapp"
              />
            )}
          </div>

          <StaggerGroup
            stagger={0.1}
            className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {steps.map((s, idx) => (
              <StaggerItem
                key={s.title}
                hoverY={-4}
                className="bg-surface rounded-3xl p-5 border border-black/5 hover:shadow-md transition-shadow flex flex-col justify-between gap-5"
              >
                {s.image_url ? (
                  <div className="h-32 rounded-2xl bg-white p-2 flex flex-col gap-1 overflow-hidden">
                    <span className="text-[10px] font-mono font-semibold text-muted px-1">
                      STEP {s.step || `0${idx + 1}`}
                    </span>
                    <img
                      src={s.image_url}
                      alt={s.image_alt || s.title}
                      loading="lazy"
                      className="w-full h-full object-contain min-h-0"
                    />
                  </div>
                ) : (
                <div className="h-28 rounded-2xl bg-white border border-black/5 p-3.5 flex flex-col justify-between">
                  <span className="text-[11px] font-mono font-semibold text-muted">
                    STEP {s.step || `0${idx + 1}`}
                  </span>
                  {idx === 3 ? (
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium">WABA Live</span>
                      {prefersReduced ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-whatsapp text-white font-semibold text-[11px]">
                          <CheckCircle2 className="w-3 h-3" /> Approved
                        </span>
                      ) : (
                        <motion.span
                          initial={{ scale: 0.75, opacity: 0 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          viewport={VIEWPORT_CONFIG}
                          transition={{
                            type: "spring",
                            stiffness: 280,
                            damping: 18,
                            delay: 0.35,
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-whatsapp text-white font-semibold text-[11px]"
                        >
                          <CheckCircle2 className="w-3 h-3" /> Approved
                        </motion.span>
                      )}
                    </div>
                  ) : (
                    <div className="h-2 rounded-full bg-surface overflow-hidden">
                      {prefersReduced ? (
                        <div
                          className="h-full bg-dark-pill rounded-full"
                          style={{ width: `${(idx + 1) * 28}%` }}
                        />
                      ) : (
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${(idx + 1) * 28}%` }}
                          viewport={VIEWPORT_CONFIG}
                          transition={{
                            duration: 0.65,
                            delay: 0.15 + idx * 0.12,
                            ease: MOTION_EASE,
                          }}
                          className="h-full bg-dark-pill rounded-full"
                        />
                      )}
                    </div>
                  )}
                </div>
                )}

                <div>
                  <h3 className="text-base font-semibold text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-xs text-muted leading-relaxed">
                    {s.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        <ScrollReveal delay={0.14} className="mt-10 text-center">
          <Link
            href={cta.href}
            className="inline-flex items-center px-6 py-3 rounded-full bg-dark-pill text-white text-sm font-semibold hover:opacity-90 transition"
          >
            {cta.label}
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
