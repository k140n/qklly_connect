import type { ReactNode } from "react";
import Link from "next/link";
import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

function ToolIcon({ tool }: { tool: string }): ReactNode {
  switch (tool) {
    case "WhatsApp":
      return (
        <span className="h-8 w-8 rounded-xl bg-[#25D366] flex items-center justify-center shrink-0 shadow-xs">
          <svg viewBox="0 0 32 32" className="w-[62%] h-[62%] fill-white" aria-hidden>
            <path d="M16.01 4C9.38 4 4 9.37 4 15.99c0 2.12.55 4.19 1.6 6.02L4 28l6.17-1.61A11.96 11.96 0 0 0 16.01 28C22.63 28 28 22.62 28 16S22.63 4 16.01 4Zm0 21.82c-1.85 0-3.66-.5-5.24-1.44l-.38-.22-3.66.96.98-3.57-.25-.37a9.77 9.77 0 0 1-1.51-5.19c0-5.41 4.41-9.81 9.83-9.81 5.42 0 9.82 4.4 9.82 9.81s-4.4 9.83-9.59 9.83Zm5.38-7.35c-.29-.15-1.74-.86-2.01-.96-.27-.1-.47-.15-.66.15-.2.29-.76.96-.93 1.15-.17.2-.34.22-.64.07-.29-.15-1.24-.46-2.36-1.46-.87-.78-1.46-1.74-1.63-2.03-.17-.3-.02-.46.13-.6.13-.13.29-.35.44-.52.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.52-.07-.15-.66-1.6-.91-2.19-.24-.58-.48-.5-.66-.51h-.56c-.2 0-.52.07-.79.37-.27.29-1.03 1.01-1.03 2.46 0 1.45 1.06 2.85 1.2 3.05.15.2 2.08 3.17 5.03 4.45.7.3 1.25.49 1.68.62.71.23 1.35.19 1.86.12.57-.09 1.74-.71 1.98-1.4.25-.69.25-1.28.17-1.4-.07-.12-.27-.2-.56-.35Z" />
          </svg>
        </span>
      );

    case "Instagram":
      return (
        <span
          className="h-8 w-8 rounded-xl flex items-center justify-center shrink-0 shadow-xs"
          style={{
            background:
              "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
          }}
        >
          <svg viewBox="0 0 32 32" className="w-[62%] h-[62%]" fill="none" aria-hidden>
            <rect
              x="5.5"
              y="5.5"
              width="21"
              height="21"
              rx="6"
              stroke="white"
              strokeWidth="2.6"
            />
            <circle cx="16" cy="16" r="5" stroke="white" strokeWidth="2.6" />
            <circle cx="22.4" cy="9.6" r="1.5" fill="white" />
          </svg>
        </span>
      );

    case "Shopify":
      return (
        <span className="h-8 w-8 rounded-xl bg-[#95BF47] flex items-center justify-center shrink-0 shadow-xs">
          <svg viewBox="0 0 32 32" className="w-[64%] h-[64%]" aria-hidden>
            <path
              d="M12.8 9.2c0-2 1.4-3.4 3.2-3.4s3.2 1.4 3.2 3.4"
              fill="none"
              stroke="white"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M8.5 10.2h15l1.6 15.2a1.6 1.6 0 0 1-1.6 1.8H8.5a1.6 1.6 0 0 1-1.6-1.8l1.6-15.2Z"
              fill="white"
              fillOpacity="0.96"
            />
            <path
              d="M18.8 15.6c-.5-.6-1.3-.9-2.2-.9-1.1 0-1.9.5-1.9 1.3 0 .8.6 1.1 1.7 1.4 1.6.4 2.8 1 2.8 2.6 0 1.8-1.4 2.8-3.4 2.8-1.4 0-2.5-.5-3.2-1.3l1.1-1.5c.6.6 1.3 1 2.2 1 .9 0 1.5-.4 1.5-1 0-.7-.6-1-1.6-1.3-1.6-.4-2.9-1-2.9-2.7 0-1.6 1.3-2.9 3.5-2.9 1.2 0 2.2.4 2.9 1l-.5 1.5Z"
              fill="#5E8E3E"
            />
          </svg>
        </span>
      );

    case "WooCommerce":
      return (
        <span className="h-8 w-8 rounded-xl bg-[#7F54B3] flex items-center justify-center shrink-0 shadow-xs">
          <svg viewBox="0 0 32 32" className="w-[74%] h-[74%]" aria-hidden>
            <path
              d="M6.5 8.5h19a2.5 2.5 0 0 1 2.5 2.5v8.5a2.5 2.5 0 0 1-2.5 2.5H19l-3 4-1.8-4H6.5A2.5 2.5 0 0 1 4 19.5V11a2.5 2.5 0 0 1 2.5-2.5Z"
              fill="white"
              fillOpacity="0.96"
            />
            <text
              x="16"
              y="17.8"
              textAnchor="middle"
              fill="#7F54B3"
              fontSize="7.4"
              fontWeight="900"
              fontFamily="system-ui, sans-serif"
              letterSpacing="-0.4"
            >
              WOO
            </text>
          </svg>
        </span>
      );

    case "Zoho":
      return (
        <span className="h-8 w-8 rounded-xl bg-white ring-1 ring-black/10 flex items-center justify-center shrink-0 shadow-xs">
          <svg viewBox="0 0 36 36" className="w-[78%] h-[78%]" aria-hidden>
            <g transform="rotate(-8 11 11)">
              <rect x="4" y="4" width="12.5" height="12.5" rx="3" fill="#E42527" />
              <text
                x="10.25"
                y="13.5"
                textAnchor="middle"
                fill="white"
                fontSize="8.8"
                fontWeight="800"
                fontFamily="system-ui, sans-serif"
              >
                Z
              </text>
            </g>
            <g transform="rotate(6 25 11)">
              <rect x="19" y="4.5" width="12.5" height="12.5" rx="3" fill="#226DB4" />
              <text
                x="25.25"
                y="14"
                textAnchor="middle"
                fill="white"
                fontSize="8.8"
                fontWeight="800"
                fontFamily="system-ui, sans-serif"
              >
                O
              </text>
            </g>
            <g transform="rotate(5 11 25)">
              <rect x="4.5" y="19" width="12.5" height="12.5" rx="3" fill="#089949" />
              <text
                x="10.75"
                y="28.5"
                textAnchor="middle"
                fill="white"
                fontSize="8.8"
                fontWeight="800"
                fontFamily="system-ui, sans-serif"
              >
                H
              </text>
            </g>
            <g transform="rotate(-6 25 25)">
              <rect x="19.5" y="19" width="12.5" height="12.5" rx="3" fill="#F9B21D" />
              <text
                x="25.75"
                y="28.5"
                textAnchor="middle"
                fill="white"
                fontSize="8.8"
                fontWeight="800"
                fontFamily="system-ui, sans-serif"
              >
                O
              </text>
            </g>
          </svg>
        </span>
      );

    case "Shiprocket":
      return (
        <span className="h-8 w-8 rounded-xl bg-[#6C47FF] flex items-center justify-center shrink-0 shadow-xs">
          <svg viewBox="0 0 32 32" className="w-[62%] h-[62%]" fill="none" aria-hidden>
            <path
              d="M23.5 8.5c-5.2-.3-9.6 1.5-12.6 5.2l-3.9 1.6 3.2 3.2 1.6 3.2 1.6-3.9c3.7-3 5.5-7.4 5.2-12.6Z"
              fill="white"
              fillOpacity="0.96"
            />
            <path
              d="M23.5 8.5c-5.2-.3-9.6 1.5-12.6 5.2l-3.4.8 3.2 3.2 3.2 3.2.8-3.4c3.7-3 5.5-7.4 5.2-12.6Z"
              fill="white"
            />
            <circle cx="17.8" cy="14.2" r="2" fill="#6C47FF" />
            <path
              d="M9.6 20.6c-1.8.6-2.9 1.8-3.1 4.9 3.1-.2 4.3-1.3 4.9-3.1"
              fill="#C4B5FD"
            />
          </svg>
        </span>
      );

    case "Google Sheets":
      return (
        <span className="h-8 w-8 rounded-xl bg-[#0F9D58] flex items-center justify-center shrink-0 shadow-xs">
          <svg viewBox="0 0 32 32" className="w-[62%] h-[62%]" aria-hidden>
            <path
              d="M9.5 4.5h9.2L24.5 10v15.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-19a2 2 0 0 1 2-2Z"
              fill="white"
              fillOpacity="0.96"
            />
            <path d="M18.7 4.5V10h5.8" fill="#B7E1CD" />
            <rect x="10.5" y="13.5" width="11" height="8.5" rx="1" stroke="#0F9D58" strokeWidth="1.5" fill="none" />
            <line x1="10.5" y1="17.2" x2="21.5" y2="17.2" stroke="#0F9D58" strokeWidth="1.5" />
            <line x1="15.2" y1="13.5" x2="15.2" y2="22" stroke="#0F9D58" strokeWidth="1.5" />
          </svg>
        </span>
      );

    case "n8n":
      return (
        <span className="h-8 w-8 rounded-xl bg-[#EA4B71] flex items-center justify-center shrink-0 shadow-xs">
          <svg viewBox="0 0 32 32" className="w-[70%] h-[70%]" fill="none" aria-hidden>
            <path
              d="M8.5 16h5.5m4.5 0c1.4 0 1.8-4 3.5-4h1.5m-5 4c1.4 0 1.8 4 3.5 4h1.5"
              stroke="white"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <circle cx="6.5" cy="16" r="2.4" fill="white" />
            <circle cx="16.2" cy="16" r="2.6" stroke="white" strokeWidth="2" fill="#EA4B71" />
            <circle cx="25.2" cy="12" r="2.3" fill="white" />
            <circle cx="25.2" cy="20" r="2.3" fill="white" />
          </svg>
        </span>
      );

    default:
      return (
        <span className="h-8 w-8 rounded-xl bg-dark-pill text-white flex items-center justify-center text-xs font-bold shrink-0">
          {tool.slice(0, 2).toUpperCase()}
        </span>
      );
  }
}

type ToolItem = string | { name: string; href?: string };

export default function IntegrationsStrip({
  data,
}: {
  data: Record<string, unknown>;
}) {
  const eyebrow = (data.eyebrow as string) || "INTEGRATIONS";
  const heading =
    (data.heading as string) || "Works with the tools you already use";
  const description = (data.description as string) || "";
  const variant = (data.variant as string) || "wrap";
  const tools = (data.tools as ToolItem[]) || [];
  const cta = (data.cta as { label: string; href: string }) || {
    label: "View all integrations",
    href: "/products",
  };

  return (
    <section className="relative py-20 overflow-hidden">
      <div aria-hidden className="absolute inset-0 sky-ambient-glow pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <ScrollReveal>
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
        </ScrollReveal>

        {variant === "marquee" && tools.length > 0 ? (
          <div
            className="mt-10 overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
              WebkitMaskImage:
                "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
            }}
          >
            <div className="flex gap-4 w-max animate-logo-marquee py-1">
              <div className="flex gap-4 shrink-0">
                {tools.map((tool) => {
                  const name = typeof tool === "string" ? tool : tool.name;
                  const href = typeof tool === "string" ? undefined : tool.href;
                  const content = (
                    <>
                      <ToolIcon tool={name} />
                      <span className="text-sm font-medium text-ink whitespace-nowrap">
                        {name}
                      </span>
                    </>
                  );
                  const cls =
                    "flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-white border border-black/10 shadow-sm hover:shadow-md hover:border-black/20 transition shrink-0";
                  return href ? (
                    <Link key={`p-${name}`} href={href} className={cls}>
                      {content}
                    </Link>
                  ) : (
                    <div key={`p-${name}`} className={cls}>
                      {content}
                    </div>
                  );
                })}
              </div>
              <div className="flex gap-4 shrink-0" aria-hidden="true">
                {tools.map((tool) => {
                  const name = typeof tool === "string" ? tool : tool.name;
                  const href = typeof tool === "string" ? undefined : tool.href;
                  const content = (
                    <>
                      <ToolIcon tool={name} />
                      <span className="text-sm font-medium text-ink whitespace-nowrap">
                        {name}
                      </span>
                    </>
                  );
                  const cls =
                    "flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-white border border-black/10 shadow-sm hover:shadow-md hover:border-black/20 transition shrink-0";
                  return href ? (
                    <Link key={`d-${name}`} href={href} tabIndex={-1} className={cls}>
                      {content}
                    </Link>
                  ) : (
                    <div key={`d-${name}`} className={cls}>
                      {content}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <StaggerGroup
            stagger={0.055}
            className="mt-10 flex flex-wrap items-center justify-center gap-3.5"
          >
            {tools.map((tool) => {
              const name = typeof tool === "string" ? tool : tool.name;
              const href = typeof tool === "string" ? undefined : tool.href;
              const content = (
                <>
                  <ToolIcon tool={name} />
                  <span className="text-sm font-medium text-ink">{name}</span>
                </>
              );
              return (
                <StaggerItem
                  key={name}
                  hoverY={-4}
                  hoverScale={1.03}
                  className="rounded-2xl bg-white border border-black/10 shadow-sm hover:shadow-md transition-shadow"
                >
                  {href ? (
                    <Link href={href} className="flex items-center gap-2.5 px-4 py-3">
                      {content}
                    </Link>
                  ) : (
                    <div className="flex items-center gap-2.5 px-4 py-3">
                      {content}
                    </div>
                  )}
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        )}

        <ScrollReveal delay={0.12} className="mt-8">
          <Link
            href={cta.href}
            className="inline-flex items-center px-5 py-2.5 rounded-full border border-black/15 bg-white text-sm font-medium text-ink hover:bg-surface transition"
          >
            {cta.label}
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
