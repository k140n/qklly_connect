import type { CmsBlock } from "@/lib/types";
import CardGrid from "./CardGrid";
import ComparisonMatrix from "./ComparisonMatrix";
import ContactForm from "./ContactForm";
import FaqAccordion from "./FaqAccordion";
import FeatureBento from "./FeatureBento";
import HeroShowcase from "./HeroShowcase";
import IntegrationsStrip from "./IntegrationsStrip";
import LogoStrip from "./LogoStrip";
import PricingTable from "./PricingTable";
import ProblemCards from "./ProblemCards";
import RichTextSection from "./RichTextSection";
import SplitFeature from "./SplitFeature";
import SubpageHero from "./SubpageHero";
import TestimonialsCarousel from "./TestimonialsCarousel";
import WorkflowSteps from "./WorkflowSteps";

export default function BlockRenderer({ blocks }: { blocks: CmsBlock[] }) {
  return (
    <>
      {blocks.map((block) => {
        switch (block.type) {
          case "hero_showcase":
            return <HeroShowcase key={block.id} data={block.data} />;
          case "subpage_hero":
            return <SubpageHero key={block.id} data={block.data} />;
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
          case "card_grid":
            return <CardGrid key={block.id} data={block.data} />;
          case "comparison_matrix":
            return <ComparisonMatrix key={block.id} data={block.data} />;
          case "integrations_strip":
            return <IntegrationsStrip key={block.id} data={block.data} />;
          case "pricing_table":
            return <PricingTable key={block.id} data={block.data} />;
          case "testimonials_carousel":
            return <TestimonialsCarousel key={block.id} data={block.data} />;
          case "faq_accordion":
            return <FaqAccordion key={block.id} data={block.data} />;
          case "contact_form":
            return <ContactForm key={block.id} data={block.data} />;
          case "cta_banner":
            // Rendered inside DarkCtaFooter at the bottom of the page
            return null;
          case "rich_text":
            return <RichTextSection key={block.id} data={block.data} />;
          default:
            return null;
        }
      })}
    </>
  );
}
