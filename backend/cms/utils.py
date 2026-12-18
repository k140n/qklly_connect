import logging
import requests
from django.conf import settings

logger = logging.getLogger(__name__)


def trigger_nextjs_revalidation(paths=None, tags=None):
    """Notify the Next.js frontend to invalidate cached pages after CMS edits."""
    url = getattr(settings, "NEXTJS_REVALIDATE_URL", "")
    secret = getattr(settings, "REVALIDATE_SECRET", "")
    if not url:
        return False

    payload = {
        "paths": paths or [],
        "tags": tags or ["cms"],
    }
    try:
        response = requests.post(
            url,
            json=payload,
            headers={"x-revalidate-secret": secret},
            timeout=2.5,
        )
        return response.ok
    except requests.RequestException as exc:
        logger.warning("Next.js revalidation request skipped/failed: %s", exc)
        return False

