import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

interface CardItem {
  badge?: string;
  title: string;
  description: string;
  href?: string;
  link_label?: string;
  image_url?: string;
  image_alt?: string;
}

interface CardGroup {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  items: CardItem[];
}

function CardBody({ item }: { item: CardItem }) {
  return (
    <>
      {item.image_url && (
        <div className="mb-4 overflow-hidden rounded-xl bg-white aspect-[16/10] flex items-center justify-center p-1">
          <img
            src={item.image_url}
            alt={item.image_alt || item.title}
            loading="lazy"
            className="w-full h-full object-contain"
          />
        </div>
      )}
      <div className="flex items-start justify-between gap-3">
        {item.badge ? (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-sky-glow text-dark-pill text-[11px] font-semibold">
            {item.badge}
          </span>
        ) : (
          <span />
        )}
        {item.href && (
          <span className="h-8 w-8 rounded-full bg-surface group-hover:bg-dark-pill group-hover:text-white flex items-center justify-center text-muted transition">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        )}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-ink leading-snug">
        {item.title}
      </h3>
      <p className="mt-2 text-sm text-muted leading-relaxed flex-1">
        {item.description}
      </p>
      {item.href && (
        <div className="mt-5 text-xs font-semibold text-brand group-hover:translate-x-0.5 transition-transform">
          {item.link_label || "Learn more"} →
        </div>
      )}
    </>
  );
}

function CardsRow({ items, columns }: { items: CardItem[]; columns: number }) {
  const gridClass =
    columns === 2
      ? "grid-cols-1 md:grid-cols-2"
      : columns === 4
        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <StaggerGroup stagger={0.06} className={`grid ${gridClass} gap-5`}>
      {items.map((item) => (
        <StaggerItem key={`${item.title}-${item.href ?? ""}`}>
          {item.href ? (
            <Link
              href={item.href}
              className="group h-full flex flex-col rounded-3xl bg-white p-6 border border-black/5 shadow-sm hover:shadow-md hover:border-black/10 transition"
            >
              <CardBody item={item} />
            </Link>
          ) : (
            <div className="h-full flex flex-col rounded-3xl bg-white p-6 border border-black/5 shadow-sm">
              <CardBody item={item} />
            </div>
          )}
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}

interface FooterLink {
  label: string;
  href: string;
  style?: "outline" | "fill" | "link";
}

export default function CardGrid({
  data,
}: {
  data: Record<string, unknown>;
}) {
  const eyebrow = (data.eyebrow as string) || "";
  const heading = (data.heading as string) || "";
  const description = (data.description as string) || "";
  const columns = Number(data.columns) || 3;
  const surface = (data.surface as string) === "surface" ? "bg-surface" : "bg-canvas";
  const groups = (data.groups as CardGroup[]) || [];
  const items = (data.items as CardItem[]) || [];
  const footerLinks = (data.footer_links as FooterLink[]) || [];

  return (
    <section className={`py-16 sm:py-20 ${surface}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
        {(eyebrow || heading || description) && (
          <ScrollReveal className="max-w-2xl mx-auto text-center space-y-3">
            {eyebrow && (
              <div className="text-xs font-bold uppercase tracking-[0.08em] text-brand">
                {eyebrow}
              </div>
            )}
            {heading && (
              <h2 className="font-editorial text-3xl sm:text-5xl text-ink leading-tight">
                {heading}
              </h2>
            )}
            {description && (
              <p className="text-base text-muted leading-relaxed">{description}</p>
            )}
          </ScrollReveal>
        )}

        {groups.length > 0 ? (
          <div className="space-y-16">
            {groups.map((group) => (
              <div key={group.id || group.title} id={group.id} className="space-y-6 scroll-mt-28">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-black/5 pb-4">
                  <div>
                    {group.eyebrow && (
                      <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-brand mb-1">
                        {group.eyebrow}
                      </div>
                    )}
                    <h3 className="font-editorial text-3xl text-ink">{group.title}</h3>
                  </div>
                  {group.description && (
                    <p className="text-sm text-muted max-w-md">{group.description}</p>
                  )}
                </div>
                <CardsRow items={group.items || []} columns={columns} />
              </div>
            ))}
          </div>
        ) : (
          <CardsRow items={items} columns={columns} />
        )}

        {footerLinks.length > 0 && (
          <ScrollReveal className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {footerLinks.map((link) => {
              const style = link.style || "outline";
              const className =
                style === "fill"
                  ? "inline-flex items-center px-6 py-2.5 rounded-full bg-dark-pill text-white text-sm font-semibold hover:opacity-90 transition"
                  : style === "link"
                    ? "inline-flex items-center px-3 py-2 text-sm font-semibold text-brand hover:underline transition"
                    : "inline-flex items-center px-5 py-2.5 rounded-full border border-black/15 bg-white text-sm font-medium text-ink hover:bg-surface transition";
              return (
                <Link key={`${link.href}-${link.label}`} href={link.href} className={className}>
                  {link.label}
                  {style === "link" ? " →" : ""}
                </Link>
              );
            })}
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}

