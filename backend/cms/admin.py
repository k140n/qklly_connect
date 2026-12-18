from django.contrib import admin
from .models import GlobalSettings, Lead, MediaAsset, Page, Redirect


@admin.register(GlobalSettings)
class GlobalSettingsAdmin(admin.ModelAdmin):
    list_display = ("site_name", "whatsapp_number", "updated_at")


@admin.register(Page)
class PageAdmin(admin.ModelAdmin):
    list_display = ("title", "slug", "page_type", "status", "is_homepage", "updated_at")
    list_filter = ("status", "page_type", "is_homepage")
    search_fields = ("title", "slug", "seo_title")


@admin.register(MediaAsset)
class MediaAssetAdmin(admin.ModelAdmin):
    list_display = ("title", "mime_type", "created_at")


@admin.register(Redirect)
class RedirectAdmin(admin.ModelAdmin):
    list_display = ("source_path", "target_path", "status_code", "is_active")
    list_filter = ("status_code", "is_active")


@admin.register(Lead)
class LeadAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "phone", "company", "source_page", "created_at")
    search_fields = ("name", "email", "company")
