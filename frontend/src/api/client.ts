export interface ChannelInfo {
  userChannel: number;
  protoChannel: number;
  name: string;
  streamId: string;
  recordMask: number;
}

export interface SystemStatus {
  connected: boolean;
  lastError?: string;
  boardName?: string;
  firmware?: string;
  dvrName?: string;
  dvrTime?: string;
  analogChannels: number;
  diskTotalMb: number;
  diskFreeMb: number;
  diskModel?: string;
  channels: ChannelInfo[];
}

export interface RecordingFile {
  startTime: number;
  stopTime: number;
  size: number;
  type: number;
  fileName: string;
}

export interface RecordingDateRange {
  channel: number;
  minDate?: string;
  maxDate?: string;
  dates: string[];
}

export interface ChannelSettings {
  userChannel: number;
  protoChannel: number;
  name: string;
  brightness: number;
  contrast: number;
  saturation: number;
  hue: number;
  motionEnable: boolean;
  frameRate: number;
  resolution: number;
  bitrateKbps: number;
}

export interface DSTSettings {
  enable: boolean;
  adjustMinutes: number;
  beginMonth: number;
  beginWeekIndex: number;
  beginWeekDay: number;
  beginHour: number;
  beginMinute: number;
  beginSecond: number;
  endMonth: number;
  endWeekIndex: number;
  endWeekDay: number;
  endHour: number;
  endMinute: number;
  endSecond: number;
}

export interface SettingsSnapshot {
  device: {
    dvrName: string;
    dvrId: string;
    videoStandard: string;
    dvrTime: string;
    diskOverwrite: boolean;
  };
  dst: DSTSettings;
  ntp: {
    enable: boolean;
    server: string;
    interval: number;
    tzHour: number;
    tzMinute: number;
  };
  network: {
    dhcpEnable: boolean;
    ip?: string;
    subnetMask?: string;
    gateway?: string;
    dns1?: string;
    dns2?: string;
    httpPort: number;
    cmdPort: number;
    dataPort: number;
    mobilePort: number;
  };
  channels: ChannelSettings[];
}

export interface SettingsUpdatePayload {
  device?: {
    dvrTime?: string;
  };
  dst?: Partial<DSTSettings>;
  ntp?: {
    enable?: boolean;
    server?: string;
    interval?: number;
    tzHour?: number;
    tzMinute?: number;
  };
}

export interface HassLike {
  fetchWithAuth: (path: string, init?: RequestInit) => Promise<Response>;
  user?: {
    name?: string;
  };
  themes?: {
    darkMode?: boolean;
    theme?: string;
  };
}

let haProvider: (() => HassLike | null) | null = null;

export function configureHaTransport(provider: (() => HassLike | null) | null): void {
  haProvider = provider;
}

export function isHaMode(): boolean {
  return haProvider !== null;
}

async function reqFetch(apiSubPath: string, init?: RequestInit): Promise<Response> {
  const hass = haProvider?.();
  if (hass) {
    return hass.fetchWithAuth(`/api/life_dvr${apiSubPath}`, init);
  }
  return fetch(`api${apiSubPath}`, {
    credentials: "same-origin",
    ...init,
  });
}

async function reqJSON<T>(apiSubPath: string, init?: RequestInit): Promise<T> {
  const res = await reqFetch(apiSubPath, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  if (res.status === 401) {
    throw new Error("UNAUTHORIZED");
  }
  const text = await res.text();
  let data: Record<string, unknown> = {};
  if (text) {
    try {
      data = JSON.parse(text) as Record<string, unknown>;
    } catch {
      const snippet = text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 120);
      throw new Error(
        res.ok
          ? `Risposta non valida dal server (${snippet || "non JSON"})`
          : `HTTP ${res.status}${snippet ? `: ${snippet}` : ""}`
      );
    }
  }
  if (!res.ok) {
    const errMsg = typeof data.error === "string" && data.error ? data.error : `HTTP ${res.status}`;
    throw new Error(errMsg);
  }
  return data as T;
}

async function signHaPath(haPath: string, signal?: AbortSignal): Promise<string> {
  const res = await reqJSON<{ url: string }>("/sign", {
    method: "POST",
    body: JSON.stringify({ path: haPath }),
    signal,
  });
  return res.url;
}

export const api = {
  me: () => reqJSON<{ user: string; expiresAt: string }>("/auth/me"),
  login: (username: string, password: string) =>
    reqJSON<{ user: string; token: string; expiresAt: string }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }),
  logout: () => reqJSON<{ ok: boolean }>("/auth/logout", { method: "POST" }),
  systemStatus: () => reqJSON<SystemStatus>("/system/status"),
  channels: () => reqJSON<{ channels: ChannelInfo[] }>("/channels"),
  playbackDates: (channel: number, refresh = false) =>
    reqJSON<RecordingDateRange>(
      `/playback/dates?channel=${channel}${refresh ? "&refresh=1" : ""}`
    ),
  playbackFiles: (channel: number, date: string) =>
    reqJSON<{ channel: number; date: string; files: RecordingFile[] }>(
      `/playback/files?channel=${channel}&date=${encodeURIComponent(date)}`
    ),
  settings: (settingsToken: string) =>
    reqJSON<SettingsSnapshot>("/settings", {
      headers: { "X-Settings-Token": settingsToken },
    }),
  unlockSettings: (password: string) =>
    reqJSON<{ token: string; expiresAt: string }>("/settings/unlock", {
      method: "POST",
      body: JSON.stringify({ password }),
    }),
  updateSettings: (payload: SettingsUpdatePayload, settingsToken: string) =>
    reqJSON<SettingsSnapshot>("/settings", {
      method: "PUT",
      headers: { "X-Settings-Token": settingsToken },
      body: JSON.stringify(payload),
    }),
  async negotiateWebRTC(channel: number, sdpOffer: string, signal?: AbortSignal): Promise<string> {
    const res = await reqFetch(`/live/${channel}/webrtc`, {
      method: "POST",
      headers: { "Content-Type": "application/sdp" },
      body: sdpOffer,
      signal,
    });
    if (res.status === 401) {
      throw new Error("UNAUTHORIZED");
    }
    const text = await res.text();
    if (!res.ok) {
      throw new Error(text || `WebRTC signaling failed (${res.status})`);
    }
    return text;
  },
  resolveLiveStreamUrl: (channel: number, signal?: AbortSignal) => {
    if (isHaMode()) {
      return signHaPath(`/api/life_dvr/live/${channel}/stream.mp4`, signal);
    }
    return Promise.resolve(`api/live/${channel}/stream.mp4`);
  },
  fetchLiveStream: (channel: number, signal?: AbortSignal) => {
    return reqFetch(`/live/${channel}/stream.mp4`, { signal });
  },
  resolveLiveSnapshotUrl: (channel: number, signal?: AbortSignal) => {
    if (isHaMode()) {
      return signHaPath(`/api/life_dvr/live/${channel}/snapshot`, signal);
    }
    return Promise.resolve(`api/live/${channel}/snapshot?t=${Date.now()}`);
  },
  fetchPlaybackStream: (
    channel: number,
    start: number,
    stop: number,
    seek: number,
    signal?: AbortSignal
  ) => {
    if (isHaMode()) {
      return reqFetch(`/playback/stream/${channel}/${start}/${stop}/${seek}`, { signal });
    }
    return reqFetch(
      `/playback/stream?channel=${channel}&start=${start}&stop=${stop}&seek=${seek}`,
      { signal }
    );
  },
  resolvePlaybackStreamUrl: (
    channel: number,
    start: number,
    stop: number,
    seek: number,
    signal?: AbortSignal
  ) => {
    if (isHaMode()) {
      return signHaPath(
        `/api/life_dvr/playback/stream/${channel}/${start}/${stop}/${seek}`,
        signal
      );
    }
    return Promise.resolve(
      `api/playback/stream?channel=${channel}&start=${start}&stop=${stop}&seek=${seek}`
    );
  },
  resolvePlaybackDownloadUrl: (
    channel: number,
    start: number,
    stop: number,
    signal?: AbortSignal
  ) => {
    if (isHaMode()) {
      return signHaPath(`/api/life_dvr/playback/download/${channel}/${start}/${stop}`, signal);
    }
    return Promise.resolve(
      `api/playback/download?channel=${channel}&start=${start}&stop=${stop}`
    );
  },
};

export function formatUtcTime(epochSec: number): string {
  return new Date(epochSec * 1000).toLocaleTimeString("it-IT", {
    timeZone: "UTC",
    hour12: false,
  });
}

export function formatMb(bytes: number): string {
  if (bytes <= 0) return "0 MB";
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
