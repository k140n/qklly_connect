import type { CmsBlock, CmsBlockType } from "./types";

export interface BlockTemplate {
  type: CmsBlockType;
  label: string;
  description: string;
  defaultData: Record<string, unknown>;
}

export const BLOCK_TEMPLATES: BlockTemplate[] = [
  {
    type: "hero_showcase",
    label: "Hero Showcase",
    description: "Atmospheric sky/hills hero with headline, CTAs, and 3-column inbox mockup.",
    defaultData: {
      eyebrow: "Meta Official Partner",
      headline: "AI WhatsApp Automation That Turns Chats Into Sales",
      subheadline:
        "Turn every WhatsApp and website visitor into a paying customer with Qklly Connect.",
      primary_cta: { label: "Get Started Free", href: "https://connect.qklly.ai/register" },
      secondary_cta: { label: "Book a Demo", href: "https://wa.me/917994177751" },
      floating_channels: ["WhatsApp", "Instagram", "Shopify", "Zoho"],
    },
  },
  {
    type: "logo_strip",
    label: "Logo Strip",
    description: "Horizontal monochrome integration / partner logo bar.",
    defaultData: {
      title: "Works with the tools you already run your business on",
      logos: ["Shiprocket", "Zoho", "Google Sheets", "n8n", "Shopify", "WooCommerce"],
    },
  },
  {
    type: "problem_cards",
    label: "Problem Cards",
    description: "3-column problem section highlighting missed chats & manual tools.",
    defaultData: {
      eyebrow: "THE PROBLEM",
      heading: "Every missed WhatsApp chat is lost revenue",
      cards: [
        {
          title: "They leave messages unanswered",
          description: "Slow replies send high-intent buyers straight to competitors.",
          variant: "chat_bubble",
        },
        {
          title: "Manual tools don't scale",
          description: "Unofficial senders risk number bans and lost conversation history.",
          variant: "comparison",
        },
        {
          title: "They never come back",
          description: "Retargeting lost leads costs 5x more than converting them live.",
          variant: "dropoff",
        },
      ],
    },
  },
  {
    type: "split_feature",
    label: "Split Feature",
    description: "Left checklist + CTA paired with right zoomed inbox mockup.",
    defaultData: {
      eyebrow: "AI ANSWER-NODE",
      heading: "AI chatbot that sells while you sleep",
      description: "Qualify leads, recommend products, and hand off seamlessly 24/7.",
      bullets: [
        "Answers customer questions 24/7",
        "Recommends products from WhatsApp Catalog",
        "Escalates to human agents in Shared Inbox",
      ],
      cta: { label: "Try for free", href: "https://connect.qklly.ai/register" },
    },
  },
  {
    type: "workflow_steps",
    label: "Workflow Steps",
    description: "4-column onboarding / how-it-works step cards.",
    defaultData: {
      eyebrow: "HOW IT WORKS",
      heading: "Onboarding, zero guesswork",
      steps: [
        { step: "01", title: "Connect your channels", description: "Link Official WhatsApp API & Instagram." },
        { step: "02", title: "Train your AI Chatbot", description: "Upload docs or URLs to power AnswerNode." },
        { step: "03", title: "AI starts selling", description: "Launch broadcasts, CTWA ads, and drips." },
        { step: "04", title: "Scale with your team", description: "Route chats in one Shared Team Inbox." },
      ],
      cta: { label: "Get Started", href: "https://connect.qklly.ai/register" },
    },
  },
  {
    type: "feature_bento",
    label: "Feature Bento Grid",
    description: "Asymmetric bento grid showcasing core platform capabilities.",
    defaultData: {
      eyebrow: "OUR FEATURES",
      heading: "Everything you need, on one WhatsApp number",
      features: [
        { key: "ai_support", title: "AI Customer Support", description: "Resolve 80% of repetitive queries instantly." },
        { key: "broadcast_ctwa", title: "Broadcast & CTWA Ads", description: "Send Meta-approved campaigns at scale." },
        { key: "human_takeover", title: "Live Human Takeover", description: "Jump into any AI chat with full context." },
        { key: "shared_inbox", title: "Shared Team Inbox", description: "Collaborate across teams on one number." },
      ],
    },
  },
  {
    type: "integrations_strip",
    label: "Integrations Strip",
    description: "Colorful app icon strip with CTA to view all integrations.",
    defaultData: {
      eyebrow: "INTEGRATIONS",
      heading: "Works with the tools you already use",
      description: "Sync leads, orders, and webhooks automatically.",
      tools: ["WhatsApp", "Instagram", "Shopify", "WooCommerce", "Zoho", "Shiprocket", "Google Sheets", "n8n"],
      cta: { label: "View all integrations", href: "/products" },
    },
  },
  {
    type: "pricing_table",
    label: "Pricing Table",
    description: "Monthly/Annual toggle with 3-tier pricing cards.",
    defaultData: {
      eyebrow: "PRICING",
      heading: "Discover our best plans",
      plans: [
        {
          name: "Basic",
          badge: "",
          monthly_price: "₹949",
          annual_price: "₹790",
          period: "/ month",
          description: "For startups getting started.",
          cta_label: "Start Basic Plan",
          cta_href: "https://connect.qklly.ai/register",
          highlighted: false,
          features: ["Official WhatsApp + Instagram", "30,000 broadcasts / month", "AI AnswerNode chatbot"],
        },
        {
          name: "Plus",
          badge: "Bestseller",
          monthly_price: "₹1,999",
          annual_price: "₹1,665",
          period: "/ month",
          description: "For growing businesses scaling sales & support.",
          cta_label: "Go Plus Plan",
          cta_href: "https://connect.qklly.ai/register",
          highlighted: true,
          features: ["5,00,000 broadcasts / month", "10 team agents", "Shopify order & cart updates"],
        },
        {
          name: "Pro",
          badge: "",
          monthly_price: "₹6,499",
          annual_price: "₹5,415",
          period: "/ month",
          description: "For mid-size and large teams.",
          cta_label: "Go Pro Plan",
          cta_href: "https://connect.qklly.ai/register",
          highlighted: false,
          features: ["Unlimited broadcasts", "30 team agents", "Dedicated priority support"],
        },
      ],
    },
  },
  {
    type: "testimonials_carousel",
    label: "Testimonials Carousel",
    description: "Sky-blue gradient section with rating summary and client reviews.",
    defaultData: {
      eyebrow: "CLIENTS' REVIEWS",
      heading: "What our clients say",
      rating: "4.9",
      review_count_label: "Meta Official Partner & G2 High Performer",
      cta: { label: "Book a Demo", href: "https://wa.me/917994177751" },
      reviews: [
        { author: "Vijendra Verma", role: "Growth Lead", rating: "5.0", quote: "Cut our WhatsApp response times from hours to seconds." },
      ],
    },
  },
  {
    type: "faq_accordion",
    label: "FAQ Accordion",
    description: "Expandable Q&A list that also generates FAQPage JSON-LD.",
    defaultData: {
      eyebrow: "FAQ",
      heading: "Questions? We have the answers.",
      items: [
        {
          question: "Does Qklly Connect use the Official WhatsApp Business API?",
          answer: "Yes, Qklly Connect runs on the official Meta-approved WhatsApp Business API.",
        },
      ],
    },
  },
  {
    type: "cta_banner",
    label: "Dark CTA Banner",
    description: "Dark atmospheric rolling-hills CTA with lead capture input.",
    defaultData: {
      heading: "Ready to put WhatsApp on autopilot?",
      subtext: "Join businesses automating marketing, sales, and support with Qklly Connect.",
      placeholder: "Enter your work email",
      cta_label: "Try for free",
      rating_label: "Trusted by growing teams across India & globally",
    },
  },
  {
    type: "rich_text",
    label: "Rich Text / Article",
    description: "Clean editorial prose section for legal, about, or blog pages.",
    defaultData: {
      heading: "Section Heading",
      body: "Write your markdown or plain paragraphs here.",
    },
  },
];

export function createBlockFromTemplate(type: CmsBlockType): CmsBlock {
  const tpl = BLOCK_TEMPLATES.find((t) => t.type === type) ?? BLOCK_TEMPLATES[0];
  return {
    id: `${type}-${Date.now().toString(36)}`,
    type: tpl.type,
    data: structuredClone(tpl.defaultData),
  };
}

