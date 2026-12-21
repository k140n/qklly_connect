interface TextSection {
  id?: string;
  heading: string;
  body?: string;
  bullets?: string[];
}

export default function RichTextSection({
  data,
}: {
  data: Record<string, unknown>;
}) {
  const updatedAt = (data.updated_at as string) || "";
  const heading = (data.heading as string) || "";
  const body = (data.body as string) || "";
  const sections = (data.sections as TextSection[]) || [];

  return (
    <section className="py-16 bg-canvas">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-10">
        {updatedAt && (
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-surface text-xs font-medium text-muted border border-black/5">
            Last updated: {updatedAt}
          </div>
        )}

        {sections.length > 0 ? (
          sections.map((section) => (
            <article
              key={section.id || section.heading}
              id={section.id}
              className="space-y-3 scroll-mt-28"
            >
              <h2 className="font-editorial text-3xl text-ink leading-snug">
                {section.heading}
              </h2>
              {section.body && (
                <div className="text-base text-muted leading-relaxed whitespace-pre-line">
                  {section.body}
                </div>
              )}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-1.5 text-base text-muted leading-relaxed">
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </article>
          ))
        ) : (
          <div className="space-y-4">
            {heading && (
              <h2 className="font-editorial text-4xl text-ink">{heading}</h2>
            )}
            <div className="text-base text-muted leading-relaxed whitespace-pre-line">
              {body}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

