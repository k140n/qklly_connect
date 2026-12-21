"""Core pages: Home, Pricing, Products hub, Solutions hub."""

from cms.models import Page

PRICING_TABLE_BLOCK = {
    "id": "pricing-1",
    "type": "pricing_table",
    "data": {
        "eyebrow": "PRICING",
        "heading": "Discover our best plans",
        "plans": [
            {
                "name": "Basic",
                "badge": "",
                "monthly_price": "₹949",
                "annual_price": "₹792",
                "period": "/ month",
                "description": "For startups getting started.",
                "cta_label": "Sign up now",
                "cta_href": "https://connect.qklly.ai/register",
                "highlighted": False,
                "features": [
                    "WhatsApp + Instagram",
                    "Free onboarding & setup",
                    "30,000 broadcasts / month",
                    "Shared team inbox",
                    "Unlimited chatbot flows",
                    "AI AnswerNode chatbot",
                    "Chat widget · 3,000 views / month",
                    "1 WhatsApp form",
                    "Catalog / commerce & webhooks",
                    "Lead management (CRM)",
                    "30 Instagram automation rules",
                    "REST API · 20 calls / min",
                    "Admin user only",
                    "Email + chat support",
                ],
            },
            {
                "name": "Plus",
                "badge": "Bestseller",
                "monthly_price": "₹1,999",
                "annual_price": "₹1,667",
                "period": "/ month",
                "description": "For growing businesses. Everything in Basic, plus:",
                "cta_label": "Sign up now",
                "cta_href": "https://connect.qklly.ai/register",
                "highlighted": True,
                "features": [
                    "5,00,000 broadcasts / month",
                    "Chat widget · 30,000 views / month",
                    "5 WhatsApp forms",
                    "100 Instagram automation rules",
                    "REST API · 180 calls / min",
                    "10 users or agents",
                    "Campaign click tracking & retargeting",
                    "Shopify order updates & abandoned-cart reminders",
                    "Call recording & transcripts",
                    "Agent transfer & manager monitoring",
                    "Priority support",
                ],
            },
            {
                "name": "Pro",
                "badge": "",
                "monthly_price": "₹6,499",
                "annual_price": "₹5,417",
                "period": "/ month",
                "description": "For mid-size and large teams. Everything in Plus, plus:",
                "cta_label": "Sign up now",
                "cta_href": "https://connect.qklly.ai/register",
                "highlighted": False,
                "features": [
                    "Unlimited broadcasts",
                    "Chat widget · 10,00,000 views / month",
                    "50 WhatsApp forms",
                    "1,000 Instagram automation rules",
                    "REST API · 360 calls / min",
                    "30 users or agents",
                    "Automatic failed-message retry",
                    "Unlimited AnswerNode crawls",
                    "IP restriction & activity logs",
                    "Dedicated support",
                ],
            },
        ],
    },
}

HOME_BLOCKS = [
    {
        "id": "hero-1",
        "type": "hero_showcase",
        "data": {
            "eyebrow": "Meta Official Partner",
            "headline": "WhatsApp Automation Software to Sell and Support Faster",
            "subheadline": (
                "Let AI answer common questions, send offers, and take orders on WhatsApp "
                "and Instagram—whether you’re a small shop or a large team. Built for SMBs and enterprises."
            ),
            "primary_cta": {"label": "Book a Demo", "href": "https://wa.me/917994177751"},
            "secondary_cta": {"label": "Get Started", "href": "https://connect.qklly.ai/register"},
            "floating_channels": ["WhatsApp", "Instagram", "Shopify", "Zoho"],
        },
    },
    {
        "id": "integrations-1",
        "type": "integrations_strip",
        "data": {
            "eyebrow": "INTEGRATIONS",
            "heading": "Works with the tools you already use",
            "description": "Sync leads, orders, and workflows with your CRM and e-commerce stack automatically.",
            "variant": "marquee",
            "tools": [
                {"name": "Zoho", "href": "/integrations/zoho"},
                {"name": "Shopify", "href": "/integrations/shopify"},
                {"name": "WooCommerce", "href": "/integrations/woocommerce"},
                {"name": "Google Sheets", "href": "/integrations/google-sheets"},
                {"name": "Shiprocket", "href": "/integrations/shiprocket"},
            ],
            "cta": {"label": "See all integrations", "href": "/products#integrations"},
        },
    },
    {
        "id": "what-is-1",
        "type": "split_feature",
        "data": {
            "eyebrow": "ABOUT QKLLY CONNECT",
            "heading": "AI chatbot that sells while you sleep",
            "description": (
                "Qklly Connect brings marketing, sales, and support onto one official WhatsApp Business "
                "API number—so AI can qualify leads, answer questions 24/7, and close orders automatically."
            ),
            "bullets": [
                "Official Meta-approved WhatsApp Business API built for compliant messaging",
                "Answers customer questions 24/7 with AI AnswerNode",
                "Shares product catalogs, collects payments & sends broadcasts",
                "Tracks Shopify & WooCommerce orders automatically",
                "Escalates seamlessly to your team in one Shared Inbox",
            ],
            "cta": {"label": "Try for free", "href": "https://connect.qklly.ai/register"},
            "secondary_cta": {"label": "About Qklly Connect", "href": "/about"},
        },
    },
    {
        "id": "problem-1",
        "type": "problem_cards",
        "data": {
            "eyebrow": "THE PROBLEM",
            "heading": "Every missed WhatsApp chat is lost revenue",
            "cards": [
                {
                    "title": "They leave messages unanswered",
                    "description": "Customers message on WhatsApp expecting instant answers. Slow replies send them elsewhere.",
                    "variant": "chat_bubble",
                },
                {
                    "title": "Manual tools don't scale",
                    "description": "Juggling personal phones, spreadsheets, and unofficial senders leads to missed leads and number bans.",
                    "variant": "comparison",
                },
                {
                    "title": "They never come back",
                    "description": "Once a prospect drops off mid-conversation, retargeting costs 5x more than converting them live.",
                    "variant": "dropoff",
                },
            ],
        },
    },
    {
        "id": "products-1",
        "type": "card_grid",
        "data": {
            "eyebrow": "PRODUCTS",
            "heading": "Everything your team needs, on one number",
            "description": "Combine marketing, sales, support, and messaging channels in a single workspace.",
            "columns": 3,
            "surface": "surface",
            "groups": [
                {
                    "id": "products-teams",
                    "eyebrow": "BY FUNCTION",
                    "title": "Core suites",
                    "description": "Purpose-built tools for marketing, sales, and customer support.",
                    "items": [
                        {
                            "badge": "Marketing",
                            "title": "Marketing",
                            "description": "Broadcasts, Click-to-WhatsApp ads that open a chat, and scheduled follow-ups.",
                            "href": "/solutions/whatsapp-marketing",
                            "link_label": "Explore Marketing",
                        },
                        {
                            "badge": "Sales",
                            "title": "Sales",
                            "description": "AI chatbot, interactive product catalog, and in-chat payments.",
                            "href": "/solutions/whatsapp-sales-crm",
                            "link_label": "Explore Sales",
                        },
                        {
                            "badge": "Support",
                            "title": "Support",
                            "description": "Shared team inbox, AI replies, and feedback collection.",
                            "href": "/solutions/customer-support",
                            "link_label": "Explore Support",
                        },
                    ],
                },
                {
                    "id": "products-channels",
                    "eyebrow": "CHANNELS",
                    "title": "Reach customers wherever they message",
                    "description": "Manage every conversation from one official platform.",
                    "items": [
                        {
                            "badge": "Channel",
                            "title": "WhatsApp",
                            "description": "Official WhatsApp Business API messaging built for scale.",
                            "href": "/products#whatsapp",
                            "link_label": "Explore WhatsApp",
                        },
                        {
                            "badge": "Channel",
                            "title": "Instagram",
                            "description": "Automate replies to Instagram comments, story replies, and DMs.",
                            "href": "/features/instagram-dm-automation",
                            "link_label": "Instagram automation",
                        },
                        {
                            "badge": "Channel",
                            "title": "Website chat widget",
                            "description": "Start AI-assisted conversations directly from your website.",
                            "href": "/features/ai-whatsapp-chatbot",
                            "link_label": "AI chatbot",
                        },
                        {
                            "badge": "Channel",
                            "title": "Calling API",
                            "description": "Voice calls inside WhatsApp with transcripts and routing.",
                            "href": "/features/whatsapp-business-calling-api",
                            "link_label": "Calling API",
                        },
                    ],
                },
            ],
            "footer_links": [
                {"label": "See all products", "href": "/products", "style": "outline"},
            ],
        },
    },
    {
        "id": "workflow-1",
        "type": "workflow_steps",
        "data": {
            "eyebrow": "HOW IT WORKS",
            "heading": "How it works",
            "steps": [
                {"step": "01", "title": "Set up and verify", "description": "Business verification, number migration, and Blue Tick application."},
                {"step": "02", "title": "Design messages", "description": "Templates, forms, and flows submitted for Meta approval."},
                {"step": "03", "title": "Connect your tools", "description": "Chatbot built around your FAQs with your CRM and store linked."},
                {"step": "04", "title": "Train and go live", "description": "Team training, launch support, and ongoing assistance."},
            ],
            "cta": {"label": "Get Started", "href": "https://connect.qklly.ai/register"},
        },
    },
    {
        "id": "features-1",
        "type": "card_grid",
        "data": {
            "eyebrow": "FEATURES",
            "heading": "Features",
            "description": "Everything you need on one WhatsApp number.",
            "columns": 4,
            "surface": "canvas",
            "items": [
                {
                    "badge": "Marketing",
                    "title": "Broadcast",
                    "description": "Send Meta-approved bulk offers and alerts.",
                    "href": "/features/broadcast",
                    "link_label": "Learn more",
                },
                {
                    "badge": "Ads",
                    "title": "Click-to-WhatsApp ads",
                    "description": "Turn Meta ad clicks directly into live chats.",
                    "href": "/features/ctwa",
                    "link_label": "Learn more",
                },
                {
                    "badge": "Automation",
                    "title": "Drip campaigns",
                    "description": "Schedule automated multi-step follow-ups.",
                    "href": "/features/drip-campaign",
                    "link_label": "Learn more",
                },
                {
                    "badge": "Commerce",
                    "title": "Catalog",
                    "description": "Showcase products and prices right in chat.",
                    "href": "/features/catalog",
                    "link_label": "Learn more",
                },
                {
                    "badge": "Lead Capture",
                    "title": "Forms and flows",
                    "description": "Collect structured details inside WhatsApp.",
                    "href": "/features/whatsapp-forms",
                    "link_label": "Learn more",
                },
                {
                    "badge": "Trust",
                    "title": "Blue Tick",
                    "description": "Apply for official Meta verified badge status.",
                    "href": "/features/whatsapp-blue-tick",
                    "link_label": "Learn more",
                },
                {
                    "badge": "AI",
                    "title": "AI chatbot",
                    "description": "Answer FAQs and qualify leads 24/7.",
                    "href": "/features/ai-whatsapp-chatbot",
                    "link_label": "Learn more",
                },
                {
                    "badge": "Commerce",
                    "title": "Payments",
                    "description": "Accept payments and confirm orders in chat.",
                    "href": "/features/whatsapp-payments",
                    "link_label": "Learn more",
                },
                {
                    "badge": "UX",
                    "title": "Interactive messages",
                    "description": "Guide replies with buttons and list menus.",
                    "href": "/features/whatsapp-interactive-messages",
                    "link_label": "Learn more",
                },
                {
                    "badge": "Support",
                    "title": "Team inbox",
                    "description": "Collaborate across agents on one number.",
                    "href": "/features/whatsapp-team-inbox",
                    "link_label": "Learn more",
                },
                {
                    "badge": "Voice",
                    "title": "Calling API",
                    "description": "Handle voice calls directly inside WhatsApp.",
                    "href": "/features/whatsapp-business-calling-api",
                    "link_label": "Learn more",
                },
            ],
            "footer_links": [
                {"label": "See all features", "href": "/products", "style": "outline"},
            ],
        },
    },
    {
        "id": "solutions-1",
        "type": "card_grid",
        "data": {
            "eyebrow": "SOLUTIONS",
            "heading": "Solutions",
            "description": "Made for small businesses and large teams alike.",
            "columns": 3,
            "surface": "surface",
            "items": [
                {
                    "badge": "Industry",
                    "title": "E-commerce",
                    "description": "Recover abandoned carts and send automated order updates.",
                    "href": "/integrations/shopify",
                    "link_label": "Explore E-commerce",
                },
                {
                    "badge": "Industry",
                    "title": "Education",
                    "description": "Handle admissions, fee reminders, and student queries.",
                    "href": "/solutions/edtech",
                    "link_label": "Explore Education",
                },
                {
                    "badge": "Industry",
                    "title": "Travel",
                    "description": "Send booking confirmations, itineraries, and trip updates.",
                    "href": "/solutions/travel-and-tourism",
                    "link_label": "Explore Travel",
                },
                {
                    "badge": "Industry",
                    "title": "Healthcare",
                    "description": "Book appointments and send automated visit reminders.",
                    "href": "/solutions/healthcare",
                    "link_label": "Explore Healthcare",
                },
                {
                    "badge": "Industry",
                    "title": "Finance",
                    "description": "Send verified alerts and account updates securely.",
                    "href": "/solutions/banking-and-fintech",
                    "link_label": "Explore Finance",
                },
            ],
            "footer_links": [
                {"label": "For SMBs", "href": "/solutions/small-medium-business", "style": "outline"},
                {"label": "For Enterprise", "href": "/solutions/enterprise", "style": "outline"},
                {"label": "See all solutions", "href": "/solutions", "style": "outline"},
            ],
        },
    },
    {
        "id": "why-1",
        "type": "card_grid",
        "data": {
            "eyebrow": "WHY US",
            "heading": "Why Qklly Connect",
            "description": "One compliant platform built to convert more conversations and support teams at scale.",
            "columns": 3,
            "surface": "canvas",
            "items": [
                {
                    "badge": "Compliant",
                    "title": "Official and compliant",
                    "description": "Every message goes through the official WhatsApp Business API.",
                },
                {
                    "badge": "Growth",
                    "title": "Marketing that converts",
                    "description": "Broadcasts, Click-to-WhatsApp ads, drips, and catalog together.",
                },
                {
                    "badge": "Revenue",
                    "title": "Sales inside the chat",
                    "description": "Product catalog, order updates, and in-chat payments.",
                },
                {
                    "badge": "AI",
                    "title": "AI-powered support",
                    "description": "No-code chatbot with smooth human handover.",
                },
                {
                    "badge": "Scale",
                    "title": "Built to scale",
                    "description": "Grow smoothly from one number to many agents.",
                },
                {
                    "badge": "Support",
                    "title": "Free onboarding",
                    "description": "Hands-on setup help included on every plan.",
                },
            ],
            "footer_links": [
                {"label": "View pricing", "href": "/pricing", "style": "outline"},
                {"label": "About us", "href": "/about", "style": "link"},
            ],
        },
    },
    {
        "id": "reviews-1",
        "type": "testimonials_carousel",
        "data": {
            "eyebrow": "CLIENTS' REVIEWS",
            "heading": "What our clients say",
            "rating": "4.9",
            "review_count_label": "Meta Official Partner & G2 High Performer",
            "cta": {"label": "Book a Demo", "href": "https://wa.me/917994177751"},
            "reviews": [
                {
                    "author": "Vijendra Verma",
                    "role": "India",
                    "rating": "5.0",
                    "quote": "Qklly has simplified the way we handle WhatsApp communication. The AI driven WhatsApp automation platform is easy to use and its support system is also great. Highly recommend platform.",
                },
                {
                    "author": "Anushka G",
                    "role": "Training & Development",
                    "rating": "5.0",
                    "quote": "I like how it provides WhatsApp Business API and the 24/7 live chat support. The user interface of Qklly is very visually appealing.",
                },
                {
                    "author": "Sanskar Jain",
                    "role": "Canada",
                    "rating": "5.0",
                    "quote": "We use Qklly to automate regular WhatsApp messages, and it has definitely saved us time. A very handy Automated WhatsApp Platform for everyday business communication.",
                },
            ],
        },
    },
    {
        "id": "faq-1",
        "type": "faq_accordion",
        "data": {
            "eyebrow": "FAQ",
            "heading": "Questions",
            "items": [
                {
                    "question": "Is this the official WhatsApp Business API?",
                    "answer": "Yes, provided by Meta. It is not the free consumer app.",
                },
                {
                    "question": "Can I keep my existing number?",
                    "answer": "In most cases, yes. We migrate it during onboarding.",
                },
                {
                    "question": "How does the AI chatbot work?",
                    "answer": "You set your FAQs, catalog, and flows without code. It hands over to a person when it can’t resolve a query.",
                },
                {
                    "question": "How long does setup take?",
                    "answer": "It varies, because Meta handles verification and template approval.",
                },
                {
                    "question": "What does it cost?",
                    "answer": "Plans start at ₹949/month on our pricing page (/pricing). Meta’s per-message charges are separate.",
                },
            ],
            "footer_link": {"label": "Still unsure? Contact us", "href": "/contact"},
        },
    },
    {
        "id": "cta-1",
        "type": "cta_banner",
        "data": {
            "heading": "Ready to put WhatsApp on autopilot?",
            "subtext": "Get started, or book a demo for your business.",
            "placeholder": "Enter your work email",
            "cta_label": "Try for free",
            "rating_label": "Trusted by growing teams across India & globally",
        },
    },
]

PRICING_BLOCKS = [
    {
        "id": "pricing-hero",
        "type": "subpage_hero",
        "data": {
            "eyebrow": "PRICING",
            "headline": "Pricing that grows with your business",
            "subheadline": "Pick a plan for WhatsApp and Instagram automation. Free onboarding and setup on every plan.",
            "breadcrumbs": [{"label": "Home", "href": "/"}, {"label": "Pricing"}],
            "primary_cta": {"label": "Sign up now", "href": "https://connect.qklly.ai/register"},
            "secondary_cta": {"label": "Enquire on WhatsApp", "href": "https://wa.me/917994177751"},
        },
    },
    PRICING_TABLE_BLOCK,
    {
        "id": "pricing-compare",
        "type": "comparison_matrix",
        "data": {
            "eyebrow": "COMPARE PLANS",
            "heading": "Everything included, side by side",
            "description": "Meta's per-message charges are billed separately by category (marketing, authentication, utility, service). Incoming conversations are free.",
            "columns": ["Basic (₹949/mo)", "Plus (₹1,999/mo)", "Pro (₹6,499/mo)"],
            "highlight_column": 1,
            "rows": [
                {"label": "Marketing", "is_group": True, "values": []},
                {"label": "Broadcasts / month", "values": ["30K", "500K", "Unlimited"]},
                {"label": "Campaign scheduler", "values": [True, True, True]},
                {"label": "Click tracking & retargeting", "values": [False, True, True]},
                {"label": "Click-to-WhatsApp ads manager", "values": [True, True, True]},
                {"label": "Contacts", "values": ["5,000", "50,000", "10,00,000"]},
                {"label": "Chat widget views / month", "values": ["3,000", "30,000", "10,00,000"]},
                {"label": "Automation & chatbot", "is_group": True, "values": []},
                {"label": "Chatbot flow builder", "values": ["Unlimited", "Unlimited", "Unlimited"]},
                {"label": "Auto-trigger replies", "values": ["500", "3,500", "30,000"]},
                {"label": "Chat routing rules", "values": ["2", "10", "30"]},
                {"label": "WhatsApp forms / flows", "values": ["1", "5", "50"]},
                {"label": "AI AnswerNode crawls", "values": ["500", "2,000", "Unlimited"]},
                {"label": "Instagram automation rules", "values": ["30", "100", "1,000"]},
                {"label": "Integrations & APIs", "is_group": True, "values": []},
                {"label": "API calls per minute", "values": ["20", "180", "360"]},
                {"label": "Total monthly API calls", "values": ["30,000", "2,00,000", "5,00,000"]},
                {"label": "Webhooks", "values": ["Add-on", True, True]},
                {"label": "Team inbox", "is_group": True, "values": []},
                {"label": "Users or agents", "values": ["Admin only", "10", "30"]},
                {"label": "CRM stages", "values": ["3", "5", "10"]},
                {"label": "Mobile app (Android / iOS)", "values": [False, True, True]},
                {"label": "Agent transfer & monitoring", "values": [False, True, True]},
                {"label": "Gallery storage", "values": ["100 MB", "300 MB", "3,000 MB"]},
                {"label": "Security & support", "is_group": True, "values": []},
                {"label": "IP restriction & activity logs", "values": [False, False, True]},
                {"label": "Support", "values": ["Email + chat", "Priority", "Dedicated"]},
            ],
        },
    },
    {
        "id": "pricing-meta-charges",
        "type": "card_grid",
        "data": {
            "eyebrow": "META MESSAGE RATES",
            "heading": "How WhatsApp message charges work",
            "description": "Meta charges per message based on category and the recipient's country. Replies inside the 24-hour service window are free.",
            "columns": 4,
            "surface": "canvas",
            "items": [
                {
                    "badge": "Utility",
                    "title": "Transactional Updates",
                    "description": "Order confirmations, shipping alerts, and payment receipts.",
                },
                {
                    "badge": "Authentication",
                    "title": "Verification & OTPs",
                    "description": "One-time passcodes (OTPs) and account verification messages.",
                },
                {
                    "badge": "Marketing",
                    "title": "Promotions & Offers",
                    "description": "Offers, launches, and retargeting campaigns. Needs user opt-in.",
                },
                {
                    "badge": "Free",
                    "title": "Service Window",
                    "description": "Support replies within 24 hours of the customer's message.",
                },
            ],
        },
    },
    {
        "id": "pricing-faq",
        "type": "faq_accordion",
        "data": {
            "eyebrow": "BILLING FAQ",
            "heading": "Frequently Asked Questions",
            "items": [
                {
                    "question": "Can I change my plan later?",
                    "answer": "Yes. You can upgrade or downgrade at any time from your account settings.",
                },
                {
                    "question": "Is the WhatsApp Business API free?",
                    "answer": "Not entirely. Messages sent within the 24-hour customer service window are free. Outbound marketing, utility and authentication messages are charged by Meta per message.",
                },
                {
                    "question": "How does billing work?",
                    "answer": "Plans bill on a recurring basis, monthly or annually, until you cancel.",
                },
                {
                    "question": "What is your cancellation policy?",
                    "answer": "Cancel any time. You won't be charged for the next billing period.",
                },
                {
                    "question": "Can small businesses use the WhatsApp Business API?",
                    "answer": "Yes. Small businesses use it for promotions, order updates, OTPs and customer support, and automation keeps response times low as volume grows.",
                },
                {
                    "question": "Can I add details like a VAT number to my invoice?",
                    "answer": "Yes. You can add custom details such as a VAT number or business address to your invoices.",
                },
            ],
        },
    },
    {
        "id": "pricing-cta",
        "type": "cta_banner",
        "data": {
            "heading": "Ready to connect your enterprise conversations?",
            "subtext": "Tell us about your teams and workflows. We’ll help you explore the right WhatsApp solution for your business.",
            "placeholder": "Enter your work email",
            "cta_label": "Enquiry Now",
            "rating_label": "Free onboarding and setup on every plan",
        },
    },
]

PRODUCTS_BLOCKS = [
    {
        "id": "products-hero",
        "type": "subpage_hero",
        "data": {
            "eyebrow": "OFFICIAL META PARTNER",
            "headline": "Everything You Need to Run Business on WhatsApp",
            "subheadline": "Marketing, sales and support tools in one platform. Pick a product to see what it does, or start with all of them.",
            "breadcrumbs": [{"label": "Home", "href": "/"}, {"label": "Products"}],
            "primary_cta": {"label": "Get Started", "href": "https://connect.qklly.ai/register"},
            "secondary_cta": {"label": "Book a Demo", "href": "/contact"},
        },
    },
    {
        "id": "products-directory",
        "type": "card_grid",
        "data": {
            "eyebrow": "WHATSAPP BUSINESS API PRODUCTS",
            "heading": "Grouped by what your team is trying to do",
            "description": "Explore every channel, automation module, and native integration inside Qklly Connect.",
            "columns": 3,
            "surface": "surface",
            "groups": [
                {
                    "id": "channels",
                    "eyebrow": "CHANNELS",
                    "title": "Instagram Messaging",
                    "description": "Bring Instagram conversations into the same inbox and automations you use for WhatsApp.",
                    "items": [
                        {
                            "badge": "Channel",
                            "title": "Instagram DM Automation",
                            "description": "Turn post/reel comments, story replies, mentions, and keyword DMs into automated sales chats.",
                            "href": "/features/instagram-dm-automation",
                        },
                    ],
                },
                {
                    "id": "marketing",
                    "eyebrow": "MARKETING",
                    "title": "Reach & Convert at Scale",
                    "description": "Campaign tools built for Meta-approved outbound messaging.",
                    "items": [
                        {
                            "badge": "Marketing",
                            "title": "Broadcast",
                            "description": "Send bulk messages to your audience at once.",
                            "href": "/features/broadcast",
                        },
                        {
                            "badge": "Marketing",
                            "title": "Click to WhatsApp Ads",
                            "description": "Turn click-to-WhatsApp ad clicks into chats.",
                            "href": "/features/ctwa",
                        },
                        {
                            "badge": "Marketing",
                            "title": "Drip Campaign",
                            "description": "Run automated, scheduled message sequences.",
                            "href": "/features/drip-campaign",
                        },
                        {
                            "badge": "Marketing",
                            "title": "Catalog",
                            "description": "Showcase your products right inside the chat.",
                            "href": "/features/catalog",
                        },
                        {
                            "badge": "Marketing",
                            "title": "WhatsApp Form / Flow",
                            "description": "Collect structured info with interactive forms.",
                            "href": "/features/whatsapp-forms",
                        },
                        {
                            "badge": "Marketing",
                            "title": "Blue Tick Verification",
                            "description": "Get your business verified on WhatsApp.",
                            "href": "/features/whatsapp-blue-tick",
                        },
                    ],
                },
                {
                    "id": "sales",
                    "eyebrow": "SALES",
                    "title": "Automate Conversations Into Revenue",
                    "description": "Qualify leads, share catalogs, call prospects, and collect payments in-chat.",
                    "items": [
                        {
                            "badge": "Sales",
                            "title": "AI Chatbot",
                            "description": "Automate sales conversations end to end.",
                            "href": "/features/ai-whatsapp-chatbot",
                        },
                        {
                            "badge": "Sales",
                            "title": "WhatsApp Payment",
                            "description": "Accept payments without leaving the chat.",
                            "href": "/features/whatsapp-payments",
                        },
                        {
                            "badge": "Sales",
                            "title": "Interactive Message",
                            "description": "Send order updates with quick-reply buttons.",
                            "href": "/features/whatsapp-interactive-messages",
                        },
                        {
                            "badge": "Sales",
                            "title": "Business Calling API",
                            "description": "Make and receive voice calls directly inside WhatsApp chat threads.",
                            "href": "/features/whatsapp-business-calling-api",
                        },
                    ],
                },
                {
                    "id": "support",
                    "eyebrow": "SUPPORT",
                    "title": "Faster Team Resolution",
                    "description": "Collaborate across every conversation on one shared WhatsApp number.",
                    "items": [
                        {
                            "badge": "Support",
                            "title": "Shared Team Inbox",
                            "description": "Keep every conversation in one shared view with agent assignment.",
                            "href": "/features/whatsapp-team-inbox",
                        },
                        {
                            "badge": "Support",
                            "title": "AI Assistant",
                            "description": "Get smart, ready-to-send response suggestions powered by AnswerNode.",
                            "href": "/features/ai-whatsapp-chatbot",
                        },
                        {
                            "badge": "Support",
                            "title": "Feedback Collection",
                            "description": "Gather customer insights straight from chats with native forms.",
                            "href": "/features/whatsapp-forms",
                        },
                    ],
                },
                {
                    "id": "integrations",
                    "eyebrow": "INTEGRATIONS",
                    "title": "Works With the Tools You Already Use",
                    "description": "Connect your CRM, store, spreadsheets, and logistics stack.",
                    "items": [
                        {
                            "badge": "CRM",
                            "title": "Zoho CRM",
                            "description": "Sync contacts, run segmented campaigns, and track follow-ups.",
                            "href": "/integrations/zoho",
                        },
                        {
                            "badge": "Spreadsheets",
                            "title": "Google Sheets",
                            "description": "Trigger automated, personalized WhatsApp alerts directly from rows.",
                            "href": "/integrations/google-sheets",
                        },
                        {
                            "badge": "E-commerce",
                            "title": "WooCommerce",
                            "description": "Automate order updates, shipping alerts, and abandoned cart recovery.",
                            "href": "/integrations/woocommerce",
                        },
                        {
                            "badge": "E-commerce",
                            "title": "Shopify",
                            "description": "Recover abandoned carts and send instant Shopify order notifications.",
                            "href": "/integrations/shopify",
                        },
                        {
                            "badge": "Logistics",
                            "title": "Shiprocket",
                            "description": "Send real-time delivery updates, tracking links, and reduce RTO.",
                            "href": "/integrations/shiprocket",
                        },
                    ],
                },
            ],
        },
    },
    {
        "id": "products-cta",
        "type": "cta_banner",
        "data": {
            "heading": "Ready to Put WhatsApp on Autopilot?",
            "subtext": "Get started with Qklly Connect, or book a demo to see it configured for your business.",
            "placeholder": "Enter your work email",
            "cta_label": "Get Started",
            "rating_label": "Official Meta Business Partner",
        },
    },
]

SOLUTIONS_BLOCKS = [
    {
        "id": "solutions-hero",
        "type": "subpage_hero",
        "data": {
            "eyebrow": "OFFICIAL META PARTNER",
            "headline": "WhatsApp Solutions Built Around Your Business",
            "subheadline": "Whatever your industry, team or size, find the setup that fits and start talking to customers where they already are.",
            "breadcrumbs": [{"label": "Home", "href": "/"}, {"label": "Solutions"}],
            "primary_cta": {"label": "Get Started", "href": "https://connect.qklly.ai/register"},
            "secondary_cta": {"label": "Book a Demo", "href": "/contact"},
        },
    },
    {
        "id": "solutions-directory",
        "type": "card_grid",
        "data": {
            "eyebrow": "SOLUTIONS",
            "heading": "Find the Right Solution",
            "description": "Browse by industry, by team, or by business type.",
            "columns": 3,
            "surface": "surface",
            "groups": [
                {
                    "id": "industry",
                    "eyebrow": "INDUSTRY",
                    "title": "Built for Your Sector",
                    "description": "Pre-built workflows tailored to high-volume customer journeys.",
                    "items": [
                        {
                            "badge": "Education",
                            "title": "EdTech",
                            "description": "Automate admissions and student queries.",
                            "href": "/solutions/edtech",
                        },
                        {
                            "badge": "Travel",
                            "title": "Travel & Tourism",
                            "description": "Automate bookings and travel updates.",
                            "href": "/solutions/travel-and-tourism",
                        },
                        {
                            "badge": "Healthcare",
                            "title": "Healthcare",
                            "description": "Book quick appointments and send reminders.",
                            "href": "/solutions/healthcare",
                        },
                        {
                            "badge": "Finance",
                            "title": "Banking & Fintech",
                            "description": "Send transaction alerts and account updates.",
                            "href": "/solutions/banking-and-fintech",
                        },
                    ],
                },
                {
                    "id": "team",
                    "eyebrow": "TEAM",
                    "title": "Built for Every Team",
                    "description": "Unify marketing, sales, and support on one WhatsApp Business number.",
                    "items": [
                        {
                            "badge": "Marketing",
                            "title": "WhatsApp Marketing",
                            "description": "Reach customers with automated campaigns and broadcasts.",
                            "href": "/solutions/whatsapp-marketing",
                        },
                        {
                            "badge": "Sales",
                            "title": "WhatsApp Sales CRM",
                            "description": "Qualify leads and move deals forward inside WhatsApp.",
                            "href": "/solutions/whatsapp-sales-crm",
                        },
                        {
                            "badge": "Support",
                            "title": "Customer Support",
                            "description": "Answer FAQs instantly and hand off to your team when needed.",
                            "href": "/solutions/customer-support",
                        },
                    ],
                },
                {
                    "id": "business-type",
                    "eyebrow": "BUSINESS TYPE",
                    "title": "Built for Your Stage",
                    "description": "Scale cleanly from a single operator to multi-department teams.",
                    "items": [
                        {
                            "badge": "SMB",
                            "title": "Small & Medium Business",
                            "description": "Automate and scale without a big team.",
                            "href": "/solutions/small-medium-business",
                        },
                        {
                            "badge": "Enterprise",
                            "title": "Enterprise",
                            "description": "Streamline workflows across departments.",
                            "href": "/solutions/enterprise",
                        },
                    ],
                },
            ],
        },
    },
    {
        "id": "solutions-cta",
        "type": "cta_banner",
        "data": {
            "heading": "Not Sure Where to Start?",
            "subtext": "Tell us about your use case and we'll point you to the right solution.",
            "placeholder": "Enter your work email",
            "cta_label": "Talk to an Expert",
            "rating_label": "Free onboarding and setup on every plan",
        },
    },
]

CORE_PAGES = [
    {
        "slug": "home",
        "title": "Home",
        "page_type": Page.PageType.HOME,
        "status": Page.Status.PUBLISHED,
        "is_homepage": True,
        "seo_title": "WhatsApp Automation Software | Qklly Connect",
        "meta_description": (
            "AI-powered WhatsApp automation for marketing, sales and customer support. "
            "Built on the official WhatsApp Business API."
        ),
        "structured_data_type": Page.SchemaType.SOFTWARE,
        "blocks": HOME_BLOCKS,
    },
    {
        "slug": "pricing",
        "title": "Pricing",
        "page_type": Page.PageType.PRICING,
        "status": Page.Status.PUBLISHED,
        "is_homepage": False,
        "seo_title": "Qklly Connect Pricing — Plans Starting at ₹949/month",
        "meta_description": (
            "Compare Basic, Plus, and Pro WhatsApp Business API automation plans on Qklly Connect. "
            "Free onboarding and setup on every plan."
        ),
        "structured_data_type": Page.SchemaType.FAQ,
        "blocks": PRICING_BLOCKS,
    },
    {
        "slug": "products",
        "title": "Products",
        "page_type": Page.PageType.PRODUCT,
        "status": Page.Status.PUBLISHED,
        "is_homepage": False,
        "seo_title": "WhatsApp Business API Products | Qklly Connect",
        "meta_description": (
            "Explore Qklly Connect products for WhatsApp marketing, sales, customer support, "
            "Instagram DM automation, and native integrations."
        ),
        "structured_data_type": Page.SchemaType.WEBPAGE,
        "blocks": PRODUCTS_BLOCKS,
    },
    {
        "slug": "solutions",
        "title": "Solutions",
        "page_type": Page.PageType.SOLUTION,
        "status": Page.Status.PUBLISHED,
        "is_homepage": False,
        "seo_title": "WhatsApp Solutions by Industry, Team & Business Type | Qklly Connect",
        "meta_description": (
            "Browse WhatsApp Business API automation solutions by industry, team, and business size "
            "on Qklly Connect."
        ),
        "structured_data_type": Page.SchemaType.WEBPAGE,
        "blocks": SOLUTIONS_BLOCKS,
    },
]
