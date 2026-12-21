"""Site-wide GlobalSettings seed values (mega-menu navbar, footer, branding, trust badges)."""

GLOBAL_SETTINGS = {
    "site_name": "Qklly Connect",
    "tagline": "AI-Powered WhatsApp Business Automation",
    "primary_cta_label": "Book a Demo",
    "primary_cta_url": "https://wa.me/917994177751",
    "whatsapp_number": "917994177751",
    "navbar_links": [
        {
            "label": "Products",
            "href": "/products",
            "groups": [
                {
                    "title": "Channels",
                    "links": [
                        {"label": "WhatsApp", "href": "/products#whatsapp"},
                        {"label": "Instagram", "href": "/features/instagram-dm-automation"},
                        {"label": "Website chat widget", "href": "/features/ai-whatsapp-chatbot"},
                        {"label": "Calling API", "href": "/features/whatsapp-business-calling-api"},
                    ],
                },
                {
                    "title": "Marketing",
                    "links": [
                        {"label": "Broadcast", "href": "/features/broadcast"},
                        {"label": "Click-to-WhatsApp ads", "href": "/features/ctwa"},
                        {"label": "Drip campaigns", "href": "/features/drip-campaign"},
                        {"label": "Forms and flows", "href": "/features/whatsapp-forms"},
                        {"label": "Blue Tick", "href": "/features/whatsapp-blue-tick"},
                    ],
                },
                {
                    "title": "Sales",
                    "links": [
                        {"label": "AI chatbot", "href": "/features/ai-whatsapp-chatbot"},
                        {"label": "Catalog", "href": "/features/catalog"},
                        {"label": "Payments", "href": "/features/whatsapp-payments"},
                        {"label": "Interactive messages", "href": "/features/whatsapp-interactive-messages"},
                    ],
                },
                {
                    "title": "Support",
                    "links": [
                        {"label": "Team inbox", "href": "/features/whatsapp-team-inbox"},
                    ],
                },
            ],
            "all_link": {"label": "See all products", "href": "/products"},
        },
        {
            "label": "Solutions",
            "href": "/solutions",
            "groups": [
                {
                    "title": "By team",
                    "links": [
                        {"label": "Marketing", "href": "/solutions/whatsapp-marketing"},
                        {"label": "Sales", "href": "/solutions/whatsapp-sales-crm"},
                        {"label": "Support", "href": "/solutions/customer-support"},
                    ],
                },
                {
                    "title": "By industry",
                    "links": [
                        {"label": "E-commerce", "href": "/integrations/shopify"},
                        {"label": "Education", "href": "/solutions/edtech"},
                        {"label": "Travel", "href": "/solutions/travel-and-tourism"},
                        {"label": "Healthcare", "href": "/solutions/healthcare"},
                        {"label": "Finance", "href": "/solutions/banking-and-fintech"},
                    ],
                },
                {
                    "title": "By size",
                    "links": [
                        {"label": "SMB", "href": "/solutions/small-medium-business"},
                        {"label": "Enterprise", "href": "/solutions/enterprise"},
                    ],
                },
            ],
            "all_link": {"label": "See all solutions", "href": "/solutions"},
        },
        {
            "label": "Integrations",
            "href": "/products#integrations",
            "groups": [
                {
                    "title": "Stores",
                    "links": [
                        {"label": "Shopify", "href": "/integrations/shopify"},
                        {"label": "WooCommerce", "href": "/integrations/woocommerce"},
                        {"label": "Shiprocket", "href": "/integrations/shiprocket"},
                    ],
                },
                {
                    "title": "CRM & data",
                    "links": [
                        {"label": "Zoho", "href": "/integrations/zoho"},
                        {"label": "Google Sheets", "href": "/integrations/google-sheets"},
                    ],
                },
            ],
            "all_link": {"label": "All integrations", "href": "/products#integrations"},
        },
        {"label": "Pricing", "href": "/pricing"},
        {"label": "FAQs", "href": "/#faq-1"},
    ],
    "footer_columns": [
        {
            "title": "Products",
            "links": [
                {"label": "WhatsApp API", "href": "/products#whatsapp"},
                {"label": "Instagram", "href": "/features/instagram-dm-automation"},
                {"label": "Broadcast", "href": "/features/broadcast"},
                {"label": "AI chatbot", "href": "/features/ai-whatsapp-chatbot"},
                {"label": "All products", "href": "/products"},
            ],
        },
        {
            "title": "Solutions",
            "links": [
                {"label": "Marketing", "href": "/solutions/whatsapp-marketing"},
                {"label": "Sales", "href": "/solutions/whatsapp-sales-crm"},
                {"label": "Support", "href": "/solutions/customer-support"},
                {"label": "SMB", "href": "/solutions/small-medium-business"},
                {"label": "Enterprise", "href": "/solutions/enterprise"},
            ],
        },
        {
            "title": "Integrations",
            "links": [
                {"label": "Zoho", "href": "/integrations/zoho"},
                {"label": "Shopify", "href": "/integrations/shopify"},
                {"label": "WooCommerce", "href": "/integrations/woocommerce"},
                {"label": "Google Sheets", "href": "/integrations/google-sheets"},
                {"label": "Shiprocket", "href": "/integrations/shiprocket"},
            ],
        },
        {
            "title": "Resources",
            "links": [
                {"label": "FAQs", "href": "/#faq-1"},
                {"label": "All solutions", "href": "/solutions"},
                {"label": "Team inbox", "href": "/features/whatsapp-team-inbox"},
            ],
        },
        {
            "title": "Company",
            "links": [
                {"label": "About us", "href": "/about"},
                {"label": "Contact", "href": "/contact"},
                {"label": "Pricing", "href": "/pricing"},
                {"label": "Privacy policy", "href": "/privacy"},
                {"label": "Terms", "href": "/terms"},
            ],
        },
    ],
    "trust_badges": ["Meta Business Partner", "GDPR", "ISO Certified", "DPDP Certified"],
}
