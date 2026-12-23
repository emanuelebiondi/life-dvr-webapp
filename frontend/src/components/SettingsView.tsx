import { useEffect, useState } from "react";
import { Camera, Cpu, HardDrive, History, Network, RefreshCw, Video } from "lucide-react";
import { api, SettingsSnapshot, SystemStatus } from "../api/client";

interface Props {
  status: SystemStatus | null;
  initialSettings?: SettingsSnapshot | null;
  onSettingsLoaded?: (snap: SettingsSnapshot) => void;
  onOpenLive?: (channel: number) => void;
  onOpenPlayback?: (channel: number) => void;
}

function formatStandard(std?: string): string {
  if (std === "2") return "PAL";
  if (std === "1") return "NTSC";
  return std || "-";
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
  const [err, setErr] = useState("");
  const [thumbs, setThumbs] = useState<Record<number, string>>({});

  const load = async () => {
    setLoading(true);
    setErr("");
    try {
      const snap = await api.settings();
      setSettings(snap);
      onSettingsLoaded?.(snap);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Errore lettura impostazioni");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

  const totalGb = status?.diskTotalMb ? status.diskTotalMb / 1024 : 0;
  const freeGb = status?.diskFreeMb ? status.diskFreeMb / 1024 : 0;
  const usedGb = Math.max(0, totalGb - freeGb);
  const usedPct = totalGb > 0 ? Math.min(100, Math.max(0, (usedGb / totalGb) * 100)) : 0;

  const chCount = settings?.channels.length ?? status?.channels.length ?? 0;
  const recordMap = new Map<number, number>();
  for (const c of status?.channels ?? []) {
    recordMap.set(c.userChannel, c.recordMask);
  }

  return (
    <div className="settings-view">
      <div className="set-head">
        <div className="set-title-wrap">
          <div className="set-title-row">
            <h1 className="set-title">Configurazione &amp; Diagnostica DVR</h1>
            <span className="mvp-pill">Sola lettura · Funzioni di modifica in completamento</span>
          </div>
          <p className="set-sub">
            Stato hardware DVRIP, archiviazione disco, rete e parametri di codifica dei canali
          </p>
        </div>

        <button type="button" className="btn" onClick={() => void load()} disabled={loading}>
          <RefreshCw size={13} /> Aggiorna stato
        </button>
      </div>

      {err && <div className="card alert-err">{err}</div>}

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
          <div className="kv-list">
            <KV k="Nome DVR" v={settings?.device.dvrName || status?.dvrName || "-"} mono />
            <KV k="Board" v={status?.boardName || "-"} mono />
            <KV k="Firmware" v={status?.firmware || "-"} mono />
            <KV k="Ora DVR" v={settings?.device.dvrTime || status?.dvrTime || "-"} mono />
            <KV
              k="Canali Analogici"
              v={status?.analogChannels ? `${chCount} / ${status.analogChannels} attivi` : String(chCount || "-")}
              mono
            />
          </div>
        </section>

        <section className="card info-card">
          <div className="info-hdr">
            <span className="info-title">
              <span className="info-ico">
                <HardDrive size={15} />
              </span>
              Archiviazione Disco
            </span>
            <span className={settings?.device.diskOverwrite ? "pill-ok" : "pill-muted"}>
              <span className={`dot ${settings?.device.diskOverwrite ? "ok" : ""}`} />
              {settings?.device.diskOverwrite ? "Sovrascrittura Attiva" : "Sovrascrittura Off"}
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
            <KV
              k="Gestione ciclo"
              v={settings?.device.diskOverwrite ? "Sovrascrittura automatica" : "Arresto a disco pieno"}
            />
          </div>
        </section>

        <section className="card info-card">
          <div className="info-hdr">
            <span className="info-title">
              <span className="info-ico">
                <Network size={15} />
              </span>
              Rete &amp; NTP
            </span>
            <span className={settings?.ntp.enable ? "pill-ok" : "pill-warn"}>
              {settings?.ntp.enable ? settings.ntp.server || "NTP Attivo" : "NTP Disabilitato"}
            </span>
          </div>
          <div className="kv-list">
            <KV k="Configurazione IP" v={settings?.network.dhcpEnable ? "DHCP" : "Statico"} />
            <KV k="Porta Comandi" v={String(settings?.network.cmdPort ?? "-")} mono />
            <KV k="Porta Media" v={String(settings?.network.dataPort ?? "-")} mono />
            <KV k="Porta HTTP" v={String(settings?.network.httpPort ?? "-")} mono />
            <KV
              k="Fuso Orario"
              v={
                settings
                  ? `UTC${settings.ntp.tzHour >= 0 ? "+" : ""}${settings.ntp.tzHour}:${String(
                      settings.ntp.tzMinute
                    ).padStart(2, "0")}`
                  : "-"
              }
              mono
            />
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
              Standard {formatStandard(settings.device.videoStandard)} · Passthrough WebRTC / fMP4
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
