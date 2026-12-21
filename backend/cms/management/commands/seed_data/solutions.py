"""Solution landing pages (/solutions/<slug>) for teams, industries, and business sizes."""

from cms.models import Page


def _solution_page(
    *,
    slug: str,
    prefix: str,
    title: str,
    seo_title: str,
    meta_description: str,
    eyebrow: str,
    headline: str,
    subheadline: str,
    stats: list[dict],
    use_cases_heading: str,
    use_cases_description: str,
    use_cases: list[dict],
    workflow_steps: list[dict],
    faqs: list[dict],
    cta_heading: str,
) -> dict:
    return {
        "slug": slug,
        "title": title,
        "page_type": Page.PageType.SOLUTION,
        "status": Page.Status.PUBLISHED,
        "seo_title": seo_title,
        "meta_description": meta_description,
        "structured_data_type": Page.SchemaType.FAQ,
        "blocks": [
            {
                "id": f"{prefix}-hero",
                "type": "subpage_hero",
                "data": {
                    "eyebrow": eyebrow,
                    "headline": headline,
                    "subheadline": subheadline,
                    "breadcrumbs": [
                        {"label": "Home", "href": "/"},
                        {"label": "Solutions", "href": "/solutions"},
                        {"label": title},
                    ],
                    "primary_cta": {
                        "label": "Get Started Free",
                        "href": "https://connect.qklly.ai/register",
                    },
                    "secondary_cta": {
                        "label": "Book a Demo",
                        "href": "/contact",
                    },
                    "stats": stats,
                },
            },
            {
                "id": f"{prefix}-cases",
                "type": "card_grid",
                "data": {
                    "eyebrow": "USE CASES",
                    "heading": use_cases_heading,
                    "description": use_cases_description,
                    "columns": 3,
                    "surface": "surface",
                    "items": use_cases,
                },
            },
            {
                "id": f"{prefix}-workflow",
                "type": "workflow_steps",
                "data": {
                    "eyebrow": "HOW IT WORKS",
                    "heading": "Go live in four simple steps",
                    "steps": workflow_steps,
                    "cta": {
                        "label": "Get Started",
                        "href": "https://connect.qklly.ai/register",
                    },
                },
            },
            {
                "id": f"{prefix}-faq",
                "type": "faq_accordion",
                "data": {
                    "eyebrow": "FAQ",
                    "heading": "Common questions",
                    "items": faqs,
                },
            },
            {
                "id": f"{prefix}-cta",
                "type": "cta_banner",
                "data": {
                    "heading": cta_heading,
                    "placeholder": "Enter your work email",
                    "cta_label": "Try for free",
                    "rating_label": "Trusted by growing teams across India & globally",
                },
            },
        ],
    }


SOLUTION_PAGES = [
    _solution_page(
        slug="solutions/whatsapp-marketing",
        prefix="sol-mkt",
        title="WhatsApp Marketing Automation",
        seo_title="WhatsApp Marketing Automation Software | Qklly Connect",
        meta_description=(
            "Run Meta-approved WhatsApp broadcasts, Click-to-WhatsApp ads, and automated drip campaigns "
            "with Qklly Connect. Reach customers where they reply."
        ),
        eyebrow="SOLUTION · MARKETING",
        headline="Turn Every Campaign into a Conversation",
        subheadline=(
            "Run compliant broadcasts, Click-to-WhatsApp ads, and scheduled drip campaigns "
            "from one official WhatsApp Business API number."
        ),
        stats=[
            {"value": "30K+", "label": "Monthly broadcasts on Basic"},
            {"value": "24/7", "label": "Automated follow-ups"},
            {"value": "100%", "label": "Official Meta API"},
            {"value": "1", "label": "Shared campaign inbox"},
        ],
        use_cases_heading="Built for high-converting WhatsApp campaigns",
        use_cases_description="Bring your ads, broadcasts, and follow-up sequences together on one number.",
        use_cases=[
            {
                "badge": "Broadcast",
                "title": "Segmented Bulk Broadcasts",
                "description": "Send offers, launches, and reminders using Meta-approved templates without risking number bans.",
                "href": "/features/broadcast",
                "link_label": "Explore Broadcast",
            },
            {
                "badge": "CTWA Ads",
                "title": "Click-to-WhatsApp Ads",
                "description": "Send Facebook and Instagram ad clicks straight into a guided WhatsApp chat that qualifies leads.",
                "href": "/features/ctwa",
                "link_label": "Explore CTWA Ads",
            },
            {
                "badge": "Drip",
                "title": "Scheduled Drip Campaigns",
                "description": "Nurture new leads and re-engage inactive customers automatically over days or weeks.",
                "href": "/features/drip-campaign",
                "link_label": "Explore Drip Campaigns",
            },
            {
                "badge": "Forms",
                "title": "In-Chat Lead Forms",
                "description": "Collect phone numbers, preferences, and bookings natively inside WhatsApp Flows.",
                "href": "/features/whatsapp-forms",
                "link_label": "Explore Forms & Flows",
            },
            {
                "badge": "Trust",
                "title": "Blue Tick Verification",
                "description": "Apply for the official verified badge to boost open rates and brand credibility.",
                "href": "/features/whatsapp-blue-tick",
                "link_label": "Explore Blue Tick",
            },
            {
                "badge": "Catalog",
                "title": "Product Drops via Catalog",
                "description": "Share curated product collections inside your campaigns so buyers order in a few taps.",
                "href": "/features/catalog",
                "link_label": "Explore Catalog",
            },
        ],
        workflow_steps=[
            {"step": "01", "title": "Verify your number", "description": "Connect your official WhatsApp Business API account with guided onboarding."},
            {"step": "02", "title": "Approve templates", "description": "Create promotional and utility templates and submit them to Meta from one dashboard."},
            {"step": "03", "title": "Launch campaigns", "description": "Trigger broadcasts, CTWA ads, and drip flows segmented by audience."},
            {"step": "04", "title": "Convert replies", "description": "Let AI answer instant questions and hand hot leads to your team."},
        ],
        faqs=[
            {
                "question": "Is bulk broadcasting compliant with WhatsApp rules?",
                "answer": "Yes. All broadcasts use Meta-approved message templates over the official WhatsApp Business API to opted-in contacts.",
            },
            {
                "question": "Can I retarget customers who clicked a campaign?",
                "answer": "Yes. Track campaign clicks and replies and follow up automatically with targeted drip messages.",
            },
            {
                "question": "Are Meta conversation charges included?",
                "answer": "Plan pricing covers the Qklly Connect platform. Meta’s per-message charges are billed separately based on category and region.",
            },
        ],
        cta_heading="Ready to scale WhatsApp marketing?",
    ),
    _solution_page(
        slug="solutions/whatsapp-sales-crm",
        prefix="sol-sales",
        title="WhatsApp Sales CRM",
        seo_title="WhatsApp Sales CRM & In-Chat Commerce | Qklly Connect",
        meta_description=(
            "Qualify leads with AI, showcase your product catalog, collect WhatsApp Payments, "
            "and close deals faster from one shared inbox."
        ),
        eyebrow="SOLUTION · SALES",
        headline="Close More Deals Right Inside WhatsApp",
        subheadline=(
            "Move prospects from first question to paid order with AI qualification, "
            "interactive product catalogs, and in-chat payments."
        ),
        stats=[
            {"value": "24/7", "label": "AI lead qualification"},
            {"value": "1-Tap", "label": "Catalog & checkout"},
            {"value": "30+", "label": "Agents on Pro plan"},
            {"value": "Instant", "label": "CRM & webhook sync"},
        ],
        use_cases_heading="Everything your sales team needs in one chat",
        use_cases_description="Eliminate slow handoffs and spreadsheet tracking across your pipeline.",
        use_cases=[
            {
                "badge": "AI Sales",
                "title": "AI AnswerNode Chatbot",
                "description": "Answer product questions, recommend options, and capture buying intent around the clock.",
                "href": "/features/ai-whatsapp-chatbot",
                "link_label": "Explore AI Chatbot",
            },
            {
                "badge": "Catalog",
                "title": "WhatsApp Catalog",
                "description": "Display items, pricing, and variants natively so buyers browse without leaving chat.",
                "href": "/features/catalog",
                "link_label": "Explore Catalog",
            },
            {
                "badge": "Payments",
                "title": "In-Chat Payments",
                "description": "Send payment requests and confirm orders inside the same WhatsApp thread.",
                "href": "/features/whatsapp-payments",
                "link_label": "Explore Payments",
            },
            {
                "badge": "Interactive",
                "title": "Buttons & List Messages",
                "description": "Guide buyers smoothly with quick-reply buttons, menus, and call-to-action links.",
                "href": "/features/whatsapp-interactive-messages",
                "link_label": "Explore Interactive Messages",
            },
            {
                "badge": "CRM Sync",
                "title": "Zoho & Sheets Sync",
                "description": "Push every qualified lead and status update straight to Zoho CRM or Google Sheets.",
                "href": "/integrations/zoho",
                "link_label": "Explore Zoho Integration",
            },
            {
                "badge": "Voice",
                "title": "WhatsApp Calling API",
                "description": "Jump onto a voice call inside WhatsApp when high-value prospects want to speak live.",
                "href": "/features/whatsapp-business-calling-api",
                "link_label": "Explore Calling API",
            },
        ],
        workflow_steps=[
            {"step": "01", "title": "Capture inbound leads", "description": "Pull inquiries from CTWA ads, Instagram DMs, and your website widget into one inbox."},
            {"step": "02", "title": "Qualify automatically", "description": "Use AI and WhatsApp Forms to gather requirements, budget, and timing."},
            {"step": "03", "title": "Share catalog & payment", "description": "Send tailored product recommendations and collect payment right inside chat."},
            {"step": "04", "title": "Sync & close", "description": "Update your CRM automatically and assign hot deals to the right sales rep."},
        ],
        faqs=[
            {
                "question": "Can multiple sales reps work on one WhatsApp number?",
                "answer": "Yes. Qklly Connect provides a shared team inbox where reps can be assigned chats, transfer leads, and leave internal context.",
            },
            {
                "question": "Does it sync leads with my existing CRM?",
                "answer": "Yes. Use native integrations like Zoho CRM and Google Sheets, or connect any tool via REST API and webhooks.",
            },
            {
                "question": "Can customers actually pay inside WhatsApp?",
                "answer": "Yes, where supported by Meta and your payment provider, you can collect payments directly inside the chat thread.",
            },
        ],
        cta_heading="Ready to sell faster on WhatsApp?",
    ),
    _solution_page(
        slug="solutions/customer-support",
        prefix="sol-sup",
        title="WhatsApp Customer Support",
        seo_title="WhatsApp Customer Support Software & Shared Inbox | Qklly Connect",
        meta_description=(
            "Deliver fast 24/7 customer support on WhatsApp with AI AnswerNode, shared team inbox, "
            "agent routing, and WhatsApp Calling API."
        ),
        eyebrow="SOLUTION · SUPPORT",
        headline="Instant Answers, Human Touch When It Matters",
        subheadline=(
            "Resolve repetitive questions automatically with AI and empower your support team "
            "in one shared inbox for WhatsApp and Instagram."
        ),
        stats=[
            {"value": "24/7", "label": "Instant AI replies"},
            {"value": "1", "label": "Unified team inbox"},
            {"value": "Live", "label": "Agent handoff & transfer"},
            {"value": "Voice", "label": "In-app calling support"},
        ],
        use_cases_heading="Support customers faster on their favorite app",
        use_cases_description="Keep every ticket, order lookup, and escalation organized in one view.",
        use_cases=[
            {
                "badge": "Inbox",
                "title": "Shared Team Inbox",
                "description": "Assign conversations, track status, and collaborate across agents on one official WhatsApp number.",
                "href": "/features/whatsapp-team-inbox",
                "link_label": "Explore Team Inbox",
            },
            {
                "badge": "AI",
                "title": "FAQ & Knowledge Base Bot",
                "description": "Train AI AnswerNode on your docs, policies, and URLs so routine questions are resolved instantly.",
                "href": "/features/ai-whatsapp-chatbot",
                "link_label": "Explore AI Chatbot",
            },
            {
                "badge": "Voice",
                "title": "Calling API Escalations",
                "description": "Offer voice calls directly inside WhatsApp for urgent or complex support issues.",
                "href": "/features/whatsapp-business-calling-api",
                "link_label": "Explore Calling API",
            },
            {
                "badge": "Feedback",
                "title": "Interactive Feedback Flows",
                "description": "Collect post-resolution ratings and structured feedback inside chat using buttons and forms.",
                "href": "/features/whatsapp-forms",
                "link_label": "Explore Forms & Flows",
            },
            {
                "badge": "Tracking",
                "title": "Order & Shipping Updates",
                "description": "Deflect “Where is my order?” tickets with proactive Shopify and Shiprocket notifications.",
                "href": "/integrations/shiprocket",
                "link_label": "Explore Shiprocket",
            },
            {
                "badge": "Omnichannel",
                "title": "WhatsApp + Instagram",
                "description": "Handle Instagram DMs, story replies, and WhatsApp chats from the exact same workspace.",
                "href": "/features/instagram-dm-automation",
                "link_label": "Explore Instagram",
            },
        ],
        workflow_steps=[
            {"step": "01", "title": "Connect support channels", "description": "Link your official WhatsApp API number, Instagram account, and website widget."},
            {"step": "02", "title": "Train AI on FAQs", "description": "Add your help docs and common answers so the bot resolves routine tickets 24/7."},
            {"step": "03", "title": "Route edge cases", "description": "Hand off sensitive or complex chats to the right support agent with full context."},
            {"step": "04", "title": "Collect feedback", "description": "Automate follow-ups and feedback checks after every closed conversation."},
        ],
        faqs=[
            {
                "question": "Can the AI bot hand over to a human agent?",
                "answer": "Yes. Whenever a customer asks for a person or the bot encounters a complex request, the chat routes smoothly to your shared inbox.",
            },
            {
                "question": "Can managers monitor support conversations?",
                "answer": "Yes. Plus and Pro plans include agent transfer and manager monitoring tools for quality assurance.",
            },
            {
                "question": "Does it support Instagram DMs too?",
                "answer": "Yes. Your team manages both WhatsApp and Instagram conversations from one unified inbox.",
            },
        ],
        cta_heading="Ready to upgrade WhatsApp support?",
    ),
    _solution_page(
        slug="solutions/edtech",
        prefix="sol-edu",
        title="WhatsApp Automation for EdTech",
        seo_title="WhatsApp Automation for Education & EdTech | Qklly Connect",
        meta_description=(
            "Streamline student admissions, course inquiries, fee reminders, and class updates "
            "on the official WhatsApp Business API."
        ),
        eyebrow="INDUSTRY · EDUCATION",
        headline="Simplify Admissions and Student Support on WhatsApp",
        subheadline=(
            "Answer course inquiries instantly, collect applications with in-chat forms, "
            "and send timely batch and fee reminders."
        ),
        stats=[
            {"value": "24/7", "label": "Admissions Q&A"},
            {"value": "In-Chat", "label": "Application forms"},
            {"value": "Automated", "label": "Fee & class alerts"},
            {"value": "Multi-Agent", "label": "Counselor inbox"},
        ],
        use_cases_heading="Built for schools, coaching institutes, and EdTech teams",
        use_cases_description="Keep prospective and enrolled students informed without overwhelming counselors.",
        use_cases=[
            {
                "badge": "Admissions",
                "title": "Instant Course Counseling",
                "description": "Let AI answer syllabus, fee, and eligibility questions the moment a student reaches out.",
                "href": "/features/ai-whatsapp-chatbot",
                "link_label": "Explore AI Chatbot",
            },
            {
                "badge": "Forms",
                "title": "Student Inquiry Forms",
                "description": "Capture program interest, academic background, and callback slots inside WhatsApp Forms.",
                "href": "/features/whatsapp-forms",
                "link_label": "Explore Forms & Flows",
            },
            {
                "badge": "Drip",
                "title": "Admission Follow-Up Drips",
                "description": "Nurture undecided leads with testimonials, webinar invites, and deadline nudges.",
                "href": "/features/drip-campaign",
                "link_label": "Explore Drip Campaigns",
            },
            {
                "badge": "Broadcast",
                "title": "Exam & Batch Reminders",
                "description": "Deliver schedule changes, hall ticket links, and fee reminders with high read rates.",
                "href": "/features/broadcast",
                "link_label": "Explore Broadcast",
            },
            {
                "badge": "Team Inbox",
                "title": "Counselor Routing",
                "description": "Assign student chats by course or language across your entire admissions team.",
                "href": "/features/whatsapp-team-inbox",
                "link_label": "Explore Team Inbox",
            },
            {
                "badge": "CRM",
                "title": "Google Sheets & Zoho Sync",
                "description": "Sync every applicant row directly into your admission tracker automatically.",
                "href": "/integrations/google-sheets",
                "link_label": "Explore Google Sheets",
            },
        ],
        workflow_steps=[
            {"step": "01", "title": "Connect your channels", "description": "Link WhatsApp API and Instagram to capture every inquiry from ads and organic posts."},
            {"step": "02", "title": "Build course FAQs", "description": "Upload brochures and schedules so AI answers student questions accurately."},
            {"step": "03", "title": "Automate follow-ups", "description": "Set up drip reminders for application deadlines, demos, and fee due dates."},
            {"step": "04", "title": "Assign counselors", "description": "Route high-intent students to the right counselor in the shared inbox."},
        ],
        faqs=[
            {
                "question": "Can students submit admission forms inside WhatsApp?",
                "answer": "Yes. Use WhatsApp Forms and Flows to collect structured student details directly in the conversation.",
            },
            {
                "question": "Can we send reminders to specific batches?",
                "answer": "Yes. Segment contacts by course or batch and send targeted Meta-approved broadcast templates.",
            },
        ],
        cta_heading="Ready to streamline admissions on WhatsApp?",
    ),
    _solution_page(
        slug="solutions/travel-and-tourism",
        prefix="sol-trv",
        title="WhatsApp Automation for Travel",
        seo_title="WhatsApp Automation for Travel & Tourism | Qklly Connect",
        meta_description=(
            "Automate trip inquiries, itinerary sharing, booking confirmations, and live traveler support "
            "on WhatsApp."
        ),
        eyebrow="INDUSTRY · TRAVEL",
        headline="Turn Travel Inquiries into Confirmed Bookings",
        subheadline=(
            "Share packages, collect traveler details, send instant booking confirmations, "
            "and support guests on WhatsApp before and during their trip."
        ),
        stats=[
            {"value": "Instant", "label": "Itinerary sharing"},
            {"value": "24/7", "label": "Traveler support"},
            {"value": "Automated", "label": "Trip reminders"},
            {"value": "In-Chat", "label": "Package catalogs"},
        ],
        use_cases_heading="Delight travelers from discovery to return",
        use_cases_description="Keep bookings, documents, and last-minute updates right in their WhatsApp chat.",
        use_cases=[
            {
                "badge": "Packages",
                "title": "Tour Package Catalog",
                "description": "Showcase destinations, itineraries, and pricing visually inside WhatsApp.",
                "href": "/features/catalog",
                "link_label": "Explore Catalog",
            },
            {
                "badge": "Leads",
                "title": "Trip Inquiry Forms",
                "description": "Collect travel dates, group size, and budget automatically using WhatsApp Forms.",
                "href": "/features/whatsapp-forms",
                "link_label": "Explore Forms & Flows",
            },
            {
                "badge": "Updates",
                "title": "Booking & Trip Alerts",
                "description": "Send voucher confirmations, check-in reminders, and flight or pickup updates.",
                "href": "/features/broadcast",
                "link_label": "Explore Broadcast",
            },
            {
                "badge": "Support",
                "title": "24/7 Concierge Bot",
                "description": "Answer baggage, visa, and policy questions instantly across time zones.",
                "href": "/features/ai-whatsapp-chatbot",
                "link_label": "Explore AI Chatbot",
            },
            {
                "badge": "Ads",
                "title": "Seasonal Offer Ads",
                "description": "Run Click-to-WhatsApp ads for holiday deals and qualify travelers immediately.",
                "href": "/features/ctwa",
                "link_label": "Explore CTWA Ads",
            },
            {
                "badge": "Voice",
                "title": "Direct WhatsApp Calling",
                "description": "Let travelers call your desk directly inside WhatsApp for urgent itinerary help.",
                "href": "/features/whatsapp-business-calling-api",
                "link_label": "Explore Calling API",
            },
        ],
        workflow_steps=[
            {"step": "01", "title": "Publish packages", "description": "Upload your top itineraries and FAQs so travelers get instant details."},
            {"step": "02", "title": "Qualify requests", "description": "Collect dates, destination, and traveler count via interactive forms."},
            {"step": "03", "title": "Confirm bookings", "description": "Hand warm leads to agents and automate booking confirmation messages."},
            {"step": "04", "title": "Support on the go", "description": "Send reminders and collect post-trip reviews effortlessly."},
        ],
        faqs=[
            {
                "question": "Can we share PDFs and itineraries in WhatsApp?",
                "answer": "Yes. Send rich media templates including PDFs, images, and interactive links for bookings and vouchers.",
            },
            {
                "question": "Does Qklly help with after-hours travel inquiries?",
                "answer": "Yes. AI AnswerNode responds 24/7 and captures trip details so your agents follow up first thing.",
            },
        ],
        cta_heading="Ready to boost travel bookings on WhatsApp?",
    ),
    _solution_page(
        slug="solutions/healthcare",
        prefix="sol-hlt",
        title="WhatsApp Automation for Healthcare",
        seo_title="WhatsApp Automation for Healthcare & Clinics | Qklly Connect",
        meta_description=(
            "Book patient appointments, send automated reminders, and answer clinic FAQs securely "
            "on the official WhatsApp Business API."
        ),
        eyebrow="INDUSTRY · HEALTHCARE",
        headline="Make Patient Appointments and Reminders Effortless",
        subheadline=(
            "Reduce no-shows, automate appointment scheduling, and answer common clinic questions "
            "through the official WhatsApp Business API."
        ),
        stats=[
            {"value": "24/7", "label": "Appointment booking"},
            {"value": "Auto", "label": "Visit reminders"},
            {"value": "Verified", "label": "Official API access"},
            {"value": "Shared", "label": "Front-desk inbox"},
        ],
        use_cases_heading="Built for clinics, hospitals, and diagnostic centers",
        use_cases_description="Keep patient communication fast, reliable, and easy for your front desk.",
        use_cases=[
            {
                "badge": "Scheduling",
                "title": "Appointment Booking Flows",
                "description": "Let patients select departments, doctors, and preferred slots inside WhatsApp Forms.",
                "href": "/features/whatsapp-forms",
                "link_label": "Explore Forms & Flows",
            },
            {
                "badge": "Reminders",
                "title": "Reduce Missed Visits",
                "description": "Send timely appointment confirmations, prep instructions, and follow-up reminders.",
                "href": "/features/drip-campaign",
                "link_label": "Explore Drip Campaigns",
            },
            {
                "badge": "FAQ Bot",
                "title": "Instant Clinic Answers",
                "description": "Share timings, locations, test pricing, and doctor availability automatically.",
                "href": "/features/ai-whatsapp-chatbot",
                "link_label": "Explore AI Chatbot",
            },
            {
                "badge": "Front Desk",
                "title": "Shared Reception Inbox",
                "description": "Let receptionists manage inquiries and escalate urgent cases cleanly from one number.",
                "href": "/features/whatsapp-team-inbox",
                "link_label": "Explore Team Inbox",
            },
            {
                "badge": "Trust",
                "title": "Official Blue Tick",
                "description": "Help patients immediately recognize your verified clinic or hospital account.",
                "href": "/features/whatsapp-blue-tick",
                "link_label": "Explore Blue Tick",
            },
            {
                "badge": "Calling",
                "title": "Patient Voice Support",
                "description": "Support direct calls inside WhatsApp for rescheduling or urgent guidance.",
                "href": "/features/whatsapp-business-calling-api",
                "link_label": "Explore Calling API",
            },
        ],
        workflow_steps=[
            {"step": "01", "title": "Verify your clinic", "description": "Complete official Meta business verification for compliant patient messaging."},
            {"step": "02", "title": "Set booking flows", "description": "Configure department menus, FAQs, and appointment request forms."},
            {"step": "03", "title": "Automate reminders", "description": "Schedule utility alerts for upcoming visits and follow-ups."},
            {"step": "04", "title": "Train front desk", "description": "Give receptionists one clean inbox for all patient chats."},
        ],
        faqs=[
            {
                "question": "Can patients reschedule appointments through WhatsApp?",
                "answer": "Yes. Interactive buttons and flows let patients request reschedules or connect directly with your reception team.",
            },
            {
                "question": "Do utility templates require Meta approval?",
                "answer": "Yes. We help you create and submit compliant appointment and reminder templates for Meta approval.",
            },
        ],
        cta_heading="Ready to simplify patient communication?",
    ),
    _solution_page(
        slug="solutions/banking-and-fintech",
        prefix="sol-fin",
        title="WhatsApp Automation for Finance",
        seo_title="WhatsApp Automation for Banking & Fintech | Qklly Connect",
        meta_description=(
            "Send verified account alerts, automate KYC and loan inquiries, and support customers "
            "on the official WhatsApp Business API."
        ),
        eyebrow="INDUSTRY · FINANCE",
        headline="Verified, Responsive Communication for Financial Services",
        subheadline=(
            "Deliver timely alerts, guide product inquiries with no-code flows, and support customers "
            "on Meta’s official WhatsApp Business API."
        ),
        stats=[
            {"value": "Official", "label": "Meta Business API"},
            {"value": "Blue Tick", "label": "Verified brand trust"},
            {"value": "24/7", "label": "Query resolution"},
            {"value": "Logs", "label": "Activity & IP controls"},
        ],
        use_cases_heading="Trusted workflows for fintechs, NBFCs, and advisory teams",
        use_cases_description="Automate routine updates while keeping sensitive escalations with your team.",
        use_cases=[
            {
                "badge": "Trust",
                "title": "Blue Tick Verification",
                "description": "Stand out with a verified business badge so customers trust every notification.",
                "href": "/features/whatsapp-blue-tick",
                "link_label": "Explore Blue Tick",
            },
            {
                "badge": "Alerts",
                "title": "Account & Due-Date Alerts",
                "description": "Send approved utility templates for reminders, confirmations, and status updates.",
                "href": "/features/broadcast",
                "link_label": "Explore Broadcast",
            },
            {
                "badge": "Onboarding",
                "title": "Structured Inquiry Forms",
                "description": "Collect eligibility details and document checklists cleanly inside WhatsApp Flows.",
                "href": "/features/whatsapp-forms",
                "link_label": "Explore Forms & Flows",
            },
            {
                "badge": "Support",
                "title": "AI Policy & FAQ Support",
                "description": "Answer common product, rate, and process questions around the clock.",
                "href": "/features/ai-whatsapp-chatbot",
                "link_label": "Explore AI Chatbot",
            },
            {
                "badge": "Handoff",
                "title": "Multi-Agent Team Inbox",
                "description": "Route account-specific queries to dedicated advisors with IP restriction and logs on Pro.",
                "href": "/features/whatsapp-team-inbox",
                "link_label": "Explore Team Inbox",
            },
            {
                "badge": "API",
                "title": "REST API & Webhooks",
                "description": "Trigger real-time WhatsApp notifications directly from your core banking or CRM stack.",
                "href": "/integrations/zoho",
                "link_label": "Explore Integrations",
            },
        ],
        workflow_steps=[
            {"step": "01", "title": "Complete verification", "description": "Onboard onto the official WhatsApp Business API and apply for Blue Tick."},
            {"step": "02", "title": "Approve templates", "description": "Submit utility and reminder templates for Meta review."},
            {"step": "03", "title": "Connect systems", "description": "Use REST APIs and webhooks to trigger alerts from your existing software."},
            {"step": "04", "title": "Monitor & scale", "description": "Manage escalations with team routing, activity logs, and IP controls."},
        ],
        faqs=[
            {
                "question": "Does Qklly Connect support access controls for teams?",
                "answer": "Yes. The Pro plan includes IP restriction, activity logs, and role-ready multi-agent access.",
            },
            {
                "question": "Can alerts be triggered automatically from our backend?",
                "answer": "Yes. Our REST API and webhooks allow you to automate approved template alerts from your systems.",
            },
        ],
        cta_heading="Ready to modernize financial messaging?",
    ),
    _solution_page(
        slug="solutions/small-medium-business",
        prefix="sol-smb",
        title="WhatsApp Automation for SMBs",
        seo_title="WhatsApp Automation for Small & Medium Businesses | Qklly Connect",
        meta_description=(
            "Affordable, no-code WhatsApp and Instagram automation built for growing SMBs. "
            "Includes free onboarding, AI chatbot, broadcasts, and shared inbox."
        ),
        eyebrow="BY SIZE · SMB",
        headline="Big-Team WhatsApp Automation Without the Complexity",
        subheadline=(
            "Start with one number, automate common questions, send offers, and manage every "
            "customer chat from a clean dashboard—with free onboarding on every plan."
        ),
        stats=[
            {"value": "₹949", "label": "Starts per month"},
            {"value": "Free", "label": "Onboarding & setup"},
            {"value": "No-Code", "label": "AI chatbot & flows"},
            {"value": "2-in-1", "label": "WhatsApp + Instagram"},
        ],
        use_cases_heading="Built for fast-moving small businesses",
        use_cases_description="Save hours every day without hiring a large support or engineering team.",
        use_cases=[
            {
                "badge": "AI",
                "title": "Answer Customers 24/7",
                "description": "Stop missing late-night inquiries—let AI AnswerNode reply using your FAQs and catalog.",
                "href": "/features/ai-whatsapp-chatbot",
                "link_label": "Explore AI Chatbot",
            },
            {
                "badge": "Broadcast",
                "title": "Send Offers That Get Read",
                "description": "Share festive deals, restocks, and announcements to opted-in customers effortlessly.",
                "href": "/features/broadcast",
                "link_label": "Explore Broadcast",
            },
            {
                "badge": "Catalog",
                "title": "Sell Directly in Chat",
                "description": "Share your catalog and take orders in WhatsApp without building a complex app.",
                "href": "/features/catalog",
                "link_label": "Explore Catalog",
            },
            {
                "badge": "Instagram",
                "title": "Auto-Reply to Comments",
                "description": "Turn Instagram post comments and DMs into real conversations automatically.",
                "href": "/features/instagram-dm-automation",
                "link_label": "Explore Instagram",
            },
            {
                "badge": "Shopify",
                "title": "Recover Abandoned Carts",
                "description": "Connect your Shopify or WooCommerce store to automate order updates and reminders.",
                "href": "/integrations/shopify",
                "link_label": "Explore Shopify",
            },
            {
                "badge": "Inbox",
                "title": "One Simple Inbox",
                "description": "See every WhatsApp and Instagram chat in one place as your team grows.",
                "href": "/features/whatsapp-team-inbox",
                "link_label": "Explore Team Inbox",
            },
        ],
        workflow_steps=[
            {"step": "01", "title": "Pick a starter plan", "description": "Choose Basic or Plus with free onboarding and setup included."},
            {"step": "02", "title": "Verify with our help", "description": "We guide you through Meta verification and existing number migration."},
            {"step": "03", "title": "Turn on automation", "description": "Launch your FAQ bot, welcome message, and first broadcast template."},
            {"step": "04", "title": "Grow at your pace", "description": "Add more agents, forms, and store integrations whenever you need them."},
        ],
        faqs=[
            {
                "question": "Do I need a developer to set up Qklly Connect?",
                "answer": "No. Everything is designed to be no-code, and free onboarding is included on every plan.",
            },
            {
                "question": "Can I keep using my existing business phone number?",
                "answer": "In most cases, yes. Our team handles migrating your existing number during onboarding.",
            },
        ],
        cta_heading="Ready to save hours on WhatsApp every day?",
    ),
    _solution_page(
        slug="solutions/enterprise",
        prefix="sol-ent",
        title="Enterprise WhatsApp API",
        seo_title="Enterprise WhatsApp Business API Platform | Qklly Connect",
        meta_description=(
            "Scale WhatsApp and Instagram automation across large teams with unlimited broadcasts, "
            "30+ agents, high-throughput REST APIs, and dedicated support."
        ),
        eyebrow="BY SIZE · ENTERPRISE",
        headline="Scale Conversational Commerce Across Every Team",
        subheadline=(
            "Run high-volume broadcasts, multi-agent routing, custom API integrations, and "
            "AI automation with dedicated onboarding and enterprise controls."
        ),
        stats=[
            {"value": "Unlimited", "label": "Broadcasts on Pro"},
            {"value": "30+", "label": "Agents & managers"},
            {"value": "360/min", "label": "REST API throughput"},
            {"value": "Dedicated", "label": "Support & onboarding"},
        ],
        use_cases_heading="Built for high-volume, multi-team operations",
        use_cases_description="Reliable infrastructure and controls for marketing, sales, and support at scale.",
        use_cases=[
            {
                "badge": "Scale",
                "title": "Unlimited Broadcasts & Retries",
                "description": "Reach large audiences with automatic failed-message retry and delivery tracking.",
                "href": "/features/broadcast",
                "link_label": "Explore Broadcast",
            },
            {
                "badge": "Governance",
                "title": "IP Restriction & Activity Logs",
                "description": "Maintain visibility across teams with role-based workflows, transfer tracking, and audit logs.",
                "href": "/features/whatsapp-team-inbox",
                "link_label": "Explore Team Inbox",
            },
            {
                "badge": "AI",
                "title": "Unlimited AnswerNode Crawls",
                "description": "Keep AI grounded in your latest product catalogs, help centers, and policy documents.",
                "href": "/features/ai-whatsapp-chatbot",
                "link_label": "Explore AI Chatbot",
            },
            {
                "badge": "Voice",
                "title": "Calling API & Transcripts",
                "description": "Enable voice calls inside WhatsApp with call recording and transcripts.",
                "href": "/features/whatsapp-business-calling-api",
                "link_label": "Explore Calling API",
            },
            {
                "badge": "APIs",
                "title": "High-Volume Integrations",
                "description": "Connect CRMs, ERPs, and custom data pipelines via REST API (360 calls/min) and webhooks.",
                "href": "/integrations/zoho",
                "link_label": "Explore Integrations",
            },
            {
                "badge": "Support",
                "title": "Dedicated Onboarding",
                "description": "Partner closely with our team for migration, template strategy, and team training.",
                "href": "/contact",
                "link_label": "Talk to Sales",
            },
        ],
        workflow_steps=[
            {"step": "01", "title": "Scope architecture", "description": "Map your numbers, teams, CRM integrations, and volume requirements with our specialists."},
            {"step": "02", "title": "Verify & migrate", "description": "Complete Meta verification, Blue Tick application, and seamless number migration."},
            {"step": "03", "title": "Integrate stack", "description": "Wire REST APIs, webhooks, AI AnswerNode knowledge bases, and routing rules."},
            {"step": "04", "title": "Train & optimize", "description": "Roll out across departments with dedicated support and ongoing optimization."},
        ],
        faqs=[
            {
                "question": "How many agents can collaborate on our account?",
                "answer": "The Pro plan includes 30 users or agents out of the box, with custom options available for larger organizations.",
            },
            {
                "question": "Do you offer dedicated onboarding for enterprise teams?",
                "answer": "Yes. Every plan includes free onboarding, and enterprise accounts receive dedicated support and training.",
            },
        ],
        cta_heading="Ready to scale WhatsApp across your organization?",
    ),
]
