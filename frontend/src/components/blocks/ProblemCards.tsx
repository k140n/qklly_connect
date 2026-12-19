import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

export default function ProblemCards({
  data,
}: {
  data: Record<string, unknown>;
}) {
  const eyebrow = (data.eyebrow as string) || "THE PROBLEM";
  const heading =
    (data.heading as string) || "Every missed WhatsApp chat is lost revenue";
  const cards =
    (data.cards as { title: string; description: string; variant?: string }[]) ||
    [];

  return (
    <section className="relative py-20 overflow-hidden">
      <div aria-hidden className="absolute inset-0 sky-ambient-glow pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-bold uppercase tracking-[0.08em] text-brand mb-3">
            {eyebrow}
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl text-ink leading-tight">
            {heading}
          </h2>
        </ScrollReveal>

        <StaggerGroup stagger={0.09} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, idx) => (
            <StaggerItem
              key={card.title}
              hoverY={-4}
              className="bg-surface rounded-3xl p-6 border border-black/5 hover:border-brand/20 hover:shadow-md transition-shadow flex flex-col justify-between gap-6"
            >
              {/* Micro UI Visual */}
              <div className="h-40 rounded-2xl bg-white border border-black/5 p-4 flex flex-col justify-center">
                {idx === 0 && (
                  <div className="space-y-2 text-xs">
                    <div className="bg-surface rounded-xl px-3 py-2 w-4/5 text-muted">
                      Hi, is this available? Need pricing...
                    </div>
                    <div className="ml-auto bg-bubble rounded-xl px-3 py-2 w-3/4 text-ink">
                      Replied 4 hours later — lead already left.
                    </div>
                  </div>
                )}
                {idx === 1 && (
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between px-3 py-1.5 rounded-lg bg-surface text-muted">
                      <span>Manual Broadcasts</span>
                      <span>High Ban Risk</span>
                    </div>
                    <div className="flex justify-between px-3 py-1.5 rounded-lg bg-surface text-muted">
                      <span>Legacy Tools</span>
                      <span>₹7,999/mo</span>
                    </div>
                    <div className="flex justify-between px-3 py-2 rounded-lg bg-dark-pill text-white font-medium">
                      <span>Qklly Official API</span>
                      <span className="text-whatsapp">₹949/mo</span>
                    </div>
                  </div>
                )}
                {idx === 2 && (
                  <div className="flex flex-col items-center justify-center text-center gap-2">
                    <div className="h-12 w-12 rounded-2xl bg-sky-glow text-dark-pill flex items-center justify-center font-bold text-lg">
                      5×
                    </div>
                    <span className="text-xs text-muted">
                      Higher cost to re-acquire dropped leads
                    </span>
                  </div>
                )}
              </div>

              <div>
                <h3 className="text-lg font-semibold text-ink">{card.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {card.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

