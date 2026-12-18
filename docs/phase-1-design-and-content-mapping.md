# Phase 1: Design & Content Mapping (`qklly.ai` → ChatGenAi Aesthetic)

## 1. Visual Design System

Inspired by the **ChatGenAi** landing page aesthetic, adapted for **Qklly Connect**:

### Color Tokens
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `#FFFFFF` | Primary light page background |
| `--bg-surface` | `#F6F7F9` | Light cool-gray cards, bento tiles, FAQ rows |
| `--bg-sky-glow` | `#E6F4FA` | Soft radial ambient glow behind Problem, How It Works, Integrations, FAQ |
| `--bg-sky-gradient` | `#BEE3F3` → `#EAF6FB` | Testimonials section & highlighted Pricing card (`Plus`) |
| `--bg-dark-pill` | `#141517` | Floating pill navbar & dark primary CTA buttons |
| `--bg-dark-cta` | `#161917` | Moody dark bottom CTA & footer wrapper |
| `--accent-brand` | `#FF4419` | Brand mark accent, eyebrow labels, send buttons |
| `--accent-whatsapp` | `#00D26A` | Online/Approved badges, WhatsApp status indicators |
| `--accent-bubble` | `#D6EEFA` | Incoming/AI chat bubble tint |
| `--text-primary` | `#1A1B1E` | Headings & primary copy |
| `--text-muted` | `#6B7280` | Subheadings, secondary labels, footer links |

### Typography
- **Display / Headings (`--font-serif`):** `Instrument Serif` — tight tracking (`-0.02em`), editorial contrast for `H1` and `H2`.
- **Body / UI (`--font-sans`):** `Plus Jakarta Sans` — clean geometric sans for body text, cards, buttons, and admin UI.
- **Mono (`--font-mono`):** `Geist Mono` — API stats, metrics, and code/webhook snippets.
- **Eyebrows:** `12px`, uppercase, `0.08em` tracking, `#FF4419` bold sans-serif.

---

## 2. Section-by-Section Mapping (Behance → Qklly Connect)

| # | Behance Section | Qklly Connect Content & Adaptation | CMS Block Type |
| :--- | :--- | :--- | :--- |
| **1** | **Floating Dark Pill Navbar** | Qklly Connect mark + `Products`, `Solutions`, `Pricing`, `Resources`, `FAQ` + `Book a Demo` / `Get Started` white pill CTA | `GlobalSettings.navbar` |
| **2** | **Sky & Hills Hero + 3-Col App Mockup** | Eyebrow: `Meta Official Partner` • H1: *"AI WhatsApp Automation That Turns Chats Into Sales"* • 3-col Qklly Shared Inbox mockup (WhatsApp/Instagram threads, AI AnswerNode reply, customer CRM sidebar) + floating WhatsApp, Instagram, Shopify, Zoho icons | `hero_showcase` |
| **3** | **Logo Strip** | *"Works with the tools you already run your business on"* — Shiprocket, Zoho, Google Sheets, n8n, Shopify, WooCommerce, GoTab, Wortal | `logo_strip` |
| **4** | **Problem Section (`THE PROBLEM`)** | *"Every missed WhatsApp chat is lost revenue"* — 3 cards: (1) *Slow replies lose leads*, (2) *Manual follow-ups don't scale* (comparison list vs. Qklly), (3) *Banned numbers from unofficial tools* | `problem_cards` |
| **5** | **Split Value Prop** | *"AI chatbot that sells while you sleep"* — 5 checkmarks (Official WhatsApp API, AI AnswerNode 24/7, In-chat Catalog & Payments, Drip Campaigns, Human Agent Takeover) + zoomed Inbox & Customer Profile card | `split_feature` |
| **6** | **How It Works (`HOW IT WORKS`)** | *"Onboarding, zero guesswork"* — 4 step cards: (1) *Connect WABA & Instagram*, (2) *Train AI AnswerNode & Flows*, (3) *Launch Broadcasts & CTWA*, (4) *Scale with Shared Inbox* + `Get Started` CTA | `workflow_steps` |
| **7** | **Features Bento Grid (`OUR FEATURES`)** | *"Everything you need, on one WhatsApp number"* — Asymmetric bento: **AI Chatbot (AnswerNode)** with live widget, **Broadcast & CTWA Ads**, **Live Human Takeover**, **Shared Team Inbox**, **WhatsApp Calling & Voice**, **Catalog & Payments** | `feature_bento` |
| **8** | **Integrations (`INTEGRATIONS`)** | *"Works with the tools you already use"* — Zoho, Shopify, WooCommerce, Shiprocket, Google Sheets, n8n, Instagram, Meta + `See all integrations` | `integrations_strip` |
| **9** | **Pricing (`PRICING`)** | *"Pricing that grows with your business"* — Toggle: `Monthly` / `Annually (2 months free)` • 3 cards: **Basic (`₹949/mo`)**, **Plus — Bestseller (`₹1,999/mo`, sky-blue highlighted card)**, **Pro (`₹6,499/mo`)** + Compare Plans matrix | `pricing_table` |
| **10** | **Client Reviews (`CLIENTS' REVIEWS`)** | Sky-blue gradient section • Summary card (`4.9/5` Meta Partner & G2 High Performer badges + `Book a Demo`) + carousel cards (Vijendra Verma, Anushka G, Sanskar Jain) | `testimonials_carousel` |
| **11** | **FAQ** | *"Questions? We've got answers"* — 5 expandable accordion rows (outputs `FAQPage` JSON-LD automatically) + `Talk to an Expert` WhatsApp CTA | `faq_accordion` |
| **12** | **Dark Atmospheric CTA & Giant Wordmark Footer** | Moody dark hills background • *"Ready to put WhatsApp on autopilot?"* + email/WhatsApp demo input + AI/channel quick-links • White rounded-top footer (Platform, Features, Integrations, Industries, Company + GDPR/ISO/DPDP/Meta badges) + oversized `Qklly` wordmark | `cta_banner` + `GlobalSettings.footer` |

---

## 3. URL & 301 Redirect Map (Preserving Existing SEO)

All legacy `.html` URLs from `qklly.ai` will map cleanly to Next.js App Router slugs via a CMS-managed `Redirect` table:

| Legacy URL | New Clean Slug | Page Type |
| :--- | :--- | :--- |
| `/index.html` | `/` | Home |
| `/pricing.html` | `/pricing` | Pricing + Compare Matrix |
| `/products.html` | `/products` | Products Overview |
| `/solutions.html` | `/solutions` | Solutions Overview |
| `/about.html` | `/about` | Company |
| `/contact.html` | `/contact` | Contact / Demo |
| `/privacy.html` | `/privacy` | Legal |
| `/terms.html` | `/terms` | Legal |
| `/broadcast.html`, `/ctwa.html`, `/drip-campaign.html`, `/catalog.html`, `/ai-whatsapp-chatbot.html`, `/whatsapp-team-inbox.html`, `/whatsapp-payments.html`, `/whatsapp-blue-tick.html`, `/whatsapp-forms.html`, `/whatsapp-interactive-messages.html`, `/whatsapp-business-calling-api.html`, `/instagram-dm-automation.html` | `/features/<slug>` | Feature Landing Pages |
| `/zoho.html`, `/shopify.html`, `/woocommerce.html`, `/shiprocket.html`, `/google-sheets.html` | `/integrations/<slug>` | Integration Landing Pages |
| `/edtech.html`, `/healthcare.html`, `/travel-and-tourism.html`, `/banking-and-fintech.html`, `/whatsapp-marketing.html`, `/whatsapp-sales-crm.html`, `/customer-support.html`, `/small-medium-business.html`, `/enterprise.html` | `/solutions/<slug>` | Industry / Team / Segment Pages |

