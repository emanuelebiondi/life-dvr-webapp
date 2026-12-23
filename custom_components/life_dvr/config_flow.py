"""Config flow for Life DVR."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.core import callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .client import LifeDvrAuthError, LifeDvrClient, LifeDvrConnectionError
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
    DEFAULT_URL,
    DEFAULT_USERNAME,
    DOMAIN,
)


def _build_schema(defaults: dict[str, Any]) -> vol.Schema:
    return vol.Schema(
        {
            vol.Required(CONF_URL, default=defaults.get(CONF_URL, DEFAULT_URL)): str,
            vol.Required(CONF_USERNAME, default=defaults.get(CONF_USERNAME, DEFAULT_USERNAME)): str,
            vol.Required(CONF_PASSWORD, default=defaults.get(CONF_PASSWORD, "")): str,
            vol.Required(
                CONF_SIDEBAR_TITLE,
                default=defaults.get(CONF_SIDEBAR_TITLE, DEFAULT_SIDEBAR_TITLE),
            ): str,
            vol.Required(
                CONF_SIDEBAR_ICON,
                default=defaults.get(CONF_SIDEBAR_ICON, DEFAULT_SIDEBAR_ICON),
            ): str,
            vol.Required(
                CONF_REQUIRE_ADMIN,
                default=defaults.get(CONF_REQUIRE_ADMIN, DEFAULT_REQUIRE_ADMIN),
            ): bool,
        }
    )


async def _validate_input(hass, user_input: dict[str, Any]) -> None:
    session = async_get_clientsession(hass)
    client = LifeDvrClient(
        session,
        user_input[CONF_URL],
        user_input[CONF_USERNAME],
        user_input[CONF_PASSWORD],
    )
    await client.validate_connection()


class LifeDvrConfigFlow(ConfigFlow, domain=DOMAIN):
    """Handle a config flow for Life DVR."""

    VERSION = 1

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Handle the initial setup step."""
        if self._async_current_entries():
            return self.async_abort(reason="single_instance_allowed")

        errors: dict[str, str] = {}
        if user_input is not None:
            cleaned = {**user_input, CONF_URL: user_input[CONF_URL].strip().rstrip("/")}
            try:
                await _validate_input(self.hass, cleaned)
            except LifeDvrAuthError:
                errors["base"] = "invalid_auth"
            except LifeDvrConnectionError:
                errors["base"] = "cannot_connect"
            except Exception:
                errors["base"] = "unknown"
            else:
                return self.async_create_entry(
                    title=cleaned[CONF_SIDEBAR_TITLE] or DEFAULT_SIDEBAR_TITLE,
                    data=cleaned,
                )

        return self.async_show_form(
            step_id="user",
            data_schema=_build_schema(user_input or {}),
            errors=errors,
        )

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> LifeDvrOptionsFlow:
        """Return the options flow handler."""
        return LifeDvrOptionsFlow()


class LifeDvrOptionsFlow(OptionsFlow):
    """Handle Life DVR options."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Update Life DVR connection or panel options."""
        errors: dict[str, str] = {}
        current = {**self.config_entry.data, **self.config_entry.options}

        if user_input is not None:
            cleaned = {**user_input, CONF_URL: user_input[CONF_URL].strip().rstrip("/")}
            try:
                await _validate_input(self.hass, cleaned)
            except LifeDvrAuthError:
                errors["base"] = "invalid_auth"
            except LifeDvrConnectionError:
                errors["base"] = "cannot_connect"
            except Exception:
                errors["base"] = "unknown"
            else:
                self.hass.config_entries.async_update_entry(
                    self.config_entry,
                    title=cleaned[CONF_SIDEBAR_TITLE] or DEFAULT_SIDEBAR_TITLE,
                    data=cleaned,
                )
                return self.async_create_entry(title="", data={})

        return self.async_show_form(
            step_id="init",
            data_schema=_build_schema(user_input or current),
            errors=errors,
        )
