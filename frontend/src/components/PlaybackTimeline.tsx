import { memo, PointerEvent, useEffect, useMemo, useRef, useState } from "react";
import { Crosshair, Download, Scissors, X, ZoomIn, ZoomOut } from "lucide-react";
import { formatUtcTime, RecordingFile } from "../api/client";

export interface ClipSelectionRange {
  start: number;
  stop: number;
}

interface Props {
  date: string;
  files: RecordingFile[];
  activeClip: RecordingFile | null;
  currentDvrTs: number;
  clipRange?: ClipSelectionRange | null;
  onMarkIn?: () => void;
  onMarkOut?: () => void;
  onClearRange?: () => void;
  onExportRange?: (start: number, stop: number) => void;
  onSeekTimestamp: (ts: number) => void;
}

const ZOOM_PRESETS = [
  { label: "24h", span: 86400 },
  { label: "6h", span: 21600 },
  { label: "2h", span: 7200 },
  { label: "30m", span: 1800 },
  { label: "10m", span: 600 },
];

function formatHHMM(epochSec: number): string {
  return new Date(epochSec * 1000).toLocaleTimeString("it-IT", {
    timeZone: "UTC",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export const PlaybackTimeline = memo(function PlaybackTimeline({
  date,
  files,
  activeClip,
  currentDvrTs,
  clipRange,
  onMarkIn,
  onMarkOut,
  onClearRange,
  onExportRange,
  onSeekTimestamp,
}: Props) {
  const dayBounds = useMemo(() => {
    const [y, m, d] = date.split("-").map(Number);
    const start = Date.UTC(y, m - 1, d, 0, 0, 0) / 1000;
    return { start, end: start + 86400 };
  }, [date]);

  const [viewSpan, setViewSpan] = useState<number>(86400);
  const [viewStart, setViewStart] = useState<number>(dayBounds.start);
  const [hoverTs, setHoverTs] = useState<number | null>(null);
  const [hoverPct, setHoverPct] = useState<number>(0);
  const [trackWidth, setTrackWidth] = useState<number>(800);

  useEffect(() => {
    setViewStart(dayBounds.start);
  }, [dayBounds.start]);

  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 0) {
          setTrackWidth(entry.contentRect.width);
        }
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    origViewStart: number;
    moved: boolean;
  }>({ active: false, startX: 0, origViewStart: 0, moved: false });

  const clampedStart = clamp(viewStart, dayBounds.start, dayBounds.end - viewSpan);
  const viewEnd = clampedStart + viewSpan;

  const setZoomCentered = (newSpan: number, centerTs?: number) => {
    const bounded = clamp(newSpan, 300, 86400);
    const anchor =
      centerTs ??
      (currentDvrTs >= dayBounds.start && currentDvrTs <= dayBounds.end
        ? currentDvrTs
        : clampedStart + viewSpan / 2);
    const nextStart = clamp(anchor - bounded / 2, dayBounds.start, dayBounds.end - bounded);
    setViewSpan(bounded);
    setViewStart(nextStart);
  };

  const centerOnPlayhead = () => {
    if (currentDvrTs >= dayBounds.start && currentDvrTs <= dayBounds.end) {
      setViewStart(clamp(currentDvrTs - viewSpan / 2, dayBounds.start, dayBounds.end - viewSpan));
    }
  };

  const ticks = useMemo(() => {
    const isNarrow = trackWidth < 520;
    let step = isNarrow ? 14400 : 7200;
    if (viewSpan <= 600) step = isNarrow ? 120 : 60;
    else if (viewSpan <= 1800) step = isNarrow ? 600 : 300;
    else if (viewSpan <= 7200) step = isNarrow ? 1800 : 900;
    else if (viewSpan <= 21600) step = isNarrow ? 3600 : 1800;

    const first = Math.ceil(clampedStart / step) * step;
    const out: { ts: number; pct: number; label: string }[] = [];
    for (let t = first; t <= viewEnd; t += step) {
      const pct = ((t - clampedStart) / viewSpan) * 100;
      if (pct >= 0 && pct <= 96) {
        out.push({
          ts: t,
          pct,
          label: viewSpan <= 1800 ? formatUtcTime(t) : formatHHMM(t),
        });
      }
    }
    return out;
  }, [clampedStart, viewEnd, viewSpan, trackWidth]);

  const computeHover = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return null;
    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    const ts = Math.floor(clampedStart + ratio * viewSpan);
    return { ts, pct: ratio * 100, width: rect.width };
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest(".tl-range-pill")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      origViewStart: clampedStart,
      moved: false,
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const h = computeHover(e.clientX);
    if (h) {
      setHoverTs(h.ts);
      setHoverPct(h.pct);
    }
    if (!dragRef.current.active || !trackRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 4) {
      dragRef.current.moved = true;
    }
    if (dragRef.current.moved && viewSpan < 86400) {
      const width = trackRef.current.getBoundingClientRect().width || 1;
      const dt = (-dx / width) * viewSpan;
      setViewStart(clamp(dragRef.current.origViewStart + dt, dayBounds.start, dayBounds.end - viewSpan));
    }
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const wasMoved = dragRef.current.moved;
    dragRef.current.active = false;
    if (!wasMoved) {
      const h = computeHover(e.clientX);
      if (h) onSeekTimestamp(h.ts);
    }
  };

  const hasHoverRec = useMemo(() => {
    if (hoverTs === null) return false;
    return files.some((f) => hoverTs >= f.startTime && hoverTs <= f.stopTime);
  }, [files, hoverTs]);

  const hasMotionEvents = useMemo(() => files.some((f) => f.type !== 1), [files]);

  const cursorPct =
    currentDvrTs >= clampedStart && currentDvrTs <= viewEnd
      ? ((currentDvrTs - clampedStart) / viewSpan) * 100
      : null;

  const rangeOverlay = useMemo(() => {
    if (!clipRange || clipRange.stop <= clipRange.start) return null;
    if (clipRange.stop < clampedStart || clipRange.start > viewEnd) return null;
    const left = Math.max(0, ((clipRange.start - clampedStart) / viewSpan) * 100);
    const right = Math.min(100, ((clipRange.stop - clampedStart) / viewSpan) * 100);
    const width = Math.max(0.5, right - left);
    return {
      left,
      width,
      center: clamp(left + width / 2, 14, 86),
    };
  }, [clipRange, clampedStart, viewEnd, viewSpan]);

  return (
    <div className="card timeline-card">
      <div className="tl-head">
        <div className="tl-head-left">
          <span style={{ fontSize: 12, fontWeight: 600 }}>Timeline 24h</span>
          <div className="seg-group mono" style={{ padding: 2 }}>
            {ZOOM_PRESETS.map((z) => (
              <button
                key={z.label}
                type="button"
                className={`seg-item ${viewSpan === z.span ? "active" : ""}`}
                style={{ padding: "3px 8px", fontSize: 11 }}
                onClick={() => setZoomCentered(z.span)}
              >
                {z.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn icon-only"
            style={{ padding: "4px 7px" }}
            onClick={() => setZoomCentered(Math.round(viewSpan / 2))}
            title="Avvicina (Zoom in)"
          >
            <ZoomIn size={13} />
          </button>
          <button
            type="button"
            className="btn icon-only"
            style={{ padding: "4px 7px" }}
            onClick={() => setZoomCentered(Math.round(viewSpan * 2))}
            title="Allontana (Zoom out)"
          >
            <ZoomOut size={13} />
          </button>

          {viewSpan < 86400 && (
            <button
              type="button"
              className="btn"
              style={{ padding: "4px 9px", fontSize: 11 }}
              onClick={centerOnPlayhead}
              title="Centra sul cursore corrente"
            >
              <Crosshair size={13} /> Playhead
            </button>
          )}

          {onMarkIn && onMarkOut && currentDvrTs > 0 && (
            <div className="seg-group mono" style={{ padding: 2 }}>
              <button
                type="button"
                className="seg-item"
                style={{ padding: "3px 7px", fontSize: 11 }}
                onClick={onMarkIn}
                title="Imposta inizio selezione clip al playhead"
              >
                <Scissors size={11} /> IN
              </button>
              <button
                type="button"
                className="seg-item"
                style={{ padding: "3px 7px", fontSize: 11 }}
                onClick={onMarkOut}
                title="Imposta fine selezione clip al playhead"
              >
                OUT
              </button>
            </div>
          )}
        </div>

        <div className="tl-head-right">
          <div className="legend">
            <span className="leg-item">
              <span className="swatch" style={{ background: "var(--tl-seg-border)" }} />
              Continuo
            </span>
            {hasMotionEvents && (
              <span className="leg-item">
                <span className="swatch" style={{ background: "var(--warn)" }} />
                Evento
              </span>
            )}
            <span className="leg-item">
              <span className="swatch" style={{ background: "var(--accent)" }} />
              Attivo
            </span>
            {clipRange && (
              <span className="leg-item">
                <span className="swatch" style={{ background: "var(--ok)" }} />
                Selezione clip
              </span>
            )}
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="tl-track"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragRef.current.active = false;
        }}
        onPointerLeave={() => {
          if (!dragRef.current.active) setHoverTs(null);
        }}
      >
        <div className="tl-segs">
          {files.map((f) => {
            if (f.stopTime < clampedStart || f.startTime > viewEnd) return null;
            const left = Math.max(0, ((f.startTime - clampedStart) / viewSpan) * 100);
            const right = Math.min(100, ((f.stopTime - clampedStart) / viewSpan) * 100);
            const width = Math.max(0.35, right - left);
            const isCurrent = activeClip?.fileName === f.fileName;
            return (
              <div
                key={f.fileName}
                className={`tl-seg ${isCurrent ? "active" : ""}`}
                style={{ left: `${left}%`, width: `${width}%` }}
              >
                {f.type !== 1 && <div className="tl-motion" style={{ left: 0, width: "100%" }} />}
              </div>
            );
          })}
        </div>

        {rangeOverlay && clipRange && (
          <>
            <div
              className="tl-range"
              style={{ left: `${rangeOverlay.left}%`, width: `${rangeOverlay.width}%` }}
            />
            <div className="tl-range-pill mono" style={{ left: `${rangeOverlay.center}%` }}>
              <span>
                IN {formatHHMM(clipRange.start)} – OUT {formatHHMM(clipRange.stop)}
              </span>
              {onExportRange && (
                <button
                  type="button"
                  className="tl-range-act"
                  onClick={() => onExportRange(clipRange.start, Math.min(clipRange.stop, clipRange.start + 1800))}
                  title="Esporta selezione (max 30 min)"
                >
                  <Download size={10} /> Esporta
                </button>
              )}
              {onClearRange && (
                <button
                  type="button"
                  className="tl-range-act"
                  onClick={onClearRange}
                  title="Annulla selezione"
                >
                  <X size={10} />
                </button>
              )}
            </div>
          </>
        )}

        {hoverTs !== null && (
          <>
            <div className="tl-hover" style={{ left: `${hoverPct}%` }} />
            <div
              className={`tl-tooltip mono ${hasHoverRec ? "has-rec" : ""}`}
              style={{ left: `${clamp(hoverPct, 9, 91)}%` }}
            >
              {formatUtcTime(hoverTs)}
              {hasHoverRec ? " · Reg. attiva" : ""}
            </div>
          </>
        )}

        {cursorPct !== null && <div className="tl-cursor" style={{ left: `${cursorPct}%` }} />}

        <div className="tl-ticks">
          {ticks.map((tk) => (
            <div key={tk.ts} className="tl-tick mono" style={{ left: `${tk.pct}%` }}>
              {tk.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});
