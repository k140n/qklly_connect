import type { GlobalSettings, PageDetail } from "@/lib/types";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://qklly.ai";

export default function JsonLd({
  page,
  settings,
}: {
  page: PageDetail | null;
  settings: GlobalSettings | null;
}) {
  const schemas: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: settings?.site_name || "Qklly Connect",
      url: SITE_URL,
      logo: `${SITE_URL}/images/qklly-logo.png`,
      description: settings?.tagline || "AI-Powered WhatsApp Business Automation",
    },
  ];

  if (page) {
    const pageUrl = page.is_homepage ? `${SITE_URL}/` : `${SITE_URL}/${page.slug}`;
    if (page.structured_data_type === "SoftwareApplication") {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: settings?.site_name || "Qklly Connect",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: pageUrl,
        offers: {
          "@type": "Offer",
          price: "949",
          priceCurrency: "INR",
        },
      });
    } else {
      schemas.push({
        "@context": "https://schema.org",
        "@type": page.structured_data_type || "WebPage",
        name: page.seo_title || page.title,
        description: page.meta_description,
        url: pageUrl,
      });
    }

    const faqBlock = page.blocks?.find((b) => b.type === "faq_accordion");
    const faqItems = (faqBlock?.data?.items as { question: string; answer: string }[]) || [];
    if (faqItems.length > 0) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      });
    }
  }

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}

