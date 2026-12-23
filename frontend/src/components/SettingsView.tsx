import { useEffect, useMemo, useState } from "react";
import {
  CalendarClock,
  Camera,
  Check,
  Clock,
  Cpu,
  Globe,
  HardDrive,
  History,
  Network,
  RefreshCw,
  RotateCcw,
  Save,
  Sun,
  Video,
} from "lucide-react";
import { api, DSTSettings, SettingsSnapshot, SettingsUpdatePayload, SystemStatus } from "../api/client";

interface Props {
  status: SystemStatus | null;
  initialSettings?: SettingsSnapshot | null;
  onSettingsLoaded?: (snap: SettingsSnapshot) => void;
  onOpenLive?: (channel: number) => void;
  onOpenPlayback?: (channel: number) => void;
}

const MONTHS_IT = [
  "Gennaio",
  "Febbraio",
  "Marzo",
  "Aprile",
  "Maggio",
  "Giugno",
  "Luglio",
  "Agosto",
  "Settembre",
  "Ottobre",
  "Novembre",
  "Dicembre",
];

const WEEK_INDEX_IT = [
  { value: 1, label: "1ª settimana" },
  { value: 2, label: "2ª settimana" },
  { value: 3, label: "3ª settimana" },
  { value: 4, label: "4ª settimana" },
  { value: 5, label: "Ultima settimana" },
];

const WEEK_DAYS_IT = [
  { value: 0, label: "Domenica" },
  { value: 1, label: "Lunedì" },
  { value: 2, label: "Martedì" },
  { value: 3, label: "Mercoledì" },
  { value: 4, label: "Giovedì" },
  { value: 5, label: "Venerdì" },
  { value: 6, label: "Sabato" },
];

const NTP_PRESETS = ["ntp1.inrim.it", "pool.ntp.org", "time.google.com", "time.cloudflare.com"];

const EU_DST_PRESET: DSTSettings = {
  enable: true,
  adjustMinutes: 60,
  beginMonth: 3,
  beginWeekIndex: 5,
  beginWeekDay: 0,
  beginHour: 2,
  beginMinute: 0,
  beginSecond: 0,
  endMonth: 10,
  endWeekIndex: 5,
  endWeekDay: 0,
  endHour: 3,
  endMinute: 0,
  endSecond: 0,
};

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function formatDateInput(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function formatTimeInput(d: Date): string {
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
}

function formatLocalWallClock(d: Date): string {
  return `${formatDateInput(d)} ${formatTimeInput(d)}`;
}

function parseDvrWallClock(raw?: string): Date | null {
  if (!raw) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?$/.exec(raw.trim());
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]) - 1;
  const day = Number(m[3]);
  const hour = Number(m[4]);
  const minute = Number(m[5]);
  const second = Number(m[6] ?? "0");
  const d = new Date(year, month, day, hour, minute, second);
  if (Number.isNaN(d.getTime())) return null;
  return d;
}

function splitDvrDateTime(raw?: string): { date: string; time: string } {
  const m = /^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2}:\d{2})/.exec((raw ?? "").trim());
  if (m) {
    return { date: m[1], time: m[2] };
  }
  const now = new Date();
  return { date: formatDateInput(now), time: formatTimeInput(now) };
}

function formatDriftLabel(diffSec: number): string {
  const abs = Math.abs(Math.round(diffSec));
  if (abs <= 3) return "Sincronizzato";
  const sign = diffSec >= 0 ? "+" : "-";
  const h = Math.floor(abs / 3600);
  const m = Math.floor((abs % 3600) / 60);
  const s = abs % 60;
  if (h > 0) return `Scostamento ${sign}${h}h ${m}m`;
  if (m > 0) return `Scostamento ${sign}${m}m ${s}s`;
  return `Scostamento ${sign}${s}s`;
}

function formatStandard(std?: string): string {
  if (std === "2") return "PAL";
  if (std === "1") return "NTSC";
  return std || "-";
}

function normalizeTimeValue(t: string): string {
  const parts = t.trim().split(":");
  if (parts.length === 2) return `${parts[0].padStart(2, "0")}:${parts[1].padStart(2, "0")}:00`;
  if (parts.length === 3) {
    return `${parts[0].padStart(2, "0")}:${parts[1].padStart(2, "0")}:${parts[2].padStart(2, "0")}`;
  }
  return t.trim();
}

function isValidTime24(t: string): boolean {
  return /^([01]?\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(t.trim());
}

function normalizeDst(dst: DSTSettings): DSTSettings {
  return {
    ...dst,
    adjustMinutes: dst.adjustMinutes || 60,
    beginMonth: dst.beginMonth || 3,
    beginWeekIndex: dst.beginWeekIndex || 5,
    endMonth: dst.endMonth || 10,
    endWeekIndex: dst.endWeekIndex || 5,
  };
}

function dstEqual(a: DSTSettings, b: DSTSettings): boolean {
  return (
    a.enable === b.enable &&
    a.adjustMinutes === b.adjustMinutes &&
    a.beginMonth === b.beginMonth &&
    a.beginWeekIndex === b.beginWeekIndex &&
    a.beginWeekDay === b.beginWeekDay &&
    a.beginHour === b.beginHour &&
    a.beginMinute === b.beginMinute &&
    a.endMonth === b.endMonth &&
    a.endWeekIndex === b.endWeekIndex &&
    a.endWeekDay === b.endWeekDay &&
    a.endHour === b.endHour &&
    a.endMinute === b.endMinute
  );
}

export function SettingsView({
  status,
  initialSettings = null,
  onSettingsLoaded,
  onOpenLive,
  onOpenPlayback,
}: Props) {
  const [settings, setSettings] = useState<SettingsSnapshot | null>(initialSettings);
  const [loading, setLoading] = useState(!initialSettings);
  const [savingSection, setSavingSection] = useState<"" | "sync" | "timeNtpDst" | "device" | "disk">("");
  const [err, setErr] = useState("");
  const [okMsg, setOkMsg] = useState("");
  const [thumbs, setThumbs] = useState<Record<number, string>>({});

  // Live clock reference so drift & browser clock update every second
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [snapshotFetchedAtMs, setSnapshotFetchedAtMs] = useState(() => Date.now());

  // Time / NTP / DST editable form state
  const [dateInput, setDateInput] = useState("");
  const [timeInput, setTimeInput] = useState("");
  const [timeEdited, setTimeEdited] = useState(false);

  const [ntpEnable, setNtpEnable] = useState(false);
  const [ntpServer, setNtpServer] = useState("ntp1.inrim.it");
  const [ntpInterval, setNtpInterval] = useState(86400);
  const [tzHour, setTzHour] = useState(1);
  const [tzMinute, setTzMinute] = useState(0);

  const [dstForm, setDstForm] = useState<DSTSettings>(EU_DST_PRESET);

  // Device & Disk editable form state
  const [dvrName, setDvrName] = useState("");
  const [dvrId, setDvrId] = useState("");
  const [videoStandard, setVideoStandard] = useState("2");
  const [diskOverwrite, setDiskOverwrite] = useState(true);

  const syncFormsFromSnapshot = (snap: SettingsSnapshot) => {
    const dt = splitDvrDateTime(snap.device.dvrTime);
    setDateInput(dt.date);
    setTimeInput(dt.time);
    setTimeEdited(false);

    setNtpEnable(snap.ntp.enable);
    setNtpServer(snap.ntp.server || "");
    setNtpInterval(snap.ntp.interval || 86400);
    setTzHour(snap.ntp.tzHour);
    setTzMinute(snap.ntp.tzMinute);

    setDstForm(normalizeDst(snap.dst));

    setDvrName(snap.device.dvrName || "");
    setDvrId(snap.device.dvrId || "");
    setVideoStandard(snap.device.videoStandard || "2");
    setDiskOverwrite(snap.device.diskOverwrite);
  };

  const applySnapshot = (snap: SettingsSnapshot) => {
    setSettings(snap);
    setSnapshotFetchedAtMs(Date.now());
    syncFormsFromSnapshot(snap);
    onSettingsLoaded?.(snap);
  };

  const load = async () => {
    setLoading(true);
    setErr("");
    try {
      const snap = await api.settings();
      applySnapshot(snap);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Errore lettura impostazioni");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialSettings) {
      syncFormsFromSnapshot(initialSettings);
    }
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const channels = settings?.channels ?? [];
    if (channels.length === 0) return;
    const abort = new AbortController();
    void Promise.all(
      channels.map(async (c) => {
        try {
          const url = await api.resolveLiveSnapshotUrl(c.userChannel, abort.signal);
          if (!abort.signal.aborted) {
            setThumbs((prev) => ({ ...prev, [c.userChannel]: url }));
          }
        } catch {
          // Ignore snapshot preview errors cleanly
        }
      })
    );
    return () => abort.abort();
  }, [settings?.channels]);

  const runningDvrDate = useMemo(() => {
    const raw = settings?.device.dvrTime || status?.dvrTime;
    const base = parseDvrWallClock(raw);
    if (!base) return null;
    const elapsed = Math.max(0, nowMs - snapshotFetchedAtMs);
    return new Date(base.getTime() + elapsed);
  }, [settings?.device.dvrTime, status?.dvrTime, nowMs, snapshotFetchedAtMs]);

  const browserDate = useMemo(() => new Date(nowMs), [nowMs]);

  const driftSec = useMemo(() => {
    if (!runningDvrDate) return null;
    return (runningDvrDate.getTime() - browserDate.getTime()) / 1000;
  }, [runningDvrDate, browserDate]);

  const ntpDirty = useMemo(() => {
    if (!settings) return false;
    return (
      ntpEnable !== settings.ntp.enable ||
      ntpServer.trim() !== (settings.ntp.server || "") ||
      ntpInterval !== (settings.ntp.interval || 86400) ||
      tzHour !== settings.ntp.tzHour ||
      tzMinute !== settings.ntp.tzMinute
    );
  }, [settings, ntpEnable, ntpServer, ntpInterval, tzHour, tzMinute]);

  const dstDirty = useMemo(() => {
    if (!settings) return false;
    return !dstEqual(dstForm, normalizeDst(settings.dst));
  }, [settings, dstForm]);

  const timeSectionDirty = timeEdited || ntpDirty || dstDirty;

  const deviceDirty = useMemo(() => {
    if (!settings) return false;
    return (
      dvrName.trim() !== (settings.device.dvrName || "") ||
      dvrId.trim() !== (settings.device.dvrId || "") ||
      videoStandard !== (settings.device.videoStandard || "2")
    );
  }, [settings, dvrName, dvrId, videoStandard]);

  const diskDirty = useMemo(() => {
    if (!settings) return false;
    return diskOverwrite !== settings.device.diskOverwrite;
  }, [settings, diskOverwrite]);

  const anyDirty = timeSectionDirty || deviceDirty || diskDirty;

  const savePayload = async (
    section: "sync" | "timeNtpDst" | "device" | "disk",
    payload: SettingsUpdatePayload,
    successText: string
  ) => {
    setSavingSection(section);
    setErr("");
    setOkMsg("");
    try {
      const updated = await api.updateSettings(payload);
      applySnapshot(updated);
      setOkMsg(successText);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Errore salvataggio impostazioni");
    } finally {
      setSavingSection("");
    }
  };

  const handleSyncNow = () => {
    const nowStr = formatLocalWallClock(new Date());
    void savePayload("sync", { device: { dvrTime: nowStr } }, `Ora DVR sincronizzata a ${nowStr}`);
  };

  const handleFillBrowserTime = () => {
    const now = new Date();
    setDateInput(formatDateInput(now));
    setTimeInput(formatTimeInput(now));
    setTimeEdited(true);
  };

  const handleSaveTimeNtpDst = () => {
    if (!settings) return;
    const payload: SettingsUpdatePayload = {};
    if (timeEdited) {
      if (!dateInput || !isValidTime24(timeInput)) {
        setErr("Inserisci una data e un orario 24h validi (HH:MM:SS)");
        return;
      }
      payload.device = {
        dvrTime: `${dateInput} ${normalizeTimeValue(timeInput)}`,
      };
    }
    if (ntpDirty) {
      payload.ntp = {
        enable: ntpEnable,
        server: ntpServer.trim(),
        interval: Number(ntpInterval),
        tzHour: Number(tzHour),
        tzMinute: Number(tzMinute),
      };
    }
    if (dstDirty) {
      payload.dst = { ...dstForm };
    }
    if (!payload.device && !payload.ntp && !payload.dst) {
      return;
    }
    void savePayload("timeNtpDst", payload, "Impostazioni orario, NTP e ora legale salvate sul DVR");
  };

  const handleApplyManualTimeOnly = () => {
    if (!dateInput || !isValidTime24(timeInput)) {
      setErr("Inserisci una data e un orario 24h validi (HH:MM:SS)");
      return;
    }
    const target = `${dateInput} ${normalizeTimeValue(timeInput)}`;
    void savePayload("timeNtpDst", { device: { dvrTime: target } }, `Ora DVR impostata a ${target}`);
  };

  const handleSaveDevice = () => {
    if (!settings) return;
    void savePayload(
      "device",
      {
        device: {
          dvrName: dvrName.trim(),
          dvrId: dvrId.trim(),
          videoStandard,
        },
      },
      "Parametri dispositivo salvati sul DVR"
    );
  };

  const handleSaveDisk = () => {
    if (!settings) return;
    void savePayload(
      "disk",
      {
        device: {
          diskOverwrite,
        },
      },
      `Sovrascrittura disco ${diskOverwrite ? "attivata" : "disattivata"}`
    );
  };

  const totalGb = status?.diskTotalMb ? status.diskTotalMb / 1024 : 0;
  const freeGb = status?.diskFreeMb ? status.diskFreeMb / 1024 : 0;
  const usedGb = Math.max(0, totalGb - freeGb);
  const usedPct = totalGb > 0 ? Math.min(100, Math.max(0, (usedGb / totalGb) * 100)) : 0;

  const chCount = settings?.channels.length ?? status?.channels.length ?? 0;
  const recordMap = new Map<number, number>();
  for (const c of status?.channels ?? []) {
    recordMap.set(c.userChannel, c.recordMask);
  }

  const busy = loading || savingSection !== "";

  return (
    <div className="settings-view">
      <div className="set-head">
        <div className="set-title-wrap">
          <div className="set-title-row">
            <h1 className="set-title">Configurazione &amp; Diagnostica DVR</h1>
            <span className={anyDirty ? "pill-warn" : "pill-ok"}>
              <span className={`dot ${anyDirty ? "warn" : "ok"}`} />
              {anyDirty ? "Modifiche non salvate" : "Modifica Ora, NTP, DST & Dispositivo"}
            </span>
          </div>
          <p className="set-sub">
            Gestione orologio DVR, sincronizzazione NTP, ora legale (DST), archiviazione disco e diagnostica canali
          </p>
        </div>

        <button type="button" className="btn" onClick={() => void load()} disabled={busy}>
          <RefreshCw size={13} /> Aggiorna stato
        </button>
      </div>

      {err && <div className="card alert-err">{err}</div>}
      {okMsg && (
        <div className="card alert-ok">
          <Check size={14} />
          <span>{okMsg}</span>
        </div>
      )}

      {/* Primary Time / NTP / DST Editor */}
      <section className="card time-hero-card">
        <div className="info-hdr time-hero-hdr">
          <span className="info-title">
            <span className="info-ico">
              <CalendarClock size={15} />
            </span>
            Orologio DVR, NTP &amp; Ora Legale (DST)
          </span>

          <div className="time-hero-actions">
            {driftSec !== null && (
              <span className={Math.abs(driftSec) <= 3 ? "pill-ok" : "pill-warn"}>
                <span className={`dot ${Math.abs(driftSec) <= 3 ? "ok" : "warn"}`} />
                {formatDriftLabel(driftSec)}
              </span>
            )}
            <button
              type="button"
              className="btn solid"
              onClick={handleSyncNow}
              disabled={busy || !settings}
              title="Imposta subito l'orologio del DVR uguale all'orario corrente del dispositivo"
            >
              <Clock size={13} />
              {savingSection === "sync" ? "Sincronizzazione..." : "Sincronizza ora adesso"}
            </button>
          </div>
        </div>

        <div className="clock-compare-strip">
          <div className="clock-box">
            <span className="clock-lbl">Ora DVR attuale</span>
            <span className="clock-val mono">
              {runningDvrDate ? formatLocalWallClock(runningDvrDate) : settings?.device.dvrTime || status?.dvrTime || "-"}
            </span>
          </div>
          <div className="clock-box">
            <span className="clock-lbl">Ora corrente locale</span>
            <span className="clock-val mono">{formatLocalWallClock(browserDate)}</span>
          </div>
          <div className="clock-box">
            <span className="clock-lbl">Stato NTP / Ora Legale</span>
            <span className="clock-val">
              {ntpEnable ? `NTP (${ntpServer})` : "Manuale"} · {dstForm.enable ? `DST +${dstForm.adjustMinutes}m` : "DST Off"}
            </span>
          </div>
        </div>

        <div className="time-grid-2">
          {/* Manual Clock + NTP */}
          <div className="subpanel">
            <div className="subpanel-hdr">
              <span className="subpanel-title">
                <Clock size={14} /> Impostazione Orario Manuale
              </span>
              {timeEdited && <span className="pill-warn">Modificato</span>}
            </div>

            <div className="form-row-2">
              <label className="field">
                <span>Data DVR</span>
                <input
                  type="date"
                  className="input mono"
                  value={dateInput}
                  onChange={(e) => {
                    setDateInput(e.target.value);
                    setTimeEdited(true);
                  }}
                  disabled={busy || !settings}
                />
              </label>
              <label className="field">
                <span>Ora DVR (24h · HH:MM:SS)</span>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="HH:MM:SS"
                  maxLength={8}
                  className="input mono"
                  value={timeInput}
                  onChange={(e) => {
                    setTimeInput(e.target.value);
                    setTimeEdited(true);
                  }}
                  disabled={busy || !settings}
                />
              </label>
            </div>

            <div className="inline-actions">
              <button type="button" className="btn" onClick={handleFillBrowserTime} disabled={busy || !settings}>
                Usa ora corrente
              </button>
              <button
                type="button"
                className="btn primary"
                onClick={handleApplyManualTimeOnly}
                disabled={busy || !settings || !timeEdited}
              >
                <Check size={13} /> Applica ora manuale
              </button>
            </div>

            <div className="subpanel-sep" />

            <div className="subpanel-hdr">
              <span className="subpanel-title">
                <Globe size={14} /> Sincronizzazione NTP
              </span>
              <label className="switch-wrap">
                <input
                  type="checkbox"
                  checked={ntpEnable}
                  onChange={(e) => setNtpEnable(e.target.checked)}
                  disabled={busy || !settings}
                />
                <span className="switch-track" />
                <span>{ntpEnable ? "Attivo" : "Spento"}</span>
              </label>
            </div>

            <label className="field">
              <span>Server NTP</span>
              <input
                type="text"
                className="input mono"
                value={ntpServer}
                placeholder="ntp1.inrim.it"
                maxLength={64}
                onChange={(e) => setNtpServer(e.target.value)}
                disabled={busy || !settings}
              />
            </label>

            <div className="preset-chips">
              {NTP_PRESETS.map((srv) => (
                <button
                  key={srv}
                  type="button"
                  className={`chip-btn mono ${ntpServer.trim() === srv ? "active" : ""}`}
                  onClick={() => setNtpServer(srv)}
                  disabled={busy || !settings}
                >
                  {srv}
                </button>
              ))}
            </div>

            <div className="form-row-3">
              <label className="field">
                <span>Fuso orario (Ore)</span>
                <select
                  className="input mono"
                  value={tzHour}
                  onChange={(e) => setTzHour(Number(e.target.value))}
                  disabled={busy || !settings}
                >
                  {Array.from({ length: 27 }, (_, idx) => idx - 12).map((h) => (
                    <option key={h} value={h}>
                      {`UTC${h >= 0 ? "+" : ""}${h}${h === 1 ? " (Italia)" : ""}`}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Minuti</span>
                <select
                  className="input mono"
                  value={tzMinute}
                  onChange={(e) => setTzMinute(Number(e.target.value))}
                  disabled={busy || !settings}
                >
                  {[0, 15, 30, 45].map((m) => (
                    <option key={m} value={m}>
                      {pad2(m)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Intervallo</span>
                <select
                  className="input"
                  value={ntpInterval}
                  onChange={(e) => setNtpInterval(Number(e.target.value))}
                  disabled={busy || !settings}
                >
                  <option value={3600}>1 ora</option>
                  <option value={21600}>6 ore</option>
                  <option value={43200}>12 ore</option>
                  <option value={86400}>24 ore</option>
                  {![3600, 21600, 43200, 86400].includes(ntpInterval) && (
                    <option value={ntpInterval}>{ntpInterval}s</option>
                  )}
                </select>
              </label>
            </div>
          </div>

          {/* Daylight Saving Time (DST) */}
          <div className="subpanel">
            <div className="subpanel-hdr">
              <span className="subpanel-title">
                <Sun size={14} /> Ora Legale (DST)
              </span>
              <label className="switch-wrap">
                <input
                  type="checkbox"
                  checked={dstForm.enable}
                  onChange={(e) => setDstForm((prev) => ({ ...prev, enable: e.target.checked }))}
                  disabled={busy || !settings}
                />
                <span className="switch-track" />
                <span>{dstForm.enable ? "Attiva" : "Spenta"}</span>
              </label>
            </div>

            <div className="inline-actions" style={{ justifyContent: "space-between" }}>
              <button
                type="button"
                className="btn"
                onClick={() => setDstForm({ ...EU_DST_PRESET })}
                disabled={busy || !settings}
              >
                Applica regola Italia / UE (Mar → Ott)
              </button>

              <label className="field inline-field">
                <span>Offset</span>
                <select
                  className="input mono"
                  value={dstForm.adjustMinutes}
                  onChange={(e) =>
                    setDstForm((prev) => ({ ...prev, adjustMinutes: Number(e.target.value) }))
                  }
                  disabled={busy || !settings}
                >
                  <option value={15}>+15 min</option>
                  <option value={30}>+30 min</option>
                  <option value={60}>+60 min</option>
                  <option value={120}>+120 min</option>
                </select>
              </label>
            </div>

            <div className={`dst-rules ${dstForm.enable ? "" : "muted-block"}`}>
              <div className="dst-rule-box">
                <div className="dst-rule-title">Inizio Ora Legale</div>
                <div className="form-row-2">
                  <label className="field">
                    <span>Mese</span>
                    <select
                      className="input"
                      value={dstForm.beginMonth}
                      onChange={(e) =>
                        setDstForm((prev) => ({ ...prev, beginMonth: Number(e.target.value) }))
                      }
                      disabled={busy || !settings}
                    >
                      {MONTHS_IT.map((name, idx) => (
                        <option key={name} value={idx + 1}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="field">
                    <span>Settimana</span>
                    <select
                      className="input"
                      value={dstForm.beginWeekIndex}
                      onChange={(e) =>
                        setDstForm((prev) => ({ ...prev, beginWeekIndex: Number(e.target.value) }))
                      }
                      disabled={busy || !settings}
                    >
                      {WEEK_INDEX_IT.map((w) => (
                        <option key={w.value} value={w.value}>
                          {w.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <div className="form-row-2">
                  <label className="field">
                    <span>Giorno</span>
                    <select
                      className="input"
                      value={dstForm.beginWeekDay}
                      onChange={(e) =>
                        setDstForm((prev) => ({ ...prev, beginWeekDay: Number(e.target.value) }))
                      }
                      disabled={busy || !settings}
                    >
                      {WEEK_DAYS_IT.map((d) => (
                        <option key={d.value} value={d.value}>
                          {d.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="field">
                    <span>Ora (24h)</span>
                    <select
                      className="input mono"
                      value={`${pad2(dstForm.beginHour)}:${pad2(dstForm.beginMinute)}`}
                      onChange={(e) => {
                        const [hh, mm] = e.target.value.split(":");
                        setDstForm((prev) => ({
                          ...prev,
                          beginHour: Number(hh || 0),
                          beginMinute: Number(mm || 0),
                          beginSecond: 0,
                        }));
                      }}
                      disabled={busy || !settings}
                    >
                      {Array.from({ length: 24 }, (_, h) => `${pad2(h)}:00`).map((val) => (
                        <option key={val} value={val}>
                          {val}
                        </option>
                      ))}
                      {dstForm.beginMinute !== 0 && (
                        <option value={`${pad2(dstForm.beginHour)}:${pad2(dstForm.beginMinute)}`}>
                          {`${pad2(dstForm.beginHour)}:${pad2(dstForm.beginMinute)}`}
                        </option>
                      )}
                    </select>
                  </label>
                </div>
              </div>

              <div className="dst-rule-box">
                <div className="dst-rule-title">Fine Ora Legale</div>
                <div className="form-row-2">
                  <label className="field">
                    <span>Mese</span>
                    <select
                      className="input"
                      value={dstForm.endMonth}
                      onChange={(e) =>
                        setDstForm((prev) => ({ ...prev, endMonth: Number(e.target.value) }))
                      }
                      disabled={busy || !settings}
                    >
                      {MONTHS_IT.map((name, idx) => (
                        <option key={name} value={idx + 1}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="field">
                    <span>Settimana</span>
                    <select
                      className="input"
                      value={dstForm.endWeekIndex}
                      onChange={(e) =>
                        setDstForm((prev) => ({ ...prev, endWeekIndex: Number(e.target.value) }))
                      }
                      disabled={busy || !settings}
                    >
                      {WEEK_INDEX_IT.map((w) => (
                        <option key={w.value} value={w.value}>
                          {w.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <div className="form-row-2">
                  <label className="field">
                    <span>Giorno</span>
                    <select
                      className="input"
                      value={dstForm.endWeekDay}
                      onChange={(e) =>
                        setDstForm((prev) => ({ ...prev, endWeekDay: Number(e.target.value) }))
                      }
                      disabled={busy || !settings}
                    >
                      {WEEK_DAYS_IT.map((d) => (
                        <option key={d.value} value={d.value}>
                          {d.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="field">
                    <span>Ora (24h)</span>
                    <select
                      className="input mono"
                      value={`${pad2(dstForm.endHour)}:${pad2(dstForm.endMinute)}`}
                      onChange={(e) => {
                        const [hh, mm] = e.target.value.split(":");
                        setDstForm((prev) => ({
                          ...prev,
                          endHour: Number(hh || 0),
                          endMinute: Number(mm || 0),
                          endSecond: 0,
                        }));
                      }}
                      disabled={busy || !settings}
                    >
                      {Array.from({ length: 24 }, (_, h) => `${pad2(h)}:00`).map((val) => (
                        <option key={val} value={val}>
                          {val}
                        </option>
                      ))}
                      {dstForm.endMinute !== 0 && (
                        <option value={`${pad2(dstForm.endHour)}:${pad2(dstForm.endMinute)}`}>
                          {`${pad2(dstForm.endHour)}:${pad2(dstForm.endMinute)}`}
                        </option>
                      )}
                    </select>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card-footer">
          <span className="footer-hint">
            {ntpEnable
              ? "Con NTP attivo il DVR mantiene l'ora allineata al server NTP usando Fuso Orario e DST."
              : "NTP disabilitato: l'orologio avanza col quarzo interno del DVR (consigliato abilitare NTP)."}
          </span>
          <div className="inline-actions">
            {timeSectionDirty && settings && (
              <button
                type="button"
                className="btn ghost"
                onClick={() => syncFormsFromSnapshot(settings)}
                disabled={busy}
              >
                <RotateCcw size={13} /> Ripristina
              </button>
            )}
            <button
              type="button"
              className="btn solid"
              onClick={handleSaveTimeNtpDst}
              disabled={busy || !settings || !timeSectionDirty}
            >
              <Save size={13} />
              {savingSection === "timeNtpDst" ? "Salvataggio..." : "Salva Ora, NTP & DST"}
            </button>
          </div>
        </div>
      </section>

      {/* Secondary Bento Row: Device, Disk, Network */}
      <div className="bento-3">
        <section className="card info-card">
          <div className="info-hdr">
            <span className="info-title">
              <span className="info-ico">
                <Cpu size={15} />
              </span>
              Dispositivo
            </span>
            <span className={status?.connected ? "pill-ok" : "pill-warn"}>
              <span className={`dot ${status?.connected ? "ok" : "err"}`} />
              {status?.connected ? "Connesso" : "Disconnesso"}
            </span>
          </div>

          <div className="form-row-2">
            <label className="field">
              <span>Nome DVR</span>
              <input
                type="text"
                className="input mono"
                value={dvrName}
                maxLength={32}
                onChange={(e) => setDvrName(e.target.value)}
                disabled={busy || !settings}
              />
            </label>
            <div className="form-row-2">
              <label className="field">
                <span>ID DVR</span>
                <input
                  type="text"
                  className="input mono"
                  value={dvrId}
                  maxLength={6}
                  onChange={(e) => setDvrId(e.target.value)}
                  disabled={busy || !settings}
                />
              </label>
              <label className="field">
                <span>Standard</span>
                <select
                  className="input mono"
                  value={videoStandard}
                  onChange={(e) => setVideoStandard(e.target.value)}
                  disabled={busy || !settings}
                >
                  <option value="2">PAL</option>
                  <option value="1">NTSC</option>
                </select>
              </label>
            </div>
          </div>

          <div className="kv-list">
            <KV k="Board" v={status?.boardName || "-"} mono />
            <KV k="Firmware" v={status?.firmware || "-"} mono />
            <KV
              k="Canali Analogici"
              v={status?.analogChannels ? `${chCount} / ${status.analogChannels} attivi` : String(chCount || "-")}
              mono
            />
          </div>

          {deviceDirty && (
            <div className="card-footer compact">
              <button
                type="button"
                className="btn ghost"
                onClick={() => settings && syncFormsFromSnapshot(settings)}
                disabled={busy}
              >
                Annulla
              </button>
              <button type="button" className="btn solid" onClick={handleSaveDevice} disabled={busy}>
                <Save size={13} /> {savingSection === "device" ? "Salvataggio..." : "Salva dispositivo"}
              </button>
            </div>
          )}
        </section>

        <section className="card info-card">
          <div className="info-hdr">
            <span className="info-title">
              <span className="info-ico">
                <HardDrive size={15} />
              </span>
              Archiviazione Disco
            </span>
            <span className={diskOverwrite ? "pill-ok" : "pill-muted"}>
              <span className={`dot ${diskOverwrite ? "ok" : ""}`} />
              {diskOverwrite ? "Sovrascrittura Attiva" : "Sovrascrittura Off"}
            </span>
          </div>
          <div>
            <div className="disk-hero">
              <span className="disk-big mono">
                {totalGb > 0 ? `${freeGb.toFixed(1)} GB ` : "- "}
                <span style={{ fontSize: 12, fontWeight: 400, color: "var(--muted)" }}>liberi</span>
              </span>
              <span className="mono" style={{ fontSize: 11.5, color: "var(--text-dim)" }}>
                {totalGb > 0 ? `${usedGb.toFixed(1)} / ${totalGb.toFixed(1)} GB (${usedPct.toFixed(1)}%)` : "-"}
              </span>
            </div>
            <div className="disk-bar">
              <div className="disk-fill" style={{ width: `${usedPct}%` }} />
            </div>
          </div>
          <div className="kv-list">
            <KV k="Modello Disco" v={status?.diskModel || "-"} mono />
            <KV k="Standard Video" v={formatStandard(settings?.device.videoStandard)} mono />
            <div className="kv">
              <span className="kv-k">Sovrascrittura a disco pieno</span>
              <label className="switch-wrap">
                <input
                  type="checkbox"
                  checked={diskOverwrite}
                  onChange={(e) => setDiskOverwrite(e.target.checked)}
                  disabled={busy || !settings}
                />
                <span className="switch-track" />
                <span>{diskOverwrite ? "Attiva" : "Spenta"}</span>
              </label>
            </div>
          </div>

          {diskDirty && (
            <div className="card-footer compact">
              <button
                type="button"
                className="btn ghost"
                onClick={() => settings && setDiskOverwrite(settings.device.diskOverwrite)}
                disabled={busy}
              >
                Annulla
              </button>
              <button type="button" className="btn solid" onClick={handleSaveDisk} disabled={busy}>
                <Save size={13} /> {savingSection === "disk" ? "Salvataggio..." : "Salva disco"}
              </button>
            </div>
          )}
        </section>

        <section className="card info-card">
          <div className="info-hdr">
            <span className="info-title">
              <span className="info-ico">
                <Network size={15} />
              </span>
              Rete &amp; Diagnostica
            </span>
            <span className="pill-muted">Sola lettura</span>
          </div>
          <div className="kv-list">
            <KV k="Configurazione IP" v={settings?.network.dhcpEnable ? "DHCP" : "Statico"} />
            <KV k="Indirizzo IP" v={settings?.network.ip || "-"} mono />
            <KV k="Gateway / DNS" v={settings?.network.gateway ? `${settings.network.gateway} · ${settings.network.dns1 || "-"}` : "-"} mono />
            <KV k="Porta Comandi / Media" v={settings ? `${settings.network.cmdPort} / ${settings.network.dataPort}` : "-"} mono />
            <KV k="Porta HTTP / Mobile" v={settings ? `${settings.network.httpPort} / ${settings.network.mobilePort}` : "-"} mono />
          </div>
        </section>
      </div>

      {settings && settings.channels.length > 0 && (
        <section className="card ch-card">
          <div className="info-hdr">
            <span className="info-title">
              Canali e Parametri di Registrazione{" "}
              <span className="mono" style={{ color: "var(--muted)", fontWeight: 500 }}>
                ({settings.channels.length})
              </span>
            </span>
            <span className="hide-sm" style={{ fontSize: 11.5, color: "var(--muted)" }}>
              Standard {formatStandard(settings.device.videoStandard)} · Parametri canale in sola lettura
            </span>
          </div>

          <div className="ch-table-scroll">
            <div className="ch-table">
              <div className="ch-thead">
                <span>Canale</span>
                <span>Codifica Stream</span>
                <span>Motion</span>
                <span>Luminosità / Contrasto</span>
                <span style={{ textAlign: "right" }}>Stato &amp; Azioni</span>
              </div>

              {settings.channels.map((c) => {
                const lumPct = Math.min(100, Math.max(0, (c.brightness / 255) * 100));
                const conPct = Math.min(100, Math.max(0, (c.contrast / 255) * 100));
                const recMask = recordMap.get(c.userChannel) ?? 0;
                const thumbUrl = thumbs[c.userChannel];
                return (
                  <div key={c.userChannel} className="ch-row">
                    <div className="ch-ident">
                      <div className="ch-thumb">
                        {thumbUrl ? (
                          <img src={thumbUrl} alt={`CH ${c.userChannel}`} />
                        ) : (
                          <div className="ch-thumb-empty">
                            <Camera size={14} />
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="ch-name">
                          <span className="mono" style={{ color: "var(--accent)" }}>
                            CH {c.userChannel}
                          </span>{" "}
                          · {c.name}
                        </div>
                        <div className="ch-sub">Protocollo ch {c.protoChannel}</div>
                      </div>
                    </div>

                    <div>
                      <div className="mono" style={{ fontSize: 12, color: "var(--text)" }}>
                        {c.frameRate} fps · {c.bitrateKbps} kbps
                      </div>
                      <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>
                        H.264 Stream
                      </div>
                    </div>

                    <div>
                      <span className={c.motionEnable ? "pill-ok" : "pill-muted"}>
                        <span
                          className={`dot ${c.motionEnable ? "ok" : ""}`}
                          style={c.motionEnable ? undefined : { background: "var(--muted)" }}
                        />
                        {c.motionEnable ? "Attivo" : "Spento"}
                      </span>
                    </div>

                    <div className="slider-pair">
                      <div className="slider-line">
                        <span style={{ width: 26 }}>Lum</span>
                        <div className="mini-bar">
                          <div style={{ width: `${lumPct}%` }} />
                        </div>
                        <span className="mono" style={{ color: "var(--text-dim)", minWidth: 26, textAlign: "right" }}>
                          {c.brightness}
                        </span>
                      </div>
                      <div className="slider-line">
                        <span style={{ width: 26 }}>Con</span>
                        <div className="mini-bar">
                          <div style={{ width: `${conPct}%` }} />
                        </div>
                        <span className="mono" style={{ color: "var(--text-dim)", minWidth: 26, textAlign: "right" }}>
                          {c.contrast}
                        </span>
                      </div>
                    </div>

                    <div className="ch-actions">
                      <span className={recMask !== 0 ? "pill-ok" : "pill-muted"}>
                        <span className={`dot ${recMask !== 0 ? "ok" : ""}`} />
                        {recMask !== 0 ? "Reg. attiva" : "Reg. spenta"}
                      </span>
                      {onOpenLive && (
                        <button
                          type="button"
                          className="btn"
                          style={{ padding: "4px 9px", fontSize: 11 }}
                          onClick={() => onOpenLive(c.userChannel)}
                        >
                          <Video size={12} /> Live
                        </button>
                      )}
                      {onOpenPlayback && (
                        <button
                          type="button"
                          className="btn"
                          style={{ padding: "4px 9px", fontSize: 11 }}
                          onClick={() => onOpenPlayback(c.userChannel)}
                        >
                          <History size={12} /> Playback
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

function KV({ k, v, mono = false }: { k: string; v: string; mono?: boolean }) {
  return (
    <div className="kv">
      <span className="kv-k">{k}</span>
      <span className={`kv-v ${mono ? "mono" : ""}`}>{v}</span>
    </div>
  );
}
