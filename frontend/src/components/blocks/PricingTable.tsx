"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";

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
  const eyebrow = (data.eyebrow as string) || "PRICING";
  const heading = (data.heading as string) || "Discover our best plans";
  const plans = (data.plans as PlanItem[]) || [];

  return (
    <section className="py-20 bg-canvas">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="text-xs font-bold uppercase tracking-[0.08em] text-brand mb-3">
            {eyebrow}
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl text-ink">
            {heading}
          </h2>
        </div>

        {/* Segmented Billing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1 rounded-full bg-surface border border-black/5">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                !annual
                  ? "bg-dark-pill text-white shadow-sm"
                  : "text-muted hover:text-ink"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                annual
                  ? "bg-dark-pill text-white shadow-sm"
                  : "text-muted hover:text-ink"
              }`}
            >
              Annually (2 months free)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan) => {
            const price =
              annual && plan.annual_price
                ? plan.annual_price
                : plan.monthly_price;

            return (
              <div
                key={plan.name}
                className={`relative rounded-3xl p-7 flex flex-col justify-between transition ${
                  plan.highlighted
                    ? "bg-gradient-to-b from-[#AEE2F8] to-[#FFFFFF] border border-dark-pill shadow-xl"
                    : "bg-surface border border-black/5"
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-dark-pill text-white text-[11px] font-semibold">
                    {plan.badge}
                  </span>
                )}

                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-muted">
                    {plan.name}
                  </div>
                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span className="text-4xl font-bold tracking-tight text-ink">
                      {price}
                    </span>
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
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

