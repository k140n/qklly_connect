import type { CmsBlock } from "@/lib/types";
import FaqAccordion from "./FaqAccordion";
import FeatureBento from "./FeatureBento";
import HeroShowcase from "./HeroShowcase";
import IntegrationsStrip from "./IntegrationsStrip";
import LogoStrip from "./LogoStrip";
import PricingTable from "./PricingTable";
import ProblemCards from "./ProblemCards";
import SplitFeature from "./SplitFeature";
import TestimonialsCarousel from "./TestimonialsCarousel";
import WorkflowSteps from "./WorkflowSteps";

export default function BlockRenderer({ blocks }: { blocks: CmsBlock[] }) {
  return (
    <>
      {blocks.map((block) => {
        switch (block.type) {
          case "hero_showcase":
            return <HeroShowcase key={block.id} data={block.data} />;
          case "logo_strip":
            return <LogoStrip key={block.id} data={block.data} />;
          case "problem_cards":
            return <ProblemCards key={block.id} data={block.data} />;
          case "split_feature":
            return <SplitFeature key={block.id} data={block.data} />;
          case "workflow_steps":
            return <WorkflowSteps key={block.id} data={block.data} />;
          case "feature_bento":
            return <FeatureBento key={block.id} data={block.data} />;
          case "integrations_strip":
            return <IntegrationsStrip key={block.id} data={block.data} />;
          case "pricing_table":
            return <PricingTable key={block.id} data={block.data} />;
          case "testimonials_carousel":
            return <TestimonialsCarousel key={block.id} data={block.data} />;
          case "faq_accordion":
            return <FaqAccordion key={block.id} data={block.data} />;
          case "cta_banner":
            // Rendered inside DarkCtaFooter at the bottom of the page
            return null;
          case "rich_text":
            return (
              <section key={block.id} className="py-16 bg-canvas">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-4">
                  {Boolean(block.data.heading) && (
                    <h2 className="font-editorial text-4xl text-ink">
                      {String(block.data.heading)}
                    </h2>
                  )}
                  <div className="text-base text-muted leading-relaxed whitespace-pre-line">
                    {String(block.data.body ?? "")}
                  </div>
                </div>
              </section>
            );
          default:
            return null;
        }
      })}
    </>
  );
}

