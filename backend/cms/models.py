from django.db import models
from django.utils import timezone


class GlobalSettings(models.Model):
    """Singleton site-wide configuration for navigation, footer, branding, and default SEO."""

    site_name = models.CharField(max_length=120, default="Qklly Connect")
    tagline = models.CharField(
        max_length=255,
        default="AI-Powered WhatsApp Business Automation",
    )
    logo_url = models.URLField(blank=True, default="")
    primary_cta_label = models.CharField(max_length=60, default="Get Started")
    primary_cta_url = models.CharField(
        max_length=255, default="https://connect.qklly.ai/register"
    )
    whatsapp_number = models.CharField(max_length=32, default="917994177751")

    navbar_links = models.JSONField(default=list, blank=True)
    footer_columns = models.JSONField(default=list, blank=True)
    social_links = models.JSONField(default=list, blank=True)
    trust_badges = models.JSONField(default=list, blank=True)

    default_seo_title = models.CharField(
        max_length=70,
        default="Qklly Connect — AI-Powered WhatsApp Business Automation",
    )
    default_meta_description = models.CharField(
        max_length=165,
        default=(
            "Turn every WhatsApp & web conversation into sales with Qklly Connect. "
            "Official WhatsApp Business API, AI AnswerNode chatbot, and shared team inbox."
        ),
    )
    default_og_image = models.URLField(blank=True, default="")
    analytics_id = models.CharField(max_length=64, blank=True, default="")

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Global Settings"
        verbose_name_plural = "Global Settings"

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)

    @classmethod
    def load(cls):
        """Return the singleton GlobalSettings instance, creating it if needed."""
        obj, _ = cls.objects.get_or_create(pk=1)
        return obj

    def __str__(self) -> str:
        return self.site_name


class Page(models.Model):
    """CMS-managed page composed of ordered JSON blocks and full SEO metadata."""

    class Status(models.TextChoices):
        DRAFT = "draft", "Draft"
        PUBLISHED = "published", "Published"

    class PageType(models.TextChoices):
        HOME = "home", "Home"
        LANDING = "landing", "Landing"
        PRICING = "pricing", "Pricing"
        PRODUCT = "product", "Product"
        SOLUTION = "solution", "Solution"
        FEATURE = "feature", "Feature"
        INTEGRATION = "integration", "Integration"
        LEGAL = "legal", "Legal"
        BLOG = "blog", "Blog"

    class SchemaType(models.TextChoices):
        WEBPAGE = "WebPage", "WebPage"
        SOFTWARE = "SoftwareApplication", "SoftwareApplication"
        FAQ = "FAQPage", "FAQPage"
        ARTICLE = "Article", "Article"

    title = models.CharField(max_length=200)
    slug = models.CharField(max_length=200, unique=True, db_index=True)
    page_type = models.CharField(
        max_length=24, choices=PageType.choices, default=PageType.LANDING
    )
    status = models.CharField(
        max_length=16, choices=Status.choices, default=Status.DRAFT, db_index=True
    )
    is_homepage = models.BooleanField(default=False, db_index=True)

    # SEO metadata
    seo_title = models.CharField(max_length=70, blank=True, default="")
    meta_description = models.CharField(max_length=165, blank=True, default="")
    canonical_url = models.URLField(blank=True, default="")
    og_title = models.CharField(max_length=95, blank=True, default="")
    og_description = models.CharField(max_length=200, blank=True, default="")
    og_image = models.URLField(blank=True, default="")
    no_index = models.BooleanField(default=False)
    no_follow = models.BooleanField(default=False)
    structured_data_type = models.CharField(
        max_length=32, choices=SchemaType.choices, default=SchemaType.WEBPAGE
    )

    # Ordered list of modular section blocks: [{id, type, data}]
    blocks = models.JSONField(default=list, blank=True)

    created_at = models.DateTimeField(default=timezone.now, editable=False)
    updated_at = models.DateTimeField(auto_now=True)
    published_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ["-is_homepage", "slug"]

    def save(self, *args, **kwargs):
        self.slug = self.slug.strip().strip("/") or "home"
        if self.is_homepage:
            Page.objects.filter(is_homepage=True).exclude(pk=self.pk).update(
                is_homepage=False
            )
        if self.status == self.Status.PUBLISHED and self.published_at is None:
            self.published_at = timezone.now()
        super().save(*args, **kwargs)

    def __str__(self) -> str:
        return f"{self.title} (/{self.slug})"


class MediaAsset(models.Model):
    """Uploaded image or media asset reusable across CMS blocks and OG tags."""

    title = models.CharField(max_length=200)
    file = models.FileField(upload_to="uploads/%Y/%m/")
    alt_text = models.CharField(max_length=255, blank=True, default="")
    mime_type = models.CharField(max_length=100, blank=True, default="")
    created_at = models.DateTimeField(default=timezone.now, editable=False)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return self.title


class Redirect(models.Model):
    """CMS-managed 301/302 redirect rule to preserve legacy URLs and SEO equity."""

    STATUS_CHOICES = (
        (301, "301 Permanent"),
        (302, "302 Temporary"),
    )

    source_path = models.CharField(max_length=255, unique=True, db_index=True)
    target_path = models.CharField(max_length=255)
    status_code = models.PositiveSmallIntegerField(choices=STATUS_CHOICES, default=301)
    is_active = models.BooleanField(default=True, db_index=True)
    created_at = models.DateTimeField(default=timezone.now, editable=False)

    class Meta:
        ordering = ["source_path"]

    def save(self, *args, **kwargs):
        if not self.source_path.startswith("/"):
            self.source_path = f"/{self.source_path}"
        super().save(*args, **kwargs)

    def __str__(self) -> str:
        return f"{self.source_path} -> {self.target_path} ({self.status_code})"


class Lead(models.Model):
    """Demo or contact inquiry submitted from landing page forms."""

    name = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=32, blank=True, default="")
    company = models.CharField(max_length=150, blank=True, default="")
    source_page = models.CharField(max_length=200, blank=True, default="/")
    message = models.TextField(blank=True, default="")
    created_at = models.DateTimeField(default=timezone.now, editable=False)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.name} <{self.email}>"
