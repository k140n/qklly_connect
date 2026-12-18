from django.shortcuts import get_object_or_404
from django.utils import timezone
from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.response import Response

from .models import GlobalSettings, Lead, MediaAsset, Page, Redirect
from .serializers import (
    GlobalSettingsSerializer,
    LeadSerializer,
    MediaAssetSerializer,
    PageDetailSerializer,
    PageListSerializer,
    RedirectSerializer,
    SitemapPageSerializer,
)
from .utils import trigger_nextjs_revalidation


def _page_paths(page: Page) -> list[str]:
    paths = ["/"] if page.is_homepage else [f"/{page.slug}"]
    paths.append("/sitemap.xml")
    return paths


# ---------------------------------------------------------------------------
# Public Read + Lead Capture Endpoints
# ---------------------------------------------------------------------------


@api_view(["GET"])
@permission_classes([permissions.AllowAny])
def public_home_page(request):
    """Return the published homepage (or draft when authenticated admin passes ?preview=1)."""
    allow_draft = (
        request.query_params.get("preview") == "1"
        and request.user.is_authenticated
        and request.user.is_staff
    )
    qs = Page.objects.filter(is_homepage=True)
    if not allow_draft:
        qs = qs.filter(status=Page.Status.PUBLISHED)
    page = qs.first()
    if not page:
        return Response({"detail": "Homepage not found."}, status=status.HTTP_404_NOT_FOUND)
    return Response(PageDetailSerializer(page).data)


@api_view(["GET"])
@permission_classes([permissions.AllowAny])
def public_page_by_slug(request, slug: str):
    """Return a published page by slug (or draft for authenticated staff with ?preview=1)."""
    clean_slug = slug.strip().strip("/")
    allow_draft = (
        request.query_params.get("preview") == "1"
        and request.user.is_authenticated
        and request.user.is_staff
    )
    qs = Page.objects.all()
    if not allow_draft:
        qs = qs.filter(status=Page.Status.PUBLISHED)
    page = get_object_or_404(qs, slug=clean_slug)
    return Response(PageDetailSerializer(page).data)


@api_view(["GET"])
@permission_classes([permissions.AllowAny])
def public_sitemap(request):
    """Return all published pages eligible for sitemap indexing."""
    pages = Page.objects.filter(status=Page.Status.PUBLISHED, no_index=False)
    return Response(SitemapPageSerializer(pages, many=True).data)


@api_view(["GET"])
@permission_classes([permissions.AllowAny])
def public_settings(request):
    """Return singleton GlobalSettings for navigation, footer, and default SEO."""
    settings_obj = GlobalSettings.load()
    return Response(GlobalSettingsSerializer(settings_obj).data)


@api_view(["GET"])
@permission_classes([permissions.AllowAny])
def public_redirects(request):
    """Return active 301/302 redirect rules."""
    redirects = Redirect.objects.filter(is_active=True)
    return Response(RedirectSerializer(redirects, many=True).data)


@api_view(["POST"])
@permission_classes([permissions.AllowAny])
def public_create_lead(request):
    """Capture a demo/contact lead from the marketing site."""
    serializer = LeadSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    serializer.save()
    return Response(serializer.data, status=status.HTTP_201_CREATED)


# ---------------------------------------------------------------------------
# Authenticated Admin Endpoints (Next.js Custom Admin Panel)
# ---------------------------------------------------------------------------


@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated, permissions.IsAdminUser])
def admin_me(request):
    """Return current authenticated admin user info."""
    user = request.user
    return Response(
        {
            "id": user.id,
            "username": user.username,
            "email": user.email,
            "is_staff": user.is_staff,
            "is_superuser": user.is_superuser,
        }
    )


class AdminPageViewSet(viewsets.ModelViewSet):
    """CRUD + publish/duplicate actions for CMS pages."""

    queryset = Page.objects.all()
    permission_classes = [permissions.IsAuthenticated, permissions.IsAdminUser]

    def get_serializer_class(self):
        if self.action == "list":
            return PageListSerializer
        return PageDetailSerializer

    def perform_create(self, serializer):
        page = serializer.save()
        if page.status == Page.Status.PUBLISHED:
            trigger_nextjs_revalidation(paths=_page_paths(page))

    def perform_update(self, serializer):
        page = serializer.save()
        if page.status == Page.Status.PUBLISHED:
            trigger_nextjs_revalidation(paths=_page_paths(page))

    def perform_destroy(self, instance):
        paths = _page_paths(instance)
        instance.delete()
        trigger_nextjs_revalidation(paths=paths)

    @action(detail=True, methods=["post"])
    def publish(self, request, pk=None):
        page = self.get_object()
        page.status = Page.Status.PUBLISHED
        page.published_at = timezone.now()
        page.save()
        revalidated = trigger_nextjs_revalidation(paths=_page_paths(page))
        return Response(
            {
                "page": PageDetailSerializer(page).data,
                "revalidated": revalidated,
            }
        )

    @action(detail=True, methods=["post"])
    def unpublish(self, request, pk=None):
        page = self.get_object()
        page.status = Page.Status.DRAFT
        page.save()
        revalidated = trigger_nextjs_revalidation(paths=_page_paths(page))
        return Response(
            {
                "page": PageDetailSerializer(page).data,
                "revalidated": revalidated,
            }
        )

    @action(detail=True, methods=["post"])
    def duplicate(self, request, pk=None):
        source = self.get_object()
        base_slug = f"{source.slug}-copy"
        slug = base_slug
        counter = 2
        while Page.objects.filter(slug=slug).exists():
            slug = f"{base_slug}-{counter}"
            counter += 1

        clone = Page.objects.create(
            title=f"{source.title} (Copy)",
            slug=slug,
            page_type=source.page_type,
            status=Page.Status.DRAFT,
            is_homepage=False,
            seo_title=source.seo_title,
            meta_description=source.meta_description,
            canonical_url="",
            og_title=source.og_title,
            og_description=source.og_description,
            og_image=source.og_image,
            no_index=source.no_index,
            no_follow=source.no_follow,
            structured_data_type=source.structured_data_type,
            blocks=source.blocks,
        )
        return Response(PageDetailSerializer(clone).data, status=status.HTTP_201_CREATED)


@api_view(["GET", "PUT", "PATCH"])
@permission_classes([permissions.IsAuthenticated, permissions.IsAdminUser])
def admin_global_settings(request):
    """Read or update singleton GlobalSettings and revalidate site navigation/footer."""
    settings_obj = GlobalSettings.load()
    if request.method == "GET":
        return Response(GlobalSettingsSerializer(settings_obj).data)

    partial = request.method == "PATCH"
    serializer = GlobalSettingsSerializer(settings_obj, data=request.data, partial=partial)
    serializer.is_valid(raise_exception=True)
    serializer.save()
    trigger_nextjs_revalidation(paths=["/"], tags=["cms", "settings"])
    return Response(serializer.data)


class AdminMediaAssetViewSet(viewsets.ModelViewSet):
    """Upload and manage reusable media assets."""

    queryset = MediaAsset.objects.all()
    serializer_class = MediaAssetSerializer
    permission_classes = [permissions.IsAuthenticated, permissions.IsAdminUser]
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def perform_create(self, serializer):
        uploaded = self.request.FILES.get("file")
        mime_type = getattr(uploaded, "content_type", "") if uploaded else ""
        serializer.save(mime_type=mime_type)


class AdminRedirectViewSet(viewsets.ModelViewSet):
    """Manage 301/302 URL redirects."""

    queryset = Redirect.objects.all()
    serializer_class = RedirectSerializer
    permission_classes = [permissions.IsAuthenticated, permissions.IsAdminUser]

    def perform_create(self, serializer):
        serializer.save()
        trigger_nextjs_revalidation(tags=["cms", "redirects"])

    def perform_update(self, serializer):
        serializer.save()
        trigger_nextjs_revalidation(tags=["cms", "redirects"])

    def perform_destroy(self, instance):
        instance.delete()
        trigger_nextjs_revalidation(tags=["cms", "redirects"])


class AdminLeadViewSet(viewsets.ReadOnlyModelViewSet):
    """List and inspect captured demo/contact leads."""

    queryset = Lead.objects.all()
    serializer_class = LeadSerializer
    permission_classes = [permissions.IsAuthenticated, permissions.IsAdminUser]
