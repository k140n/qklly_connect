export default function LogoStrip({
  data,
}: {
  data: Record<string, unknown>;
}) {
  const title =
    (data.title as string) ||
    "Works with the tools you already run your business on";
  const logos = (data.logos as string[]) || [];

  return (
    <section className="py-10 bg-canvas border-b border-black/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-xs font-medium uppercase tracking-wider text-muted mb-6">
          {title}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {logos.map((logo) => (
            <span
              key={logo}
              className="text-base sm:text-lg font-semibold tracking-tight text-ink/45 hover:text-ink/80 transition"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

