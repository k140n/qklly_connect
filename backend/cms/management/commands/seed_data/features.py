"""Product & feature landing pages (/features/<slug>).

Phase 2 (Channels & Marketing — 7 pages):
  1. features/instagram-dm-automation
  2. features/broadcast
  3. features/ctwa
  4. features/drip-campaign
  5. features/catalog
  6. features/whatsapp-forms
  7. features/whatsapp-blue-tick
"""

from cms.models import Page

FEATURE_PAGES = [
    # -----------------------------------------------------------------------
    # 1. Instagram DM Automation
    # -----------------------------------------------------------------------
    {
        "slug": "features/instagram-dm-automation",
        "title": "Instagram DM Automation",
        "page_type": Page.PageType.FEATURE,
        "status": Page.Status.PUBLISHED,
        "seo_title": "Instagram DM Automation - Comment to DM & Auto-Reply | Qklly Connect",
        "meta_description": (
            "Reply to every Instagram comment, story reply, mention, and DM within seconds. "
            "Qualify leads automatically inside the same shared inbox as WhatsApp."
        ),
        "structured_data_type": Page.SchemaType.FAQ,
        "blocks": [
            {
                "id": "ig-hero",
                "type": "subpage_hero",
                "data": {
                    "eyebrow": "INSTAGRAM CHANNEL",
                    "headline": "Turn Instagram Comments into Customers",
                    "subheadline": (
                        "Reply to every comment, story reply and DM within seconds. Qualify leads "
                        "automatically and let your team step in only when a conversation needs a personal touch."
                    ),
                    "breadcrumbs": [
                        {"label": "Home", "href": "/"},
                        {"label": "Products", "href": "/products"},
                        {"label": "Instagram DM Automation"},
                    ],
                    "primary_cta": {"label": "Get Started Free", "href": "https://connect.qklly.ai/register"},
                    "secondary_cta": {"label": "Book a Demo", "href": "/contact"},
                    "stats": [
                        {"value": "7", "label": "Automation triggers"},
                        {"value": "1", "label": "Shared team inbox"},
                        {"value": "3", "label": "Steps to go live"},
                        {"value": "24/7", "label": "Instant auto-replies"},
                    ],
                },
            },
            {
                "id": "ig-triggers",
                "type": "card_grid",
                "data": {
                    "eyebrow": "AUTOMATION TRIGGERS",
                    "heading": "Reply to Everything. Automatically.",
                    "description": "Start a relevant DM conversation the moment someone interacts with your content.",
                    "columns": 3,
                    "surface": "surface",
                    "items": [
                        {
                            "badge": "Comment to DM",
                            "title": "Post & Reel Comments",
                            "description": "Send a DM when someone comments a keyword like “PRICE” or “LINK” on your post or reel.",
                        },
                        {
                            "badge": "Reels",
                            "title": "Reel Comment Reply",
                            "description": "Reply publicly to reel comments and follow up privately with product links.",
                        },
                        {
                            "badge": "Stories",
                            "title": "Story Replies",
                            "description": "Respond instantly when someone replies to your story—like sending your menu for “MENU”.",
                        },
                        {
                            "badge": "Stories",
                            "title": "Story Mentions",
                            "description": "Thank people automatically whenever they tag your brand and start a conversation.",
                        },
                        {
                            "badge": "DMs",
                            "title": "Keyword DMs",
                            "description": "Spot keywords in incoming DMs and return instant answers like opening hours or pricing.",
                        },
                        {
                            "badge": "Ads",
                            "title": "Sponsored Ad Comment Reply",
                            "description": "Automatically DM anyone who comments on your Instagram ads to capture high-intent leads.",
                        },
                        {
                            "badge": "Inbox",
                            "title": "Welcome Message & Starters",
                            "description": "Greet new chats instantly and show up to 4 quick-reply conversation starters.",
                        },
                        {
                            "badge": "Live",
                            "title": "Live Comment Auto-Reply",
                            "description": "DM viewers who comment during an Instagram Live to capture leads on the spot.",
                        },
                        {
                            "badge": "AI + Inbox",
                            "title": "AI Chatbot & Shared Inbox",
                            "description": "Build no-code flows and manage Instagram DMs and WhatsApp together in one inbox.",
                        },
                    ],
                },
            },
            {
                "id": "ig-steps",
                "type": "workflow_steps",
                "data": {
                    "eyebrow": "HOW IT WORKS",
                    "heading": "Set It Up in Three Steps",
                    "steps": [
                        {
                            "step": "01",
                            "title": "Connect your Instagram",
                            "description": "Link your Instagram Business or Creator account with Meta's official login in about two minutes.",
                        },
                        {
                            "step": "02",
                            "title": "Set a trigger & reply",
                            "description": "Pick a post, reel, story, or keyword and design your DM flow with buttons, images, and links.",
                        },
                        {
                            "step": "03",
                            "title": "Switch it on",
                            "description": "Let Qklly handle replies, tag each lead, and alert your team whenever a human is needed.",
                        },
                        {
                            "step": "04",
                            "title": "Convert in one inbox",
                            "description": "Assign chats, add internal notes, and manage Instagram alongside WhatsApp effortlessly.",
                        },
                    ],
                    "cta": {"label": "Connect Instagram", "href": "https://connect.qklly.ai/register"},
                },
            },
            {
                "id": "ig-faq",
                "type": "faq_accordion",
                "data": {
                    "eyebrow": "FAQ",
                    "heading": "Questions about Instagram DM Automation",
                    "items": [
                        {
                            "question": "Can I manage Instagram DMs and WhatsApp in the same inbox?",
                            "answer": "Yes. The Qklly shared team inbox lets your team handle Instagram DMs and WhatsApp chats in one place, assign conversations, track leads and reply quickly.",
                        },
                        {
                            "question": "What Instagram automation triggers does Qklly support?",
                            "answer": "Qklly supports post and reel comments, story replies, story mentions, keyword DMs, sponsored ad comments, Live comments, and welcome message starters.",
                        },
                        {
                            "question": "Is auto DM on Instagram safe to use?",
                            "answer": "Yes. Qklly connects through Meta's official Instagram API login, keeping your account compliant and your password private.",
                        },
                        {
                            "question": "Do I need an Instagram Business or Creator account?",
                            "answer": "Yes. Meta requires an Instagram Business or Creator account linked to a Facebook Page to enable official DM automation.",
                        },
                        {
                            "question": "Does it work with Instagram Ads?",
                            "answer": "Yes. You can automatically send DMs to people who comment on your sponsored posts and ads, either by keyword or for every comment.",
                        },
                    ],
                },
            },
            {
                "id": "ig-cta",
                "type": "cta_banner",
                "data": {
                    "heading": "Ready to turn every comment into a lead?",
                    "subtext": "Connect Instagram and WhatsApp in one Qklly Connect inbox today.",
                    "placeholder": "Enter your work email",
                    "cta_label": "Try for free",
                    "rating_label": "Official Meta Business Partner",
                },
            },
        ],
    },
    # -----------------------------------------------------------------------
    # 2. Broadcast
    # -----------------------------------------------------------------------
    {
        "slug": "features/broadcast",
        "title": "WhatsApp Broadcast Campaigns",
        "page_type": Page.PageType.FEATURE,
        "status": Page.Status.PUBLISHED,
        "seo_title": "Send Bulk Broadcast on WhatsApp via Business API | Qklly Connect",
        "meta_description": (
            "Send personalized bulk WhatsApp broadcasts, offers, and updates to thousands of "
            "opted-in contacts using the Official WhatsApp Business API."
        ),
        "structured_data_type": Page.SchemaType.FAQ,
        "blocks": [
            {
                "id": "bc-hero",
                "type": "subpage_hero",
                "data": {
                    "image_url": "/images/pages/broadcast-hero.png",
                    "image_alt": "WhatsApp Broadcasting",
                    "eyebrow": "MARKETING",
                    "headline": "Send Bulk Broadcast to Your Customers on WhatsApp",
                    "subheadline": (
                        "Broadcast personalized updates, offers, and announcements instantly to thousands "
                        "of contacts on WhatsApp with just one click using the Official Business API."
                    ),
                    "breadcrumbs": [
                        {"label": "Home", "href": "/"},
                        {"label": "Products", "href": "/products"},
                        {"label": "Broadcast"},
                    ],
                    "primary_cta": {"label": "Start Broadcasting", "href": "https://connect.qklly.ai/register"},
                    "secondary_cta": {"label": "Book a Demo", "href": "/contact"},
                },
            },
            {
                "id": "bc-features",
                "type": "card_grid",
                "data": {
                    "eyebrow": "KEY FEATURES",
                    "heading": "Key Features of Our WhatsApp Broadcast Software",
                    "description": "Each recipient receives the message privately in their own chat—never inside a crowded group.",
                    "columns": 4,
                    "surface": "surface",
                    "items": [
                        {"badge": "Scale", "image_url": "/images/pages/broadcast-unlimited.png", "title": "Unlimited Contacts", "description": "Reach hundreds or thousands of opted-in clients simultaneously without arbitrary limits."},
                        {"badge": "Compliance", "image_url": "/images/pages/broadcast-template.png", "title": "Pre-Approved Templates", "description": "Meta-compliant template messages with dynamic variable placeholders."},
                        {"badge": "Personalization", "image_url": "/images/pages/broadcast-personalization.png", "title": "Dynamic Variables", "description": "Customize every message with customer name, location, or buying history."},
                        {"badge": "Rich Media", "image_url": "/images/pages/broadcast-interactive.webp", "title": "Interactive Messages", "description": "Send images, videos, PDFs, and quick-reply CTA buttons."},
                        {"badge": "Timing", "image_url": "/images/pages/broadcast-schedule.webp", "title": "Campaign Scheduling", "description": "Plan and schedule broadcasts in advance across time zones."},
                        {"badge": "Growth", "image_url": "/images/pages/broadcast-retargeting.webp", "title": "Retargeting Campaigns", "description": "Re-engage contacts who responded or clicked on earlier campaigns."},
                        {"badge": "Reliability", "image_url": "/images/pages/broadcast-retry.webp", "title": "Auto Retry Failed Messages", "description": "Automatically resend failed deliveries to maximize campaign reach."},
                        {"badge": "Analytics", "image_url": "/images/pages/broadcast-analytics.webp", "title": "Real-Time Analytics", "description": "Track delivery rates, read receipts, and click-through rates live."},
                    ],
                },
            },
            {
                "id": "bc-steps",
                "type": "workflow_steps",
                "data": {
                    "eyebrow": "HOW IT WORKS",
                    "heading": "How to Broadcast Messages with Qklly Connect",
                    "steps": [
                        {"step": "01", "image_url": "/images/pages/broadcast-step-audience.webp", "title": "Create Target Audience", "description": "Upload opted-in contacts via CSV and segment using tags and attributes."},
                        {"step": "02", "image_url": "/images/pages/broadcast-step-template.webp", "title": "Choose Template", "description": "Pick or submit a Meta pre-approved template with dynamic variables."},
                        {"step": "03", "image_url": "/images/pages/broadcast-step-schedule.webp", "title": "Schedule or Publish", "description": "Send right away or schedule for the time your audience engages most."},
                        {"step": "04", "image_url": "/images/pages/broadcast-step-monitor.webp", "title": "Monitor Performance", "description": "Track delivery status, read receipts, and click-through rates in real time."},
                    ],
                    "cta": {"label": "Get Started", "href": "https://connect.qklly.ai/register"},
                },
            },
            {
                "id": "bc-faq",
                "type": "faq_accordion",
                "data": {
                    "eyebrow": "FAQ",
                    "heading": "Broadcast FAQs",
                    "items": [
                        {
                            "question": "How many contacts can I upload and send broadcasts to at once?",
                            "answer": "Using Qklly Connect, users can upload and send broadcasts to unlimited customers in a single campaign, subject to your Meta messaging tier.",
                        },
                        {
                            "question": "Can I personalize my WhatsApp broadcast messages?",
                            "answer": "Yes. Use dynamic variables in approved templates to insert names, order IDs, appointment times, or any custom contact attribute.",
                        },
                        {
                            "question": "Can I track the performance of my broadcasts?",
                            "answer": "Yes. Real-time analytics show sent, delivered, read, replied, failed, and button-click counts for every campaign.",
                        },
                        {
                            "question": "How is a WhatsApp broadcast different from a WhatsApp group?",
                            "answer": "In a broadcast, every recipient gets the message in a private 1:1 chat with your business and cannot see other recipients or replies.",
                        },
                    ],
                },
            },
            {
                "id": "bc-cta",
                "type": "cta_banner",
                "data": {
                    "heading": "Launch your next WhatsApp campaign in minutes",
                    "subtext": "No markup charges, no setup fee, and direct Official WhatsApp Business API access.",
                    "placeholder": "Enter your work email",
                    "cta_label": "Try for free",
                    "rating_label": "Official Meta Business Partner",
                },
            },
        ],
    },
    # -----------------------------------------------------------------------
    # 3. Click to WhatsApp Ads (CTWA)
    # -----------------------------------------------------------------------
    {
        "slug": "features/ctwa",
        "title": "Click to WhatsApp Ads",
        "page_type": Page.PageType.FEATURE,
        "status": Page.Status.PUBLISHED,
        "seo_title": "Click to WhatsApp Ads (CTWA) Software | Qklly Connect",
        "meta_description": (
            "Capture qualified leads from Facebook, Instagram, and Google ads directly into WhatsApp "
            "and convert faster with the 72-hour free messaging window."
        ),
        "structured_data_type": Page.SchemaType.FAQ,
        "blocks": [
            {
                "id": "ctwa-hero",
                "type": "subpage_hero",
                "data": {
                    "image_url": "/images/pages/ctwa-hero.webp",
                    "image_alt": "Click to WhatsApp Ads",
                    "eyebrow": "MARKETING",
                    "headline": "Get More Conversions with Click to WhatsApp Ads",
                    "subheadline": "Boost your reach on Facebook, Instagram, and Google by turning ad clicks directly into live WhatsApp conversations.",
                    "breadcrumbs": [
                        {"label": "Home", "href": "/"},
                        {"label": "Products", "href": "/products"},
                        {"label": "Click to WhatsApp Ads"},
                    ],
                    "primary_cta": {"label": "Get Started Free", "href": "https://connect.qklly.ai/register"},
                    "secondary_cta": {"label": "Book a Demo", "href": "/contact"},
                    "stats": [
                        {"value": "72h", "label": "Free messaging window"},
                        {"value": "0", "label": "Long landing-page forms"},
                        {"value": "24/7", "label": "Bot lead qualification"},
                        {"value": "1", "label": "Unified ad inbox"},
                    ],
                },
            },
            {
                "id": "ctwa-benefits",
                "type": "card_grid",
                "data": {
                    "eyebrow": "WHY CTWA",
                    "heading": "Why run Ads that Click to WhatsApp?",
                    "columns": 2,
                    "surface": "surface",
                    "items": [
                        {
                            "badge": "Lead Capture",
                            "image_url": "/images/pages/ctwa-leads.webp",
                            "title": "Capture Qualified Leads in Real Time",
                            "description": "Skip lengthy sign-up forms. Qualify ad clicks instantly with an automated WhatsApp chatbot inside a unified inbox.",
                        },
                        {
                            "badge": "Cost Efficiency",
                            "image_url": "/images/pages/ctwa-convert.webp",
                            "title": "72-Hour Free Messaging Window",
                            "description": "Convert faster without paying per-message fees during Meta's 72-hour free entry-point window.",
                        },
                        {
                            "badge": "Retargeting",
                            "title": "Retarget with Precision and Zero Waste",
                            "description": "Follow up with engaged ad leads using first-party conversation history and smart audience segments.",
                        },
                        {
                            "badge": "Optimization",
                            "title": "Smarter Ad Targeting",
                            "description": "Share conversion and shopping events back with Meta to lower cost-per-lead over time.",
                        },
                    ],
                },
            },
            {
                "id": "ctwa-steps",
                "type": "workflow_steps",
                "data": {
                    "eyebrow": "SETUP",
                    "heading": "How to Setup and Run Click to WhatsApp Ads",
                    "steps": [
                        {"step": "01", "title": "Connect Your Account", "description": "Link your WhatsApp Business API number inside Qklly Connect."},
                        {"step": "02", "title": "Design Your Ad", "description": "Create a Facebook or Instagram ad with a “Send Message” CTA."},
                        {"step": "03", "title": "Target Audience", "description": "Define and reach your ideal buyers using Meta's smart targeting."},
                        {"step": "04", "title": "Automate the Chat", "description": "Trigger an instant AI or flow reply the moment a prospect taps the ad."},
                    ],
                    "cta": {"label": "Launch CTWA Ads", "href": "https://connect.qklly.ai/register"},
                },
            },
            {
                "id": "ctwa-faq",
                "type": "faq_accordion",
                "data": {
                    "eyebrow": "FAQ",
                    "heading": "Click to WhatsApp Ads FAQs",
                    "items": [
                        {
                            "question": "Can I use this with my existing Meta and Google ad accounts?",
                            "answer": "Yes. Link your WhatsApp Business number to your existing Meta or Google Ads accounts to start Click-to-WhatsApp campaigns without creating a new account.",
                        },
                        {
                            "question": "How does the 72-hour free messaging window work?",
                            "answer": "When a customer starts a chat by clicking a Meta Click-to-WhatsApp ad and your business replies within 24 hours, messages exchanged over the next 72 hours are free of Meta conversation charges.",
                        },
                        {
                            "question": "Do I need a WhatsApp Business API account to run CTWA ads?",
                            "answer": "You can run basic ads with the WhatsApp Business app, but the API with Qklly Connect unlocks chatbots, attribution, team inbox routing, and retargeting.",
                        },
                        {
                            "question": "Where can I run Click-to-WhatsApp ads?",
                            "answer": "You can run them across Facebook Feed, Instagram Feed, Stories, Reels, and Google Click-to-Message placements.",
                        },
                    ],
                },
            },
            {
                "id": "ctwa-cta",
                "type": "cta_banner",
                "data": {
                    "heading": "Turn every ad click into a conversation",
                    "subtext": "Start capturing and qualifying CTWA leads automatically with Qklly Connect.",
                    "placeholder": "Enter your work email",
                    "cta_label": "Try for free",
                    "rating_label": "Official Meta Business Partner",
                },
            },
        ],
    },
    # -----------------------------------------------------------------------
    # 4. Drip Campaign
    # -----------------------------------------------------------------------
    {
        "slug": "features/drip-campaign",
        "title": "WhatsApp Drip Campaigns",
        "page_type": Page.PageType.FEATURE,
        "status": Page.Status.PUBLISHED,
        "seo_title": "WhatsApp Drip Campaign Software for Lead Nurturing | Qklly Connect",
        "meta_description": (
            "Automate multi-step WhatsApp follow-up sequences for welcome series, onboarding, "
            "cart recovery, lead nurturing, and re-engagement."
        ),
        "structured_data_type": Page.SchemaType.FAQ,
        "blocks": [
            {
                "id": "drip-hero",
                "type": "subpage_hero",
                "data": {
                    "image_url": "/images/pages/drip-hero.webp",
                    "image_alt": "WhatsApp Drip Campaign",
                    "eyebrow": "MARKETING",
                    "headline": "WhatsApp Drip Campaigns That Follow Up So You Don't Have To",
                    "subheadline": "Build a sequence once and let automation send the right WhatsApp message to the right contact at the right time.",
                    "breadcrumbs": [
                        {"label": "Home", "href": "/"},
                        {"label": "Products", "href": "/products"},
                        {"label": "Drip Campaign"},
                    ],
                    "primary_cta": {"label": "Build Your First Drip", "href": "https://connect.qklly.ai/register"},
                    "secondary_cta": {"label": "Book a Demo", "href": "/contact"},
                },
            },
            {
                "id": "drip-compare",
                "type": "comparison_matrix",
                "data": {
                    "eyebrow": "DRIP VS BROADCAST",
                    "heading": "Drip Campaign vs Broadcast — What's the Difference?",
                    "columns": ["Drip Campaign", "Broadcast"],
                    "highlight_column": 0,
                    "rows": [
                        {"label": "Structure", "values": ["Multi-step sequence over time", "Single one-time message"]},
                        {"label": "Trigger", "values": ["Behavior-based (sign-up, cart, inactivity)", "Manually sent to a list"]},
                        {"label": "Personalization", "values": ["Adapts per contact & stage", "Same message to everyone"]},
                        {"label": "Stops automatically", "values": ["Yes, when contact replies or converts", "N/A"]},
                        {"label": "Best for", "values": ["Nurturing, onboarding, re-engagement", "Announcements, offers, updates"]},
                    ],
                },
            },
            {
                "id": "drip-templates",
                "type": "card_grid",
                "data": {
                    "eyebrow": "TEMPLATES",
                    "heading": "Types of WhatsApp Drip Campaigns You Can Build",
                    "columns": 3,
                    "surface": "canvas",
                    "items": [
                        {"badge": "Acquisition", "image_url": "/images/pages/drip-welcome.webp", "title": "Welcome Series", "description": "Warm welcome message, highlight key products, and share an exclusive first-purchase offer."},
                        {"badge": "Activation", "image_url": "/images/pages/drip-onboarding.webp", "title": "Onboarding Flow", "description": "Step-by-step setup guidance, bite-sized tutorials, and milestone check-ins."},
                        {"badge": "E-commerce", "image_url": "/images/pages/drip-cart.webp", "title": "Cart Recovery", "description": "Reminder within 1 hour, product benefits at 24 hours, and a limited-time nudge at 48 hours."},
                        {"badge": "Sales", "image_url": "/images/pages/drip-nurture.webp", "title": "Lead Nurturing", "description": "Trust-building content, case studies, social proof, and a demo or consultation invite."},
                        {"badge": "Retention", "image_url": "/images/pages/drip-reengage.webp", "title": "Re-engagement", "description": "Friendly check-ins, updates on what they missed, and targeted win-back offers."},
                        {"badge": "Post-Sale", "image_url": "/images/pages/drip-post-purchase.webp", "title": "Post-Purchase Follow-Up", "description": "Order confirmation & tracking, usage tips, and review or feedback requests."},
                    ],
                },
            },
            {
                "id": "drip-steps",
                "type": "workflow_steps",
                "data": {
                    "eyebrow": "HOW IT WORKS",
                    "heading": "Automate Follow-Ups in Four Steps",
                    "steps": [
                        {"step": "01", "title": "Choose Your Trigger", "description": "Start on sign-up, purchase, tag update, or inactivity after set days."},
                        {"step": "02", "title": "Build Message Sequence", "description": "Add templates, set delays, and personalize with contact attributes."},
                        {"step": "03", "title": "Set Exit Conditions", "description": "Stop automatically on reply, purchase, or any custom event."},
                        {"step": "04", "title": "Launch and Track", "description": "Monitor opens, replies, conversions, and step-by-step drop-offs."},
                    ],
                    "cta": {"label": "Get Started", "href": "https://connect.qklly.ai/register"},
                },
            },
            {
                "id": "drip-faq",
                "type": "faq_accordion",
                "data": {
                    "eyebrow": "FAQ",
                    "heading": "Drip Campaign FAQs",
                    "items": [
                        {
                            "question": "Can WhatsApp Drip Campaigns integrate with a CRM or ecommerce platform?",
                            "answer": "Yes. WhatsApp Drip Campaigns integrate with CRM and e-commerce tools via supported APIs, webhooks, or native integrations.",
                        },
                        {
                            "question": "What happens if a customer replies during a drip campaign?",
                            "answer": "With exit conditions enabled, the sequence stops automatically so your AI chatbot or live team agent can take over naturally.",
                        },
                        {
                            "question": "Do I need the WhatsApp Business API for drip campaigns?",
                            "answer": "Yes. Automated scheduled sequences and event-triggered messages require the official WhatsApp Business API.",
                        },
                    ],
                },
            },
            {
                "id": "drip-cta",
                "type": "cta_banner",
                "data": {
                    "heading": "Never drop a warm lead again",
                    "subtext": "Build automated WhatsApp drip sequences inside Qklly Connect.",
                    "placeholder": "Enter your work email",
                    "cta_label": "Try for free",
                    "rating_label": "Official Meta Business Partner",
                },
            },
        ],
    },
    # -----------------------------------------------------------------------
    # 5. Catalog
    # -----------------------------------------------------------------------
    {
        "slug": "features/catalog",
        "title": "WhatsApp Catalog",
        "page_type": Page.PageType.FEATURE,
        "status": Page.Status.PUBLISHED,
        "seo_title": "WhatsApp Catalog - Add Products & Sell via API | Qklly Connect",
        "meta_description": (
            "Showcase products, organize collections, let shoppers add to cart, and collect orders "
            "directly inside WhatsApp with Qklly Connect."
        ),
        "structured_data_type": Page.SchemaType.FAQ,
        "blocks": [
            {
                "id": "cat-hero",
                "type": "subpage_hero",
                "data": {
                    "image_url": "/images/pages/catalog-hero.webp",
                    "image_alt": "WhatsApp Catalog",
                    "eyebrow": "MARKETING & SALES",
                    "headline": "Showcase and Sell Your Products Using WhatsApp Catalog",
                    "subheadline": "Display your products, organize collections, engage customers, and drive orders without leaving WhatsApp.",
                    "breadcrumbs": [
                        {"label": "Home", "href": "/"},
                        {"label": "Products", "href": "/products"},
                        {"label": "Catalog"},
                    ],
                    "primary_cta": {"label": "Create Your Catalog", "href": "https://connect.qklly.ai/register"},
                    "secondary_cta": {"label": "Book a Demo", "href": "/contact"},
                },
            },
            {
                "id": "cat-benefits",
                "type": "card_grid",
                "data": {
                    "eyebrow": "BENEFITS",
                    "heading": "Why WhatsApp Catalog for Businesses",
                    "columns": 3,
                    "surface": "surface",
                    "items": [
                        {"badge": "Storefront", "title": "Mobile Storefront", "description": "Show products directly inside WhatsApp without forcing buyers to open a separate website."},
                        {"badge": "Listings", "title": "Detailed Listings", "description": "Add multiple images, pricing, SKUs, and concise product descriptions per item."},
                        {"badge": "Navigation", "title": "Organized Collections", "description": "Group similar products into collections so shoppers browse effortlessly."},
                        {"badge": "Inventory", "title": "Simple Management", "description": "Hide or show items anytime based on live stock availability."},
                        {"badge": "Conversion", "title": "Direct Messaging", "description": "Let customers ask questions about specific items and place orders immediately."},
                        {"badge": "Sharing", "title": "Easy Sharing", "description": "Share your full catalog or single product cards in chat via quick links."},
                    ],
                },
            },
            {
                "id": "cat-steps",
                "type": "workflow_steps",
                "data": {
                    "eyebrow": "CHECKOUT FLOW",
                    "heading": "See How WhatsApp Catalog Simplifies Selling",
                    "steps": [
                        {"step": "01", "image_url": "/images/pages/catalog-step-showcase.webp", "title": "Showcase Inside Chat", "description": "Customers browse your entire catalog directly inside WhatsApp."},
                        {"step": "02", "image_url": "/images/pages/catalog-step-cart.webp", "title": "Browse & Add to Cart", "description": "View details, choose variants, and add items to cart instantly."},
                        {"step": "03", "image_url": "/images/pages/catalog-step-checkout.webp", "title": "Proceed to Checkout", "description": "Review cart totals and confirm shipping details inside chat."},
                        {"step": "04", "image_url": "/images/pages/catalog-step-pay.webp", "title": "Pay Securely", "description": "Collect fast, secure payments right inside the WhatsApp thread."},
                    ],
                    "cta": {"label": "Start Selling on WhatsApp", "href": "https://connect.qklly.ai/register"},
                },
            },
            {
                "id": "cat-faq",
                "type": "faq_accordion",
                "data": {
                    "eyebrow": "FAQ",
                    "heading": "WhatsApp Catalog FAQs",
                    "items": [
                        {
                            "question": "Can customers order directly from the WhatsApp Catalog?",
                            "answer": "Yes. Users can explore products, add items to the cart, and place orders directly in WhatsApp—from browsing to checkout inside the same chat.",
                        },
                        {
                            "question": "Can I integrate payment options with my WhatsApp Catalog?",
                            "answer": "Yes. Pair your catalog with WhatsApp Payments (UPI, Razorpay, PayU) to confirm paid orders automatically.",
                        },
                        {
                            "question": "How many products can we add to a WhatsApp catalog?",
                            "answer": "WhatsApp Business catalogs support up to 500 items natively, and Meta Commerce Manager sync lets you manage larger inventories cleanly.",
                        },
                        {
                            "question": "Can I update my catalog regularly?",
                            "answer": "Yes. You can add, edit, hide, or remove products anytime as stock and pricing change.",
                        },
                    ],
                },
            },
            {
                "id": "cat-cta",
                "type": "cta_banner",
                "data": {
                    "heading": "Turn WhatsApp into your highest-converting storefront",
                    "subtext": "Launch your in-chat product catalog with Qklly Connect.",
                    "placeholder": "Enter your work email",
                    "cta_label": "Try for free",
                    "rating_label": "Official Meta Business Partner",
                },
            },
        ],
    },
    # -----------------------------------------------------------------------
    # 6. WhatsApp Forms / Flows
    # -----------------------------------------------------------------------
    {
        "slug": "features/whatsapp-forms",
        "title": "WhatsApp Forms & Flows",
        "page_type": Page.PageType.FEATURE,
        "status": Page.Status.PUBLISHED,
        "seo_title": "WhatsApp Forms - Collect Data via Chat Flows | Qklly Connect",
        "meta_description": (
            "Capture leads, book appointments, collect feedback, and sync structured responses "
            "to your CRM directly inside WhatsApp using native Forms & Flows."
        ),
        "structured_data_type": Page.SchemaType.FAQ,
        "blocks": [
            {
                "id": "forms-hero",
                "type": "subpage_hero",
                "data": {
                    "image_url": "/images/pages/forms-hero.webp",
                    "image_alt": "WhatsApp Forms",
                    "eyebrow": "MARKETING & SUPPORT",
                    "headline": "Capture Leads and Streamline Interactions with WhatsApp Forms",
                    "subheadline": "Use interactive forms and automated flows to gather feedback, bookings, and structured orders directly inside WhatsApp.",
                    "breadcrumbs": [
                        {"label": "Home", "href": "/"},
                        {"label": "Products", "href": "/products"},
                        {"label": "WhatsApp Forms"},
                    ],
                    "primary_cta": {"label": "Build a Form Free", "href": "https://connect.qklly.ai/register"},
                    "secondary_cta": {"label": "Book a Demo", "href": "/contact"},
                },
            },
            {
                "id": "forms-benefits",
                "type": "split_feature",
                "data": {
                    "image_url": "/images/pages/forms-why.webp",
                    "image_alt": "Why WhatsApp Forms",
                    "eyebrow": "WHY WHATSAPP FORMS",
                    "heading": "Higher completion rates without browser drop-offs",
                    "description": "Customers stay inside the chat app they already trust—no external landing pages or slow redirects.",
                    "bullets": [
                        "Higher completion rates with native in-chat fields",
                        "Enhanced user experience with zero app switching",
                        "Instant automated follow-up on every submission",
                        "Real-time CRM integration for tagging and workflows",
                        "Streamlined bookings, surveys, and RFQs",
                    ],
                    "cta": {"label": "Try WhatsApp Forms", "href": "https://connect.qklly.ai/register"},
                },
            },
            {
                "id": "forms-usecases",
                "type": "card_grid",
                "data": {
                    "eyebrow": "USE CASES",
                    "heading": "Common Use Cases of WhatsApp Forms",
                    "columns": 3,
                    "surface": "surface",
                    "items": [
                        {"badge": "Sales", "image_url": "/images/pages/forms-leads.webp", "title": "Lead Generation", "description": "Collect contact details, budgets, and product interests to qualify buyers faster."},
                        {"badge": "Booking", "image_url": "/images/pages/forms-booking.webp", "title": "Appointment Booking", "description": "Let patients, salon clients, or service customers book slots directly in chat."},
                        {"badge": "Support", "image_url": "/images/pages/forms-feedback.webp", "title": "Feedback & Surveys", "description": "Gather organized post-purchase ratings and CSAT feedback right after resolution."},
                        {"badge": "B2B", "image_url": "/images/pages/forms-rfq.webp", "title": "Requests for Quotes (RFQs)", "description": "Collect structured specs for high-value B2B and custom-order quotes."},
                        {"badge": "Commerce", "image_url": "/images/pages/forms-recommend.webp", "title": "Product Recommendations", "description": "Guide shoppers through quick questions to suggest the best-fit item."},
                    ],
                },
            },
            {
                "id": "forms-faq",
                "type": "faq_accordion",
                "data": {
                    "eyebrow": "FAQ",
                    "heading": "WhatsApp Forms FAQs",
                    "items": [
                        {
                            "question": "Do I need any coding skills to create WhatsApp Forms?",
                            "answer": "No coding skills are required to create WhatsApp forms with Qklly Connect’s user-friendly visual interface.",
                        },
                        {
                            "question": "Can multiple WhatsApp Forms be run simultaneously?",
                            "answer": "Yes. Depending on your plan (up to 50 forms on Pro), you can run separate forms for leads, bookings, surveys, and support at the same time.",
                        },
                        {
                            "question": "Can WhatsApp Forms be integrated with CRM tools?",
                            "answer": "Yes. Submitted form data can be synced to Zoho, Google Sheets, webhooks, or your internal CRM in real time.",
                        },
                        {
                            "question": "Are WhatsApp Forms secure?",
                            "answer": "Yes. Native WhatsApp Flows run over Meta's encrypted WhatsApp Business API infrastructure.",
                        },
                    ],
                },
            },
            {
                "id": "forms-cta",
                "type": "cta_banner",
                "data": {
                    "heading": "Replace slow web forms with native WhatsApp Flows",
                    "subtext": "Start capturing cleaner leads inside WhatsApp with Qklly Connect.",
                    "placeholder": "Enter your work email",
                    "cta_label": "Try for free",
                    "rating_label": "Official Meta Business Partner",
                },
            },
        ],
    },
    # -----------------------------------------------------------------------
    # 7. WhatsApp Blue Tick Verification
    # -----------------------------------------------------------------------
    {
        "slug": "features/whatsapp-blue-tick",
        "title": "WhatsApp Blue Tick Verification",
        "page_type": Page.PageType.FEATURE,
        "status": Page.Status.PUBLISHED,
        "seo_title": "WhatsApp Verified Badge - Free Blue Tick | Qklly Connect",
        "meta_description": (
            "Check eligibility, benefits, and steps to apply for Meta's official WhatsApp Blue Tick "
            "verified badge (formerly Green Tick) for free with Qklly Connect."
        ),
        "structured_data_type": Page.SchemaType.FAQ,
        "blocks": [
            {
                "id": "bt-hero",
                "type": "subpage_hero",
                "data": {
                    "image_url": "/images/pages/blue-tick-hero.webp",
                    "image_alt": "WhatsApp Blue Tick",
                    "eyebrow": "VERIFIED BADGE",
                    "headline": "Get a Verified Blue Tick Badge on Your WhatsApp",
                    "subheadline": (
                        "Build instant trust and authority with Meta's official verified badge "
                        "(formerly the Green Tick). Apply for free through Qklly Connect."
                    ),
                    "breadcrumbs": [
                        {"label": "Home", "href": "/"},
                        {"label": "Products", "href": "/products"},
                        {"label": "Blue Tick Verification"},
                    ],
                    "primary_cta": {"label": "Apply for Blue Tick", "href": "#apply-blue-tick"},
                    "secondary_cta": {"label": "Talk to an Expert", "href": "https://wa.me/917994177751"},
                },
            },
            {
                "id": "bt-benefits",
                "type": "card_grid",
                "data": {
                    "eyebrow": "WHY IT MATTERS",
                    "heading": "Why a Verified Badge Matters for Your Brand",
                    "columns": 3,
                    "surface": "surface",
                    "items": [
                        {"badge": "Trust", "title": "Brand Credibility Boost", "description": "Your official display name and Meta-verified badge appear right in customer chats."},
                        {"badge": "Safety", "title": "Protection Against Impersonation", "description": "Help customers spot your real business and avoid fake accounts."},
                        {"badge": "Compliance", "title": "Lower Ban Risk", "description": "Verified WABA accounts operate on official Meta rails with strong trust signals."},
                        {"badge": "Engagement", "title": "Stronger Customer Confidence", "description": "Higher open and reply rates when messages come from a verified brand."},
                        {"badge": "Conversion", "title": "Higher Conversion Rates", "description": "Brands see stronger customer trust and up to 40% better conversion rates."},
                    ],
                },
            },
            {
                "id": "bt-eligibility",
                "type": "card_grid",
                "data": {
                    "eyebrow": "ELIGIBILITY",
                    "heading": "Requirements to Apply for WhatsApp Blue Tick",
                    "columns": 4,
                    "surface": "canvas",
                    "items": [
                        {"badge": "Step 1", "title": "Reputable Business", "description": "A well-known, established brand with a clear public presence."},
                        {"badge": "Step 2", "title": "WhatsApp API Setup", "description": "An active WhatsApp Business API account via an official partner like Qklly Connect."},
                        {"badge": "Step 3", "title": "Meta Verification", "description": "Completed business verification inside Meta Business Manager."},
                        {"badge": "Step 4", "title": "Authentic PR Articles", "description": "At least five genuine PR or news articles featuring your business."},
                    ],
                },
            },
            {
                "id": "bt-steps",
                "type": "workflow_steps",
                "data": {
                    "eyebrow": "HOW TO APPLY",
                    "heading": "How to Apply with Qklly Connect",
                    "steps": [
                        {"step": "01", "title": "Log In to Dashboard", "description": "Create or sign in to Qklly Connect with an approved WhatsApp Business API number."},
                        {"step": "02", "image_url": "/images/pages/blue-tick-apply.webp", "title": "Click Apply for Blue Tick", "description": "Navigate to Dashboard → Apply for Blue Tick and click Apply."},
                        {"step": "03", "image_url": "/images/pages/blue-tick-form.webp", "title": "Submit Your Details", "description": "Share your website, display name, and PR links in the application form."},
                        {"step": "04", "title": "Meta Review", "description": "Meta reviews your profile and grants the verified Blue Tick upon approval."},
                    ],
                    "cta": {"label": "Open Dashboard", "href": "https://connect.qklly.ai/register"},
                },
            },
            {
                "id": "apply-blue-tick",
                "type": "contact_form",
                "data": {
                    "eyebrow": "BLUE TICK APPLICATION",
                    "heading": "Get Your Blue Tick Badge",
                    "description": "Share your business details and display name. Our onboarding team will guide your Meta verification submission.",
                    "submit_label": "Submit Blue Tick Request",
                    "source_page": "/features/whatsapp-blue-tick",
                    "info_items": [
                        {"label": "WhatsApp Onboarding", "value": "+91 79941 77751", "href": "https://wa.me/917994177751"},
                        {"label": "Good to know", "value": "WhatsApp renamed the Green Tick to the Blue Tick for verified API accounts."},
                    ],
                },
            },
            {
                "id": "bt-faq",
                "type": "faq_accordion",
                "data": {
                    "eyebrow": "FAQ",
                    "heading": "Blue Tick Verification FAQs",
                    "items": [
                        {
                            "question": "Is the Verified Badge on WhatsApp free?",
                            "answer": "If you are using the WhatsApp Business API, applying for the official verified badge is completely free—no extra subscription fee is required.",
                        },
                        {
                            "question": "What if my WhatsApp Blue Tick application is rejected?",
                            "answer": "Rejection does not affect your ability to message customers. You can strengthen your brand PR coverage and reapply after Meta's cooldown period.",
                        },
                        {
                            "question": "Can I use the WhatsApp Business API without a Blue Tick?",
                            "answer": "Yes. You can use all Qklly Connect features—broadcasts, AI chatbots, catalogs, and team inbox—even before receiving the verified badge.",
                        },
                        {
                            "question": "How long does the verification process take?",
                            "answer": "Meta handles reviews directly and typically responds within a few business days to a couple of weeks depending on verification queue volume.",
                        },
                    ],
                },
            },
            {
                "id": "bt-cta",
                "type": "cta_banner",
                "data": {
                    "heading": "Ready to verify your brand on WhatsApp?",
                    "subtext": "Start on the Official WhatsApp Business API with free onboarding on every plan.",
                    "placeholder": "Enter your work email",
                    "cta_label": "Try for free",
                    "rating_label": "Official Meta Business Partner",
                },
            },
        ],
    },
    # -----------------------------------------------------------------------
    # PHASE 3 — Sales & Support (5 pages)
    # -----------------------------------------------------------------------
    # 8. AI WhatsApp Chatbot
    # -----------------------------------------------------------------------
    {
        "slug": "features/ai-whatsapp-chatbot",
        "title": "AI WhatsApp Chatbot",
        "page_type": Page.PageType.FEATURE,
        "status": Page.Status.PUBLISHED,
        "seo_title": "AI WhatsApp Chatbot – Create in 2 Minutes | Qklly Connect",
        "meta_description": (
            "Deploy a 24/7 AI WhatsApp Chatbot powered by ChatGPT, Claude, or Gemini on the "
            "Official WhatsApp Business API to qualify leads, book slots, and answer FAQs."
        ),
        "structured_data_type": Page.SchemaType.FAQ,
        "blocks": [
            {
                "id": "bot-hero",
                "type": "subpage_hero",
                "data": {
                    "image_url": "/images/pages/chatbot-hero.webp",
                    "image_alt": "AI WhatsApp Chatbot",
                    "eyebrow": "SALES & SUPPORT AI",
                    "headline": "AI WhatsApp Chatbot That Turns Conversations Into Customers",
                    "subheadline": (
                        "Understand context, reply in your brand voice, and automate chats 24/7—powered "
                        "by the Official WhatsApp Business API."
                    ),
                    "breadcrumbs": [
                        {"label": "Home", "href": "/"},
                        {"label": "Products", "href": "/products"},
                        {"label": "AI WhatsApp Chatbot"},
                    ],
                    "primary_cta": {"label": "Create Chatbot Free", "href": "https://connect.qklly.ai/register"},
                    "secondary_cta": {"label": "Book a Demo", "href": "/contact"},
                },
            },
            {
                "id": "bot-compare",
                "type": "comparison_matrix",
                "data": {
                    "eyebrow": "COMPARE",
                    "heading": "AI Chatbot vs Human Agent vs Traditional Chatbot",
                    "columns": ["AI Chatbot (Qklly)", "Human Agent", "Rule-Based Bot"],
                    "highlight_column": 0,
                    "rows": [
                        {"label": "Intelligence", "values": ["Understands intent & context", "High — empathy & judgment", "Fixed keywords only"]},
                        {"label": "Speed", "values": ["Instant, 24/7", "Limited to shift hours", "Instant, brittle"]},
                        {"label": "Scalability", "values": ["Unlimited simultaneous chats", "Limited by headcount", "Poor experience at volume"]},
                        {"label": "Availability", "values": ["24/7, 365 days", "Business hours only", "24/7"]},
                        {"label": "Cost per chat", "values": ["Low and fixed", "High (salary & training)", "Low, high drop-off"]},
                        {"label": "Complex queries", "values": ["Handles & escalates cleanly", "Yes", "Dead-ends or loops"]},
                    ],
                },
            },
            {
                "id": "bot-capabilities",
                "type": "card_grid",
                "data": {
                    "eyebrow": "CAPABILITIES",
                    "heading": "What Your AI Chatbot Can Do",
                    "columns": 3,
                    "surface": "canvas",
                    "items": [
                        {"badge": "Support", "image_url": "/images/pages/chatbot-faqs.webp", "title": "Answers FAQs Instantly", "description": "Handle pricing, hours, delivery windows, and return policies at any hour."},
                        {"badge": "Orders", "image_url": "/images/pages/chatbot-orders.webp", "title": "Order & Shipping Updates", "description": "Deliver automated order confirmations and live shipping status inside chat."},
                        {"badge": "Booking", "image_url": "/images/pages/chatbot-bookings.webp", "title": "Books Appointments", "description": "Let prospects select and confirm time slots directly on WhatsApp."},
                        {"badge": "Commerce", "image_url": "/images/pages/chatbot-products.webp", "title": "Recommends Products", "description": "Suggest matching products with images, pricing, and instant purchase links."},
                        {"badge": "Sales", "image_url": "/images/pages/chatbot-qualifies.webp", "title": "Qualifies Every Lead", "description": "Ask budget, requirements, and timelines before routing hot leads to sales."},
                        {"badge": "Handoff", "image_url": "/images/pages/chatbot-handoff.webp", "title": "Seamless Human Handoff", "description": "Escalate tricky conversations to live agents with full chat history attached."},
                    ],
                },
            },
            {
                "id": "bot-engines",
                "type": "card_grid",
                "data": {
                    "eyebrow": "MULTI-MODEL AI",
                    "heading": "Choose the AI Engine Behind Your Chatbot",
                    "description": "Pick the model that fits your brand tone and reply depth—and auto-reply in whatever language your customer types.",
                    "columns": 3,
                    "surface": "surface",
                    "items": [
                        {"badge": "OpenAI", "title": "ChatGPT", "description": "Natural, flowing conversation ideal for varied phrasing and open-ended questions."},
                        {"badge": "Anthropic", "title": "Claude", "description": "Strong accuracy and detailed step-by-step explanations for multi-part queries."},
                        {"badge": "Google", "title": "Gemini", "description": "Multimodal model built for conversations mixing text, documents, images, and media."},
                    ],
                },
            },
            {
                "id": "bot-steps",
                "type": "workflow_steps",
                "data": {
                    "eyebrow": "HOW IT WORKS",
                    "heading": "Go Live in Four Steps",
                    "steps": [
                        {"step": "01", "title": "Connect WhatsApp API", "description": "Link your official WhatsApp Business API number inside Qklly Connect."},
                        {"step": "02", "title": "Train on Your Business", "description": "Upload FAQs, PDFs, product catalogs, or crawl your website URLs."},
                        {"step": "03", "title": "Set Rules & AI Engine", "description": "Configure handoff rules, self-service boundaries, and preferred AI model."},
                        {"step": "04", "title": "Go Live", "description": "Start handling customer conversations instantly with zero coding."},
                    ],
                    "cta": {"label": "Launch AI Chatbot", "href": "https://connect.qklly.ai/register"},
                },
            },
            {
                "id": "bot-faq",
                "type": "faq_accordion",
                "data": {
                    "eyebrow": "FAQ",
                    "heading": "AI WhatsApp Chatbot FAQs",
                    "items": [
                        {
                            "question": "Is Qklly’s AI Chatbot built on the official WhatsApp Business API?",
                            "answer": "Yes. Each conversation runs via the official WhatsApp Business API, keeping your number verified and compliant.",
                        },
                        {
                            "question": "Does the AI chatbot replace my human support team?",
                            "answer": "No—it handles repetitive FAQs and lead qualification 24/7 while escalating complex or high-value conversations to your team with full context.",
                        },
                        {
                            "question": "Can I connect the chatbot to my CRM or existing tools?",
                            "answer": "Yes. Connect seamlessly with Shopify, WooCommerce, Zoho, Google Sheets, Shiprocket, and custom webhooks or REST APIs.",
                        },
                        {
                            "question": "How do I train the chatbot on my business?",
                            "answer": "Add your website URLs, upload knowledge documents, or enter FAQs directly in Qklly's AI AnswerNode trainer.",
                        },
                    ],
                },
            },
            {
                "id": "bot-cta",
                "type": "cta_banner",
                "data": {
                    "heading": "Put an AI sales assistant on your WhatsApp 24/7",
                    "subtext": "Train AnswerNode in minutes and convert more chats automatically.",
                    "placeholder": "Enter your work email",
                    "cta_label": "Try for free",
                    "rating_label": "Official Meta Business Partner",
                },
            },
        ],
    },
    # -----------------------------------------------------------------------
    # 9. WhatsApp Payments
    # -----------------------------------------------------------------------
    {
        "slug": "features/whatsapp-payments",
        "title": "WhatsApp Payments",
        "page_type": Page.PageType.FEATURE,
        "status": Page.Status.PUBLISHED,
        "seo_title": "In-Chat Payments on WhatsApp – Collect Orders | Qklly Connect",
        "meta_description": (
            "Enable instant in-chat UPI and gateway payments (Razorpay, PayU) on WhatsApp "
            "and confirm orders automatically inside the conversation."
        ),
        "structured_data_type": Page.SchemaType.FAQ,
        "blocks": [
            {
                "id": "pay-hero",
                "type": "subpage_hero",
                "data": {
                    "image_url": "/images/pages/payments-hero.webp",
                    "image_alt": "WhatsApp Payments",
                    "eyebrow": "SALES",
                    "headline": "Enable Instant In-Chat Payments on WhatsApp",
                    "subheadline": "Let your customers pay without leaving the chat—quick, secure, and smooth right inside WhatsApp.",
                    "breadcrumbs": [
                        {"label": "Home", "href": "/"},
                        {"label": "Products", "href": "/products"},
                        {"label": "WhatsApp Payments"},
                    ],
                    "primary_cta": {"label": "Enable Payments", "href": "https://connect.qklly.ai/register"},
                    "secondary_cta": {"label": "Book a Demo", "href": "/contact"},
                },
            },
            {
                "id": "pay-benefits",
                "type": "card_grid",
                "data": {
                    "eyebrow": "BENEFITS",
                    "heading": "Why WhatsApp Payments?",
                    "columns": 3,
                    "surface": "surface",
                    "items": [
                        {"badge": "Speed", "title": "Instant Checkout", "description": "Let shoppers complete purchases without switching apps or browsers."},
                        {"badge": "Security", "title": "Secure Transactions", "description": "Protected via WhatsApp encryption and verified UPI / payment gateways."},
                        {"badge": "Growth", "title": "Higher Conversions", "description": "Fewer checkout steps dramatically reduce cart and payment drop-offs."},
                        {"badge": "UX", "title": "Faster Customer Journey", "description": "Browse, ask questions, confirm, and pay inside one conversation."},
                        {"badge": "Trust", "title": "Trusted Experience", "description": "Encrypted, verified payment requests boost customer confidence."},
                    ],
                },
            },
            {
                "id": "pay-steps",
                "type": "workflow_steps",
                "data": {
                    "eyebrow": "HOW IT WORKS",
                    "heading": "How WhatsApp Payment Works",
                    "steps": [
                        {"step": "01", "title": "Customer Inquiry", "description": "A shopper messages showing interest in a product or service."},
                        {"step": "02", "title": "Send Payment Request", "description": "Your bot or agent shares order ID, amount, payment link, or UPI prompt."},
                        {"step": "03", "title": "Review & Pay", "description": "Customer taps Review & Pay and chooses UPI, card, or wallet."},
                        {"step": "04", "title": "Instant Confirmation", "description": "Razorpay or PayU confirms payment and triggers an automated order receipt."},
                    ],
                    "cta": {"label": "Get Started", "href": "https://connect.qklly.ai/register"},
                },
            },
            {
                "id": "pay-faq",
                "type": "faq_accordion",
                "data": {
                    "eyebrow": "FAQ",
                    "heading": "WhatsApp Payments FAQs",
                    "items": [
                        {
                            "question": "Is WhatsApp Payments secure?",
                            "answer": "Yes. Each transaction is end-to-end encrypted and processed via secure payment networks and gateways such as UPI, Razorpay, and PayU.",
                        },
                        {
                            "question": "What payment methods are supported?",
                            "answer": "Through integrated payment gateways like Razorpay and PayU, customers can pay using UPI, cards, net banking, and supported wallets.",
                        },
                        {
                            "question": "Do customers need a WhatsApp Business account to pay?",
                            "answer": "No. Customers pay directly from their regular WhatsApp app.",
                        },
                        {
                            "question": "How quickly is payment confirmed?",
                            "answer": "Payment status webhooks confirm transactions in real time and automatically send an order confirmation in the chat.",
                        },
                    ],
                },
            },
            {
                "id": "pay-cta",
                "type": "cta_banner",
                "data": {
                    "heading": "Turn WhatsApp chats into completed orders",
                    "subtext": "Start collecting in-chat payments smoothly with Qklly Connect.",
                    "placeholder": "Enter your work email",
                    "cta_label": "Try for free",
                    "rating_label": "Official Meta Business Partner",
                },
            },
        ],
    },
    # -----------------------------------------------------------------------
    # 10. WhatsApp Interactive Messages
    # -----------------------------------------------------------------------
    {
        "slug": "features/whatsapp-interactive-messages",
        "title": "WhatsApp Interactive Messages",
        "page_type": Page.PageType.FEATURE,
        "status": Page.Status.PUBLISHED,
        "seo_title": "Interactive WhatsApp Messages with Buttons | Qklly Connect",
        "meta_description": (
            "Boost engagement with WhatsApp reply buttons, list menus, single/multi-product "
            "messages, location requests, and native flows."
        ),
        "structured_data_type": Page.SchemaType.FAQ,
        "blocks": [
            {
                "id": "im-hero",
                "type": "subpage_hero",
                "data": {
                    "image_url": "/images/pages/interactive-hero.webp",
                    "image_alt": "WhatsApp Interactive Messages",
                    "eyebrow": "SALES & AUTOMATION",
                    "headline": "Boost Engagement with Interactive WhatsApp Buttons",
                    "subheadline": "Make it effortless for customers to tap, choose, book, and buy—no typing required.",
                    "breadcrumbs": [
                        {"label": "Home", "href": "/"},
                        {"label": "Products", "href": "/products"},
                        {"label": "Interactive Messages"},
                    ],
                    "primary_cta": {"label": "Create Interactive Flows", "href": "https://connect.qklly.ai/register"},
                    "secondary_cta": {"label": "Book a Demo", "href": "/contact"},
                },
            },
            {
                "id": "im-formats",
                "type": "card_grid",
                "data": {
                    "eyebrow": "FORMATS",
                    "heading": "Types of Interactive Messages",
                    "columns": 3,
                    "surface": "surface",
                    "items": [
                        {"badge": "Up to 3", "image_url": "/images/pages/interactive-reply.webp", "title": "Reply Buttons", "description": "Offer up to 3 quick-reply button options so customers respond with one tap."},
                        {"badge": "Up to 10", "image_url": "/images/pages/interactive-list.webp", "title": "List Messages", "description": "Scrollable menus for FAQs, restaurant dishes, branches, or service options."},
                        {"badge": "1 Item", "image_url": "/images/pages/interactive-single.webp", "title": "Single-Product Messages", "description": "Spotlight one product with image, pricing, details, and a direct CTA."},
                        {"badge": "Up to 30", "image_url": "/images/pages/interactive-multi.webp", "title": "Multi-Product Messages", "description": "Send curated catalog bundles of up to 30 products grouped by category."},
                        {"badge": "1 Tap", "image_url": "/images/pages/interactive-location.webp", "title": "Location Request Messages", "description": "Ask customers to share their live location for delivery or store lookup."},
                        {"badge": "Guided", "image_url": "/images/pages/interactive-flow.webp", "title": "Flow Messages", "description": "Guide users step by step through sign-ups, bookings, and feedback surveys."},
                    ],
                },
            },
            {
                "id": "im-steps",
                "type": "workflow_steps",
                "data": {
                    "eyebrow": "HOW IT WORKS",
                    "heading": "Create Interactive Messages in Three Steps",
                    "steps": [
                        {"step": "01", "image_url": "/images/pages/interactive-step-account.webp", "title": "Open Qklly Connect", "description": "Log in to your workspace on the Official WhatsApp Business API."},
                        {"step": "02", "image_url": "/images/pages/interactive-step-auto.webp", "title": "Go to Automation", "description": "Navigate to Automation → Create New Auto Reply or Flow."},
                        {"step": "03", "image_url": "/images/pages/interactive-step-design.webp", "title": "Pick Your Format", "description": "Choose Reply Buttons, List Menus, Product Cards, Location Requests, or Flows."},
                        {"step": "04", "title": "Connect Actions", "description": "Route every button tap into the right follow-up message or agent queue."},
                    ],
                    "cta": {"label": "Get Started", "href": "https://connect.qklly.ai/register"},
                },
            },
            {
                "id": "im-faq",
                "type": "faq_accordion",
                "data": {
                    "eyebrow": "FAQ",
                    "heading": "Interactive Messages FAQs",
                    "items": [
                        {
                            "question": "Can I use Interactive Messages for marketing campaigns?",
                            "answer": "Yes. Interactive messages help promote offers, collect feedback, guide prospects through sales funnels, and generate higher-quality leads.",
                        },
                        {
                            "question": "Do I need the WhatsApp Business API to send Interactive Messages?",
                            "answer": "Yes. Clickable reply buttons, list menus, product messages, and flows require the Official WhatsApp Business API.",
                        },
                        {
                            "question": "Are Interactive Messages supported on all devices?",
                            "answer": "Yes. Interactive formats render natively on Android, iOS, and WhatsApp Web/Desktop.",
                        },
                        {
                            "question": "What are the button limits?",
                            "answer": "Reply buttons support up to 3 options per message, list menus support up to 10 rows, and multi-product messages display up to 30 products.",
                        },
                    ],
                },
            },
            {
                "id": "im-cta",
                "type": "cta_banner",
                "data": {
                    "heading": "Replace walls of text with one-tap WhatsApp menus",
                    "subtext": "Build interactive replies visually inside Qklly Connect.",
                    "placeholder": "Enter your work email",
                    "cta_label": "Try for free",
                    "rating_label": "Official Meta Business Partner",
                },
            },
        ],
    },
    # -----------------------------------------------------------------------
    # 11. WhatsApp Business Calling API
    # -----------------------------------------------------------------------
    {
        "slug": "features/whatsapp-business-calling-api",
        "title": "WhatsApp Business Calling API",
        "page_type": Page.PageType.FEATURE,
        "status": Page.Status.PUBLISHED,
        "seo_title": "WhatsApp Business Calling API - Voice Calls | Qklly Connect",
        "meta_description": (
            "Add user- and business-initiated voice calls directly inside WhatsApp chat threads "
            "with call logs, IVR dialer, and click-to-call buttons."
        ),
        "structured_data_type": Page.SchemaType.FAQ,
        "blocks": [
            {
                "id": "call-hero",
                "type": "subpage_hero",
                "data": {
                    "image_url": "/images/pages/calling-hero.webp",
                    "image_alt": "WhatsApp Business Calling API",
                    "eyebrow": "VOICE & CALLING",
                    "headline": "WhatsApp Business Calling API",
                    "subheadline": (
                        "Add voice calling to your WhatsApp Business workflow. No new app and no "
                        "separate phone line—messaging and calling stay in the same thread."
                    ),
                    "breadcrumbs": [
                        {"label": "Home", "href": "/"},
                        {"label": "Products", "href": "/products"},
                        {"label": "Business Calling API"},
                    ],
                    "primary_cta": {"label": "Request Access", "href": "/contact"},
                    "secondary_cta": {"label": "Get Started", "href": "https://connect.qklly.ai/register"},
                    "stats": [
                        {"value": "1,000", "label": "Simultaneous inbound"},
                        {"value": "1,000", "label": "Simultaneous outbound"},
                        {"value": "100", "label": "Calls / customer / day"},
                        {"value": "1", "label": "Unified chat thread"},
                    ],
                },
            },
            {
                "id": "call-features",
                "type": "card_grid",
                "data": {
                    "eyebrow": "FEATURES",
                    "heading": "Key Features of WhatsApp Business Calling API",
                    "columns": 3,
                    "surface": "surface",
                    "items": [
                        {"badge": "Calling", "title": "User & Business-Initiated Calls", "description": "Receive inbound calls or place permission-based outbound calls right inside chat."},
                        {"badge": "Control", "title": "Call Icon & Business Hours", "description": "Control call icon visibility, business hours routing, and agent availability."},
                        {"badge": "UX", "title": "Click-to-Call & Deep Links", "description": "Embed call buttons in templates, flows, and deep links for instant escalation."},
                        {"badge": "IVR", "title": "In-Call IVR Dialer", "description": "Route callers quickly to the right team or department inside WhatsApp."},
                        {"badge": "Analytics", "title": "Call Logs & Analytics", "description": "Track call durations, outcomes, and agent performance in one dashboard."},
                        {"badge": "Scale", "title": "Multiple-Number Management", "description": "Manage verified voice-enabled WhatsApp numbers across teams."},
                    ],
                },
            },
            {
                "id": "call-steps",
                "type": "workflow_steps",
                "data": {
                    "eyebrow": "HOW IT WORKS",
                    "heading": "From First Message to First Call, All in One Thread",
                    "steps": [
                        {"step": "01", "title": "Connect with Qklly", "description": "Enable voice calling on your existing verified WhatsApp Business profile."},
                        {"step": "02", "title": "Configure Setup", "description": "Set business hours, agent permissions, call buttons, routing, and IVR."},
                        {"step": "03", "title": "Start the Call", "description": "Customers or agents initiate voice calls via button, link, or permission prompt."},
                        {"step": "04", "title": "Continue in Chat", "description": "Share call summaries, documents, and next steps inside the same thread."},
                    ],
                    "cta": {"label": "Talk to Sales", "href": "https://wa.me/917994177751"},
                },
            },
            {
                "id": "call-usecases",
                "type": "card_grid",
                "data": {
                    "eyebrow": "USE CASES",
                    "heading": "Built for High-Trust Conversations",
                    "columns": 4,
                    "surface": "canvas",
                    "items": [
                        {"badge": "Finance", "title": "BFSI & Finance", "description": "Close high-intent financial leads faster with verified in-chat calling."},
                        {"badge": "Retail", "title": "E-commerce & Retail", "description": "Escalate delivery or return issues from chat to voice in one click."},
                        {"badge": "Health", "title": "Healthcare & Diagnostics", "description": "Connect patients directly with care coordinators without leaving WhatsApp."},
                        {"badge": "Lending", "title": "Lending & Insurance", "description": "Handle renewals, verification, and collections with full thread context."},
                    ],
                },
            },
            {
                "id": "call-faq",
                "type": "faq_accordion",
                "data": {
                    "eyebrow": "FAQ",
                    "heading": "WhatsApp Calling API FAQs",
                    "items": [
                        {
                            "question": "Do businesses need permission to call customers on WhatsApp?",
                            "answer": "Yes. Businesses must obtain customer permission before placing an outbound call, typically via an active conversation or call permission request template.",
                        },
                        {
                            "question": "Can we share images and documents during or after a call?",
                            "answer": "Yes. Because calling happens inside the WhatsApp chat thread, agents can send PDFs, quotes, and images seamlessly right alongside the call.",
                        },
                        {
                            "question": "Does the Calling API support video calls?",
                            "answer": "Currently the WhatsApp Business Calling API focuses on voice calls inside chat threads.",
                        },
                        {
                            "question": "Can customers call from other countries?",
                            "answer": "Yes. WhatsApp voice calls operate over the internet, making international calls frictionless without traditional carrier tolls.",
                        },
                    ],
                },
            },
            {
                "id": "call-cta",
                "type": "cta_banner",
                "data": {
                    "heading": "Bring voice and chat together inside WhatsApp",
                    "subtext": "Talk to our team to enable the WhatsApp Business Calling API.",
                    "placeholder": "Enter your work email",
                    "cta_label": "Request Access",
                    "rating_label": "Official Meta Business Partner",
                },
            },
        ],
    },
    # -----------------------------------------------------------------------
    # 12. WhatsApp Shared Team Inbox
    # -----------------------------------------------------------------------
    {
        "slug": "features/whatsapp-team-inbox",
        "title": "WhatsApp Shared Team Inbox",
        "page_type": Page.PageType.FEATURE,
        "status": Page.Status.PUBLISHED,
        "seo_title": "WhatsApp Shared Inbox for Your Team | Qklly Connect",
        "meta_description": (
            "Manage WhatsApp and Instagram chats from one shared team inbox. Assign agents, "
            "collaborate internally, and respond faster with quick-reply templates."
        ),
        "structured_data_type": Page.SchemaType.FAQ,
        "blocks": [
            {
                "id": "inbox-hero",
                "type": "subpage_hero",
                "data": {
                    "image_url": "/images/pages/inbox-hero.webp",
                    "image_alt": "WhatsApp Shared Team Inbox",
                    "eyebrow": "SUPPORT",
                    "headline": "Manage WhatsApp Chats Smarter with Shared Team Inbox",
                    "subheadline": "Handle customer conversations, assign agents, and track performance—all from a single, unified WhatsApp inbox.",
                    "breadcrumbs": [
                        {"label": "Home", "href": "/"},
                        {"label": "Products", "href": "/products"},
                        {"label": "Shared Team Inbox"},
                    ],
                    "primary_cta": {"label": "Try Shared Inbox", "href": "https://connect.qklly.ai/register"},
                    "secondary_cta": {"label": "Book a Demo", "href": "/contact"},
                },
            },
            {
                "id": "inbox-features",
                "type": "card_grid",
                "data": {
                    "eyebrow": "KEY FEATURES",
                    "heading": "Built for Growing Support & Sales Teams",
                    "columns": 3,
                    "surface": "surface",
                    "items": [
                        {"badge": "Multi-Agent", "image_url": "/images/pages/inbox-multi.webp", "title": "One Number, Many Agents", "description": "Give your entire team separate logins on a single verified WhatsApp Business number."},
                        {"badge": "Collaboration", "image_url": "/images/pages/inbox-collab.webp", "title": "Agent-to-Agent Handoffs", "description": "Assign chats directly, tag teammates, add internal notes, and transfer tickets cleanly."},
                        {"badge": "Speed", "image_url": "/images/pages/inbox-templates.webp", "title": "Templates & Quick Replies", "description": "Use pre-approved templates and canned responses for FAQs and order updates."},
                    ],
                },
            },
            {
                "id": "inbox-steps",
                "type": "workflow_steps",
                "data": {
                    "eyebrow": "HOW IT WORKS",
                    "heading": "Get Your Team Live in Four Steps",
                    "steps": [
                        {"step": "01", "title": "Connect Your Number", "description": "Link your official WhatsApp Business API number with Qklly Connect."},
                        {"step": "02", "title": "Add Your Team", "description": "Invite sales, marketing, and support agents with role-based access."},
                        {"step": "03", "title": "Assign & Route Chats", "description": "Automatically route conversations so no message falls through the cracks."},
                        {"step": "04", "title": "Collaborate Instantly", "description": "Leave internal notes, trigger templates, and track response times live."},
                    ],
                    "cta": {"label": "Get Started", "href": "https://connect.qklly.ai/register"},
                },
            },
            {
                "id": "inbox-faq",
                "type": "faq_accordion",
                "data": {
                    "eyebrow": "FAQ",
                    "heading": "Shared Team Inbox FAQs",
                    "items": [
                        {
                            "question": "Can I add multiple team members to my shared inbox?",
                            "answer": "Yes. Add multiple agents with separate logins under one WhatsApp number (up to 10 on Plus and 30 on Pro).",
                        },
                        {
                            "question": "Will it work on desktop and mobile?",
                            "answer": "Yes. Qklly Connect works in web browsers on desktop and via Android/iOS mobile apps on Plus and Pro plans.",
                        },
                        {
                            "question": "Can I send message templates from the inbox?",
                            "answer": "Yes. Agents can send pre-approved WhatsApp templates and quick replies directly from any conversation.",
                        },
                        {
                            "question": "Can we update customer details directly inside the chat?",
                            "answer": "Yes. Edit contact tags, CRM stages, and custom attributes from the sidebar right next to the chat.",
                        },
                    ],
                },
            },
            {
                "id": "inbox-cta",
                "type": "cta_banner",
                "data": {
                    "heading": "Bring your whole team onto one WhatsApp inbox",
                    "subtext": "Eliminate missed chats and duplicate replies with Qklly Connect.",
                    "placeholder": "Enter your work email",
                    "cta_label": "Try for free",
                    "rating_label": "Official Meta Business Partner",
                },
            },
        ],
    },
]
