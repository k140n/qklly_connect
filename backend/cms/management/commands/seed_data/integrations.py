"""Integration landing pages (/integrations/<slug>).

Phase 4 (5 pages):
  1. integrations/shopify
  2. integrations/woocommerce
  3. integrations/zoho
  4. integrations/google-sheets
  5. integrations/shiprocket
"""

from cms.models import Page

INTEGRATION_PAGES = [
    # -----------------------------------------------------------------------
    # 1. Shopify
    # -----------------------------------------------------------------------
    {
        "slug": "integrations/shopify",
        "title": "Shopify WhatsApp Integration",
        "page_type": Page.PageType.INTEGRATION,
        "status": Page.Status.PUBLISHED,
        "seo_title": "Shopify WhatsApp Integration | Qklly Connect",
        "meta_description": (
            "Connect your Shopify store with Qklly Connect WhatsApp API to automate order updates, "
            "recover abandoned carts, and support shoppers 24/7."
        ),
        "structured_data_type": Page.SchemaType.FAQ,
        "blocks": [
            {
                "id": "shopify-hero",
                "type": "subpage_hero",
                "data": {
                    "eyebrow": "INTEGRATION",
                    "headline": "Connect Your Shopify Store with WhatsApp",
                    "subheadline": (
                        "Integrate Shopify with Qklly Connect WhatsApp API to automate order updates, "
                        "recover abandoned carts, engage customers, and deliver faster support."
                    ),
                    "image_url": "/images/pages/int-shopify.svg",
                    "image_alt": "Shopify",
                    "image_variant": "integration_logo",
                    "breadcrumbs": [
                        {"label": "Home", "href": "/"},
                        {"label": "Integrations", "href": "/products#integrations"},
                        {"label": "Shopify"},
                    ],
                    "primary_cta": {"label": "Connect Shopify", "href": "https://connect.qklly.ai/register"},
                    "secondary_cta": {"label": "Book a Demo", "href": "/contact"},
                },
            },
            {
                "id": "shopify-benefits",
                "type": "card_grid",
                "data": {
                    "eyebrow": "WHY INTEGRATE",
                    "heading": "Why Integrate Shopify with WhatsApp?",
                    "columns": 3,
                    "surface": "surface",
                    "items": [
                        {"badge": "Recovery", "title": "Recover Abandoned Carts", "description": "Automatically remind shoppers about items left in their cart with direct checkout links."},
                        {"badge": "Updates", "title": "Order Notifications", "description": "Send instant order confirmations, shipping updates, delivery alerts, and tracking info."},
                        {"badge": "Commerce", "title": "Product Discovery & Payments", "description": "Share curated product info and seamless WhatsApp shopping journeys."},
                        {"badge": "Support", "title": "24/7 Customer Support", "description": "Answer buyer questions around the clock with AI and instant agent handoff."},
                        {"badge": "Growth", "title": "Promotions & Campaigns", "description": "Run personalized offers, product launches, and retargeting broadcasts."},
                        {"badge": "Analytics", "title": "Performance Insights", "description": "Track message delivery, read rates, and shopper engagement in real time."},
                    ],
                },
            },
            {
                "id": "shopify-steps",
                "type": "workflow_steps",
                "data": {
                    "eyebrow": "SETUP",
                    "heading": "How to Integrate Shopify with Qklly Connect",
                    "steps": [
                        {"step": "01", "title": "Connect Your Store", "description": "Link your Shopify store from Shopify admin to Qklly Connect."},
                        {"step": "02", "title": "Connect WhatsApp API", "description": "Link your official WhatsApp Business API number and finish setup."},
                        {"step": "03", "title": "Enable Automations", "description": "Turn on order alerts, shipping updates, cart recovery, and support flows."},
                        {"step": "04", "title": "Track Conversations", "description": "Select approved templates and monitor chats, delivery, and ROI live."},
                    ],
                    "cta": {"label": "Get Started", "href": "https://connect.qklly.ai/register"},
                },
            },
            {
                "id": "shopify-faq",
                "type": "faq_accordion",
                "data": {
                    "eyebrow": "FAQ",
                    "heading": "Shopify Integration FAQs",
                    "items": [
                        {
                            "question": "Do I need the WhatsApp Business API for Shopify notifications?",
                            "answer": "Yes. Automated business notifications such as order confirmations, shipping updates, delivery alerts, and abandoned-cart messages require access to the official WhatsApp Business Platform.",
                        },
                        {
                            "question": "Can I recover abandoned carts through WhatsApp?",
                            "answer": "Yes. Automatically send timed reminders with product details and checkout links whenever a shopper leaves items in their cart.",
                        },
                        {
                            "question": "Can customers contact my store directly on WhatsApp?",
                            "answer": "Yes. Add a WhatsApp chat widget or link on your Shopify store so buyers can message your AI chatbot or support team anytime.",
                        },
                    ],
                },
            },
            {
                "id": "shopify-cta",
                "type": "cta_banner",
                "data": {
                    "heading": "Turn Shopify traffic into repeat WhatsApp buyers",
                    "subtext": "Automate order updates and cart recovery with Qklly Connect.",
                    "placeholder": "Enter your work email",
                    "cta_label": "Try for free",
                    "rating_label": "Official Meta Business Partner",
                },
            },
        ],
    },
    # -----------------------------------------------------------------------
    # 2. WooCommerce
    # -----------------------------------------------------------------------
    {
        "slug": "integrations/woocommerce",
        "title": "WooCommerce WhatsApp Integration",
        "page_type": Page.PageType.INTEGRATION,
        "status": Page.Status.PUBLISHED,
        "seo_title": "WooCommerce WhatsApp Integration | Qklly Connect",
        "meta_description": (
            "Connect your WooCommerce store with Qklly Connect WhatsApp API to automate order updates, "
            "recover abandoned carts, and support shoppers."
        ),
        "structured_data_type": Page.SchemaType.WEBPAGE,
        "blocks": [
            {
                "id": "woo-hero",
                "type": "subpage_hero",
                "data": {
                    "eyebrow": "INTEGRATION",
                    "headline": "Connect Your WooCommerce Store with WhatsApp",
                    "subheadline": "Automate order updates, recover abandoned carts, and support shoppers on WhatsApp straight from your WooCommerce store.",
                    "image_url": "/images/pages/int-woocommerce.svg",
                    "image_alt": "WooCommerce",
                    "image_variant": "integration_logo",
                    "breadcrumbs": [
                        {"label": "Home", "href": "/"},
                        {"label": "Integrations", "href": "/products#integrations"},
                        {"label": "WooCommerce"},
                    ],
                    "primary_cta": {"label": "Connect WooCommerce", "href": "https://connect.qklly.ai/register"},
                    "secondary_cta": {"label": "Book a Demo", "href": "/contact"},
                },
            },
            {
                "id": "woo-benefits",
                "type": "card_grid",
                "data": {
                    "eyebrow": "WHY INTEGRATE",
                    "heading": "Why Integrate WhatsApp with WooCommerce",
                    "columns": 2,
                    "surface": "surface",
                    "items": [
                        {"badge": "Orders", "title": "Order Notifications", "description": "Confirm new orders and send status changes instantly on WhatsApp."},
                        {"badge": "Recovery", "title": "Abandoned Cart Recovery", "description": "Remind shoppers about items left in their cart and bring them back to checkout."},
                        {"badge": "Delivery", "title": "Shipping & Delivery Alerts", "description": "Share tracking links and delivery updates proactively to cut support tickets."},
                        {"badge": "Support", "title": "AI + Team Customer Support", "description": "Answer shopper questions with an AI chatbot and hand off cleanly to your team."},
                    ],
                },
            },
            {
                "id": "woo-steps",
                "type": "workflow_steps",
                "data": {
                    "eyebrow": "SETUP",
                    "heading": "Automate Store Updates in Minutes",
                    "steps": [
                        {"step": "01", "title": "Connect WooCommerce", "description": "Link your WordPress / WooCommerce store to Qklly Connect via API or webhook."},
                        {"step": "02", "title": "Map Store Events", "description": "Choose triggers for new orders, payments, cancellations, and shipments."},
                        {"step": "03", "title": "Pick Templates", "description": "Assign Meta-approved WhatsApp templates with dynamic order fields."},
                        {"step": "04", "title": "Go Live", "description": "Every WooCommerce event automatically notifies your customer on WhatsApp."},
                    ],
                    "cta": {"label": "Get Started", "href": "https://connect.qklly.ai/register"},
                },
            },
            {
                "id": "woo-cta",
                "type": "cta_banner",
                "data": {
                    "heading": "Put WooCommerce notifications on autopilot",
                    "subtext": "Connect your store to the Official WhatsApp Business API today.",
                    "placeholder": "Enter your work email",
                    "cta_label": "Try for free",
                    "rating_label": "Official Meta Business Partner",
                },
            },
        ],
    },
    # -----------------------------------------------------------------------
    # 3. Zoho CRM
    # -----------------------------------------------------------------------
    {
        "slug": "integrations/zoho",
        "title": "Zoho CRM WhatsApp Integration",
        "page_type": Page.PageType.INTEGRATION,
        "status": Page.Status.PUBLISHED,
        "seo_title": "Zoho CRM WhatsApp Integration | Qklly Connect",
        "meta_description": (
            "Power your Zoho CRM with Qklly Connect WhatsApp Business API for two-way contact sync, "
            "segmented campaigns, and automated sales follow-ups."
        ),
        "structured_data_type": Page.SchemaType.FAQ,
        "blocks": [
            {
                "id": "zoho-hero",
                "type": "subpage_hero",
                "data": {
                    "eyebrow": "INTEGRATION",
                    "headline": "Power Your Zoho CRM with WhatsApp Integration",
                    "subheadline": "Connect WhatsApp Business API with Zoho CRM to manage customer conversations, automate responses, and close more deals in one place.",
                    "image_url": "/images/pages/int-zoho.svg",
                    "image_alt": "Zoho CRM",
                    "image_variant": "integration_logo",
                    "breadcrumbs": [
                        {"label": "Home", "href": "/"},
                        {"label": "Integrations", "href": "/products#integrations"},
                        {"label": "Zoho CRM"},
                    ],
                    "primary_cta": {"label": "Connect Zoho CRM", "href": "https://connect.qklly.ai/register"},
                    "secondary_cta": {"label": "Book a Demo", "href": "/contact"},
                },
            },
            {
                "id": "zoho-benefits",
                "type": "card_grid",
                "data": {
                    "eyebrow": "WHY INTEGRATE",
                    "heading": "Why Integrate WhatsApp with Zoho CRM",
                    "columns": 2,
                    "surface": "surface",
                    "items": [
                        {"badge": "Inbox", "title": "Instant Communication", "description": "Reply to leads and customers on WhatsApp directly from your Zoho CRM dashboard."},
                        {"badge": "Workflows", "title": "Smart Automation", "description": "Schedule reminders, send order updates, and trigger follow-up messages automatically."},
                        {"badge": "Engagement", "title": "Better Engagement", "description": "Reach prospects with personalized conversations on their preferred messaging channel."},
                        {"badge": "Sales", "title": "Improved Sales Follow-Up", "description": "Keep deals moving with automated alerts and CRM-synced reminders."},
                    ],
                },
            },
            {
                "id": "zoho-steps",
                "type": "workflow_steps",
                "data": {
                    "eyebrow": "SETUP",
                    "heading": "How to Integrate Qklly Connect with Zoho CRM",
                    "steps": [
                        {"step": "01", "title": "Sync Contacts", "description": "Enable two-way real-time contact sync between Qklly Connect and Zoho CRM."},
                        {"step": "02", "title": "Build Segments", "description": "Create filtered contact groups for targeted WhatsApp campaigns."},
                        {"step": "03", "title": "Automate Follow-Ups", "description": "Trigger approved templates from CRM stage changes or reminders."},
                        {"step": "04", "title": "Track Analytics", "description": "Monitor delivery rates, response times, and engagement inside your dashboard."},
                    ],
                    "cta": {"label": "Connect Zoho Now", "href": "https://connect.qklly.ai/register"},
                },
            },
            {
                "id": "zoho-faq",
                "type": "faq_accordion",
                "data": {
                    "eyebrow": "FAQ",
                    "heading": "Zoho CRM Integration FAQs",
                    "items": [
                        {
                            "question": "Do I need coding knowledge for Zoho WhatsApp Integration?",
                            "answer": "No. You do not require any coding skills to connect Zoho CRM with WhatsApp—start sending tailored messages in minutes.",
                        },
                        {
                            "question": "Is it possible to automate WhatsApp messaging in Zoho CRM?",
                            "answer": "Yes. Trigger automated reminders, follow-ups, and segmented broadcasts based on your CRM contacts and deal stages.",
                        },
                        {
                            "question": "Do I need the WhatsApp Business API for Zoho integration?",
                            "answer": "Yes. Official API access via Qklly Connect ensures compliant messaging, templates, and multi-agent sync.",
                        },
                    ],
                },
            },
            {
                "id": "zoho-cta",
                "type": "cta_banner",
                "data": {
                    "heading": "Sync your CRM pipeline directly with WhatsApp",
                    "subtext": "Close deals faster with two-way Zoho CRM + WhatsApp automation.",
                    "placeholder": "Enter your work email",
                    "cta_label": "Try for free",
                    "rating_label": "Official Meta Business Partner",
                },
            },
        ],
    },
    # -----------------------------------------------------------------------
    # 4. Google Sheets
    # -----------------------------------------------------------------------
    {
        "slug": "integrations/google-sheets",
        "title": "Google Sheets WhatsApp Integration",
        "page_type": Page.PageType.INTEGRATION,
        "status": Page.Status.PUBLISHED,
        "seo_title": "WhatsApp Google Sheets Integration | Qklly Connect",
        "meta_description": (
            "Connect Google Sheets with Qklly Connect to send automated WhatsApp messages, "
            "capture leads, trigger reminders, and reduce manual work."
        ),
        "structured_data_type": Page.SchemaType.FAQ,
        "blocks": [
            {
                "id": "gs-hero",
                "type": "subpage_hero",
                "data": {
                    "eyebrow": "INTEGRATION",
                    "headline": "WhatsApp Google Sheets Integration for Messages, Leads & Updates",
                    "subheadline": "Connect Google Sheets with Qklly Connect to send WhatsApp messages automatically, capture customer info, and eliminate repetitive manual work.",
                    "image_url": "/images/pages/int-google-sheets.svg",
                    "image_alt": "Google Sheets",
                    "image_variant": "integration_logo",
                    "breadcrumbs": [
                        {"label": "Home", "href": "/"},
                        {"label": "Integrations", "href": "/products#integrations"},
                        {"label": "Google Sheets"},
                    ],
                    "primary_cta": {"label": "Connect Google Sheets", "href": "https://connect.qklly.ai/register"},
                    "secondary_cta": {"label": "Book a Demo", "href": "/contact"},
                },
            },
            {
                "id": "gs-benefits",
                "type": "card_grid",
                "data": {
                    "eyebrow": "USE CASES",
                    "heading": "Why Integrate WhatsApp with Google Sheets?",
                    "columns": 3,
                    "surface": "surface",
                    "items": [
                        {"badge": "Sales", "title": "Real-Time Sales Notifications", "description": "Message new leads automatically the moment their row is added."},
                        {"badge": "Events", "title": "Automated Event Reminders", "description": "Send scheduled reminders and join links to registered attendees."},
                        {"badge": "Support", "title": "Instant Support Alerts", "description": "Notify customers on ticket status updates directly from your tracking sheet."},
                        {"badge": "Commerce", "title": "Order Status Updates", "description": "Push dispatch and delivery updates mapped straight from order rows."},
                        {"badge": "Education", "title": "Fee & Class Reminders", "description": "Keep students and parents informed with personalized scheduled alerts."},
                        {"badge": "Ops", "title": "Personalized Variable Mapping", "description": "Map columns like name, phone number, order ID, or date to template variables."},
                    ],
                },
            },
            {
                "id": "gs-steps",
                "type": "workflow_steps",
                "data": {
                    "eyebrow": "SETUP",
                    "heading": "Connect Google Sheets in Four Steps",
                    "steps": [
                        {"step": "01", "title": "Prepare Your Sheet", "description": "Organize rows with a phone-number column including country code."},
                        {"step": "02", "title": "Connect Google Account", "description": "Authorize access and add your Spreadsheet ID inside Qklly Connect."},
                        {"step": "03", "title": "Select & Map Data", "description": "Pick your sheet tab and map columns to WhatsApp template variables."},
                        {"step": "04", "title": "Set Timing", "description": "Trigger messages on new rows or send automatically on a schedule."},
                    ],
                    "cta": {"label": "Get Started", "href": "https://connect.qklly.ai/register"},
                },
            },
            {
                "id": "gs-faq",
                "type": "faq_accordion",
                "data": {
                    "eyebrow": "FAQ",
                    "heading": "Google Sheets Integration FAQs",
                    "items": [
                        {
                            "question": "Do I need coding knowledge to connect Google Sheets with WhatsApp?",
                            "answer": "No. Connect your spreadsheet, map the required data fields, and configure WhatsApp message triggers without writing code.",
                        },
                        {
                            "question": "Can I schedule WhatsApp messages using Google Sheets?",
                            "answer": "Yes. Trigger messages immediately when new rows are added or send scheduled campaigns from filtered rows.",
                        },
                        {
                            "question": "What types of WhatsApp messages can I automate?",
                            "answer": "Automate lead follow-ups, order confirmations, event reminders, payment alerts, and customer feedback surveys using approved templates.",
                        },
                    ],
                },
            },
            {
                "id": "gs-cta",
                "type": "cta_banner",
                "data": {
                    "heading": "Automate WhatsApp straight from your spreadsheets",
                    "subtext": "No code required—connect Google Sheets with Qklly Connect in minutes.",
                    "placeholder": "Enter your work email",
                    "cta_label": "Try for free",
                    "rating_label": "Official Meta Business Partner",
                },
            },
        ],
    },
    # -----------------------------------------------------------------------
    # 5. Shiprocket
    # -----------------------------------------------------------------------
    {
        "slug": "integrations/shiprocket",
        "title": "Shiprocket WhatsApp Integration",
        "page_type": Page.PageType.INTEGRATION,
        "status": Page.Status.PUBLISHED,
        "seo_title": "WhatsApp Shiprocket Integration | Qklly Connect",
        "meta_description": (
            "Send real-time Shiprocket delivery updates, tracking links, and COD confirmations "
            "on WhatsApp to lower RTO and cut support tickets."
        ),
        "structured_data_type": Page.SchemaType.FAQ,
        "blocks": [
            {
                "id": "sr-hero",
                "type": "subpage_hero",
                "data": {
                    "eyebrow": "INTEGRATION",
                    "headline": "WhatsApp Shiprocket Integration for Automated Notifications",
                    "subheadline": "Send timely shipping alerts on WhatsApp so your customers always know where their order is—from pickup to doorstep.",
                    "image_url": "/images/pages/int-shiprocket.png",
                    "image_alt": "Shiprocket",
                    "image_variant": "integration_logo",
                    "breadcrumbs": [
                        {"label": "Home", "href": "/"},
                        {"label": "Integrations", "href": "/products#integrations"},
                        {"label": "Shiprocket"},
                    ],
                    "primary_cta": {"label": "Connect Shiprocket", "href": "https://connect.qklly.ai/register"},
                    "secondary_cta": {"label": "Book a Demo", "href": "/contact"},
                },
            },
            {
                "id": "sr-benefits",
                "type": "card_grid",
                "data": {
                    "eyebrow": "WHY INTEGRATE",
                    "heading": "Why Integrate WhatsApp with Shiprocket",
                    "columns": 4,
                    "surface": "surface",
                    "items": [
                        {"badge": "Tracking", "title": "Real-Time Shipping Updates", "description": "Notify shoppers on pickup, in transit, out for delivery, and delivered."},
                        {"badge": "Links", "title": "Direct Tracking Links", "description": "Send one-tap clickable tracking links right inside the WhatsApp chat."},
                        {"badge": "Alerts", "title": "Delivery Confirmation", "description": "Trigger instant confirmation alerts the moment a parcel is marked delivered."},
                        {"badge": "Exceptions", "title": "Proactive Exception Handling", "description": "Alert buyers immediately on delays or failed delivery attempts."},
                        {"badge": "Reminders", "title": "Delivery-Day Reminders", "description": "Remind customers to stay available and lower failed doorstep attempts."},
                        {"badge": "Couriers", "title": "Multi-Courier Support", "description": "Keep one consistent branded update flow across every Shiprocket courier."},
                        {"badge": "Support", "title": "Fewer WISMO Tickets", "description": "Cut repetitive “Where is my order?” inquiries for your support team."},
                        {"badge": "Revenue", "title": "Lower RTO Rates", "description": "Confirm COD orders and verify shipping addresses before dispatch."},
                    ],
                },
            },
            {
                "id": "sr-steps",
                "type": "workflow_steps",
                "data": {
                    "eyebrow": "SETUP",
                    "heading": "How to Integrate Shiprocket via Webhook",
                    "steps": [
                        {"step": "01", "title": "Generate Webhook URL", "description": "Copy your Shiprocket webhook URL from Qklly Connect → Integrations."},
                        {"step": "02", "title": "Paste in Shiprocket", "description": "Open Settings → API → Webhooks, paste the URL, and enable status updates."},
                        {"step": "03", "title": "Pick Trigger & Template", "description": "Create an automation for events like Out for Delivery with your approved template."},
                        {"step": "04", "title": "Switch Active", "description": "Save and activate—every shipment event notifies your buyer automatically."},
                    ],
                    "cta": {"label": "Get Started", "href": "https://connect.qklly.ai/register"},
                },
            },
            {
                "id": "sr-faq",
                "type": "faq_accordion",
                "data": {
                    "eyebrow": "FAQ",
                    "heading": "Shiprocket Integration FAQs",
                    "items": [
                        {
                            "question": "Can we customize how Shiprocket data appears in WhatsApp messages?",
                            "answer": "Yes. Map fields such as customer name, order ID, AWB number, and tracking link to your approved WhatsApp template variables.",
                        },
                        {
                            "question": "Can I send different messages for different shipment statuses?",
                            "answer": "Yes. Configure distinct templates for pickup, in transit, out for delivery, delayed, failed attempt, and delivered events.",
                        },
                        {
                            "question": "Do I need the WhatsApp Business API for Shiprocket notifications?",
                            "answer": "Yes. Automated webhook-triggered shipping alerts require the Official WhatsApp Business API.",
                        },
                    ],
                },
            },
            {
                "id": "sr-cta",
                "type": "cta_banner",
                "data": {
                    "heading": "Reduce RTO and keep every buyer informed",
                    "subtext": "Connect Shiprocket webhooks to WhatsApp inside Qklly Connect.",
                    "placeholder": "Enter your work email",
                    "cta_label": "Try for free",
                    "rating_label": "Official Meta Business Partner",
                },
            },
        ],
    },
]
