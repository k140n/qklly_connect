export type CmsBlockType =
  | "hero_showcase"
  | "subpage_hero"
  | "logo_strip"
  | "problem_cards"
  | "split_feature"
  | "workflow_steps"
  | "feature_bento"
  | "card_grid"
  | "comparison_matrix"
  | "integrations_strip"
  | "pricing_table"
  | "testimonials_carousel"
  | "faq_accordion"
  | "contact_form"
  | "cta_banner"
  | "rich_text";

export interface CmsBlock {
  id: string;
  type: CmsBlockType;
  data: Record<string, unknown>;
}

export type PageStatus = "draft" | "published";

export type PageType =
  | "home"
  | "landing"
  | "pricing"
  | "product"
  | "solution"
  | "feature"
  | "integration"
  | "legal"
  | "blog";

export type SchemaType =
  | "WebPage"
  | "SoftwareApplication"
  | "FAQPage"
  | "Article";

export interface PageListItem {
  id: number;
  title: string;
  slug: string;
  page_type: PageType;
  status: PageStatus;
  is_homepage: boolean;
  seo_title: string;
  no_index: boolean;
  block_count: number;
  updated_at: string;
  published_at: string | null;
}

export interface PageDetail {
  id: number;
  title: string;
  slug: string;
  page_type: PageType;
  status: PageStatus;
  is_homepage: boolean;
  seo_title: string;
  meta_description: string;
  canonical_url: string;
  og_title: string;
  og_description: string;
  og_image: string;
  no_index: boolean;
  no_follow: boolean;
  structured_data_type: SchemaType;
  blocks: CmsBlock[];
  created_at: string;
  updated_at: string;
  published_at: string | null;
}

export interface NavDropdownLink {
  label: string;
  href: string;
}

export interface NavDropdownGroup {
  title: string;
  links: NavDropdownLink[];
}

export interface NavLink {
  label: string;
  href: string;
  groups?: NavDropdownGroup[];
  all_link?: NavDropdownLink;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

export interface GlobalSettings {
  id: number;
  site_name: string;
  tagline: string;
  logo_url: string;
  primary_cta_label: string;
  primary_cta_url: string;
  whatsapp_number: string;
  navbar_links: NavLink[];
  footer_columns: FooterColumn[];
  social_links: NavLink[];
  trust_badges: string[];
  default_seo_title: string;
  default_meta_description: string;
  default_og_image: string;
  analytics_id: string;
  updated_at: string;
}

export interface MediaAsset {
  id: number;
  title: string;
  file: string;
  url: string;
  alt_text: string;
  mime_type: string;
  created_at: string;
}

export interface RedirectRule {
  id: number;
  source_path: string;
  target_path: string;
  status_code: 301 | 302;
  is_active: boolean;
  created_at: string;
}

export interface LeadItem {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  source_page: string;
  message: string;
  created_at: string;
}

export interface SitemapEntry {
  slug: string;
  is_homepage: boolean;
  updated_at: string;
}

