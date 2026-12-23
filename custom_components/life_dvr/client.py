"""HTTP proxy client for the life-dvr-webapp Go backend."""

from __future__ import annotations

import asyncio
from contextlib import asynccontextmanager
from typing import AsyncIterator

import aiohttp
from aiohttp import ClientResponse, ClientTimeout


class LifeDvrAuthError(Exception):
    """Raised when backend credentials are rejected."""


class LifeDvrConnectionError(Exception):
    """Raised when backend is unreachable."""


class LifeDvrClient:
    """Manages authenticated requests and streaming proxy calls to dvrapp."""

    def __init__(
        self,
        session: aiohttp.ClientSession,
        base_url: str,
        username: str,
        password: str,
    ) -> None:
        self._session = session
        self.base_url = base_url.rstrip("/")
        self._username = username
        self._password = password
        self._token: str | None = None
        self._auth_lock = asyncio.Lock()

    async def validate_connection(self) -> None:
        """Check /healthz and verify login credentials."""
        timeout = ClientTimeout(total=10)
        try:
            async with self._session.get(f"{self.base_url}/healthz", timeout=timeout) as resp:
                if resp.status != 200:
                    raise LifeDvrConnectionError(f"healthz returned HTTP {resp.status}")
        except aiohttp.ClientError as err:
            raise LifeDvrConnectionError(str(err)) from err

        await self.login()

    async def login(self) -> str:
        """Authenticate against /api/auth/login and cache the Bearer token."""
        async with self._auth_lock:
            return await self._login_locked()

    async def _login_locked(self) -> str:
        timeout = ClientTimeout(total=10)
        try:
            async with self._session.post(
                f"{self.base_url}/api/auth/login",
                json={"username": self._username, "password": self._password},
                timeout=timeout,
            ) as resp:
                if resp.status == 401:
                    raise LifeDvrAuthError("invalid credentials")
                if resp.status != 200:
                    text = await resp.text()
                    raise LifeDvrConnectionError(f"login HTTP {resp.status}: {text}")
                data = await resp.json()
        except aiohttp.ClientError as err:
            raise LifeDvrConnectionError(str(err)) from err

        token = data.get("token")
        if not token:
            raise LifeDvrConnectionError("login response missing token")
        self._token = token
        return token

    async def _get_token(self) -> str:
        if self._token:
            return self._token
        return await self.login()

    async def _refresh_token(self, failed_token: str) -> str:
        async with self._auth_lock:
            if self._token and self._token != failed_token:
                return self._token
            return await self._login_locked()

    async def request_bytes(
        self,
        method: str,
        path: str,
        *,
        params: dict[str, str] | None = None,
        data: bytes | None = None,
        content_type: str | None = None,
        extra_headers: dict[str, str] | None = None,
        timeout_sec: float = 20.0,
    ) -> tuple[int, str, bytes]:
        """Execute an authenticated buffered HTTP request with automatic 401 re-login."""
        token = await self._get_token()
        for attempt in range(2):
            headers = {"Authorization": f"Bearer {token}"}
            if content_type:
                headers["Content-Type"] = content_type
            if extra_headers:
                headers.update(extra_headers)
            async with self._session.request(
                method,
                f"{self.base_url}{path}",
                params=params,
                data=data,
                headers=headers,
                timeout=ClientTimeout(total=timeout_sec),
            ) as resp:
                if resp.status == 401 and attempt == 0:
                    token = await self._refresh_token(token)
                    continue
                body = await resp.read()
                ct = resp.headers.get("Content-Type", "application/json")
                return resp.status, ct, body

        raise LifeDvrAuthError("authentication failed after retry")

    @asynccontextmanager
    async def open_stream(
        self,
        path: str,
        *,
        params: dict[str, str] | None = None,
        sock_read_sec: float | None = 60.0,
    ) -> AsyncIterator[ClientResponse]:
        """Open a long-lived authenticated streaming GET response with 401 retry."""
        token = await self._get_token()
        timeout = ClientTimeout(total=None, sock_connect=10, sock_read=sock_read_sec)

        for attempt in range(2):
            headers = {"Authorization": f"Bearer {token}"}
            resp = await self._session.get(
                f"{self.base_url}{path}",
                params=params,
                headers=headers,
                timeout=timeout,
            )
            if resp.status == 401 and attempt == 0:
                await resp.release()
                token = await self._refresh_token(token)
                continue
            try:
                yield resp
            finally:
                await resp.release()
            return

        raise LifeDvrAuthError("authentication failed after retry")
