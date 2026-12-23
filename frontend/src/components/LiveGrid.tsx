import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, History, LayoutGrid, Maximize2, RefreshCw } from "lucide-react";
import { ChannelInfo, ChannelSettings, SystemStatus } from "../api/client";
import { LiveConnState, LiveStreamMode, WebRtcPlayer } from "./WebRtcPlayer";

interface Props {
  channels: ChannelInfo[];
  channelSettings?: ChannelSettings[];
  status: SystemStatus | null;
  diskOverwrite?: boolean;
  initialFocusChannel?: number;
  onClearInitialFocus?: () => void;
  onOpenPlayback: (channel: number) => void;
}

type LayoutPreset = "bento" | "focus" | "2x2" | "2x3" | "3x2" | "3x3" | "1x1";

const LAYOUT_STORAGE_KEY = "life_dvr_live_layout";
const VALID_PRESETS: readonly LayoutPreset[] = ["bento", "focus", "2x2", "2x3", "3x2", "3x3", "1x1"];

function loadSavedPreset(): LayoutPreset {
  try {
    const raw = window.localStorage.getItem(LAYOUT_STORAGE_KEY) as LayoutPreset | null;
    if (raw && VALID_PRESETS.includes(raw)) return raw;
  } catch {
    // Ignore storage restriction
  }
  return "bento";
}

export function LiveGrid({
  channels,
  channelSettings,
  status,
  diskOverwrite,
  initialFocusChannel,
  onClearInitialFocus,
  onOpenPlayback,
}: Props) {
  const [layout, setLayout] = useState<LayoutPreset>(loadSavedPreset);
  const [selectedCh, setSelectedCh] = useState<number>(channels[0]?.userChannel ?? 1);
  const [featuredCh, setFeaturedCh] = useState<number>(channels[0]?.userChannel ?? 1);
  const [quadPage, setQuadPage] = useState<number>(0);
  const [globalRetryTick, setGlobalRetryTick] = useState<number>(0);
  const [camStates, setCamStates] = useState<Record<number, { state: LiveConnState; mode: LiveStreamMode }>>({});
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(LAYOUT_STORAGE_KEY, layout);
    } catch {
      // Ignore storage restriction
    }
  }, [layout]);

  useEffect(() => {
    if (channels.length > 0) {
      if (!channels.some((c) => c.userChannel === selectedCh)) {
        setSelectedCh(channels[0].userChannel);
      }
      if (!channels.some((c) => c.userChannel === featuredCh)) {
        setFeaturedCh(channels[0].userChannel);
      }
    }
  }, [channels, selectedCh, featuredCh]);

  useEffect(() => {
    if (initialFocusChannel !== undefined) {
      setSelectedCh(initialFocusChannel);
      setFeaturedCh(initialFocusChannel);
      setLayout("1x1");
      onClearInitialFocus?.();
    }
  }, [initialFocusChannel, onClearInitialFocus]);

  const handleStatusChange = useCallback((ch: number, state: LiveConnState, mode: LiveStreamMode) => {
    setCamStates((prev) => {
      const cur = prev[ch];
      if (cur && cur.state === state && cur.mode === mode) return prev;
      return { ...prev, [ch]: { state, mode } };
    });
  }, []);

  const encodingByChannel = useMemo(() => {
    const map = new Map<number, ChannelSettings>();
    for (const s of channelSettings ?? []) {
      map.set(s.userChannel, s);
    }
    return map;
  }, [channelSettings]);

  const quadTotalPages = channels.length > 4 ? Math.ceil(channels.length / 4) : 1;
  const clampedQuadPage = Math.min(quadPage, Math.max(0, quadTotalPages - 1));
  const quadStart =
    channels.length <= 4 ? 0 : Math.min(clampedQuadPage * 4, Math.max(0, channels.length - 4));

  const visible = useMemo(() => {
    if (channels.length === 0) return [];
    switch (layout) {
      case "1x1":
        return channels.filter((c) => c.userChannel === selectedCh);
      case "2x2":
        return channels.slice(quadStart, quadStart + 4);
      case "focus": {
        const hero = channels.find((c) => c.userChannel === featuredCh) ?? channels[0];
        const rest = channels.filter((c) => c.userChannel !== hero.userChannel);
        return [hero, ...rest];
      }
      default:
        return channels;
    }
  }, [channels, layout, selectedCh, featuredCh, quadStart]);

  const selectedInfo = channels.find((c) => c.userChannel === selectedCh) ?? channels[0] ?? null;

  const activeLiveCount = visible.filter((c) => camStates[c.userChannel]?.state === "live").length;
  const totalBitrateKbps = visible.reduce((acc, c) => {
    if (camStates[c.userChannel]?.state !== "live") return acc;
    return acc + (encodingByChannel.get(c.userChannel)?.bitrateKbps ?? 0);
  }, 0);

  const recordingCount = channels.filter((c) => c.recordMask !== 0).length;
  const selectedMode = selectedInfo ? camStates[selectedInfo.userChannel]?.mode : undefined;

  const toggleGridFullscreen = () => {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (el.requestFullscreen) {
      void el.requestFullscreen();
    }
  };

  const renderTile = (ch: ChannelInfo, idx: number) => {
    const isFocusHero = layout === "focus" && idx === 0;
    const isFocusSmall = layout === "focus" && idx > 0;

    let onFocus: (() => void) | undefined;
    let focusTitle: string | undefined;

    if (isFocusSmall) {
      onFocus = () => {
        setFeaturedCh(ch.userChannel);
        setSelectedCh(ch.userChannel);
      };
      focusTitle = "Metti nel riquadro principale";
    } else if (layout !== "1x1") {
      onFocus = () => {
        setSelectedCh(ch.userChannel);
        setFeaturedCh(ch.userChannel);
        setLayout("1x1");
      };
      focusTitle = "Espandi (1×1)";
    }

    return (
      <WebRtcPlayer
        key={ch.userChannel}
        channel={ch}
        encoding={encodingByChannel.get(ch.userChannel)}
        selected={selectedInfo?.userChannel === ch.userChannel}
        featured={isFocusHero}
        focusTitle={focusTitle}
        globalRetryTick={globalRetryTick}
        onSelect={() => setSelectedCh(ch.userChannel)}
        onFocus={onFocus}
        onOpenPlayback={() => onOpenPlayback(ch.userChannel)}
        onStatusChange={handleStatusChange}
      />
    );
  };

  const bentoTopCount = visible.length >= 4 ? 2 : 1;
  const gridClass =
    layout === "1x1" || visible.length <= 1
      ? "cols-1"
      : layout === "focus"
      ? "focus-matrix"
      : layout === "2x2" || layout === "2x3"
      ? "cols-2"
      : "cols-3";

  const asymPresets: { id: LayoutPreset; label: string; title: string }[] = [
    { id: "bento", label: visible.length >= 3 ? `2+${visible.length - 2}` : "2+N", title: "2 riquadri grandi sopra + gli altri piccoli sotto" },
    { id: "focus", label: visible.length >= 2 ? `1+${visible.length - 1}` : "1+N", title: "1 riquadro grande principale + gli altri piccoli a lato" },
  ];

  const matrixPresets: { id: LayoutPreset; label: string; title: string }[] = [
    { id: "1x1", label: "1×1", title: "Singola camera grande" },
    { id: "2x2", label: "2×2", title: "Griglia 2×2 (4 camere per pagina)" },
    { id: "2x3", label: "2×3", title: "Griglia uniforme 2 colonne" },
    { id: "3x2", label: "3×2", title: "Griglia uniforme 3 colonne" },
    ...(channels.length > 6 ? [{ id: "3x3" as const, label: "3×3", title: "Griglia 3×3 (fino a 9 camere)" }] : []),
  ];

  return (
    <div className="live-stage" ref={stageRef}>
      <div className="live-toolbar">
        <div className="toolbar-left">
          <div className="seg-group" title="Layout misti (riquadri grandi + piccoli)">
            <span className="seg-prefix hide-sm">
              <LayoutGrid size={12} />
            </span>
            {asymPresets.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`seg-item mono ${layout === p.id ? "active" : ""}`}
                title={p.title}
                onClick={() => setLayout(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="seg-group" title="Griglie uniformi X×X">
            {matrixPresets.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`seg-item mono ${layout === p.id ? "active" : ""}`}
                title={p.title}
                onClick={() => setLayout(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>

          {layout === "2x2" && channels.length > 4 && (
            <div className="seg-group mono" title="Pagina camere 2×2">
              <button
                type="button"
                className="seg-item"
                style={{ padding: "4px 6px" }}
                onClick={() => setQuadPage((p) => (p - 1 + quadTotalPages) % quadTotalPages)}
                title="Camere precedenti"
              >
                <ChevronLeft size={13} />
              </button>
              <span style={{ fontSize: 11, color: "var(--text-dim)", padding: "0 4px" }}>
                CH {quadStart + 1}–{Math.min(channels.length, quadStart + 4)}
              </span>
              <button
                type="button"
                className="seg-item"
                style={{ padding: "4px 6px" }}
                onClick={() => setQuadPage((p) => (p + 1) % quadTotalPages)}
                title="Camere successive"
              >
                <ChevronRight size={13} />
              </button>
            </div>
          )}

          {layout === "1x1" && channels.length > 0 && (
            <div className="seg-group wrap-pills">
              {channels.map((ch) => (
                <button
                  key={ch.userChannel}
                  type="button"
                  className={`seg-item ${ch.userChannel === selectedCh ? "active" : ""}`}
                  onClick={() => setSelectedCh(ch.userChannel)}
                >
                  CH {ch.userChannel} · {ch.name}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="toolbar-right">
          <span className="status-chip mono">
            <span
              className={`dot ${
                activeLiveCount === visible.length && visible.length > 0
                  ? "ok"
                  : activeLiveCount > 0
                  ? "warn"
                  : "err"
              }`}
            />
            {activeLiveCount}/{visible.length} stream attivi
            {totalBitrateKbps > 0 ? ` · ~${(totalBitrateKbps / 1000).toFixed(1)} Mbps` : ""}
          </span>
          <button
            type="button"
            className="btn"
            onClick={() => setGlobalRetryTick((n) => n + 1)}
            title="Riconnetti tutti gli stream"
          >
            <RefreshCw size={13} /> Riconnetti
          </button>
          <button
            type="button"
            className="btn hide-sm"
            onClick={toggleGridFullscreen}
            title="Schermo intero"
          >
            <Maximize2 size={13} /> Schermo intero
          </button>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="card" style={{ padding: 20, color: "var(--muted)" }}>
          Nessun canale configurato.
        </div>
      ) : layout === "bento" && visible.length >= 3 ? (
        <div className="bento-live">
          <div className="row-top">{visible.slice(0, bentoTopCount).map((ch, i) => renderTile(ch, i))}</div>
          <div
            className="row-bot"
            style={
              visible.length - bentoTopCount !== 3
                ? { gridTemplateColumns: `repeat(${Math.min(4, visible.length - bentoTopCount)}, minmax(0, 1fr))` }
                : undefined
            }
          >
            {visible.slice(bentoTopCount).map((ch, i) => renderTile(ch, bentoTopCount + i))}
          </div>
        </div>
      ) : (
        <div className={`cam-grid ${gridClass}`}>{visible.map(renderTile)}</div>
      )}

      {selectedInfo && (
        <div className="live-footer">
          <div className="footer-left">
            <span>
              Selezione: <strong style={{ color: "var(--text)" }}>CH {selectedInfo.userChannel} · {selectedInfo.name}</strong>
            </span>
            <span className="sep hide-sm">|</span>
            <span className="hide-sm">
              Trasporto:{" "}
              <span className="mono" style={{ color: "var(--text-dim)" }}>
                {selectedMode === "fmp4" ? "HTTPS fMP4" : "go2rtc WebRTC"}
              </span>
            </span>
            <span className="sep hide-md">|</span>
            <span className="hide-md">
              Registrazione attiva su {recordingCount} / {channels.length} canali
            </span>
          </div>

          <div className="footer-right">
            {status?.diskTotalMb ? (
              <span className="hide-md">
                Disco{" "}
                <span className="mono" style={{ color: "var(--text-dim)" }}>
                  {status.diskModel ? `${status.diskModel.split(" ")[0]} ` : ""}
                  {(status.diskTotalMb / 1024).toFixed(1)} GB
                </span>
                {diskOverwrite !== undefined
                  ? ` · ${diskOverwrite ? "Sovrascrittura attiva" : "Sovrascrittura off"}`
                  : ""}
              </span>
            ) : null}
            <button
              type="button"
              className="btn primary"
              style={{ padding: "4px 10px", fontSize: 11.5 }}
              onClick={() => onOpenPlayback(selectedInfo.userChannel)}
            >
              <History size={13} /> Apri Playback CH {selectedInfo.userChannel}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
