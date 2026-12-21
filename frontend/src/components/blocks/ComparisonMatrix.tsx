import { Check, Minus } from "lucide-react";
import { ScrollReveal } from "@/components/ui/MotionPrimitives";

type CellValue = string | boolean;

interface MatrixRow {
  label: string;
  values: CellValue[];
  is_group?: boolean;
}

function renderCell(val: CellValue) {
  if (val === true) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-whatsapp/15 text-whatsapp">
        <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
      </span>
    );
  }
  if (val === false) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-black/5 text-muted/60">
        <Minus className="w-3.5 h-3.5" />
      </span>
    );
  }
  return <span className="text-sm text-ink font-medium">{val}</span>;
}

export default function ComparisonMatrix({
  data,
}: {
  data: Record<string, unknown>;
}) {
  const eyebrow = (data.eyebrow as string) || "";
  const heading = (data.heading as string) || "Compare side by side";
  const description = (data.description as string) || "";
  const columns = (data.columns as string[]) || [];
  const highlightColumn =
    typeof data.highlight_column === "number" ? data.highlight_column : -1;
  const rows = (data.rows as MatrixRow[]) || [];

  return (
    <section className="py-16 sm:py-20 bg-surface">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <ScrollReveal className="max-w-2xl mx-auto text-center space-y-3">
          {eyebrow && (
            <div className="text-xs font-bold uppercase tracking-[0.08em] text-brand">
              {eyebrow}
            </div>
          )}
          <h2 className="font-editorial text-3xl sm:text-5xl text-ink leading-tight">
            {heading}
          </h2>
          {description && (
            <p className="text-base text-muted leading-relaxed">{description}</p>
          )}
        </ScrollReveal>

        <div className="overflow-x-auto rounded-3xl bg-white border border-black/5 shadow-sm">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-black/5">
                <th className="py-4 px-6 text-xs font-bold uppercase tracking-[0.06em] text-muted">
                  Feature
                </th>
                {columns.map((col, idx) => (
                  <th
                    key={col}
                    className={`py-4 px-5 text-sm font-semibold text-center ${
                      idx === highlightColumn
                        ? "bg-sky-glow/60 text-dark-pill"
                        : "text-ink"
                    }`}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) =>
                row.is_group ? (
                  <tr key={row.label} className="bg-surface/70 border-y border-black/5">
                    <td
                      colSpan={columns.length + 1}
                      className="py-2.5 px-6 text-[11px] font-bold uppercase tracking-[0.08em] text-brand"
                    >
                      {row.label}
                    </td>
                  </tr>
                ) : (
                  <tr
                    key={row.label}
                    className="border-b border-black/5 last:border-b-0 hover:bg-surface/40 transition"
                  >
                    <td className="py-3.5 px-6 text-sm text-ink/90">
                      {row.label}
                    </td>
                    {columns.map((col, idx) => (
                      <td
                        key={`${row.label}-${col}`}
                        className={`py-3.5 px-5 text-center ${
                          idx === highlightColumn ? "bg-sky-glow/30" : ""
                        }`}
                      >
                        {renderCell(row.values?.[idx] ?? false)}
                      </td>
                    ))}
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

