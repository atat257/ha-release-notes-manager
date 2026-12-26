"""Release Notes Manager: Änderungsprotokoll der eigenen Home-Assistant-Installation."""
from __future__ import annotations

import hashlib
import logging
from pathlib import Path

from homeassistant.components import frontend
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import SOURCE_IMPORT, ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.typing import ConfigType
from homeassistant.loader import async_get_integration
from homeassistant.util import dt as dt_util

from .api import ReleaseNotesPageView
from .const import (
    ADMIN_PAGE_URL,
    CARD_BUNDLE_FILENAME,
    CARD_STATIC_URL_PATH,
    DOMAIN,
    PANEL_ICON,
    PANEL_TITLE,
    PANEL_URL_PATH,
)
from .storage import ReleaseNotesStorage
from .update_tracker import async_setup_update_tracker
from .websocket import DATA_STORAGE, async_register_websocket_commands

_LOGGER = logging.getLogger(__name__)

# Eingerichtet wird über die Oberfläche (config_flow.py). Eine vorhandene Zeile
# "release_notes_manager:" aus der configuration.yaml wird einmalig übernommen.
CONFIG_SCHEMA = cv.empty_config_schema(DOMAIN)


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Register what can only be registered once per Home Assistant run."""
    async_register_websocket_commands(hass)
    hass.http.register_view(ReleaseNotesPageView(hass))
    await _async_register_card(hass)

    if DOMAIN in config:
        hass.async_create_task(
            hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_IMPORT}, data={})
        )
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up the Release Notes Manager."""
    storage = ReleaseNotesStorage(hass)
    await storage.async_initialize()
    hass.data[DATA_STORAGE] = storage

    if _async_register_panel(hass):
        entry.async_on_unload(lambda: frontend.async_remove_panel(hass, PANEL_URL_PATH))
    tracker = await async_setup_update_tracker(hass, storage)
    entry.async_on_unload(tracker.async_unload)

    _LOGGER.debug("Release Notes Manager eingerichtet, Admin-Seite: %s", ADMIN_PAGE_URL)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload the integration; the stored release notes are kept."""
    hass.data.pop(DATA_STORAGE, None)
    return True


def _async_register_panel(hass: HomeAssistant) -> bool:
    """Admin-Seite als Eintrag in der Seitenleiste, nur für Administratoren.

    Ist der Pfad schon belegt (etwa durch ein selbst angelegtes
    Webseiten-Dashboard), bleibt dieser Eintrag bestehen: die Admin-Seite
    funktioniert darin genauso, und die Integration startet trotzdem.
    Gibt zurück, ob der Eintrag von uns angelegt wurde.
    """
    if PANEL_URL_PATH in hass.data.get(frontend.DATA_PANELS, {}):
        _LOGGER.info(
            "Sidebar path /%s is already used by another dashboard; keeping it and not adding the Release Notes panel",
            PANEL_URL_PATH,
        )
        return False
    try:
        frontend.async_register_built_in_panel(
            hass,
            component_name="iframe",
            sidebar_title=PANEL_TITLE,
            sidebar_icon=PANEL_ICON,
            frontend_url_path=PANEL_URL_PATH,
            config={"url": ADMIN_PAGE_URL},
            require_admin=True,
        )
    except ValueError as err:
        _LOGGER.warning("The Release Notes panel could not be added to the sidebar: %s", err)
        return False
    return True


def _bundle_digest(path: Path) -> str | None:
    """Return a short digest of the bundle file, or None if it cannot be read."""
    try:
        return hashlib.sha256(path.read_bytes()).hexdigest()[:12]
    except OSError:
        return None


async def _async_register_card(hass: HomeAssistant) -> None:
    """
    Serve the card bundle and load it into every dashboard.

    Die URL trägt Paketversion, einen Hash des Bundles und den Startzeitpunkt
    von HA. Browser und Companion-App laden das Bundle dadurch nach jedem Update
    und jedem Neustart neu, obwohl es mit Cache-Headern ausgeliefert wird.
    """
    integration = await async_get_integration(hass, DOMAIN)
    bundle_path = Path(__file__).parent / "frontend" / CARD_BUNDLE_FILENAME
    digest = await hass.async_add_executor_job(_bundle_digest, bundle_path)
    if digest is None:
        _LOGGER.warning("The card bundle %s cannot be read", bundle_path)
    bundle_url = f"{CARD_STATIC_URL_PATH}?v={integration.version}"
    if digest is not None:
        bundle_url += f"&h={digest}"
    bundle_url += f"&s={int(dt_util.utcnow().timestamp())}"

    await hass.http.async_register_static_paths(
        [StaticPathConfig(CARD_STATIC_URL_PATH, str(bundle_path), cache_headers=True)]
    )
    frontend.add_extra_js_url(hass, bundle_url)
    _LOGGER.debug("Dashboard card registered: %s", bundle_url)
