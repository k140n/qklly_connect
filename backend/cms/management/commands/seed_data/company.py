"""Company & legal pages (/about, /contact, /privacy, /terms)."""

from cms.models import Page

COMPANY_PAGES = [
    {
        "slug": "about",
        "title": "About Qklly Connect",
        "page_type": Page.PageType.LANDING,
        "status": Page.Status.PUBLISHED,
        "seo_title": "About Qklly Connect | Official WhatsApp Business API Partner",
        "meta_description": (
            "Learn how Qklly Connect helps SMBs and enterprises automate marketing, sales, "
            "and customer support on the official WhatsApp Business API."
        ),
        "structured_data_type": Page.SchemaType.WEBPAGE,
        "blocks": [
            {
                "id": "about-hero",
                "type": "subpage_hero",
                "data": {
                    "eyebrow": "ABOUT US",
                    "headline": "Putting Every Customer Conversation on Autopilot",
                    "subheadline": (
                        "Qklly Connect is an AI-powered WhatsApp automation platform built on "
                        "the official WhatsApp Business API to help businesses market, sell, "
                        "and support faster."
                    ),
                    "breadcrumbs": [
                        {"label": "Home", "href": "/"},
                        {"label": "About"},
                    ],
                    "primary_cta": {
                        "label": "Get Started Free",
                        "href": "https://connect.qklly.ai/register",
                    },
                    "secondary_cta": {
                        "label": "Contact Us",
                        "href": "/contact",
                    },
                },
            },
            {
                "id": "about-pillars",
                "type": "card_grid",
                "data": {
                    "eyebrow": "WHAT WE STAND FOR",
                    "heading": "Built for compliance, speed, and real teams",
                    "description": "Everything we ship is designed to stay simple for SMBs and dependable at enterprise scale.",
                    "columns": 3,
                    "surface": "surface",
                    "items": [
                        {
                            "badge": "Official API",
                            "title": "Meta-Approved Infrastructure",
                            "description": "Built exclusively on the official WhatsApp Business API so your messaging stays compliant and reliable.",
                        },
                        {
                            "badge": "AI-First",
                            "title": "Practical AI Automation",
                            "description": "No-code AI AnswerNode chatbots and flows that resolve routine queries and hand off seamlessly to humans.",
                        },
                        {
                            "badge": "Human Support",
                            "title": "Guided Onboarding",
                            "description": "Free onboarding and setup on every plan—from verification and templates to connecting your tools.",
                        },
                    ],
                },
            },
            {
                "id": "about-cta",
                "type": "cta_banner",
                "data": {
                    "heading": "Want to see Qklly Connect in action?",
                    "placeholder": "Enter your work email",
                    "cta_label": "Try for free",
                    "rating_label": "Trusted by growing teams across India & globally",
                },
            },
        ],
    },
    {
        "slug": "contact",
        "title": "Contact Us",
        "page_type": Page.PageType.LANDING,
        "status": Page.Status.PUBLISHED,
        "seo_title": "Contact Qklly Connect | Book a WhatsApp API Demo",
        "meta_description": (
            "Talk to the Qklly Connect team to book a demo, migrate your WhatsApp number, "
            "or get help with official WhatsApp Business API onboarding."
        ),
        "structured_data_type": Page.SchemaType.WEBPAGE,
        "blocks": [
            {
                "id": "contact-hero",
                "type": "subpage_hero",
                "data": {
                    "eyebrow": "CONTACT US",
                    "headline": "Let’s Talk About Your WhatsApp Automation",
                    "subheadline": (
                        "Book a live walkthrough, ask about pricing and Meta charges, "
                        "or get help migrating your existing business number."
                    ),
                    "breadcrumbs": [
                        {"label": "Home", "href": "/"},
                        {"label": "Contact"},
                    ],
                    "primary_cta": {
                        "label": "Chat on WhatsApp",
                        "href": "https://wa.me/917994177751",
                    },
                    "secondary_cta": {
                        "label": "View Pricing",
                        "href": "/pricing",
                    },
                },
            },
            {
                "id": "contact-form",
                "type": "contact_form",
                "data": {
                    "eyebrow": "SEND A MESSAGE",
                    "heading": "Talk to our team",
                    "description": "Share your goals and we’ll get back to you within one business day.",
                    "submit_label": "Send Message",
                    "source_page": "/contact",
                    "info_items": [
                        {
                            "label": "WhatsApp Demo",
                            "value": "+91 79941 77751",
                            "href": "https://wa.me/917994177751",
                        },
                        {
                            "label": "Get Started",
                            "value": "connect.qklly.ai/register",
                            "href": "https://connect.qklly.ai/register",
                        },
                    ],
                },
            },
        ],
    },
    {
        "slug": "privacy",
        "title": "Privacy Policy",
        "page_type": Page.PageType.LEGAL,
        "status": Page.Status.PUBLISHED,
        "seo_title": "Privacy Policy | Qklly Connect",
        "meta_description": (
            "Read how Qklly Connect collects, uses, stores, and protects business and "
            "contact information across our website and platform."
        ),
        "structured_data_type": Page.SchemaType.WEBPAGE,
        "blocks": [
            {
                "id": "privacy-hero",
                "type": "subpage_hero",
                "data": {
                    "eyebrow": "LEGAL",
                    "headline": "Privacy Policy",
                    "subheadline": "How Qklly Connect collects, uses, and protects your information.",
                    "breadcrumbs": [
                        {"label": "Home", "href": "/"},
                        {"label": "Privacy Policy"},
                    ],
                },
            },
            {
                "id": "privacy-body",
                "type": "rich_text",
                "data": {
                    "updated_at": "December 2026",
                    "sections": [
                        {
                            "id": "information-we-collect",
                            "heading": "Information We Collect",
                            "body": (
                                "We collect information you provide directly when you request a demo, "
                                "create an account, submit a contact form, or communicate with our team."
                            ),
                            "bullets": [
                                "Contact details such as name, work email, phone number, and company name.",
                                "Account and configuration details needed to deliver WhatsApp and Instagram automation.",
                                "Basic usage and technical data used to keep the website secure and reliable.",
                            ],
                        },
                        {
                            "id": "how-we-use-information",
                            "heading": "How We Use Information",
                            "body": (
                                "We use collected information solely to provide, support, and improve "
                                "Qklly Connect, respond to inquiries, assist with Meta onboarding, and "
                                "comply with applicable legal obligations."
                            ),
                        },
                        {
                            "id": "data-protection",
                            "heading": "Data Security & Retention",
                            "body": (
                                "We apply industry-standard administrative and technical safeguards to "
                                "protect your data. Information is retained only for as long as necessary "
                                "to fulfill the purposes described in this policy or as required by law."
                            ),
                        },
                        {
                            "id": "contact-privacy",
                            "heading": "Questions About Privacy",
                            "body": (
                                "If you have questions about this policy or wish to update or delete your "
                                "contact information, please reach out through our Contact page."
                            ),
                        },
                    ],
                },
            },
        ],
    },
    {
        "slug": "terms",
        "title": "Terms & Conditions",
        "page_type": Page.PageType.LEGAL,
        "status": Page.Status.PUBLISHED,
        "seo_title": "Terms & Conditions | Qklly Connect",
        "meta_description": (
            "Review the terms and conditions governing the use of the Qklly Connect website "
            "and WhatsApp Business API automation platform."
        ),
        "structured_data_type": Page.SchemaType.WEBPAGE,
        "blocks": [
            {
                "id": "terms-hero",
                "type": "subpage_hero",
                "data": {
                    "eyebrow": "LEGAL",
                    "headline": "Terms & Conditions",
                    "subheadline": "The terms governing your use of Qklly Connect services and website.",
                    "breadcrumbs": [
                        {"label": "Home", "href": "/"},
                        {"label": "Terms & Conditions"},
                    ],
                },
            },
            {
                "id": "terms-body",
                "type": "rich_text",
                "data": {
                    "updated_at": "December 2026",
                    "sections": [
                        {
                            "id": "acceptance",
                            "heading": "Acceptance of Terms",
                            "body": (
                                "By accessing or using Qklly Connect, you agree to comply with these terms "
                                "as well as all applicable Meta, WhatsApp Business Platform, and Instagram "
                                "platform policies."
                            ),
                        },
                        {
                            "id": "acceptable-use",
                            "heading": "Messaging Compliance",
                            "body": (
                                "You are responsible for obtaining valid customer opt-ins before sending "
                                "marketing messages and for ensuring all message templates and automated "
                                "replies follow applicable laws and WhatsApp Business policies."
                            ),
                        },
                        {
                            "id": "billing",
                            "heading": "Plans & Third-Party Charges",
                            "body": (
                                "Subscription fees cover access to the Qklly Connect platform as listed on "
                                "our Pricing page. Meta’s official conversation or message charges are billed "
                                "separately according to Meta’s current rate card."
                            ),
                        },
                        {
                            "id": "changes",
                            "heading": "Updates to These Terms",
                            "body": (
                                "We may update these terms from time to time to reflect product or regulatory "
                                "changes. Continued use of the platform after updates constitutes acceptance."
                            ),
                        },
                    ],
                },
            },
        ],
    },
]
