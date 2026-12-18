"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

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
  const heading = (data.heading as string) || "Questions? We have the answers.";
  const items = (data.items as FaqItem[]) || [];

  return (
    <section id="faq-1" className="relative py-20 overflow-hidden">
      <div aria-hidden className="absolute inset-0 sky-ambient-glow pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="font-editorial text-4xl sm:text-5xl text-center text-ink mb-10">
          {heading}
        </h2>

        <div className="space-y-3">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="bg-surface rounded-2xl border border-black/5 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-medium text-ink">
                    {item.question}
                  </span>
                  <span className="h-7 w-7 rounded-full bg-dark-pill text-white flex items-center justify-center shrink-0">
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-muted leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

