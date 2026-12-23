"""Authenticated Home Assistant HTTP views proxying to life-dvr-webapp."""

from __future__ import annotations

import asyncio
from datetime import timedelta
import re

import aiohttp
from aiohttp import web

from homeassistant.components.http import HomeAssistantView
from homeassistant.components.http.auth import async_sign_path
from homeassistant.core import HomeAssistant

from .client import LifeDvrAuthError, LifeDvrClient, LifeDvrConnectionError
from .const import DOMAIN

_SIGNABLE_PATTERNS = (
    re.compile(r"^/api/life_dvr/live/[1-8]/stream\.mp4$"),
    re.compile(r"^/api/life_dvr/live/[1-8]/snapshot$"),
    re.compile(r"^/api/life_dvr/playback/stream/[1-8]/\d+/\d+/\d+$"),
    re.compile(r"^/api/life_dvr/playback/download/[1-8]/\d+/\d+$"),
)


def _get_client(hass: HomeAssistant) -> LifeDvrClient | None:
    return hass.data.get(DOMAIN, {}).get("client")


async def _proxy_buffered(
    request: web.Request,
    method: str,
    upstream_path: str,
    *,
    params: dict[str, str] | None = None,
    body: bytes | None = None,
    content_type: str | None = None,
    extra_headers: dict[str, str] | None = None,
    timeout_sec: float = 20.0,
) -> web.Response:
    client = _get_client(request.app["hass"])
    if client is None:
        return web.json_response({"error": "Life DVR not configured"}, status=503)
    try:
        status, ct, payload = await client.request_bytes(
            method,
            upstream_path,
            params=params,
            data=body,
            content_type=content_type,
            extra_headers=extra_headers,
            timeout_sec=timeout_sec,
        )
    except LifeDvrAuthError as err:
        return web.json_response({"error": str(err)}, status=502)
    except (LifeDvrConnectionError, aiohttp.ClientError, TimeoutError) as err:
        return web.json_response({"error": f"DVR backend unreachable: {err}"}, status=502)

    return web.Response(
        body=payload,
        status=status,
        headers={
            "Content-Type": ct,
            "Cache-Control": "no-store",
        },
    )


async def _proxy_stream(
    request: web.Request,
    upstream_path: str,
    *,
    params: dict[str, str] | None = None,
    sock_read_sec: float | None = 60.0,
) -> web.StreamResponse:
    client = _get_client(request.app["hass"])
    if client is None:
        return web.json_response({"error": "Life DVR not configured"}, status=503)

    try:
        async with client.open_stream(
            upstream_path, params=params, sock_read_sec=sock_read_sec
        ) as upstream:
            if upstream.status != 200:
                err_body = await upstream.read()
                return web.Response(
                    body=err_body,
                    status=upstream.status,
                    headers={"Content-Type": upstream.headers.get("Content-Type", "application/json")},
                )

            headers = {
                "Content-Type": upstream.headers.get("Content-Type", "video/mp4"),
                "Cache-Control": "no-store",
                "X-Content-Type-Options": "nosniff",
            }
            if disp := upstream.headers.get("Content-Disposition"):
                headers["Content-Disposition"] = disp

            resp = web.StreamResponse(status=200, headers=headers)
            await resp.prepare(request)

            async for chunk in upstream.content.iter_any():
                if chunk:
                    await resp.write(chunk)
            await resp.write_eof()
            return resp
    except (asyncio.CancelledError, ConnectionResetError):
        raise
    except (LifeDvrAuthError, LifeDvrConnectionError, aiohttp.ClientError, TimeoutError) as err:
        return web.json_response({"error": f"DVR stream failed: {err}"}, status=502)


class LifeDvrSignView(HomeAssistantView):
    """Sign media URLs with HA authSig for <video src> and downloads."""

    url = "/api/life_dvr/sign"
    name = "api:life_dvr:sign"
    requires_auth = True

    async def post(self, request: web.Request) -> web.Response:
        try:
            data = await request.json()
        except Exception:
            return web.json_response({"error": "invalid json"}, status=400)

        path = str(data.get("path", "")).strip()
        if not any(pat.match(path) for pat in _SIGNABLE_PATTERNS):
            return web.json_response({"error": "unsupported sign path"}, status=400)

        signed = async_sign_path(request.app["hass"], path, timedelta(hours=1))
        return web.json_response({"url": signed})


class LifeDvrSystemStatusView(HomeAssistantView):
    url = "/api/life_dvr/system/status"
    name = "api:life_dvr:system_status"
    requires_auth = True

    async def get(self, request: web.Request) -> web.Response:
        return await _proxy_buffered(request, "GET", "/api/system/status")


class LifeDvrChannelsView(HomeAssistantView):
    url = "/api/life_dvr/channels"
    name = "api:life_dvr:channels"
    requires_auth = True

    async def get(self, request: web.Request) -> web.Response:
        return await _proxy_buffered(request, "GET", "/api/channels")


def _settings_headers(request: web.Request) -> dict[str, str] | None:
    tok = (request.headers.get("X-Settings-Token") or "").strip()
    return {"X-Settings-Token": tok} if tok else None


class LifeDvrSettingsUnlockView(HomeAssistantView):
    url = "/api/life_dvr/settings/unlock"
    name = "api:life_dvr:settings_unlock"
    requires_auth = True

    async def post(self, request: web.Request) -> web.Response:
        body = await request.read()
        return await _proxy_buffered(
            request,
            "POST",
            "/api/settings/unlock",
            body=body,
            content_type="application/json",
            timeout_sec=10.0,
        )


class LifeDvrSettingsView(HomeAssistantView):
    url = "/api/life_dvr/settings"
    name = "api:life_dvr:settings"
    requires_auth = True

    async def get(self, request: web.Request) -> web.Response:
        return await _proxy_buffered(
            request,
            "GET",
            "/api/settings",
            extra_headers=_settings_headers(request),
        )

    async def put(self, request: web.Request) -> web.Response:
        body = await request.read()
        return await _proxy_buffered(
            request,
            "PUT",
            "/api/settings",
            body=body,
            content_type="application/json",
            extra_headers=_settings_headers(request),
            timeout_sec=20.0,
        )


class LifeDvrLiveWebRTCView(HomeAssistantView):
    url = "/api/life_dvr/live/{channel}/webrtc"
    name = "api:life_dvr:live_webrtc"
    requires_auth = True

    async def post(self, request: web.Request, channel: str) -> web.Response:
        body = await request.read()
        return await _proxy_buffered(
            request,
            "POST",
            f"/api/live/{channel}/webrtc",
            body=body,
            content_type="application/sdp",
            timeout_sec=15.0,
        )


class LifeDvrLiveSnapshotView(HomeAssistantView):
    url = "/api/life_dvr/live/{channel}/snapshot"
    name = "api:life_dvr:live_snapshot"
    requires_auth = True

    async def get(self, request: web.Request, channel: str) -> web.Response:
        return await _proxy_buffered(
            request,
            "GET",
            f"/api/live/{channel}/snapshot",
            timeout_sec=15.0,
        )


class LifeDvrLiveStreamMP4View(HomeAssistantView):
    url = "/api/life_dvr/live/{channel}/stream.mp4"
    name = "api:life_dvr:live_stream_mp4"
    requires_auth = True

    async def get(self, request: web.Request, channel: str) -> web.StreamResponse:
        return await _proxy_stream(
            request,
            f"/api/live/{channel}/stream.mp4",
            sock_read_sec=30.0,
        )


class LifeDvrPlaybackDatesView(HomeAssistantView):
    url = "/api/life_dvr/playback/dates"
    name = "api:life_dvr:playback_dates"
    requires_auth = True

    async def get(self, request: web.Request) -> web.Response:
        params = {k: v for k, v in request.query.items() if k in ("channel", "refresh")}
        return await _proxy_buffered(
            request,
            "GET",
            "/api/playback/dates",
            params=params,
            timeout_sec=60.0,
        )


class LifeDvrPlaybackFilesView(HomeAssistantView):
    url = "/api/life_dvr/playback/files"
    name = "api:life_dvr:playback_files"
    requires_auth = True

    async def get(self, request: web.Request) -> web.Response:
        params = {k: v for k, v in request.query.items() if k in ("channel", "date")}
        return await _proxy_buffered(
            request,
            "GET",
            "/api/playback/files",
            params=params,
            timeout_sec=30.0,
        )


class LifeDvrPlaybackStreamView(HomeAssistantView):
    url = "/api/life_dvr/playback/stream/{channel}/{start}/{stop}/{seek}"
    name = "api:life_dvr:playback_stream"
    requires_auth = True

    async def get(
        self,
        request: web.Request,
        channel: str,
        start: str,
        stop: str,
        seek: str,
    ) -> web.StreamResponse:
        return await _proxy_stream(
            request,
            "/api/playback/stream",
            params={
                "channel": channel,
                "start": start,
                "stop": stop,
                "seek": seek,
            },
            sock_read_sec=60.0,
        )


class LifeDvrPlaybackDownloadView(HomeAssistantView):
    url = "/api/life_dvr/playback/download/{channel}/{start}/{stop}"
    name = "api:life_dvr:playback_download"
    requires_auth = True

    async def get(
        self,
        request: web.Request,
        channel: str,
        start: str,
        stop: str,
    ) -> web.StreamResponse:
        return await _proxy_stream(
            request,
            "/api/playback/download",
            params={
                "channel": channel,
                "start": start,
                "stop": stop,
            },
            sock_read_sec=180.0,
        )


ALL_VIEWS = (
    LifeDvrSignView,
    LifeDvrSystemStatusView,
    LifeDvrChannelsView,
    LifeDvrSettingsUnlockView,
    LifeDvrSettingsView,
    LifeDvrLiveWebRTCView,
    LifeDvrLiveSnapshotView,
    LifeDvrLiveStreamMP4View,
    LifeDvrPlaybackDatesView,
    LifeDvrPlaybackFilesView,
    LifeDvrPlaybackStreamView,
    LifeDvrPlaybackDownloadView,
)
