"use client";

import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  MOTION_EASE,
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

interface FaqItem {
  question: string;
  answer: string;
}

export default function FaqAccordion({
  data,
}: {
  data: Record<string, unknown>;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();
  const heading = (data.heading as string) || "Questions? We have the answers.";
  const items = (data.items as FaqItem[]) || [];
  const footerLink = data.footer_link as { label: string; href: string } | undefined;

  return (
    <section id="faq-1" className="relative py-20 overflow-hidden">
      <div aria-hidden className="absolute inset-0 sky-ambient-glow pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6">
        <ScrollReveal>
          <h2 className="font-editorial text-4xl sm:text-5xl text-center text-ink mb-10">
            {heading}
          </h2>
        </ScrollReveal>

        <StaggerGroup stagger={0.055} className="space-y-3">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <StaggerItem
                key={item.question}
                className="bg-surface rounded-2xl border border-black/5 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-medium text-ink">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 360, damping: 24 }
                    }
                    className="h-7 w-7 rounded-full bg-dark-pill text-white flex items-center justify-center shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </motion.span>
                </button>

                {prefersReduced ? (
                  isOpen && (
                    <div className="px-6 pb-5 text-sm text-muted leading-relaxed">
                      {item.answer}
                    </div>
                  )
                ) : (
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: MOTION_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 text-sm text-muted leading-relaxed">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {footerLink?.href && (
          <ScrollReveal delay={0.08} className="mt-8 text-center">
            <Link
              href={footerLink.href}
              className="inline-flex items-center text-sm font-semibold text-brand hover:underline transition"
            >
              {footerLink.label} →
            </Link>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
