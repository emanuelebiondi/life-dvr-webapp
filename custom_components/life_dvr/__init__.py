"""Home Assistant integration exposing the Life DVR console panel and proxy API."""

from __future__ import annotations

import hashlib
from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .client import LifeDvrClient
from .const import (
    CONF_PASSWORD,
    CONF_REQUIRE_ADMIN,
    CONF_SIDEBAR_ICON,
    CONF_SIDEBAR_TITLE,
    CONF_URL,
    CONF_USERNAME,
    DEFAULT_REQUIRE_ADMIN,
    DEFAULT_SIDEBAR_ICON,
    DEFAULT_SIDEBAR_TITLE,
    DOMAIN,
    PANEL_ELEMENT_NAME,
    PANEL_URL_PATH,
    STATIC_URL_PATH,
    VERSION,
)
from .views import ALL_VIEWS


def _panel_module_version(frontend_dir: Path) -> str:
    panel_file = frontend_dir / "life-dvr-panel.js"
    try:
        digest = hashlib.sha256(panel_file.read_bytes()).hexdigest()[:8]
        return f"{VERSION}-{digest}"
    except OSError:
        return VERSION


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up Life DVR from a config entry."""
    domain_data = hass.data.setdefault(DOMAIN, {})
    cfg = {**entry.data, **entry.options}

    client = LifeDvrClient(
        async_get_clientsession(hass),
        cfg[CONF_URL],
        cfg[CONF_USERNAME],
        cfg[CONF_PASSWORD],
    )
    domain_data["client"] = client

    frontend_dir = Path(__file__).parent / "frontend"
    if not domain_data.get("http_registered"):
        await hass.http.async_register_static_paths(
            [
                StaticPathConfig(
                    url_path=STATIC_URL_PATH,
                    path=str(frontend_dir),
                    cache_headers=False,
                )
            ]
        )
        for view_cls in ALL_VIEWS:
            hass.http.register_view(view_cls())
        domain_data["http_registered"] = True

    panel_ver = await hass.async_add_executor_job(_panel_module_version, frontend_dir)

    panels = hass.data.get(frontend.DATA_PANELS, {})
    if PANEL_URL_PATH in panels:
        frontend.async_remove_panel(hass, PANEL_URL_PATH)
    await panel_custom.async_register_panel(
        hass,
        webcomponent_name=PANEL_ELEMENT_NAME,
        frontend_url_path=PANEL_URL_PATH,
        sidebar_title=cfg.get(CONF_SIDEBAR_TITLE, DEFAULT_SIDEBAR_TITLE),
        sidebar_icon=cfg.get(CONF_SIDEBAR_ICON, DEFAULT_SIDEBAR_ICON),
        module_url=f"{STATIC_URL_PATH}/life-dvr-panel.js?v={panel_ver}",
        embed_iframe=False,
        require_admin=bool(cfg.get(CONF_REQUIRE_ADMIN, DEFAULT_REQUIRE_ADMIN)),
    )

    entry.async_on_unload(entry.add_update_listener(_async_update_listener))
    return True


async def _async_update_listener(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Reload entry when configuration or options change."""
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload Life DVR panel and client."""
    frontend.async_remove_panel(hass, PANEL_URL_PATH)
    if DOMAIN in hass.data:
        hass.data[DOMAIN].pop("client", None)
    return True
