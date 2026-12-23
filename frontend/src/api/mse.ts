export const TRANSPARENT_VIDEO_POSTER =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export function getMediaSourceCtor(): typeof MediaSource | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    MediaSource?: typeof MediaSource;
    ManagedMediaSource?: typeof MediaSource;
  };
  return win.MediaSource ?? win.ManagedMediaSource ?? null;
}

// Extracts complete top-level MP4 boxes from buf and returns [readyChunk, remainder].
export function takeCompleteMp4Boxes(buf: Uint8Array): [Uint8Array<ArrayBuffer> | null, Uint8Array<ArrayBuffer>] {
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  let offset = 0;
  while (offset + 8 <= buf.byteLength) {
    const size = view.getUint32(offset, false);
    if (size < 8) {
      return [new Uint8Array(buf), new Uint8Array(0)];
    }
    if (offset + size > buf.byteLength) {
      break;
    }
    offset += size;
  }
  if (offset === 0) {
    return [null, new Uint8Array(buf)];
  }
  return [new Uint8Array(buf.subarray(0, offset)), new Uint8Array(buf.subarray(offset))];
}

function concatBytes(a: Uint8Array, b: Uint8Array): Uint8Array<ArrayBuffer> {
  if (a.byteLength === 0) return new Uint8Array(b);
  if (b.byteLength === 0) return new Uint8Array(a);
  const out = new Uint8Array(a.byteLength + b.byteLength);
  out.set(a, 0);
  out.set(b, a.byteLength);
  return out;
}

function waitForUpdateEnd(sb: SourceBuffer): Promise<void> {
  if (!sb.updating) return Promise.resolve();
  return new Promise((resolve) => {
    const onEnd = () => {
      sb.removeEventListener("updateend", onEnd);
      sb.removeEventListener("error", onEnd);
      resolve();
    };
    sb.addEventListener("updateend", onEnd);
    sb.addEventListener("error", onEnd);
  });
}

async function tryAutoPlay(video: HTMLVideoElement, onAutoMuted?: () => void): Promise<void> {
  try {
    await video.play();
  } catch {
    if (!video.muted) {
      video.muted = true;
      onAutoMuted?.();
      try {
        await video.play();
      } catch {
        // Ignore if user gesture is strictly required
      }
    }
  }
}

export interface MseStreamEndInfo {
  chunksAppended: number;
  bufferedEndSec: number;
}

export interface MseStreamParams {
  video: HTMLVideoElement;
  signal: AbortSignal;
  isLive: boolean;
  fetchResponse: (signal: AbortSignal) => Promise<Response>;
  onUnsupported: () => void;
  onAutoMuted?: () => void;
  onProgress?: () => void;
  onBufferReady?: () => void;
  onStreamEnd?: (info: MseStreamEndInfo) => void;
}

/**
 * Streams a fragmented MP4 response into a MediaSource-backed <video> element.
 * Returns a cleanup callback to release reader and object URL handles.
 */
export async function pumpMseMp4Stream({
  video,
  signal,
  isLive,
  fetchResponse,
  onUnsupported,
  onAutoMuted,
  onProgress,
  onBufferReady,
  onStreamEnd,
}: MseStreamParams): Promise<() => void> {
  let objectUrl: string | null = null;
  let reader: ReadableStreamDefaultReader<Uint8Array> | null = null;

  const cleanup = () => {
    if (reader) {
      void reader.cancel().catch(() => {});
      reader = null;
    }
    video.pause();
    video.srcObject = null;
    if (video.hasAttribute("src")) {
      video.removeAttribute("src");
      video.load();
    }
    if (objectUrl) {
      URL.revokeObjectURL(objectUrl);
      objectUrl = null;
    }
  };

  const MSCtor = getMediaSourceCtor();
  if (!MSCtor) {
    onUnsupported();
    return cleanup;
  }

  const res = await fetchResponse(signal);
  if (res.status === 401) {
    throw new Error("UNAUTHORIZED");
  }
  if (!res.ok || !res.body) {
    let detail = `HTTP ${res.status}`;
    try {
      const text = await res.text();
      if (text) {
        const parsed = JSON.parse(text) as { error?: string };
        detail = parsed.error || text;
      }
    } catch {
      // Keep status text
    }
    throw new Error(detail);
  }

  const headerType = res.headers.get("Content-Type") || "";
  const candidates = [
    headerType,
    'video/mp4; codecs="avc1.42001F"',
    'video/mp4; codecs="avc1.42E01E"',
    'video/mp4; codecs="avc1.640029"',
  ].filter(Boolean);
  const mime = candidates.find((c) => MSCtor.isTypeSupported(c));
  if (!mime) {
    void res.body.cancel().catch(() => {});
    onUnsupported();
    return cleanup;
  }

  const ms = new MSCtor();
  objectUrl = URL.createObjectURL(ms);
  video.src = objectUrl;

  await new Promise<void>((resolve, reject) => {
    const onOpen = () => {
      ms.removeEventListener("sourceopen", onOpen);
      resolve();
    };
    const onAbort = () => reject(new DOMException("Aborted", "AbortError"));
    if (signal.aborted) {
      onAbort();
      return;
    }
    signal.addEventListener("abort", onAbort, { once: true });
    ms.addEventListener("sourceopen", onOpen, { once: true });
  });

  if (signal.aborted || ms.readyState !== "open") {
    return cleanup;
  }

  const sb = ms.addSourceBuffer(mime);
  reader = res.body.getReader();
  const onAbortReader = () => {
    void reader?.cancel().catch(() => {});
  };
  signal.addEventListener("abort", onAbortReader, { once: true });

  let pending: Uint8Array<ArrayBuffer> = new Uint8Array(0);
  let chunksAppended = 0;
  let initialPlayAttempted = false;

  try {
    while (!signal.aborted) {
      // Bound playback read-ahead (both playing & paused) so DVR disk pulls don't starve Live or overflow SourceBuffer.
      const maxForwardSec = video.paused ? 35 : 25;
      while (
        !isLive &&
        !signal.aborted &&
        ms.readyState === "open" &&
        sb.buffered.length > 0 &&
        sb.buffered.end(sb.buffered.length - 1) - video.currentTime > maxForwardSec
      ) {
        await new Promise((r) => window.setTimeout(r, 250));
      }
      if (signal.aborted || ms.readyState !== "open") break;

      const { done, value } = await reader.read();
      if (done) break;
      if (!value || value.byteLength === 0) continue;

      pending = concatBytes(pending, value);
      const [ready, rest] = takeCompleteMp4Boxes(pending);
      pending = rest;
      if (!ready || ready.byteLength === 0) continue;

      if (ms.readyState !== "open") break;
      await waitForUpdateEnd(sb);
      if (signal.aborted || ms.readyState !== "open") break;

      const trimBehindSec = isLive ? 2 : 12;
      const trimThresholdSec = isLive ? 5 : 25;
      if (chunksAppended % 20 === 0 && sb.buffered.length > 0 && !sb.updating) {
        const bufStart = sb.buffered.start(0);
        if (video.currentTime - bufStart > trimThresholdSec) {
          sb.remove(0, video.currentTime - trimBehindSec);
          await waitForUpdateEnd(sb);
        }
      }
      if (signal.aborted || ms.readyState !== "open") break;

      try {
        sb.appendBuffer(ready);
        await waitForUpdateEnd(sb);
      } catch (appendErr) {
        if (
          appendErr instanceof DOMException &&
          appendErr.name === "QuotaExceededError" &&
          sb.buffered.length > 0 &&
          video.currentTime - sb.buffered.start(0) > 2
        ) {
          await waitForUpdateEnd(sb);
          sb.remove(0, Math.max(sb.buffered.start(0), video.currentTime - 2));
          await waitForUpdateEnd(sb);
          if (signal.aborted || ms.readyState !== "open") break;
          sb.appendBuffer(ready);
          await waitForUpdateEnd(sb);
        } else {
          throw appendErr;
        }
      }

      chunksAppended++;
      onBufferReady?.();
      onProgress?.();

      if (isLive) {
        if (video.paused && sb.buffered.length > 0) {
          void tryAutoPlay(video, onAutoMuted);
        }
        if (sb.buffered.length > 0) {
          const bufEnd = sb.buffered.end(sb.buffered.length - 1);
          const bufStart = sb.buffered.start(0);
          if (bufEnd - video.currentTime > 1.2) {
            video.currentTime = Math.max(bufStart, bufEnd - 0.15);
          }
        }
      } else if (!initialPlayAttempted && sb.buffered.length > 0) {
        initialPlayAttempted = true;
        void tryAutoPlay(video, onAutoMuted);
      }
    }
  } finally {
    signal.removeEventListener("abort", onAbortReader);
  }

  if (!signal.aborted && ms.readyState === "open") {
    await waitForUpdateEnd(sb);
    const bufferedEndSec = sb.buffered.length > 0 ? sb.buffered.end(sb.buffered.length - 1) : 0;
    if (ms.readyState === "open") {
      try {
        ms.endOfStream();
      } catch {
        // Ignore endOfStream race during teardown
      }
    }
    if (chunksAppended === 0) {
      throw new Error("Nessun fotogramma ricevuto dallo stream playback");
    }
    onStreamEnd?.({ chunksAppended, bufferedEndSec });
  }

  return cleanup;
}
