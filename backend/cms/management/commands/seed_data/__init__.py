"""Modular CMS seed definitions for Qklly Connect pages, global settings, and redirects."""

from .company import COMPANY_PAGES
from .core import CORE_PAGES
from .features import FEATURE_PAGES
from .global_config import GLOBAL_SETTINGS
from .integrations import INTEGRATION_PAGES
from .redirects import LEGACY_REDIRECTS
from .solutions import SOLUTION_PAGES

ALL_PAGES = [
    *CORE_PAGES,
    *FEATURE_PAGES,
    *INTEGRATION_PAGES,
    *SOLUTION_PAGES,
    *COMPANY_PAGES,
]

__all__ = [
    "ALL_PAGES",
    "COMPANY_PAGES",
    "CORE_PAGES",
    "FEATURE_PAGES",
    "GLOBAL_SETTINGS",
    "INTEGRATION_PAGES",
    "LEGACY_REDIRECTS",
    "SOLUTION_PAGES",
]

