from rest_framework import serializers
from .models import GlobalSettings, Lead, MediaAsset, Page, Redirect


class GlobalSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = GlobalSettings
        fields = [
            "id",
            "site_name",
            "tagline",
            "logo_url",
            "primary_cta_label",
            "primary_cta_url",
            "whatsapp_number",
            "navbar_links",
            "footer_columns",
            "social_links",
            "trust_badges",
            "default_seo_title",
            "default_meta_description",
            "default_og_image",
            "analytics_id",
            "updated_at",
        ]


class PageListSerializer(serializers.ModelSerializer):
    block_count = serializers.SerializerMethodField()

    class Meta:
        model = Page
        fields = [
            "id",
            "title",
            "slug",
            "page_type",
            "status",
            "is_homepage",
            "seo_title",
            "no_index",
            "block_count",
            "updated_at",
            "published_at",
        ]

    def get_block_count(self, obj: Page) -> int:
        return len(obj.blocks or [])


class PageDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = Page
        fields = [
            "id",
            "title",
            "slug",
            "page_type",
            "status",
            "is_homepage",
            "seo_title",
            "meta_description",
            "canonical_url",
            "og_title",
            "og_description",
            "og_image",
            "no_index",
            "no_follow",
            "structured_data_type",
            "blocks",
            "created_at",
            "updated_at",
            "published_at",
        ]


class SitemapPageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Page
        fields = ["slug", "is_homepage", "updated_at"]


class MediaAssetSerializer(serializers.ModelSerializer):
    url = serializers.SerializerMethodField()

    class Meta:
        model = MediaAsset
        fields = ["id", "title", "file", "url", "alt_text", "mime_type", "created_at"]
        read_only_fields = ["mime_type", "created_at"]

    def get_url(self, obj: MediaAsset) -> str:
        request = self.context.get("request")
        if not obj.file:
            return ""
        if request:
            return request.build_absolute_uri(obj.file.url)
        return obj.file.url


class RedirectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Redirect
        fields = [
            "id",
            "source_path",
            "target_path",
            "status_code",
            "is_active",
            "created_at",
        ]


class LeadSerializer(serializers.ModelSerializer):
    class Meta:
        model = Lead
        fields = [
            "id",
            "name",
            "email",
            "phone",
            "company",
            "source_page",
            "message",
            "created_at",
        ]
        read_only_fields = ["id", "created_at"]

