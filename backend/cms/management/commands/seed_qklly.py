from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand
from django.utils import timezone

from cms.models import GlobalSettings, Page, Redirect

from .seed_data import ALL_PAGES, GLOBAL_SETTINGS, LEGACY_REDIRECTS


class Command(BaseCommand):
    help = "Seed GlobalSettings, CMS pages, redirects, and dev admin user."

    def add_arguments(self, parser):
        parser.add_argument(
            "--slug",
            type=str,
            help="Optional single page slug to seed/update (e.g. 'products', 'features/broadcast').",
        )

    def handle(self, *args, **options):
        only_slug = (options.get("slug") or "").strip().strip("/")

        User = get_user_model()
        if not User.objects.filter(is_superuser=True).exists():
            User.objects.create_superuser("admin", "admin@qklly.ai", "admin123")
            self.stdout.write(self.style.WARNING("Created dev superuser: admin / admin123"))

        settings_obj = GlobalSettings.load()
        for field, value in GLOBAL_SETTINGS.items():
            setattr(settings_obj, field, value)
        settings_obj.save()

        pages_to_seed = (
            [p for p in ALL_PAGES if p["slug"] == only_slug] if only_slug else ALL_PAGES
        )
        if only_slug and not pages_to_seed:
            self.stdout.write(self.style.ERROR(f"No seed definition found for slug '{only_slug}'."))
            return

        seeded_count = 0
        for page_def in pages_to_seed:
            defaults = {
                "title": page_def["title"],
                "page_type": page_def.get("page_type", Page.PageType.LANDING),
                "status": page_def.get("status", Page.Status.PUBLISHED),
                "is_homepage": page_def.get("is_homepage", False),
                "seo_title": page_def.get("seo_title", ""),
                "meta_description": page_def.get("meta_description", ""),
                "canonical_url": page_def.get("canonical_url", ""),
                "og_title": page_def.get("og_title", ""),
                "og_description": page_def.get("og_description", ""),
                "og_image": page_def.get("og_image", ""),
                "no_index": page_def.get("no_index", False),
                "no_follow": page_def.get("no_follow", False),
                "structured_data_type": page_def.get("structured_data_type", Page.SchemaType.WEBPAGE),
                "blocks": page_def.get("blocks", []),
                "published_at": timezone.now(),
            }
            Page.objects.update_or_create(slug=page_def["slug"], defaults=defaults)
            seeded_count += 1

        for src, dst in LEGACY_REDIRECTS:
            Redirect.objects.update_or_create(
                source_path=src,
                defaults={"target_path": dst, "status_code": 301, "is_active": True},
            )

        self.stdout.write(
            self.style.SUCCESS(
                f"Seeded GlobalSettings, {seeded_count} page(s), and {len(LEGACY_REDIRECTS)} redirects."
            )
        )
