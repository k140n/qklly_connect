from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand
from django.utils import timezone

from cms.models import GlobalSettings, Page, Redirect


HOME_BLOCKS = [
    {
        "id": "hero-1",
        "type": "hero_showcase",
        "data": {
            "eyebrow": "Meta Official Partner",
            "headline": "AI WhatsApp Automation That Turns Chats Into Sales",
            "subheadline": (
                "Turn every WhatsApp and website visitor into a paying customer with "
                "Qklly Connect—an AI chatbot that answers instantly, qualifies leads, "
                "books meetings, and hands off to your team when it matters."
            ),
            "primary_cta": {"label": "Get Started Free", "href": "https://connect.qklly.ai/register"},
            "secondary_cta": {"label": "Book a Demo", "href": "https://wa.me/917994177751"},
            "floating_channels": ["WhatsApp", "Instagram", "Shopify", "Zoho"],
        },
    },
    {
        "id": "logos-1",
        "type": "logo_strip",
        "data": {
            "title": "Works with the tools you already run your business on",
            "logos": ["Shiprocket", "Zoho", "Google Sheets", "n8n", "Shopify", "WooCommerce", "GoTab", "Wortal"],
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
        "id": "split-1",
        "type": "split_feature",
        "data": {
            "eyebrow": "AI ANSWER-NODE",
            "heading": "AI chatbot that sells while you sleep",
            "description": "Connect your Official WhatsApp Business API and let Qklly qualify leads, recommend products, and hand off seamlessly.",
            "bullets": [
                "Answers customer questions 24/7 with AI AnswerNode",
                "Recommends products via in-chat WhatsApp Catalog",
                "Tracks Shopify & WooCommerce orders automatically",
                "Qualifies leads via interactive WhatsApp Forms & Flows",
                "Escalates to human agents in one Shared Team Inbox",
            ],
            "cta": {"label": "Try for free", "href": "https://connect.qklly.ai/register"},
        },
    },
    {
        "id": "workflow-1",
        "type": "workflow_steps",
        "data": {
            "eyebrow": "HOW IT WORKS",
            "heading": "Onboarding, zero guesswork",
            "steps": [
                {"step": "01", "title": "Connect your channels", "description": "Link Official WhatsApp API, Instagram DM, and your store in minutes."},
                {"step": "02", "title": "Train your AI Chatbot", "description": "Upload docs or URLs to power AnswerNode and build no-code flows."},
                {"step": "03", "title": "AI starts selling", "description": "Launch Click-to-WhatsApp ads, drip sequences, and automated replies."},
                {"step": "04", "title": "Scale with your team", "description": "Route complex conversations to agents in one Shared Team Inbox."},
            ],
            "cta": {"label": "Get Started", "href": "https://connect.qklly.ai/register"},
        },
    },
    {
        "id": "bento-1",
        "type": "feature_bento",
        "data": {
            "eyebrow": "OUR FEATURES",
            "heading": "Everything you need, on one WhatsApp number",
            "features": [
                {
                    "key": "ai_support",
                    "title": "AI Customer Support",
                    "description": "Resolve 80% of repetitive queries instantly with AI AnswerNode.",
                    "bullets": ["Trained on your website & PDFs", "Multi-language replies", "Zero-hallucination guardrails"],
                },
                {
                    "key": "broadcast_ctwa",
                    "title": "Broadcast & CTWA Ads",
                    "description": "Send Meta-approved bulk campaigns and convert Click-to-WhatsApp ad leads.",
                },
                {
                    "key": "human_takeover",
                    "title": "Live Human Takeover",
                    "description": "Step into any AI conversation instantly with full customer context.",
                },
                {
                    "key": "shared_inbox",
                    "title": "Shared Team Inbox",
                    "description": "Collaborate across marketing, sales, and support on one number.",
                },
                {
                    "key": "voice_calling",
                    "title": "WhatsApp Calling & Voice",
                    "description": "Handle WhatsApp Business Calling API and voice notes with transcripts.",
                },
                {
                    "key": "catalog_payments",
                    "title": "Catalog & Payments",
                    "description": "Share interactive product catalogs and collect WhatsApp Payments in-chat.",
                },
            ],
        },
    },
    {
        "id": "integrations-1",
        "type": "integrations_strip",
        "data": {
            "eyebrow": "INTEGRATIONS",
            "heading": "Works with the tools you already use",
            "description": "Sync leads, orders, and webhooks with your CRM and e-commerce stack automatically.",
            "tools": ["WhatsApp", "Instagram", "Shopify", "WooCommerce", "Zoho", "Shiprocket", "Google Sheets", "n8n"],
            "cta": {"label": "View all integrations", "href": "/products"},
        },
    },
    {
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
                    "annual_price": "₹790",
                    "period": "/ month",
                    "description": "For startups getting started with WhatsApp & Instagram automation.",
                    "cta_label": "Start Basic Plan",
                    "cta_href": "https://connect.qklly.ai/register",
                    "highlighted": False,
                    "features": [
                        "Official WhatsApp + Instagram",
                        "30,000 broadcasts / month",
                        "Shared team inbox (Admin)",
                        "AI AnswerNode chatbot & 1 Form",
                        "REST API (20 calls/min)",
                    ],
                },
                {
                    "name": "Plus",
                    "badge": "Bestseller",
                    "monthly_price": "₹1,999",
                    "annual_price": "₹1,665",
                    "period": "/ month",
                    "description": "For growing businesses scaling marketing, sales, and support.",
                    "cta_label": "Go Plus Plan",
                    "cta_href": "https://connect.qklly.ai/register",
                    "highlighted": True,
                    "features": [
                        "5,00,000 broadcasts / month",
                        "10 team agents & agent transfer",
                        "Shopify order & cart updates",
                        "Click tracking & retargeting",
                        "Call recording & transcripts",
                    ],
                },
                {
                    "name": "Pro",
                    "badge": "",
                    "monthly_price": "₹6,499",
                    "annual_price": "₹5,415",
                    "period": "/ month",
                    "description": "For mid-size and large teams needing unlimited scale.",
                    "cta_label": "Go Pro Plan",
                    "cta_href": "https://connect.qklly.ai/register",
                    "highlighted": False,
                    "features": [
                        "Unlimited broadcasts",
                        "30 team agents & IP restriction",
                        "50 WhatsApp forms & 1,000 IG rules",
                        "Unlimited AnswerNode crawls",
                        "Dedicated priority support",
                    ],
                },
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
                    "role": "Growth & Operations Lead",
                    "rating": "5.0",
                    "quote": "Qklly Connect automated our WhatsApp lead qualification and cut response times from hours to seconds.",
                },
                {
                    "author": "Anushka G",
                    "role": "E-Commerce Founder",
                    "rating": "5.0",
                    "quote": "Cart recovery and Shopify order updates on WhatsApp paid for our Plus plan in the very first week.",
                },
                {
                    "author": "Sanskar Jain",
                    "role": "Head of Sales",
                    "rating": "5.0",
                    "quote": "Our whole sales and support team works out of one shared inbox without worrying about number bans.",
                },
            ],
        },
    },
    {
        "id": "faq-1",
        "type": "faq_accordion",
        "data": {
            "eyebrow": "FAQ",
            "heading": "Questions? We have the answers.",
            "items": [
                {
                    "question": "Does Qklly Connect use the Official WhatsApp Business API?",
                    "answer": "Yes. Qklly Connect is built on the official Meta-approved WhatsApp Business API, protecting your number from bans and enabling Blue Tick verification.",
                },
                {
                    "question": "How does the AI AnswerNode chatbot work?",
                    "answer": "You can train AI AnswerNode on your website URLs, product catalog, and PDFs so it answers customer questions accurately 24/7 and hands off to humans when needed.",
                },
                {
                    "question": "Can multiple agents use one WhatsApp number?",
                    "answer": "Yes. With the Shared Team Inbox, your marketing, sales, and support agents can collaborate on a single WhatsApp Business number simultaneously.",
                },
                {
                    "question": "Does Qklly integrate with Shopify, Zoho, and WooCommerce?",
                    "answer": "Yes. Native integrations sync order updates, abandoned cart reminders, and CRM leads automatically.",
                },
                {
                    "question": "How quickly can we get started?",
                    "answer": "Onboarding takes minutes. Our team helps with WABA setup, template approvals, and chatbot configuration with zero guesswork.",
                },
            ],
        },
    },
    {
        "id": "cta-1",
        "type": "cta_banner",
        "data": {
            "heading": "Ready to put WhatsApp on autopilot?",
            "subtext": "Join businesses automating marketing, sales, and support with Qklly Connect.",
            "placeholder": "Enter your work email",
            "cta_label": "Try for free",
            "rating_label": "Trusted by growing teams across India & globally",
        },
    },
]


class Command(BaseCommand):
    help = "Seed initial GlobalSettings, Home page, Pricing page, redirects, and dev admin user."

    def handle(self, *args, **options):
        User = get_user_model()
        if not User.objects.filter(is_superuser=True).exists():
            User.objects.create_superuser("admin", "admin@qklly.ai", "admin123")
            self.stdout.write(self.style.WARNING("Created dev superuser: admin / admin123"))

        settings_obj = GlobalSettings.load()
        settings_obj.site_name = "Qklly Connect"
        settings_obj.tagline = "AI-Powered WhatsApp Business Automation"
        settings_obj.primary_cta_label = "Get Started"
        settings_obj.primary_cta_url = "https://connect.qklly.ai/register"
        settings_obj.whatsapp_number = "917994177751"
        settings_obj.navbar_links = [
            {"label": "Products", "href": "/products"},
            {"label": "Solutions", "href": "/solutions"},
            {"label": "Pricing", "href": "/pricing"},
            {"label": "Reviews", "href": "/#reviews-1"},
            {"label": "FAQ", "href": "/#faq-1"},
        ]
        settings_obj.footer_columns = [
            {
                "title": "Platform",
                "links": [
                    {"label": "WhatsApp Business API", "href": "/products"},
                    {"label": "WhatsApp Marketing", "href": "/solutions/whatsapp-marketing"},
                    {"label": "WhatsApp Sales CRM", "href": "/solutions/whatsapp-sales-crm"},
                    {"label": "Pricing", "href": "/pricing"},
                ],
            },
            {
                "title": "Features",
                "links": [
                    {"label": "Broadcasts", "href": "/features/broadcast"},
                    {"label": "Click to WhatsApp Ads", "href": "/features/ctwa"},
                    {"label": "AI Chatbot", "href": "/features/ai-whatsapp-chatbot"},
                    {"label": "Shared Team Inbox", "href": "/features/whatsapp-team-inbox"},
                ],
            },
            {
                "title": "Integrations",
                "links": [
                    {"label": "Shopify", "href": "/integrations/shopify"},
                    {"label": "WooCommerce", "href": "/integrations/woocommerce"},
                    {"label": "Zoho CRM", "href": "/integrations/zoho"},
                    {"label": "Google Sheets", "href": "/integrations/google-sheets"},
                ],
            },
            {
                "title": "Company",
                "links": [
                    {"label": "About Us", "href": "/about"},
                    {"label": "Contact Us", "href": "/contact"},
                    {"label": "Privacy Policy", "href": "/privacy"},
                    {"label": "Terms & Conditions", "href": "/terms"},
                ],
            },
        ]
        settings_obj.trust_badges = ["Meta Business Partner", "GDPR", "ISO Certified", "DPDP Certified"]
        settings_obj.save()

        home_page, _ = Page.objects.update_or_create(
            slug="home",
            defaults={
                "title": "Home",
                "page_type": Page.PageType.HOME,
                "status": Page.Status.PUBLISHED,
                "is_homepage": True,
                "seo_title": "Qklly Connect — AI WhatsApp Business Automation Platform",
                "meta_description": (
                    "Automate marketing, sales, and customer support on Official WhatsApp Business API "
                    "with Qklly Connect AI chatbot and shared team inbox."
                ),
                "structured_data_type": Page.SchemaType.SOFTWARE,
                "blocks": HOME_BLOCKS,
                "published_at": timezone.now(),
            },
        )

        Page.objects.update_or_create(
            slug="pricing",
            defaults={
                "title": "Pricing",
                "page_type": Page.PageType.PRICING,
                "status": Page.Status.PUBLISHED,
                "is_homepage": False,
                "seo_title": "Qklly Connect Pricing — Plans Starting at ₹949/month",
                "meta_description": "Compare Basic, Plus, and Pro WhatsApp Business API automation plans on Qklly Connect.",
                "structured_data_type": Page.SchemaType.FAQ,
                "blocks": [HOME_BLOCKS[7], HOME_BLOCKS[9], HOME_BLOCKS[10]],
                "published_at": timezone.now(),
            },
        )

        legacy_redirects = [
            ("/index.html", "/"),
            ("/pricing.html", "/pricing"),
            ("/products.html", "/products"),
            ("/solutions.html", "/solutions"),
            ("/about.html", "/about"),
            ("/contact.html", "/contact"),
            ("/privacy.html", "/privacy"),
            ("/terms.html", "/terms"),
            ("/broadcast.html", "/features/broadcast"),
            ("/ctwa.html", "/features/ctwa"),
            ("/ai-whatsapp-chatbot.html", "/features/ai-whatsapp-chatbot"),
            ("/whatsapp-team-inbox.html", "/features/whatsapp-team-inbox"),
            ("/shopify.html", "/integrations/shopify"),
            ("/zoho.html", "/integrations/zoho"),
        ]
        for src, dst in legacy_redirects:
            Redirect.objects.get_or_create(
                source_path=src,
                defaults={"target_path": dst, "status_code": 301, "is_active": True},
            )

        self.stdout.write(
            self.style.SUCCESS(f"Seeded GlobalSettings, Home ({home_page.id}), Pricing, and {len(legacy_redirects)} redirects.")
        )

