import { PointerEvent, useCallback, useEffect, useRef, useState, WheelEvent } from "react";

export const MIN_ZOOM = 1;
export const MAX_ZOOM = 4;
const ZOOM_STEP = 0.5;

export interface PanOffset {
  x: number;
  y: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function clampPanToViewport(
  viewport: HTMLElement | null,
  zoom: number,
  pan: PanOffset
): PanOffset {
  if (zoom <= 1 || !viewport) return { x: 0, y: 0 };
  const w = viewport.clientWidth;
  const h = viewport.clientHeight;
  const maxX = Math.max(0, (w * (zoom - 1)) / 2);
  const maxY = Math.max(0, (h * (zoom - 1)) / 2);
  return {
    x: clamp(pan.x, -maxX, maxX),
    y: clamp(pan.y, -maxY, maxY),
  };
}

function touchDist(a: Touch, b: Touch): number {
  return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
}

/**
 * Provides GPU-composited zoom (1x..4x) and bounded drag/pinch pan for a video container.
 */
export function useVideoZoom(resetKey?: string | number) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [zoom, setZoomState] = useState<number>(MIN_ZOOM);
  const [pan, setPan] = useState<PanOffset>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState<boolean>(false);

  const zoomRef = useRef<number>(MIN_ZOOM);
  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    origPanX: number;
    origPanY: number;
    moved: boolean;
  }>({ active: false, pointerId: -1, startX: 0, startY: 0, origPanX: 0, origPanY: 0, moved: false });
  const pinchRef = useRef<{
    active: boolean;
    startDist: number;
    startZoom: number;
  }>({ active: false, startDist: 0, startZoom: MIN_ZOOM });
  const suppressClickRef = useRef<boolean>(false);

  const setZoomClamped = useCallback((nextZoom: number) => {
    const rounded = Math.round(clamp(nextZoom, MIN_ZOOM, MAX_ZOOM) * 100) / 100;
    zoomRef.current = rounded;
    setZoomState(rounded);
    setPan((prev) => clampPanToViewport(viewportRef.current, rounded, prev));
  }, []);

  const resetZoom = useCallback(() => {
    zoomRef.current = MIN_ZOOM;
    setZoomState(MIN_ZOOM);
    setPan({ x: 0, y: 0 });
    setDragging(false);
    dragRef.current.active = false;
    pinchRef.current.active = false;
  }, []);

  useEffect(() => {
    resetZoom();
  }, [resetKey, resetZoom]);

  // Re-clamp pan cleanly when entering/exiting fullscreen or resizing viewport.
  useEffect(() => {
    const el = viewportRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => {
      setPan((curP) => clampPanToViewport(el, zoomRef.current, curP));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Native non-passive TouchEvent listeners so 2-finger pinch works smoothly on mobile WebViews
  // without breaking 1-finger vertical page scrolling when zoom === 1.
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        const dist = touchDist(e.touches[0], e.touches[1]);
        if (dist > 0) {
          pinchRef.current = {
            active: true,
            startDist: dist,
            startZoom: zoomRef.current,
          };
          dragRef.current.active = false;
          setDragging(false);
          suppressClickRef.current = true;
        }
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length >= 2) {
        e.preventDefault();
        const dist = touchDist(e.touches[0], e.touches[1]);
        if (!pinchRef.current.active) {
          if (dist > 0) {
            pinchRef.current = {
              active: true,
              startDist: dist,
              startZoom: zoomRef.current,
            };
          }
          return;
        }
        if (pinchRef.current.startDist > 0) {
          setZoomClamped(pinchRef.current.startZoom * (dist / pinchRef.current.startDist));
        }
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length < 2 && pinchRef.current.active) {
        pinchRef.current.active = false;
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 80);
      }
    };

    el.addEventListener("touchstart", onTouchStart, { passive: false });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd);
    el.addEventListener("touchcancel", onTouchEnd);
    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [setZoomClamped]);

  const zoomIn = useCallback(() => {
    setZoomClamped(zoomRef.current + ZOOM_STEP);
  }, [setZoomClamped]);

  const zoomOut = useCallback(() => {
    setZoomClamped(zoomRef.current - ZOOM_STEP);
  }, [setZoomClamped]);

  const onWheel = useCallback(
    (e: WheelEvent<HTMLElement>) => {
      const inFullscreen = typeof document !== "undefined" && document.fullscreenElement !== null;
      // Only intercept wheel when zoomed, ctrl-pinching, or fullscreen so normal page scroll works.
      if (zoomRef.current <= MIN_ZOOM && !e.ctrlKey && !inFullscreen) return;
      e.preventDefault();
      e.stopPropagation();
      const delta = e.deltaY < 0 ? 0.25 : -0.25;
      setZoomClamped(zoomRef.current + delta);
    },
    [setZoomClamped]
  );

  const onPointerDown = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      if (pinchRef.current.active) return;
      if (e.button !== 0 && e.pointerType === "mouse") return;
      if (zoomRef.current > MIN_ZOOM) {
        e.currentTarget.setPointerCapture?.(e.pointerId);
        dragRef.current = {
          active: true,
          pointerId: e.pointerId,
          startX: e.clientX,
          startY: e.clientY,
          origPanX: pan.x,
          origPanY: pan.y,
          moved: false,
        };
        setDragging(true);
      }
    },
    [pan]
  );

  const onPointerMove = useCallback((e: PointerEvent<HTMLElement>) => {
    if (pinchRef.current.active) return;
    if (dragRef.current.active && dragRef.current.pointerId === e.pointerId && zoomRef.current > MIN_ZOOM) {
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        dragRef.current.moved = true;
        suppressClickRef.current = true;
      }
      const nextPan = clampPanToViewport(viewportRef.current, zoomRef.current, {
        x: dragRef.current.origPanX + dx,
        y: dragRef.current.origPanY + dy,
      });
      setPan(nextPan);
    }
  }, []);

  const endPointer = useCallback((e: PointerEvent<HTMLElement>) => {
    if (dragRef.current.active && dragRef.current.pointerId === e.pointerId) {
      dragRef.current.active = false;
      setDragging(false);
    }
    if (suppressClickRef.current) {
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 60);
    }
  }, []);

  const consumeDragClick = useCallback(() => {
    if (!suppressClickRef.current) return false;
    suppressClickRef.current = false;
    return true;
  }, []);

  const videoStyle =
    zoom > MIN_ZOOM
      ? {
          transform: `translate3d(${pan.x.toFixed(1)}px, ${pan.y.toFixed(1)}px, 0) scale(${zoom})`,
          transformOrigin: "center center",
        }
      : undefined;

  return {
    viewportRef,
    zoom,
    isZoomed: zoom > MIN_ZOOM,
    dragging,
    videoStyle,
    zoomIn,
    zoomOut,
    resetZoom,
    consumeDragClick,
    bindViewport: {
      onWheel,
      onPointerDown,
      onPointerMove,
      onPointerUp: endPointer,
      onPointerCancel: endPointer,
    },
  };
}
