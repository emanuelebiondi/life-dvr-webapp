import { useCallback, useEffect, useMemo, useState } from "react";
import { Clock, History, LogOut, Menu, Settings, Shield, Video } from "lucide-react";
import { api, ChannelInfo, SettingsSnapshot, SystemStatus } from "./api/client";
import { LoginPage } from "./components/LoginPage";
import { LiveGrid } from "./components/LiveGrid";
import { PlaybackView } from "./components/PlaybackView";
import { SettingsView } from "./components/SettingsView";

type Tab = "live" | "playback" | "settings";

export interface AppProps {
  haMode?: boolean;
  haUser?: string;
  haNarrow?: boolean;
  onToggleMenu?: () => void;
}

const IT_MONTHS = ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"];

function formatDvrClock(raw?: string): string {
  if (!raw) return "-- · --:--:--";
  const m = /^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}:\d{2}:\d{2})$/.exec(raw.trim());
  if (!m) return raw;
  const monIdx = Number(m[2]) - 1;
  const mon = IT_MONTHS[monIdx] ?? m[2];
  return `${Number(m[3])} ${mon} ${m[1]} · ${m[4]}`;
}

export function App({ haMode = false, haUser, haNarrow = false, onToggleMenu }: AppProps) {
  const [user, setUser] = useState<string | null>(haMode ? haUser || "Home Assistant" : null);
  const [checkingAuth, setCheckingAuth] = useState(!haMode);
  const [tab, setTab] = useState<Tab>("live");
  const [playbackCh, setPlaybackCh] = useState<number | undefined>(undefined);
  const [liveFocusCh, setLiveFocusCh] = useState<number | undefined>(undefined);
  const [channels, setChannels] = useState<ChannelInfo[]>([]);
  const [status, setStatus] = useState<SystemStatus | null>(null);
  const [settingsSnap, setSettingsSnap] = useState<SettingsSnapshot | null>(null);

  const loadData = useCallback(async () => {
    try {
      const [chRes, stRes] = await Promise.all([api.channels(), api.systemStatus()]);
      setChannels(chRes.channels);
      setStatus(stRes);
      void api.settings().then(setSettingsSnap).catch(() => {});
    } catch (err) {
      if (!haMode && err instanceof Error && err.message === "UNAUTHORIZED") {
        setUser(null);
      }
    }
  }, [haMode]);

  useEffect(() => {
    if (haMode) {
      setUser(haUser || "Home Assistant");
      setCheckingAuth(false);
      return;
    }
    api
      .me()
      .then((res) => setUser(res.user))
      .catch(() => setUser(null))
      .finally(() => setCheckingAuth(false));
  }, [haMode, haUser]);

  useEffect(() => {
    if (!user) return;
    void loadData();
    const timer = window.setInterval(() => {
      void api.systemStatus().then(setStatus).catch(() => {});
    }, 15000);
    return () => window.clearInterval(timer);
  }, [user, loadData]);

  const handleLogout = async () => {
    await api.logout().catch(() => {});
    setUser(null);
  };

  const diskChip = useMemo(() => {
    if (!status?.diskTotalMb) return null;
    const freeGb = status.diskFreeMb / 1024;
    const totalGb = status.diskTotalMb / 1024;
    const lowDisk = freeGb / totalGb < 0.1;
    return {
      label: `${freeGb.toFixed(1)} / ${totalGb.toFixed(1)} GB`,
      lowDisk,
    };
  }, [status?.diskFreeMb, status?.diskTotalMb]);

  if (checkingAuth) {
    return (
      <div className="login-wrap" style={{ color: "var(--muted)" }}>
        Caricamento...
      </div>
    );
  }

  if (!user && !haMode) {
    return <LoginPage onSuccess={(u) => setUser(u)} />;
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-area">
          {haMode && haNarrow && onToggleMenu && (
            <button
              type="button"
              className="btn icon-only"
              onClick={onToggleMenu}
              title="Menu Home Assistant"
            >
              <Menu size={16} />
            </button>
          )}
          <div className="logo-mark">
            <Shield size={17} />
          </div>
          <span className="brand-title">Life DVR</span>
          <span className="status-chip">
            <span className={`dot ${status?.connected ? "ok" : "err"}`} />
            {status?.connected
              ? `${status.dvrName || "DVR"} Online · ${channels.length} ch`
              : "Riconnessione..."}
          </span>
        </div>

        <nav className="nav-pills" aria-label="Navigazione principale">
          <button
            type="button"
            className={`nav-tab ${tab === "live" ? "active" : ""}`}
            onClick={() => setTab("live")}
          >
            <Video size={15} /> Live
          </button>
          <button
            type="button"
            className={`nav-tab ${tab === "playback" ? "active" : ""}`}
            onClick={() => setTab("playback")}
          >
            <History size={15} /> Playback
          </button>
          <button
            type="button"
            className={`nav-tab ${tab === "settings" ? "active" : ""}`}
            onClick={() => setTab("settings")}
          >
            <Settings size={15} /> Impostazioni
          </button>
        </nav>

        <div className="topbar-right">
          {status?.dvrTime && (
            <div className="clock-pill mono hide-sm" title="Ora corrente DVR">
              <Clock size={13} />
              <span>{formatDvrClock(status.dvrTime)}</span>
            </div>
          )}
          {diskChip && (
            <div className="status-chip mono hide-md" title="Spazio disco libero / totale">
              <span className={`dot ${diskChip.lowDisk ? "warn" : "ok"}`} />
              <span>{diskChip.label}</span>
            </div>
          )}
          {!haMode && (
            <button
              type="button"
              className="btn ghost"
              onClick={handleLogout}
              title={`Esci (${user})`}
            >
              <LogOut size={14} /> Esci
            </button>
          )}
        </div>
      </header>

      <main className="main-content">
        {tab === "live" && (
          <LiveGrid
            channels={channels}
            channelSettings={settingsSnap?.channels}
            status={status}
            diskOverwrite={settingsSnap?.device.diskOverwrite}
            initialFocusChannel={liveFocusCh}
            onClearInitialFocus={() => setLiveFocusCh(undefined)}
            onOpenPlayback={(ch) => {
              setPlaybackCh(ch);
              setTab("playback");
            }}
          />
        )}
        {tab === "playback" && (
          <PlaybackView channels={channels} initialChannel={playbackCh} />
        )}
        {tab === "settings" && (
          <SettingsView
            status={status}
            initialSettings={settingsSnap}
            onSettingsLoaded={(snap) => {
              setSettingsSnap(snap);
              setStatus((prev) =>
                prev
                  ? {
                      ...prev,
                      dvrTime: snap.device.dvrTime || prev.dvrTime,
                      dvrName: snap.device.dvrName || prev.dvrName,
                    }
                  : prev
              );
            }}
            onOpenLive={(ch) => {
              setLiveFocusCh(ch);
              setTab("live");
            }}
            onOpenPlayback={(ch) => {
              setPlaybackCh(ch);
              setTab("playback");
            }}
          />
        )}
      </main>
    </div>
  );
}

export default App;
