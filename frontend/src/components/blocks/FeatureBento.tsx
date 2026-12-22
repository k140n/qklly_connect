import { Check, MessageSquare, PhoneCall, Send, ShoppingBag, Users } from "lucide-react";
import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

export default function FeatureBento({
  data,
}: {
  data: Record<string, unknown>;
}) {
  const eyebrow = (data.eyebrow as string) || "OUR FEATURES";
  const heading =
    (data.heading as string) || "Everything you need, on one WhatsApp number";
  const features =
    (data.features as {
      key?: string;
      title: string;
      description: string;
      bullets?: string[];
    }[]) || [];

  const first = features[0];
  const rest = features.slice(1);

  return (
    <section className="py-20 bg-canvas">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-bold uppercase tracking-[0.08em] text-brand mb-3">
            {eyebrow}
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl text-ink">
            {heading}
          </h2>
        </ScrollReveal>

        <StaggerGroup stagger={0.07} className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Top-Left Wide Card: AI Customer Support */}
          {first && (
            <StaggerItem
              hoverY={-4}
              className="md:col-span-7 bg-surface rounded-3xl p-6 sm:p-8 border border-black/5 hover:shadow-md transition-shadow grid grid-cols-1 sm:grid-cols-2 gap-6 items-center"
            >
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-ink">
                  {first.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {first.description}
                </p>
                {first.bullets && (
                  <ul className="space-y-2 text-xs text-ink">
                    {first.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-brand" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="bg-white rounded-2xl p-4 border border-black/5 shadow-sm space-y-3">
                <div className="text-xs font-semibold">AI Assistant</div>
                <div className="text-xs bg-surface rounded-xl p-2.5 text-muted">
                  How do I connect my WhatsApp Business number?
                </div>
                <div className="text-xs bg-bubble rounded-xl p-2.5 text-ink">
                  Qklly verifies your Meta Business Manager & activates your official API number for you.
                </div>
                <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-surface text-[11px] text-muted">
                  <span>Ask anything...</span>
                  <span className="h-5 w-5 rounded bg-brand text-white flex items-center justify-center">
                    <Send className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </StaggerItem>
          )}

          {/* Remaining Bento Cards */}
          {rest.map((feat, idx) => {
            const isDark = idx === 0;
            const spanClass =
              idx === 0
                ? "md:col-span-5"
                : idx === 1
                  ? "md:col-span-5"
                  : idx === 2
                    ? "md:col-span-4"
                    : "md:col-span-3";

            const icons = [MessageSquare, Users, PhoneCall, ShoppingBag];
            const Icon = icons[idx % icons.length];

            return (
              <StaggerItem
                key={feat.title}
                hoverY={-4}
                className={`${spanClass} rounded-3xl p-6 border hover:shadow-md transition-shadow flex flex-col justify-between gap-6 ${isDark
                    ? "bg-dark-cta text-white border-white/10"
                    : "bg-surface text-ink border-black/5"
                  }`}
              >
                <div
                  className={`h-10 w-10 rounded-xl flex items-center justify-center ${isDark ? "bg-white/10 text-white" : "bg-white text-dark-pill border border-black/5"
                    }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{feat.title}</h3>
                  <p
                    className={`mt-1.5 text-sm leading-relaxed ${isDark ? "text-white/75" : "text-muted"
                      }`}
                  >
                    {feat.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}

