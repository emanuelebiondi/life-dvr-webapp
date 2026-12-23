import { useEffect, useRef, useState } from "react";
import { Camera, History, Maximize2, RefreshCw } from "lucide-react";
import { api, ChannelInfo, ChannelSettings } from "../api/client";
import { pumpMseMp4Stream, TRANSPARENT_VIDEO_POSTER } from "../api/mse";
import { useVideoZoom } from "../hooks/useVideoZoom";
import { ZoomControls } from "./ZoomControls";

export type LiveConnState = "connecting" | "live" | "error";
export type LiveStreamMode = "webrtc" | "fmp4";

interface Props {
  channel: ChannelInfo;
  encoding?: ChannelSettings;
  selected?: boolean;
  featured?: boolean;
  focusTitle?: string;
  globalRetryTick?: number;
  onSelect?: () => void;
  onFocus?: () => void;
  onOpenPlayback?: () => void;
  onStatusChange?: (channel: number, state: LiveConnState, mode: LiveStreamMode) => void;
}

function isLikelyLanHost(host: string): boolean {
  if (host === "localhost" || host === "127.0.0.1" || host.endsWith(".local")) return true;
  if (/^10\./.test(host) || /^192\.168\./.test(host)) return true;
  const m = /^172\.(\d+)\./.exec(host);
  return m ? Number(m[1]) >= 16 && Number(m[1]) <= 31 : false;
}

function initialMode(): LiveStreamMode {
  if (typeof window === "undefined") return "webrtc";
  return isLikelyLanHost(window.location.hostname) ? "webrtc" : "fmp4";
}

function triggerDownloadUrl(url: string, filename: string) {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function WebRtcPlayer({
  channel,
  encoding,
  selected = false,
  featured = false,
  focusTitle,
  globalRetryTick = 0,
  onSelect,
  onFocus,
  onOpenPlayback,
  onStatusChange,
}: Props) {
  const tileRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const zoomCtrl = useVideoZoom(channel.userChannel);
  const [mode, setMode] = useState<LiveStreamMode>(initialMode);
  const [state, setState] = useState<LiveConnState>("connecting");
  const [errMsg, setErrMsg] = useState("");
  const [mp4Src, setMp4Src] = useState("");
  const [retryTick, setRetryTick] = useState(0);
  const [videoDims, setVideoDims] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    onStatusChange?.(channel.userChannel, state, mode);
  }, [channel.userChannel, state, mode, onStatusChange]);

  useEffect(() => {
    const abort = new AbortController();
    let pc: RTCPeerConnection | null = null;
    let disconnectTimer: number | null = null;
    let webrtcConnectTimer: number | null = null;
    let mseCleanup: (() => void) | null = null;
    let disposed = false;

    const clearTimers = () => {
      if (disconnectTimer !== null) {
        window.clearTimeout(disconnectTimer);
        disconnectTimer = null;
      }
      if (webrtcConnectTimer !== null) {
        window.clearTimeout(webrtcConnectTimer);
        webrtcConnectTimer = null;
      }
    };

    const closeMedia = () => {
      clearTimers();
      mseCleanup?.();
      mseCleanup = null;
      const v = videoRef.current;
      if (v) {
        v.pause();
        v.srcObject = null;
        if (v.hasAttribute("src")) {
          v.removeAttribute("src");
          v.load();
        }
      }
      if (pc) {
        pc.onconnectionstatechange = null;
        pc.ontrack = null;
        pc.close();
        pc = null;
      }
    };

    const fallbackToFmp4 = () => {
      if (disposed) return;
      closeMedia();
      setMode("fmp4");
    };

    async function startWebRtc() {
      setState("connecting");
      setErrMsg("");
      setMp4Src("");
      try {
        pc = new RTCPeerConnection({
          iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
        });
        pc.addTransceiver("video", { direction: "recvonly" });

        webrtcConnectTimer = window.setTimeout(() => {
          webrtcConnectTimer = null;
          if (!disposed) {
            fallbackToFmp4();
          }
        }, 2500);

        pc.ontrack = (ev) => {
          if (disposed || !videoRef.current) return;
          if (ev.streams && ev.streams[0]) {
            videoRef.current.srcObject = ev.streams[0];
          } else {
            const ms = new MediaStream([ev.track]);
            videoRef.current.srcObject = ms;
          }
        };

        pc.onconnectionstatechange = () => {
          if (!pc || disposed) return;
          const connState = pc.connectionState;
          if (connState === "connected") {
            clearTimers();
            return;
          }
          if (connState === "failed" || connState === "closed") {
            fallbackToFmp4();
            return;
          }
          if (connState === "disconnected" && disconnectTimer === null) {
            disconnectTimer = window.setTimeout(() => {
              disconnectTimer = null;
              if (disposed || !pc) return;
              if (pc.connectionState !== "connected") {
                closeMedia();
                setState("error");
                setErrMsg("WebRTC disconnesso");
              }
            }, 2500);
          }
        };

        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);

        await waitForIceGathering(pc, 350);
        const sdpOffer = pc.localDescription?.sdp ?? offer.sdp ?? "";
        const answerSdp = await api.negotiateWebRTC(channel.userChannel, sdpOffer, abort.signal);
        if (disposed || !pc) return;
        await pc.setRemoteDescription({ type: "answer", sdp: answerSdp });
      } catch (err) {
        if (disposed || abort.signal.aborted) return;
        if (err instanceof Error && err.message === "UNAUTHORIZED") {
          closeMedia();
          setState("error");
          setErrMsg("Sessione scaduta");
          return;
        }
        fallbackToFmp4();
      }
    }

    async function startFmp4() {
      setState("connecting");
      setErrMsg("");
      setMp4Src("");
      const v = videoRef.current;
      if (!v) return;
      try {
        mseCleanup = await pumpMseMp4Stream({
          video: v,
          signal: abort.signal,
          isLive: true,
          fetchResponse: (sig) => api.fetchLiveStream(channel.userChannel, sig),
          onUnsupported: () => {
            void api
              .resolveLiveStreamUrl(channel.userChannel, abort.signal)
              .then((url) => {
                if (!disposed) setMp4Src(url);
              })
              .catch(() => {});
          },
        });
      } catch (err) {
        if (disposed || abort.signal.aborted) return;
        setState("error");
        setErrMsg(err instanceof Error ? err.message : "Errore stream MP4");
      }
    }

    window.addEventListener("pagehide", closeMedia);
    if (mode === "webrtc") {
      void startWebRtc();
    } else {
      void startFmp4();
    }

    return () => {
      disposed = true;
      abort.abort();
      window.removeEventListener("pagehide", closeMedia);
      closeMedia();
    };
  }, [channel.userChannel, mode, retryTick, globalRetryTick]);

  const toggleFullscreen = () => {
    const el = tileRef.current ?? videoRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (el.requestFullscreen) {
      void el.requestFullscreen();
    }
  };

  const toggleMode = () => {
    setMp4Src("");
    setMode((prev) => (prev === "webrtc" ? "fmp4" : "webrtc"));
    setRetryTick((n) => n + 1);
  };

  const handleSnapshot = async () => {
    const v = videoRef.current;
    const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
    if (v && v.videoWidth > 0 && v.videoHeight > 0) {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = v.videoWidth;
        canvas.height = v.videoHeight;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(v, 0, 0, canvas.width, canvas.height);
          const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
          if (blob) {
            const url = URL.createObjectURL(blob);
            triggerDownloadUrl(url, `cam${channel.userChannel}_${stamp}.png`);
            window.setTimeout(() => URL.revokeObjectURL(url), 4000);
            return;
          }
        }
      } catch {
        // Fallback to backend snapshot endpoint below
      }
    }
    try {
      const url = await api.resolveLiveSnapshotUrl(channel.userChannel);
      triggerDownloadUrl(url, `cam${channel.userChannel}_${stamp}.jpg`);
    } catch {
      // Ignore if snapshot endpoint is temporarily unavailable
    }
  };

  const handleDirectMp4TimeUpdate = () => {
    const v = videoRef.current;
    if (!v || mode !== "fmp4" || !mp4Src || v.buffered.length === 0) return;
    const end = v.buffered.end(v.buffered.length - 1);
    if (end - v.currentTime > 3.5) {
      v.currentTime = Math.max(0, end - 0.4);
    }
  };

  const telemetryParts: string[] = [];
  if (encoding?.frameRate) telemetryParts.push(`${encoding.frameRate} fps`);
  if (encoding?.bitrateKbps) telemetryParts.push(`${encoding.bitrateKbps} kbps`);
  if (telemetryParts.length === 0 && videoDims) {
    telemetryParts.push(`${videoDims.w}×${videoDims.h}`);
  }

  return (
    <div
      ref={tileRef}
      className={`cam-tile ${selected ? "selected" : ""} ${featured ? "featured" : ""}`}
      onClick={() => {
        if (zoomCtrl.consumeDragClick()) return;
        onSelect?.();
      }}
      onDoubleClick={onFocus ?? toggleFullscreen}
    >
      <div className="cam-hud-top" onClick={(e) => e.stopPropagation()}>
        <div className="hud-pill">
          <span className={`dot ${state === "live" ? "ok" : state === "connecting" ? "warn" : "err"}`} />
          <span className="cam-id mono">CH {channel.userChannel}</span>
          <span className="cam-name">{channel.name}</span>
          <button
            type="button"
            className={`proto-tag ${state}`}
            onClick={toggleMode}
            title="Cambia trasporto live (WebRTC / HTTPS MP4)"
          >
            {state === "live"
              ? mode === "webrtc"
                ? "WEBRTC"
                : "HTTPS MP4"
              : state === "connecting"
              ? mode === "webrtc"
                ? "WEBRTC…"
                : "MP4…"
              : "OFFLINE"}
          </button>
        </div>

        <div className="hud-actions">
          {onOpenPlayback && (
            <button
              type="button"
              className="hud-icon"
              title="Apri playback"
              onClick={onOpenPlayback}
            >
              <History size={14} />
            </button>
          )}
          <button
            type="button"
            className="hud-icon"
            title="Istantanea"
            onClick={() => void handleSnapshot()}
          >
            <Camera size={13} />
          </button>
          <button
            type="button"
            className="hud-icon"
            title="Riconnetti"
            onClick={() => setRetryTick((n) => n + 1)}
          >
            <RefreshCw size={13} />
          </button>
          <button
            type="button"
            className="hud-icon"
            title={focusTitle ?? (onFocus ? "Espandi" : "Schermo intero")}
            onClick={onFocus ?? toggleFullscreen}
          >
            <Maximize2 size={13} />
          </button>
        </div>
      </div>

      <div
        ref={zoomCtrl.viewportRef}
        className={`cam-media-wrap ${zoomCtrl.isZoomed ? "zoomed" : ""} ${zoomCtrl.dragging ? "dragging" : ""}`}
        style={{ touchAction: zoomCtrl.isZoomed ? "none" : "pan-y" }}
        {...zoomCtrl.bindViewport}
      >
        <video
          ref={videoRef}
          src={mode === "fmp4" && mp4Src ? mp4Src : undefined}
          poster={TRANSPARENT_VIDEO_POSTER}
          autoPlay
          playsInline
          muted
          style={zoomCtrl.videoStyle}
          onLoadedMetadata={(e) => {
            const v = e.currentTarget;
            if (v.videoWidth > 0 && v.videoHeight > 0) {
              setVideoDims({ w: v.videoWidth, h: v.videoHeight });
            }
          }}
          onLoadedData={() => setState("live")}
          onPlaying={() => setState("live")}
          onTimeUpdate={handleDirectMp4TimeUpdate}
          onError={(e) => {
            if (mode !== "fmp4" || (!mp4Src && !e.currentTarget.src)) return;
            const mediaErr = e.currentTarget.error;
            if (mediaErr?.code === MediaError.MEDIA_ERR_ABORTED) return;
            setState("error");
            setErrMsg("Stream MP4 non disponibile");
          }}
        />

        <div className="cam-grad-top" />
        <div className="cam-grad-bot" />

        <div className="cam-hud-bot">
          <div>
            {channel.recordMask !== 0 && (
              <span className="rec-pill">
                <span className="dot err" />
                REC
              </span>
            )}
          </div>
          <div className="cam-hud-bot-right">
            {telemetryParts.length > 0 && (
              <div className="telemetry mono hide-sm">{telemetryParts.join(" · ")}</div>
            )}
            <ZoomControls
              compact
              zoom={zoomCtrl.zoom}
              onZoomIn={zoomCtrl.zoomIn}
              onZoomOut={zoomCtrl.zoomOut}
              onReset={zoomCtrl.resetZoom}
            />
          </div>
        </div>

        {state !== "live" && (
          <div className="video-overlay" onClick={(e) => e.stopPropagation()}>
            <span>
              {state === "connecting"
                ? mode === "webrtc"
                  ? "Avvio stream WebRTC..."
                  : "Avvio stream HTTPS MP4..."
                : errMsg || "Stream non disponibile"}
            </span>
            {state === "error" && (
              <button type="button" className="btn" onClick={() => setRetryTick((n) => n + 1)}>
                <RefreshCw size={13} /> Riprova
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function waitForIceGathering(pc: RTCPeerConnection, timeoutMs: number): Promise<void> {
  if (pc.iceGatheringState === "complete") {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    const timer = window.setTimeout(() => {
      pc.removeEventListener("icegatheringstatechange", onState);
      resolve();
    }, timeoutMs);
    const onState = () => {
      if (pc.iceGatheringState === "complete") {
        window.clearTimeout(timer);
        pc.removeEventListener("icegatheringstatechange", onState);
        resolve();
      }
    };
    pc.addEventListener("icegatheringstatechange", onState);
  });
}
