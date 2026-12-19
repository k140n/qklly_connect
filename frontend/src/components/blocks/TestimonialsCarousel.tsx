"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MOTION_EASE, ScrollReveal } from "@/components/ui/MotionPrimitives";

interface ReviewItem {
  author: string;
  role: string;
  rating: string;
  quote: string;
}

export default function TestimonialsCarousel({
  data,
}: {
  data: Record<string, unknown>;
}) {
  const [offset, setOffset] = useState(0);
  const [direction, setDirection] = useState(1);
  const prefersReduced = useReducedMotion();
  const eyebrow = (data.eyebrow as string) || "CLIENTS' REVIEWS";
  const heading = (data.heading as string) || "What our clients say";
  const rating = (data.rating as string) || "4.9";
  const label =
    (data.review_count_label as string) ||
    "Meta Official Partner & G2 High Performer";
  const cta = (data.cta as { label: string; href: string }) || {
    label: "Book a Demo",
    href: "https://wa.me/917994177751",
  };
  const reviews = (data.reviews as ReviewItem[]) || [];

  const rotated =
    reviews.length > 0
      ? reviews.map((_, i) => reviews[(i + offset) % reviews.length])
      : [];

  const handlePrev = () => {
    setDirection(-1);
    setOffset((o) => (o - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setDirection(1);
    setOffset((o) => (o + 1) % reviews.length);
  };

  return (
    <section
      id="reviews-1"
      className="py-20 bg-gradient-to-b from-[#BEE3F3] to-[#EAF6FB] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <ScrollReveal className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.08em] text-brand mb-2">
              {eyebrow}
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl text-ink">
              {heading}
            </h2>
          </div>

          {reviews.length > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous review"
                onClick={handlePrev}
                className="h-10 w-10 rounded-full bg-white border border-black/10 flex items-center justify-center hover:bg-surface active:scale-95 transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next review"
                onClick={handleNext}
                className="h-10 w-10 rounded-full bg-white border border-black/10 flex items-center justify-center hover:bg-surface active:scale-95 transition cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {/* Summary Card */}
          <ScrollReveal
            delay={0.05}
            className="rounded-3xl p-6 bg-white/60 backdrop-blur-sm border border-white flex flex-col justify-between gap-6"
          >
            <div>
              <div className="text-3xl font-bold text-ink">{rating} / 5</div>
              <div className="flex items-center gap-1 text-brand mt-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="mt-3 text-xs text-ink/75 font-medium">{label}</p>
            </div>
            <Link
              href={cta.href}
              className="inline-flex justify-center px-5 py-2.5 rounded-full bg-dark-pill text-white text-xs font-semibold hover:opacity-90 transition"
            >
              {cta.label}
            </Link>
          </ScrollReveal>

          {/* Animated Review Cards */}
          {rotated.slice(0, 3).map((r, slotIdx) => (
            <div key={slotIdx} className="relative flex">
              {prefersReduced ? (
                <div className="w-full rounded-3xl p-6 bg-[#F7F6F5] border border-black/5 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-1 text-brand text-xs font-bold">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                      <span className="ml-1 text-ink">{r.rating}</span>
                    </div>
                    <p className="text-sm text-ink leading-relaxed">
                      &ldquo;{r.quote}&rdquo;
                    </p>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-ink">{r.author}</div>
                    <div className="text-xs text-muted">{r.role}</div>
                  </div>
                </div>
              ) : (
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={r.author}
                    initial={{ opacity: 0, x: direction * 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -20 }}
                    transition={{
                      duration: 0.28,
                      delay: slotIdx * 0.04,
                      ease: MOTION_EASE,
                    }}
                    whileHover={{ y: -4, transition: { duration: 0.18 } }}
                    className="w-full rounded-3xl p-6 bg-[#F7F6F5] border border-black/5 hover:shadow-md transition-shadow flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-1 text-brand text-xs font-bold">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                        <span className="ml-1 text-ink">{r.rating}</span>
                      </div>
                      <p className="text-sm text-ink leading-relaxed">
                        &ldquo;{r.quote}&rdquo;
                      </p>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-ink">{r.author}</div>
                      <div className="text-xs text-muted">{r.role}</div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
