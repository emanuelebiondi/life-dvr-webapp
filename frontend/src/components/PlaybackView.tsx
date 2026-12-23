import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import {
  Calendar,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Maximize2,
  Pause,
  Play,
  RefreshCw,
  Scissors,
  Volume2,
  VolumeX,
} from "lucide-react";
import { api, ChannelInfo, formatMb, formatUtcTime, RecordingDateRange, RecordingFile } from "../api/client";
import { pumpMseMp4Stream, TRANSPARENT_VIDEO_POSTER } from "../api/mse";
import { ClipSelectionRange, PlaybackTimeline } from "./PlaybackTimeline";

interface Props {
  channels: ChannelInfo[];
  initialChannel?: number;
}

const IT_MONTHS_SHORT = ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"];
const SPEEDS = [0.5, 1, 2, 4];

function todayLocalYYYYMMDD(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatShortItDate(ymd: string): string {
  const [, m, d] = ymd.split("-").map(Number);
  return `${d} ${IT_MONTHS_SHORT[(m - 1) % 12] ?? String(m).padStart(2, "0")}`;
}

function formatDuration(totalSec: number): string {
  const sec = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h > 0) {
    return `${h}h ${String(m).padStart(2, "0")}m`;
  }
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function PlaybackView({ channels, initialChannel }: Props) {
  const [channel, setChannel] = useState<number>(initialChannel ?? channels[0]?.userChannel ?? 1);
  const [date, setDate] = useState<string>(todayLocalYYYYMMDD);
  const [calMonth, setCalMonth] = useState<{ year: number; monthIdx: number }>(() => {
    const [y, m] = todayLocalYYYYMMDD().split("-").map(Number);
    return { year: y, monthIdx: m - 1 };
  });
  const [dateRange, setDateRange] = useState<RecordingDateRange | null>(null);
  const [datesLoading, setDatesLoading] = useState(false);

  const [files, setFiles] = useState<RecordingFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  // Segment filters & multi-select
  const [newestFirst, setNewestFirst] = useState(true);
  const [hourFilter, setHourFilter] = useState<string>("all");
  const [selectedNames, setSelectedNames] = useState<Set<string>>(() => new Set());
  const [clipRange, setClipRange] = useState<ClipSelectionRange | null>(null);

  // Active player state
  const [activeClip, setActiveClip] = useState<RecordingFile | null>(null);
  const [activeSeek, setActiveSeek] = useState<number>(0);
  const [playSeq, setPlaySeq] = useState<number>(0);
  const [videoTimeSec, setVideoTimeSec] = useState<number>(0);
  const [bufferedPct, setBufferedPct] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [hasFirstFrame, setHasFirstFrame] = useState<boolean>(false);
  const [buffering, setBuffering] = useState<boolean>(false);
  const [streamError, setStreamError] = useState<string>("");
  const [scrubPreviewOffset, setScrubPreviewOffset] = useState<number | null>(null);
  const [jumpTimeStr, setJumpTimeStr] = useState<string>("00:00:00");
  const [editingJumpTime, setEditingJumpTime] = useState<boolean>(false);
  const [fallbackUrl, setFallbackUrl] = useState<string>("");

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playerBoxRef = useRef<HTMLDivElement | null>(null);
  const bufferingTimerRef = useRef<number | null>(null);
  const loadFilesReqRef = useRef<number>(0);
  const scrubbingRef = useRef<boolean>(false);

  const clearBuffering = () => {
    if (bufferingTimerRef.current !== null) {
      window.clearTimeout(bufferingTimerRef.current);
      bufferingTimerRef.current = null;
    }
    setBuffering(false);
  };

  const scheduleBuffering = () => {
    if (bufferingTimerRef.current !== null) return;
    bufferingTimerRef.current = window.setTimeout(() => {
      bufferingTimerRef.current = null;
      setBuffering(true);
    }, 220);
  };

  useEffect(() => {
    return () => {
      if (bufferingTimerRef.current !== null) {
        window.clearTimeout(bufferingTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (initialChannel) setChannel(initialChannel);
  }, [initialChannel]);

  // Keep calendar month synced when selected date changes
  useEffect(() => {
    const [y, m] = date.split("-").map(Number);
    if (y && m) {
      setCalMonth({ year: y, monthIdx: m - 1 });
    }
  }, [date]);

  const loadDates = async (ch = channel, refresh = false) => {
    setDatesLoading(true);
    try {
      const range = await api.playbackDates(ch, refresh);
      setDateRange(range);
      if (range.maxDate) {
        setDate((prev) => {
          if (prev > range.maxDate! || !range.dates.includes(prev)) {
            return range.maxDate!;
          }
          return prev;
        });
      }
    } catch {
      // Keep manual date if probe fails
    } finally {
      setDatesLoading(false);
    }
  };

  useEffect(() => {
    setDateRange(null);
    void loadDates(channel, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [channel]);

  const loadFiles = async (ch = channel, dt = date, selectDefault = false) => {
    const reqId = ++loadFilesReqRef.current;
    setLoading(true);
    setErr("");
    try {
      const res = await api.playbackFiles(ch, dt);
      if (reqId !== loadFilesReqRef.current) return;
      setFiles(res.files);
      setSelectedNames(new Set());
      if (res.files.length > 0 && selectDefault) {
        const last = res.files[res.files.length - 1];
        clearBuffering();
        setHasFirstFrame(false);
        setStreamError("");
        setBufferedPct(0);
        setActiveClip(last);
        setActiveSeek(last.startTime);
        setPlaySeq((n) => n + 1);
        setIsPaused(false);
      }
    } catch (e) {
      if (reqId !== loadFilesReqRef.current) return;
      setErr(e instanceof Error ? e.message : "Errore ricerca registrazioni");
      setFiles([]);
    } finally {
      if (reqId === loadFilesReqRef.current) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    clearBuffering();
    setHasFirstFrame(false);
    setStreamError("");
    setActiveClip(null);
    setActiveSeek(0);
    setVideoTimeSec(0);
    setBufferedPct(0);
    setHourFilter("all");
    setClipRange(null);
    void loadFiles(channel, date, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [channel, date]);

  const maxDate = dateRange?.maxDate || todayLocalYYYYMMDD();
  const minDate = dateRange?.minDate;

  const handleDateChange = (nextDate: string) => {
    if (!nextDate) return;
    if (maxDate && nextDate > maxDate) {
      setDate(maxDate);
      return;
    }
    if (minDate && nextDate < minDate) {
      setDate(minDate);
      return;
    }
    setDate(nextDate);
  };

  const dayBounds = useMemo(() => {
    const [y, m, d] = date.split("-").map(Number);
    const start = Date.UTC(y, m - 1, d, 0, 0, 0) / 1000;
    return { start, end: start + 86400 };
  }, [date]);

  const playAt = (clip: RecordingFile, seekTs: number) => {
    const clamped = Math.max(clip.startTime, Math.min(clip.stopTime - 2, Math.floor(seekTs)));
    clearBuffering();
    scrubbingRef.current = false;
    setHasFirstFrame(false);
    setStreamError("");
    setBufferedPct(0);
    setActiveClip(clip);
    setActiveSeek(clamped);
    setPlaySeq((n) => n + 1);
    setVideoTimeSec(0);
    setScrubPreviewOffset(null);
    setIsPaused(false);
  };

  const seekByTimestamp = (targetTs: number) => {
    if (files.length === 0) return;
    const hit =
      files.find((f) => targetTs >= f.startTime && targetTs <= f.stopTime) ??
      files.reduce((best, cur) =>
        Math.abs(cur.startTime - targetTs) < Math.abs(best.startTime - targetTs) ? cur : best
      );
    playAt(hit, targetTs);
  };

  const clipDuration = activeClip ? Math.max(1, activeClip.stopTime - activeClip.startTime) : 0;
  const currentDvrTs = activeClip ? Math.min(activeClip.stopTime, activeSeek + Math.floor(videoTimeSec)) : 0;
  const currentOffset = activeClip ? Math.max(0, Math.min(clipDuration, currentDvrTs - activeClip.startTime)) : 0;
  const displayOffset = scrubPreviewOffset !== null ? scrubPreviewOffset : currentOffset;
  const displayTs = activeClip ? activeClip.startTime + displayOffset : 0;
  const progressPct = clipDuration > 0 ? Math.min(100, Math.max(0, (displayOffset / clipDuration) * 100)) : 0;

  useEffect(() => {
    if (currentDvrTs > 0 && !editingJumpTime) {
      setJumpTimeStr(formatUtcTime(currentDvrTs));
    }
  }, [currentDvrTs, editingJumpTime]);

  const handleJumpTimeSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parts = jumpTimeStr.split(":").map(Number);
    if (parts.length < 2 || parts.some(Number.isNaN)) return;
    const hh = parts[0] ?? 0;
    const mm = parts[1] ?? 0;
    const ss = parts[2] ?? 0;
    const targetTs = dayBounds.start + hh * 3600 + mm * 60 + ss;
    seekByTimestamp(targetTs);
  };

  useEffect(() => {
    if (!activeClip) {
      setFallbackUrl("");
      return;
    }
    const v = videoRef.current;
    if (!v) return;

    const abort = new AbortController();
    let disposed = false;
    let mseCleanup: (() => void) | null = null;
    setFallbackUrl("");

    const closeStream = () => {
      mseCleanup?.();
      mseCleanup = null;
      v.pause();
      v.srcObject = null;
      if (v.hasAttribute("src")) {
        v.removeAttribute("src");
        v.load();
      }
    };

    window.addEventListener("pagehide", closeStream);

    void pumpMseMp4Stream({
      video: v,
      signal: abort.signal,
      isLive: false,
      fetchResponse: (sig) =>
        api.fetchPlaybackStream(channel, activeClip.startTime, activeClip.stopTime, activeSeek, sig),
      onUnsupported: () => {
        void api
          .resolvePlaybackStreamUrl(channel, activeClip.startTime, activeClip.stopTime, activeSeek, abort.signal)
          .then((url) => {
            if (!disposed) setFallbackUrl(url);
          })
          .catch((e) => {
            if (disposed || abort.signal.aborted) return;
            clearBuffering();
            setIsPaused(true);
            setStreamError(e instanceof Error ? e.message : "Errore avvio playback");
          });
      },
      onAutoMuted: () => setIsMuted(true),
      onBufferReady: () => setStreamError(""),
      onProgress: () => updateBufferedIndicator(),
    })
      .then((cleanup) => {
        if (disposed) {
          cleanup();
        } else {
          mseCleanup = cleanup;
        }
      })
      .catch((e) => {
        if (disposed || abort.signal.aborted) return;
        clearBuffering();
        setIsPaused(true);
        setStreamError(e instanceof Error ? e.message : "Impossibile caricare questo punto dal DVR.");
      });

    return () => {
      disposed = true;
      abort.abort();
      window.removeEventListener("pagehide", closeStream);
      closeStream();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [channel, activeClip, activeSeek, playSeq]);

  const handleDownload = async (startTs: number, stopTs: number) => {
    try {
      const url = await api.resolvePlaybackDownloadUrl(channel, startTs, stopTs);
      const a = document.createElement("a");
      a.href = url;
      a.download = "";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Errore download clip");
    }
  };

  const handleExportSelected = async () => {
    const selectedList = files.filter((f) => selectedNames.has(f.fileName));
    for (let i = 0; i < selectedList.length; i++) {
      await handleDownload(selectedList[i].startTime, selectedList[i].stopTime);
      if (i + 1 < selectedList.length) {
        await new Promise((r) => window.setTimeout(r, 250));
      }
    }
  };

  const handlePlaybackSnapshot = () => {
    const v = videoRef.current;
    if (!v || v.videoWidth === 0 || v.videoHeight === 0) return;
    const canvas = document.createElement("canvas");
    canvas.width = v.videoWidth;
    canvas.height = v.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(v, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `pb_cam${channel}_${date}_${formatUtcTime(displayTs || currentDvrTs).replace(/:/g, "")}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    }, "image/png");
  };

  const activeIdx = activeClip ? files.findIndex((f) => f.fileName === activeClip.fileName) : -1;
  const activeChannelName = channels.find((c) => c.userChannel === channel)?.name || `Camera ${channel}`;

  const handleClipEnded = () => {
    if (activeIdx >= 0 && activeIdx + 1 < files.length) {
      const next = files[activeIdx + 1];
      playAt(next, next.startTime);
    } else {
      setIsPaused(true);
    }
  };

  const togglePlayPause = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setIsPaused(false);
    } else {
      v.pause();
      setIsPaused(true);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const applySpeed = (rate: number) => {
    setPlaybackRate(rate);
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
  };

  const toggleFullscreen = () => {
    const box = playerBoxRef.current;
    if (!box) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (box.requestFullscreen) {
      void box.requestFullscreen();
    }
  };

  const updateBufferedIndicator = () => {
    const v = videoRef.current;
    if (!v || !activeClip || clipDuration <= 0 || v.buffered.length === 0) return;
    const bufEndAbs = activeSeek + v.buffered.end(v.buffered.length - 1);
    const pct = Math.min(100, Math.max(0, ((bufEndAbs - activeClip.startTime) / clipDuration) * 100));
    setBufferedPct(pct);
  };

  const dayTotals = useMemo(() => {
    let sec = 0;
    let bytes = 0;
    const hours = new Set<string>();
    for (const f of files) {
      sec += Math.max(0, f.stopTime - f.startTime);
      bytes += f.size;
      hours.add(formatUtcTime(f.startTime).slice(0, 2));
    }
    return {
      durationLabel: formatDuration(sec),
      sizeGb: (bytes / (1024 * 1024 * 1024)).toFixed(1),
      hours: Array.from(hours).sort(),
    };
  }, [files]);

  const displayedFiles = useMemo(() => {
    let list = files;
    if (hourFilter !== "all") {
      list = list.filter((f) => formatUtcTime(f.startTime).slice(0, 2) === hourFilter);
    }
    return newestFirst ? [...list].reverse() : list;
  }, [files, hourFilter, newestFirst]);

  const selectedStats = useMemo(() => {
    let count = 0;
    let bytes = 0;
    for (const f of files) {
      if (selectedNames.has(f.fileName)) {
        count++;
        bytes += f.size;
      }
    }
    return { count, bytes };
  }, [files, selectedNames]);

  const toggleSelectFile = (name: string) => {
    setSelectedNames((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  const availSet = useMemo(() => new Set(dateRange?.dates ?? []), [dateRange]);

  const calendarCells = useMemo(() => {
    const firstDowMon0 = (new Date(Date.UTC(calMonth.year, calMonth.monthIdx, 1)).getUTCDay() + 6) % 7;
    const daysInMonth = new Date(Date.UTC(calMonth.year, calMonth.monthIdx + 1, 0)).getUTCDate();
    const cells: ({ day: number; ymd: string; avail: boolean; selected: boolean; disabled: boolean } | null)[] = [];
    for (let i = 0; i < firstDowMon0; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      const ymd = `${calMonth.year}-${String(calMonth.monthIdx + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const disabled = Boolean((maxDate && ymd > maxDate) || (minDate && ymd < minDate));
      cells.push({
        day: d,
        ymd,
        avail: availSet.has(ymd),
        selected: ymd === date,
        disabled,
      });
    }
    return cells;
  }, [calMonth, availSet, date, minDate, maxDate]);

  const stepMonth = (delta: number) => {
    setCalMonth((prev) => {
      const d = new Date(Date.UTC(prev.year, prev.monthIdx + delta, 1));
      return { year: d.getUTCFullYear(), monthIdx: d.getUTCMonth() };
    });
  };

  // 2-minute quick clip around current playhead
  const quickClipStart = activeClip ? Math.max(activeClip.startTime, currentDvrTs - 60) : 0;
  const quickClipStop = activeClip ? Math.min(activeClip.stopTime, quickClipStart + 120) : 0;

  return (
    <div className="pb-view">
      <div className="pb-topbar">
        <div className="pb-left-filters">
          <div className="seg-group wrap-pills">
            {channels.map((ch) => (
              <button
                key={ch.userChannel}
                type="button"
                className={`seg-item ${ch.userChannel === channel ? "active" : ""}`}
                onClick={() => setChannel(ch.userChannel)}
              >
                CH {ch.userChannel} · {ch.name}
              </button>
            ))}
          </div>
        </div>

        <div className="pb-right-filters">
          <label className="jump-box mono" title="Data registrazioni (orologio DVR)">
            <Calendar size={14} color="var(--accent)" />
            <input
              className="bare-input mono"
              type="date"
              value={date}
              min={minDate}
              max={maxDate}
              onChange={(e) => handleDateChange(e.target.value)}
            />
          </label>

          <form onSubmit={handleJumpTimeSubmit} className="pb-jump-form">
            <label className="jump-box mono" title="Salta all'orario (24h HH:MM:SS)">
              <Clock size={13} color="var(--muted)" />
              <input
                className="bare-input mono"
                type="text"
                inputMode="numeric"
                maxLength={8}
                placeholder="HH:MM:SS"
                style={{ width: 68 }}
                value={jumpTimeStr}
                onFocus={() => setEditingJumpTime(true)}
                onBlur={() => setEditingJumpTime(false)}
                onChange={(e) => setJumpTimeStr(e.target.value)}
              />
            </label>
            <button className="btn solid" type="submit" disabled={files.length === 0}>
              Vai all&apos;orario
            </button>
          </form>

          <button
            type="button"
            className="btn icon-only"
            disabled={loading || datesLoading}
            onClick={() => {
              void loadDates(channel, true);
              void loadFiles(channel, date, false);
            }}
            title="Ricarica date e registrazioni dal DVR"
          >
            <RefreshCw size={14} />
          </button>
        </div>
      </div>

      {err && <div className="card alert-err">{err}</div>}

      <div className="pb-grid">
        <div className="pb-main">
          <div className="card player-card" ref={playerBoxRef}>
            {activeClip && (
              <div className="video-top-hud" onClick={(e) => e.stopPropagation()}>
                <div className="pb-badge">
                  <span className="dot accent" />
                  <strong>
                    CH {channel} · {activeChannelName}
                  </strong>
                  <span className="mono" style={{ color: "var(--accent)" }}>
                    {formatUtcTime(displayTs)}
                  </span>
                  <span className="hide-sm" style={{ color: "var(--muted)" }}>
                    ·
                  </span>
                  <span className="mono hide-sm" style={{ opacity: 0.85 }}>
                    Seg. {activeIdx >= 0 ? activeIdx + 1 : "-"}/{files.length} ({formatDuration(clipDuration)})
                  </span>
                </div>

                <div className="pb-actions-hud">
                  <button
                    type="button"
                    className="glass-btn"
                    disabled={!hasFirstFrame}
                    onClick={handlePlaybackSnapshot}
                    title="Salva istantanea del fotogramma corrente"
                  >
                    <Camera size={13} /> Snapshot
                  </button>
                  <button
                    type="button"
                    className="glass-btn"
                    onClick={() => void handleDownload(quickClipStart, quickClipStop)}
                    title="Esporta clip di 2 minuti attorno a questo momento"
                  >
                    <Scissors size={13} /> Clip 2m
                  </button>
                  <button
                    type="button"
                    className="glass-btn accent"
                    onClick={() => void handleDownload(activeClip.startTime, activeClip.stopTime)}
                    title="Scarica intero segmento MP4"
                  >
                    <Download size={13} /> Segmento MP4
                  </button>
                </div>
              </div>
            )}

            <div
              className="video-stage"
              onClick={togglePlayPause}
              style={{ cursor: activeClip ? "pointer" : "default" }}
            >
              {activeClip ? (
                <>
                  <video
                    key={`${channel}-${activeClip.fileName}-${activeSeek}-${playSeq}`}
                    ref={videoRef}
                    src={fallbackUrl || undefined}
                    poster={TRANSPARENT_VIDEO_POSTER}
                    autoPlay
                    playsInline
                    muted={isMuted}
                    onLoadedData={() => {
                      setHasFirstFrame(true);
                      clearBuffering();
                      updateBufferedIndicator();
                      if (videoRef.current) videoRef.current.playbackRate = playbackRate;
                    }}
                    onCanPlay={() => {
                      setHasFirstFrame(true);
                      clearBuffering();
                      setStreamError("");
                    }}
                    onProgress={updateBufferedIndicator}
                    onTimeUpdate={() => {
                      if (videoRef.current) setVideoTimeSec(videoRef.current.currentTime);
                      updateBufferedIndicator();
                      clearBuffering();
                    }}
                    onPlaying={() => {
                      setHasFirstFrame(true);
                      clearBuffering();
                      setStreamError("");
                      setIsPaused(false);
                    }}
                    onPause={() => {
                      clearBuffering();
                      setIsPaused(true);
                    }}
                    onWaiting={() => {
                      if (!streamError) scheduleBuffering();
                    }}
                    onStalled={() => {
                      if (!streamError) scheduleBuffering();
                    }}
                    onError={(e) => {
                      const mediaErr = e.currentTarget.error;
                      if (mediaErr?.code === MediaError.MEDIA_ERR_ABORTED) return;
                      if (!fallbackUrl && !e.currentTarget.src) return;
                      clearBuffering();
                      setIsPaused(true);
                      setStreamError("Impossibile caricare questo punto dal DVR.");
                    }}
                    onEnded={handleClipEnded}
                  />
                  <div className="cam-grad-top" />

                  {!hasFirstFrame && !streamError && (
                    <div className="video-overlay" style={{ pointerEvents: "none" }}>
                      Connessione stream playback dal DVR...
                    </div>
                  )}
                  {hasFirstFrame && buffering && !streamError && (
                    <div className="video-buffer-pill">Buffer DVR...</div>
                  )}
                  {streamError && (
                    <div className="video-overlay" onClick={(e) => e.stopPropagation()}>
                      <span>{streamError}</span>
                      <button
                        type="button"
                        className="btn solid"
                        onClick={() => playAt(activeClip, activeSeek)}
                      >
                        <RefreshCw size={13} /> Riprova
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="video-overlay">
                  {loading ? "Ricerca registrazioni sul DVR..." : "Nessuna registrazione disponibile per questa data"}
                </div>
              )}
            </div>

            {activeClip && (
              <div className="transport">
                <div className="scrub-row">
                  <span className="mono-time mono">{formatDuration(displayOffset)}</span>
                  <div className="scrub-visual-wrap">
                    <div className="scrub-track">
                      <div className="scrub-buffer" style={{ width: `${bufferedPct}%` }} />
                      <div className="scrub-fill" style={{ width: `${progressPct}%` }} />
                      <div className="scrub-thumb" style={{ left: `${progressPct}%` }} />
                    </div>
                    <input
                      type="range"
                      className="clip-scrubber-overlay"
                      aria-label="Posizione nel segmento"
                      min={0}
                      max={clipDuration}
                      step={1}
                      value={displayOffset}
                      onPointerDown={() => {
                        scrubbingRef.current = true;
                      }}
                      onTouchStart={() => {
                        scrubbingRef.current = true;
                      }}
                      onChange={(e) => setScrubPreviewOffset(Number(e.target.value))}
                      onPointerUp={(e) => {
                        if (!scrubbingRef.current) return;
                        scrubbingRef.current = false;
                        playAt(activeClip, activeClip.startTime + Number(e.currentTarget.value));
                      }}
                      onPointerCancel={(e) => {
                        if (!scrubbingRef.current) return;
                        scrubbingRef.current = false;
                        playAt(activeClip, activeClip.startTime + Number(e.currentTarget.value));
                      }}
                      onTouchEnd={(e) => {
                        if (!scrubbingRef.current) return;
                        scrubbingRef.current = false;
                        playAt(activeClip, activeClip.startTime + Number(e.currentTarget.value));
                      }}
                      onKeyUp={(e) => {
                        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                          playAt(activeClip, activeClip.startTime + Number((e.target as HTMLInputElement).value));
                        }
                      }}
                    />
                  </div>
                  <span className="mono-time mono" style={{ textAlign: "right" }}>
                    {formatDuration(clipDuration)}
                  </span>
                </div>

                <div className="ctrl-row">
                  <div className="ctrl-left">
                    <button
                      type="button"
                      className="btn icon-only"
                      disabled={activeIdx <= 0}
                      onClick={() => activeIdx > 0 && playAt(files[activeIdx - 1], files[activeIdx - 1].startTime)}
                      title="Segmento precedente"
                    >
                      <ChevronLeft size={14} />
                    </button>
                    <button
                      type="button"
                      className="btn solid"
                      style={{ padding: "6px 12px" }}
                      onClick={togglePlayPause}
                      title={isPaused ? "Riproduci" : "Pausa"}
                    >
                      {isPaused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
                    </button>
                    <button
                      type="button"
                      className="btn icon-only"
                      disabled={activeIdx < 0 || activeIdx >= files.length - 1}
                      onClick={() =>
                        activeIdx >= 0 &&
                        activeIdx < files.length - 1 &&
                        playAt(files[activeIdx + 1], files[activeIdx + 1].startTime)
                      }
                      title="Segmento successivo"
                    >
                      <ChevronRight size={14} />
                    </button>
                    <button type="button" className="btn icon-only" onClick={toggleMute} title="Audio">
                      {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                    </button>
                  </div>

                  <div className="ctrl-center">
                    <div className="step-strip mono">
                      {[-300, -60, -15, -5].map((delta) => (
                        <button
                          key={delta}
                          type="button"
                          className="step-btn"
                          onClick={() => seekByTimestamp(currentDvrTs + delta)}
                        >
                          {delta <= -60 ? `${delta / 60}m` : `${delta}s`}
                        </button>
                      ))}
                      <span className="step-div" />
                      {[5, 15, 60, 300].map((delta) => (
                        <button
                          key={delta}
                          type="button"
                          className="step-btn"
                          onClick={() => seekByTimestamp(currentDvrTs + delta)}
                        >
                          +{delta >= 60 ? `${delta / 60}m` : `${delta}s`}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="ctrl-right">
                    <div className="seg-group mono" style={{ padding: 2 }}>
                      {SPEEDS.map((sp) => (
                        <button
                          key={sp}
                          type="button"
                          className={`seg-item ${playbackRate === sp ? "active" : ""}`}
                          style={{ padding: "3px 7px", fontSize: 11 }}
                          onClick={() => applySpeed(sp)}
                        >
                          {sp}×
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="btn icon-only"
                      onClick={toggleFullscreen}
                      title="Schermo intero"
                    >
                      <Maximize2 size={13} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <PlaybackTimeline
            date={date}
            files={files}
            activeClip={activeClip}
            currentDvrTs={currentDvrTs}
            clipRange={clipRange}
            onMarkIn={() => {
              if (!currentDvrTs) return;
              setClipRange((prev) => ({
                start: currentDvrTs,
                stop: prev && prev.stop > currentDvrTs ? prev.stop : Math.min(dayBounds.end, currentDvrTs + 120),
              }));
            }}
            onMarkOut={() => {
              if (!currentDvrTs) return;
              setClipRange((prev) => ({
                start: prev && prev.start < currentDvrTs ? prev.start : Math.max(dayBounds.start, currentDvrTs - 120),
                stop: currentDvrTs,
              }));
            }}
            onClearRange={() => setClipRange(null)}
            onExportRange={(s, e) => void handleDownload(s, e)}
            onSeekTimestamp={seekByTimestamp}
          />
        </div>

        <aside className="pb-sidebar">
          <div className="card cal-card">
            <div className="card-hdr">
              <span className="card-title">
                <Calendar size={14} color="var(--accent)" />
                Giorni disponibili · {IT_MONTHS_SHORT[calMonth.monthIdx]} {calMonth.year}
              </span>
              <div style={{ display: "flex", gap: 4 }}>
                <button type="button" className="sm-btn" onClick={() => stepMonth(-1)} title="Mese precedente">
                  <ChevronLeft size={13} />
                </button>
                <button type="button" className="sm-btn" onClick={() => stepMonth(1)} title="Mese successivo">
                  <ChevronRight size={13} />
                </button>
              </div>
            </div>

            <div className="cal-grid">
              {["L", "M", "M", "G", "V", "S", "D"].map((lbl, idx) => (
                <div key={idx} className="cal-dow">
                  {lbl}
                </div>
              ))}
              {calendarCells.map((cell, idx) =>
                cell === null ? (
                  <div key={`e-${idx}`} className="cal-day empty" />
                ) : (
                  <button
                    key={cell.ymd}
                    type="button"
                    disabled={cell.disabled}
                    className={`cal-day mono ${cell.avail ? "avail" : ""} ${cell.selected ? "selected" : ""}`}
                    onClick={() => handleDateChange(cell.ymd)}
                  >
                    {cell.day}
                  </button>
                )
              )}
            </div>

            <div className="cal-foot">
              <span>
                <span className="dot ok" style={{ marginRight: 5 }} />
                {dateRange?.dates.length
                  ? `${dateRange.dates.length} giorni (${formatShortItDate(dateRange.dates[0])}–${formatShortItDate(
                      dateRange.dates[dateRange.dates.length - 1]
                    )})`
                  : datesLoading
                  ? "Scansione giorni..."
                  : "Nessun archivio"}
              </span>
              <span className="mono" style={{ color: "var(--text-dim)" }}>
                {files.length} seg · {dayTotals.sizeGb} GB
              </span>
            </div>
          </div>

          <div className="card seg-card">
            <div className="card-hdr" style={{ marginBottom: 0 }}>
              <span className="card-title">
                Gestione Segmenti{" "}
                <span className="mono" style={{ color: "var(--muted)", fontWeight: 500 }}>
                  ({displayedFiles.length})
                </span>
              </span>
              <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                {dayTotals.durationLabel} oggi
              </span>
            </div>

            <div className="seg-filters">
              <select
                className="mini-select"
                value={hourFilter}
                onChange={(e) => setHourFilter(e.target.value)}
              >
                <option value="all">Tutte le ore</option>
                {dayTotals.hours.map((h) => (
                  <option key={h} value={h}>
                    Ore {h}:xx
                  </option>
                ))}
              </select>

              <button
                type="button"
                className="mini-select"
                onClick={() => setNewestFirst((v) => !v)}
                style={{ cursor: "pointer" }}
              >
                {newestFirst ? "Recenti ↓" : "Mattina ↑"}
              </button>
            </div>

            {selectedStats.count > 0 && (
              <div className="seg-bulk-bar">
                <span>
                  <strong>{selectedStats.count}</strong>{" "}
                  {selectedStats.count === 1 ? "segmento" : "segmenti"} ({formatMb(selectedStats.bytes)})
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button
                    type="button"
                    className="tl-range-act"
                    style={{ color: "var(--accent)", fontWeight: 600 }}
                    onClick={() => void handleExportSelected()}
                  >
                    <Download size={12} /> Esporta
                  </button>
                  <button
                    type="button"
                    className="tl-range-act"
                    style={{ color: "var(--muted)" }}
                    onClick={() => setSelectedNames(new Set())}
                  >
                    Pulisci
                  </button>
                </div>
              </div>
            )}

            {displayedFiles.length === 0 ? (
              <p style={{ color: "var(--muted)", fontSize: 12.5 }}>
                {loading ? "Caricamento segmenti..." : "Nessuna registrazione trovata per i filtri selezionati."}
              </p>
            ) : (
              <div className="seg-list">
                {displayedFiles.map((f) => {
                  const isActive = activeClip?.fileName === f.fileName;
                  const isChecked = selectedNames.has(f.fileName);
                  const dur = Math.max(1, f.stopTime - f.startTime);
                  const segPct = isActive ? Math.min(100, Math.max(0, (currentOffset / dur) * 100)) : 0;
                  return (
                    <div key={f.fileName} className={`seg-row ${isActive ? "active" : ""}`}>
                      <button
                        type="button"
                        className={`chk ${isChecked ? "checked" : ""}`}
                        onClick={() => toggleSelectFile(f.fileName)}
                        aria-label="Seleziona segmento"
                      >
                        {isChecked && <Check size={11} strokeWidth={3} />}
                      </button>

                      <div className="seg-info">
                        <div className="seg-time-line">
                          <span className="seg-time mono">
                            {formatUtcTime(f.startTime)} → {formatUtcTime(f.stopTime)}
                          </span>
                          <span className="seg-dur mono">{formatDuration(dur)}</span>
                        </div>
                        <div className="seg-meta">
                          <span className="mono">{formatMb(f.size)}</span>
                          <span>·</span>
                          <span>{f.type === 1 ? "Continuo" : `Evento (${f.type})`}</span>
                        </div>
                        {isActive && (
                          <div className="seg-prog">
                            <div style={{ width: `${segPct}%` }} />
                          </div>
                        )}
                      </div>

                      <div className="seg-btns">
                        <button
                          type="button"
                          className="sm-btn play"
                          onClick={() => (isActive ? togglePlayPause() : playAt(f, f.startTime))}
                          title={isActive && !isPaused ? "Pausa" : "Riproduci"}
                        >
                          {isActive && !isPaused ? (
                            <Pause size={12} fill="currentColor" />
                          ) : (
                            <Play size={12} fill="currentColor" />
                          )}
                        </button>
                        <button
                          type="button"
                          className="sm-btn"
                          onClick={() => {
                            const mid = Math.floor((f.startTime + f.stopTime) / 2);
                            const start = Math.max(f.startTime, mid - 60);
                            void handleDownload(start, Math.min(f.stopTime, start + 120));
                          }}
                          title="Esporta clip 2 minuti dal segmento"
                        >
                          <Scissors size={12} />
                        </button>
                        <button
                          type="button"
                          className="sm-btn"
                          onClick={() => void handleDownload(f.startTime, f.stopTime)}
                          title="Scarica segmento MP4"
                        >
                          <Download size={12} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
