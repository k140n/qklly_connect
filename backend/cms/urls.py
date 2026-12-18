from django.urls import include, path
from rest_framework.routers import DefaultRouter

from . import views

router = DefaultRouter()
router.register(r"admin/pages", views.AdminPageViewSet, basename="admin-pages")
router.register(r"admin/media", views.AdminMediaAssetViewSet, basename="admin-media")
router.register(r"admin/redirects", views.AdminRedirectViewSet, basename="admin-redirects")
router.register(r"admin/leads", views.AdminLeadViewSet, basename="admin-leads")

urlpatterns = [
    # Public endpoints
    path("pages/home/", views.public_home_page, name="public-home-page"),
    path("pages/by-slug/<path:slug>/", views.public_page_by_slug, name="public-page-by-slug"),
    path("sitemap/", views.public_sitemap, name="public-sitemap"),
    path("settings/", views.public_settings, name="public-settings"),
    path("redirects/", views.public_redirects, name="public-redirects"),
    path("leads/", views.public_create_lead, name="public-create-lead"),
    # Admin endpoints
    path("admin/me/", views.admin_me, name="admin-me"),
    path("admin/settings/", views.admin_global_settings, name="admin-global-settings"),
    path("", include(router.urls)),
]

