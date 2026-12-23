# Life DVR Web App & Home Assistant Integration

Modern web application, single-session DVRIP gateway, and Home Assistant sidebar panel for **Life D/N/I 2013** (SmartMEye DVRIP, magic `5a 5a aa 55`, ports `6001` / `6002`) — replacing legacy ActiveX web UIs and the deprecated SmartMEye client.

For protocol details and packet reverse engineering notes, see [smartmeye-life-dvr-protocol-reverse-engineering](https://github.com/emanuelebiondi/smartmeye-life-dvr-protocol-reverse-engineering).

---

## Screenshots

| Live View (`2+3` / `1+4` / `X×X`) | 24h Playback & Timeline |
| :---: | :---: |
| ![Live View](docs/screenshots/01-live.png) | ![Playback View](docs/screenshots/02-playback.png) |

| Device & Channel Diagnostics |
| :---: |
| ![Settings View](docs/screenshots/03-settings.png) |

---

## Architecture

Legacy SmartMEye DVRs accept very few concurrent logins and can freeze or exhaust threads if multiple clients connect directly. This stack keeps **a single persistent DVR session** inside the Go backend (`dvrapp`) and fans streams out safely:

```text
                        ┌─────────────────────────────────────────┐
                        │             dvrapp (Go + SPA)           │
┌─────────────────┐     │  • Single DVRIP control/media client    │     ┌──────────────────────┐
│ SmartMEye DVR   │◄───►│  • Per-channel H.264 TCP hub (:9101..8) │◄───►│ go2rtc               │
│ :6001 (cmd)     │     │  • Auth API, WebRTC proxy & fMP4 muxer  │     │ WebRTC (:8555)       │
│ :6002 (media)   │     │  • Serialized playback/find manager     │     │ RTSP/API (:8554/1984)│
└─────────────────┘     └────────────────────▲────────────────────┘     └──────────────────────┘
                                             │
                 ┌───────────────────────────┴───────────────────────────┐
                 │                                                       │
     ┌───────────▼───────────┐                               ┌───────────▼───────────┐
     │ Standalone Browser    │                               │ Home Assistant Panel  │
     │ http://<host>:8080    │                               │ custom_components/    │
     │ Cookie/Bearer + SPA   │                               │ life_dvr (v0.1.6)     │
     └───────────────────────┘                               └───────────────────────┘
```

- **Zero video transcoding**: `ffmpeg` remuxes H.264 DVRIP streams into fragmented MP4 (`-c:v copy`) for minimal CPU usage.
- **Single-slot hardware protection**: the DVR's file-search (`seq=700/701/702`) and playback (`seq=300/301/302/303`) channels are serialized/preempted in the Go gateway with automatic stale-handle recovery (`0xFFFFFFFF` errors).

---

## Features

- **Live multi-camera view**:
  - Layout presets persisted per browser (`2+N`, `1+N` focus hero, `1×1`, paginated `2×2`, `2×3`, `3×2`, and `3×3` when `> 6` channels).
  - Automatic WebRTC signaling via `go2rtc` on LAN with transparent fallback to MSE fragmented MP4 (`/api/live/{channel}/stream.mp4`) over HTTP/HTTPS (compatible with reverse proxies, Cloudflare Tunnel, and mobile WebViews).
  - Interactive `1×–4×` video zoom and drag/pinch pan in both card view and fullscreen, plus per-tile snapshot export, manual reconnect, and direct jump to channel playback.
- **Recording playback & export**:
  - Available-date calendar discovery (`seq=700`) and segment listing.
  - Zoomable 24-hour timeline (`24h`, `6h`, `2h`, `30m`, `10m`), playback speed (`0.5×`–`4×`), step skips, `1×–4×` video zoom/pan (card & fullscreen), 2-minute quick clip download, and `IN`/`OUT` custom range `.mp4` export.
- **Device configuration & diagnostics (password-gated)**:
  - Opening the Settings tab always requires verifying `APP_PASSWORD` via `POST /api/settings/unlock`, which issues a short-lived `X-Settings-Token` (cleared automatically upon leaving Settings or locking).
  - Edit DVR date/time manually or one-click sync (`seq=1001`), NTP server/timezone/interval (`seq=1005`), and Daylight Saving Time rules (`seq=1003`).
  - Read-only device name/ID/PAL-NTSC, hardware board/firmware info, disk health & overwrite status (mutation intentionally disabled to prevent accidental changes), network IP/ports, channel encoding parameters, and live channel thumbnails.
- **Home Assistant native panel** ([custom_components/life_dvr](custom_components/life_dvr)):
  - Config Flow & Options Flow (`Settings -> Devices & Services`).
  - Uses Home Assistant authentication (`hass.fetchWithAuth` + HA `async_sign_path`) — no separate login needed inside HA.
  - Adopts active Home Assistant Light / Dark / custom theme CSS variables inside its Shadow DOM (`<life-dvr-panel>`).
- **Security**:
  - Constant-time credential verification, per-IP login rate limiting (`5` attempts/minute), `HttpOnly` cookie + HMAC-SHA256 Bearer token support, and path allowlisting on HA signed URLs.

*(Note: the web UI labels are currently in Italian.)*

---

## Quick Start (Docker Compose)

> **Important**: If you previously ran an older DVR hub container (such as `legacyhub`) against the same DVR, stop it first so the DVR does not keep competing sessions open.

```bash
cp .env.example .env
# Edit .env: set strong APP_PASSWORD / APP_AUTH_SECRET, DVR_IP, DVR_USER, DVR_PASSWORD
docker compose up -d --build
```

Open `http://localhost:8080` and sign in with `APP_USER` / `APP_PASSWORD`.

### LAN & Mobile WebRTC Notes (`docker-compose.yaml`)
The default [docker-compose.yaml](docker-compose.yaml) runs `webapp` and `go2rtc` on a bridge network sharing `127.0.0.1`:
- Set `WEBRTC_LAN_IP=<HOST_LAN_IP>` in `.env` so `go2rtc` advertises a reachable ICE candidate (`<HOST_LAN_IP>:8555`) to phones and other LAN devices.
- If WebRTC UDP/TCP `:8555` is unreachable (e.g. remote access over HTTPS), the player automatically falls back to fragmented MP4 after `2.5s`.

---

## Production Deployment (Linux Host Networking)

For Linux hosts (NAS / homeserver / mini-PC), [docker-compose.prod.yaml](docker-compose.prod.yaml) uses `network_mode: host` for direct WebRTC/UDP performance:

```bash
docker compose -f docker-compose.prod.yaml up -d --build
```

---

## Home Assistant Container Integration

The [custom_components/life_dvr](custom_components/life_dvr) integration registers a **Life DVR** panel in Home Assistant and proxies all API, WebRTC, snapshot, and MSE fMP4 calls through HA's authenticated HTTP server. This lets you view Live cameras and Playback remotely (for example via Cloudflare Tunnel and the Home Assistant Companion Android app) without exposing `8080`, `1984`, or `8554` to the Internet.

### Installation

1. Copy [custom_components/life_dvr](custom_components/life_dvr) into your Home Assistant `/config/custom_components/life_dvr` directory:
   ```bash
   rsync -av --delete custom_components/life_dvr/ <user>@<ha-host>:/path/to/ha/config/custom_components/life_dvr/
   ```
2. Restart Home Assistant (`docker restart homeassistant`).
3. In Home Assistant, go to **Settings -> Devices & Services -> Add Integration -> Life DVR** and configure:
   - **Backend URL**:
     - `http://127.0.0.1:8080` if both HA (`network_mode: host`) and `life-dvr-webapp` run on the same host
     - `http://<WEBAPP_HOST_IP>:8080` if running on another LAN machine
     - `http://life-dvr-webapp:8080` if sharing a Docker user-defined bridge network
   - **Username / Password**: `APP_USER` and `APP_PASSWORD` from `.env`.
   - **Sidebar title / icon / admin restriction** (optional).

### Rebuilding the HA Frontend Bundle

Whenever you edit files under `frontend/src/`:

```bash
cd frontend
npm install
npm run build:ha
```

This rebuilds [life-dvr-panel.js](custom_components/life_dvr/frontend/life-dvr-panel.js). Cache-busting (`?v=<version>-<sha8>`) is handled automatically by [__init__.py](custom_components/life_dvr/__init__.py) on HA restart/reload.

---

## Configuration Reference (`.env`)

| Variable | Default | Description |
| :--- | :--- | :--- |
| `APP_USER` | `admin` | Web app / API login username |
| `APP_PASSWORD` | *(required)* | Web app / API login password |
| `APP_AUTH_SECRET` | *(random on boot)* | 32+ char HMAC secret (set a fixed value for persistent sessions across restarts) |
| `APP_LISTEN` | `:8080` | HTTP listen address or port (`:8080` or `8080`) for Go backend & SPA |
| `APP_PORT` | `8080` | Host port mapping in [docker-compose.yaml](docker-compose.yaml) |
| `APP_COOKIE_SECURE` | `false` | Set `true` if exposing standalone app directly behind HTTPS |
| `DVR_IP` | `192.168.1.10` | DVR LAN IP address |
| `DVR_CMD_PORT` | `6001` | DVRIP command port |
| `DVR_DATA_PORT` | `6002` | DVRIP media port |
| `DVR_USER` | `Admin` | DVR account username |
| `DVR_PASSWORD` | `` | DVR account password |
| `DVR_STREAM` | `0` | Stream profile (`0` = main stream, `1` = sub stream) |
| `DVR_HUB_CHANNELS` | `1,2,3,4,5` | Comma-separated active channels (`1..8`) |
| `DVR_PROTOCOL_OFFSET` | `-1` | Mapping formula `proto = user + offset` |
| `DVR_CHANNEL_MAP` | `` | Optional explicit map override, e.g. `1:0,2:1,3:2` |
| `DVR_HUB_BIND` | `127.0.0.1` | Bind address for internal TCP H.264 hub feeds |
| `DVR_HUB_PORT_BASE` | `9100` | Base port for TCP feeds (`base + channel`) |
| `GO2RTC_URL` | `http://127.0.0.1:1984` | Internal `go2rtc` HTTP API URL used by `dvrapp` |
| `GO2RTC_API_LISTEN` | `:1984` | `go2rtc` API listen address (use `127.0.0.1:1984` if HA is local/host) |
| `GO2RTC_RTSP_LISTEN` | `:8554` | `go2rtc` RTSP listen address (use `127.0.0.1:8554` if HA is local/host) |
| `GO2RTC_BIND_IP` | `127.0.0.1` | Bridge host bind IP in [docker-compose.yaml](docker-compose.yaml) |
| `WEBRTC_LAN_IP` | `127.0.0.1` | LAN IP advertised in WebRTC ICE candidates |
| `DVR_VERBOSE` | `0` | Set `1` for verbose DVRIP packet diagnostics |

---

## Remote Access & Security Guidelines

- **Do not expose port `8080`, `1984`, `8554`, or `9101..9108` directly to the public Internet.**
- For remote access, either:
  - serve via the Home Assistant panel behind your existing HA HTTPS / Cloudflare Tunnel / VPN setup, keeping `dvrapp` and `go2rtc` on `127.0.0.1` or trusted LAN; or
  - place `8080` behind WireGuard / Tailscale or an authenticated HTTPS reverse proxy with `APP_COOKIE_SECURE=true` and a fixed `APP_AUTH_SECRET`.

---

## Development & Tests

```bash
# Backend checks & unit tests (Go stdlib only)
cd backend && go vet ./... && go test -v ./...

# Frontend typecheck, standalone build, and HA panel build
cd frontend && npx tsc --noEmit && npm run build && npm run build:ha

# Home Assistant integration syntax check
python3 -m py_compile custom_components/life_dvr/*.py
```

---

## Project Layout

```text
├── backend/                 # Go DVRIP client, TCP H.264 hub, HTTP/API server, ffmpeg remuxer
├── frontend/                # React 18 + TypeScript + Vite SPA & HA custom element entrypoint
├── custom_components/       # Home Assistant integration (config flow, proxy views, built panel JS)
│   └── life_dvr/
├── go2rtc/                  # go2rtc stream configuration
├── docker-compose.yaml      # Bridge Docker setup (local dev / LAN)
├── docker-compose.prod.yaml # Host-network Docker setup (Linux prod)
└── .env.example             # Configuration template
```
