import Link from "next/link";

const TOOL_COLORS: Record<string, string> = {
  WhatsApp: "bg-[#25D366] text-white",
  Instagram: "bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white",
  Shopify: "bg-[#95BF47] text-white",
  WooCommerce: "bg-[#7F54B3] text-white",
  Zoho: "bg-[#E42527] text-white",
  Shiprocket: "bg-[#6C47FF] text-white",
  "Google Sheets": "bg-[#0F9D58] text-white",
  n8n: "bg-[#EA4B71] text-white",
};

export default function IntegrationsStrip({
  data,
}: {
  data: Record<string, unknown>;
}) {
  const eyebrow = (data.eyebrow as string) || "INTEGRATIONS";
  const heading =
    (data.heading as string) || "Works with the tools you already use";
  const description = (data.description as string) || "";
  const tools = (data.tools as string[]) || [];
  const cta = (data.cta as { label: string; href: string }) || {
    label: "View all integrations",
    href: "/products",
  };

  return (
    <section className="relative py-20 overflow-hidden">
      <div aria-hidden className="absolute inset-0 sky-ambient-glow pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <div className="text-xs font-bold uppercase tracking-[0.08em] text-brand mb-3">
          {eyebrow}
        </div>
        <h2 className="font-editorial text-4xl sm:text-5xl text-ink">
          {heading}
        </h2>
        {description && (
          <p className="mt-3 text-base text-muted max-w-xl mx-auto">
            {description}
          </p>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
          {tools.map((tool) => (
            <div
              key={tool}
              className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-white border border-black/10 shadow-sm"
            >
              <span
                className={`h-8 w-8 rounded-xl flex items-center justify-center text-xs font-bold ${
                  TOOL_COLORS[tool] || "bg-dark-pill text-white"
                }`}
              >
                {tool.slice(0, 2).toUpperCase()}
              </span>
              <span className="text-sm font-medium text-ink">{tool}</span>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href={cta.href}
            className="inline-flex items-center px-5 py-2.5 rounded-full border border-black/15 bg-white text-sm font-medium text-ink hover:bg-surface transition"
          >
            {cta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}

