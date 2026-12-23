import { ZoomIn, ZoomOut } from "lucide-react";
import { MAX_ZOOM, MIN_ZOOM } from "../hooks/useVideoZoom";

interface Props {
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  compact?: boolean;
}

export function ZoomControls({ zoom, onZoomIn, onZoomOut, onReset, compact = false }: Props) {
  const isZoomed = zoom > MIN_ZOOM;
  return (
    <div
      className={`zoom-ctrl ${compact ? "compact" : ""}`}
      onClick={(e) => e.stopPropagation()}
      onDoubleClick={(e) => e.stopPropagation()}
    >
      {isZoomed && (
        <>
          <button
            type="button"
            className="zoom-btn"
            onClick={onZoomOut}
            disabled={zoom <= MIN_ZOOM}
            title="Riduci zoom"
            aria-label="Riduci zoom"
          >
            <ZoomOut size={compact ? 12 : 13} />
          </button>
          <button
            type="button"
            className="zoom-val mono"
            onClick={onReset}
            title="Ripristina zoom 1×"
          >
            {zoom.toFixed(1).replace(/\.0$/, "")}×
          </button>
        </>
      )}
      <button
        type="button"
        className="zoom-btn"
        onClick={onZoomIn}
        disabled={zoom >= MAX_ZOOM}
        title="Ingrandisci (zoom)"
        aria-label="Ingrandisci"
      >
        <ZoomIn size={compact ? 12 : 13} />
      </button>
    </div>
  );
}
