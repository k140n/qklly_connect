"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  MOTION_EASE,
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

interface PlanItem {
  name: string;
  badge?: string;
  monthly_price: string;
  annual_price?: string;
  period: string;
  description: string;
  cta_label: string;
  cta_href: string;
  highlighted?: boolean;
  features: string[];
}

export default function PricingTable({
  data,
}: {
  data: Record<string, unknown>;
}) {
  const [annual, setAnnual] = useState(false);
  const prefersReduced = useReducedMotion();
  const eyebrow = (data.eyebrow as string) || "PRICING";
  const heading = (data.heading as string) || "Discover our best plans";
  const plans = (data.plans as PlanItem[]) || [];

  return (
    <section className="py-20 bg-canvas">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-8">
          <div className="text-xs font-bold uppercase tracking-[0.08em] text-brand mb-3">
            {eyebrow}
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl text-ink">
            {heading}
          </h2>
        </ScrollReveal>

        {/* Segmented Billing Toggle with Sliding Active Pill */}
        <ScrollReveal delay={0.06} className="flex justify-center mb-12">
          <div className="inline-flex p-1 rounded-full bg-surface border border-black/5">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`relative px-5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                !annual ? "text-white" : "text-muted hover:text-ink"
              }`}
            >
              {!annual && (
                <motion.span
                  layoutId="pricing-billing-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-dark-pill shadow-sm"
                />
              )}
              <span className="relative z-10">Monthly</span>
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`relative px-5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                annual ? "text-white" : "text-muted hover:text-ink"
              }`}
            >
              {annual && (
                <motion.span
                  layoutId="pricing-billing-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-dark-pill shadow-sm"
                />
              )}
              <span className="relative z-10">Annually (2 months free)</span>
            </button>
          </div>
        </ScrollReveal>

        <StaggerGroup
          stagger={0.09}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
        >
          {plans.map((plan) => {
            const price =
              annual && plan.annual_price
                ? plan.annual_price
                : plan.monthly_price;

            return (
              <StaggerItem
                key={plan.name}
                hoverY={-4}
                className={`relative rounded-3xl p-7 flex flex-col justify-between transition-shadow ${
                  plan.highlighted
                    ? "bg-gradient-to-b from-[#AEE2F8] to-[#FFFFFF] border border-dark-pill shadow-xl"
                    : "bg-surface border border-black/5 hover:shadow-md"
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-dark-pill text-white text-[11px] font-semibold shadow-sm">
                    {plan.badge}
                  </span>
                )}

                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-muted">
                    {plan.name}
                  </div>
                  <div className="mt-3 flex items-baseline gap-1.5 min-h-[42px] overflow-hidden">
                    {prefersReduced ? (
                      <span className="text-4xl font-bold tracking-tight text-ink">
                        {price}
                      </span>
                    ) : (
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={price}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -12 }}
                          transition={{ duration: 0.22, ease: MOTION_EASE }}
                          className="text-4xl font-bold tracking-tight text-ink inline-block"
                        >
                          {price}
                        </motion.span>
                      </AnimatePresence>
                    )}
                    <span className="text-sm text-muted">{plan.period}</span>
                  </div>
                  <p className="mt-3 text-sm text-muted leading-relaxed">
                    {plan.description}
                  </p>

                  <Link
                    href={plan.cta_href}
                    className={`mt-6 block text-center px-5 py-3 rounded-full text-sm font-semibold transition ${
                      plan.highlighted
                        ? "bg-dark-pill text-white hover:opacity-90"
                        : "bg-white text-ink border border-black/15 hover:bg-black/5"
                    }`}
                  >
                    {plan.cta_label}
                  </Link>

                  <ul className="mt-7 space-y-3 border-t border-black/10 pt-6">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-ink"
                      >
                        <span
                          className={`mt-0.5 h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${
                            plan.highlighted
                              ? "bg-dark-pill text-white"
                              : "bg-white border border-black/10 text-ink"
                          }`}
                        >
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
