from django.contrib.auth import get_user_model
from django.test import TestCase
from rest_framework.test import APIClient

from cms.models import GlobalSettings, Page, Redirect


class CmsApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        User = get_user_model()
        self.admin = User.objects.create_superuser("admin_test", "admin@test.com", "pass1234")
        self.home = Page.objects.create(
            title="Home",
            slug="home",
            is_homepage=True,
            status=Page.Status.PUBLISHED,
            seo_title="Qklly Home",
            blocks=[{"id": "h1", "type": "hero_showcase", "data": {"headline": "Hello"}}],
        )
        self.draft = Page.objects.create(
            title="Draft Page",
            slug="draft-page",
            status=Page.Status.DRAFT,
        )
        Redirect.objects.create(source_path="/pricing.html", target_path="/pricing", status_code=301)
        GlobalSettings.load()

    def test_public_home_and_draft_protection(self):
        res = self.client.get("/api/cms/pages/home/")
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.data["slug"], "home")

        res_draft = self.client.get("/api/cms/pages/by-slug/draft-page/")
        self.assertEqual(res_draft.status_code, 404)

    def test_public_lead_creation(self):
        res = self.client.post(
            "/api/cms/leads/",
            {"name": "Kiran", "email": "kiran@example.com", "phone": "9999999999"},
            format="json",
        )
        self.assertEqual(res.status_code, 201)
        self.assertEqual(res.data["name"], "Kiran")

    def test_admin_auth_and_publish_flow(self):
        unauth = self.client.get("/api/cms/admin/pages/")
        self.assertEqual(unauth.status_code, 401)

        token_res = self.client.post(
            "/api/auth/token/",
            {"username": "admin_test", "password": "pass1234"},
            format="json",
        )
        self.assertEqual(token_res.status_code, 200)
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {token_res.data['access']}")

        pub_res = self.client.post(f"/api/cms/admin/pages/{self.draft.id}/publish/")
        self.assertEqual(pub_res.status_code, 200)
        self.assertEqual(pub_res.data["page"]["status"], "published")

        dup_res = self.client.post(f"/api/cms/admin/pages/{self.home.id}/duplicate/")
        self.assertEqual(dup_res.status_code, 201)
        self.assertEqual(dup_res.data["status"], "draft")
