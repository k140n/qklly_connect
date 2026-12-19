export default function LogoStrip({
  data,
}: {
  data: Record<string, unknown>;
}) {
  const title =
    (data.title as string) ||
    "Works with the tools you already run your business on";
  const logos = (data.logos as string[]) || [];

  // Duplicate list for seamless infinite marquee loop
  const trackLogos = logos.length > 0 ? [...logos, ...logos] : [];

  return (
    <section className="py-10 bg-canvas border-b border-black/5 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-xs font-medium uppercase tracking-wider text-muted mb-6">
          {title}
        </p>

        {logos.length > 0 && (
          <div className="relative overflow-hidden">
            {/* Soft edge fade masks */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-canvas to-transparent z-10"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-canvas to-transparent z-10"
            />

            <div className="flex w-max items-center gap-x-12 sm:gap-x-16 animate-logo-marquee motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:w-auto motion-reduce:gap-y-4">
              {trackLogos.map((logo, idx) => (
                <span
                  key={`${logo}-${idx}`}
                  aria-hidden={idx >= logos.length}
                  className="text-base sm:text-lg font-semibold tracking-tight text-ink/45 hover:text-ink/85 transition whitespace-nowrap"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
