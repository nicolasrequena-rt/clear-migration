"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { slotsOf, voiceCounts } from "@rt/core";
import { Button, Status, useToast, type StatusKind } from "@rt/ui";
import { reviewVoice, words } from "@rt/validators";
import { CostModal } from "@/components/CostModal";
import { EmptyProject } from "@/components/EmptyProject";
import { GateHeader, MetaItem } from "@/components/GateHeader";
import { fmtNum } from "@/lib/format";
import { mediaUrl } from "@/lib/media-path";
import { useClientProfile } from "@/store/client-profile";
import { useActiveClient, useStudio } from "@/store/studio";

const VERDICT: Record<"ok" | "warn" | "deny", { kind: StatusKind; label: string }> = {
  ok: { kind: "ok", label: "Aprobada" },
  warn: { kind: "warn", label: "Desfasada" },
  deny: { kind: "deny", label: "Difiere del guion" },
};

/** Barras de onda deterministas por toma (no hay audio real todavía: viene del proveedor de voz). */
function bars(seed: number, count = 64): number[] {
  return Array.from({ length: count }, (_, i) => {
    const env = Math.min(1, i / 6, (count - i) / 6);
    return Math.max(3, Math.round(Math.abs(Math.sin(i * 0.9 + seed) * 0.6 + Math.sin(i * 0.31 + seed * 2) * 0.4) * 36 * env));
  });
}

export function G4Voz() {
  const empty = useStudio((s) => s.ws.project.takes.length === 0);
  return empty ? <EmptyProject gate="G4" text="Todavía no hay voces" /> : <G4VozInner />;
}

function G4VozInner() {
  const client = useActiveClient();
  const loadProfile = useClientProfile((st) => st.load);
  const clientVoice = useClientProfile((st) => st.profiles[client.id]?.profile?.voice);
  useEffect(() => {
    void loadProfile(client);
  }, [client, loadProfile]);
  const project = useStudio((s) => s.ws.project);
  const estimate = useStudio((s) => s.estimate);
  const regenerate = useStudio((s) => s.regenerate);
  const setVoParams = useStudio((s) => s.setVoParams);
  const toast = useToast();
  const [sel, setSel] = useState(12);
  const [playing, setPlaying] = useState<number | null>(null);
  const [pos, setPos] = useState(0); // 0..1
  const [onlyIssues, setOnlyIssues] = useState(false);
  const [modal, setModal] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const counts = voiceCounts(project);
  const totalVo = project.takes.reduce((a, t) => a + slotsOf(project, t.n).vo.durationSec, 0);
  const totalTake = project.takes.reduce((a, t) => a + t.seconds, 0);
  const fmtMS = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

  const rows = useMemo(
    () =>
      project.takes.map((t) => {
        const vo = slotsOf(project, t.n).vo;
        return { t, vo, v: reviewVoice(t, vo) };
      }),
    [project],
  );
  const visible = onlyIssues ? rows.filter((r) => r.v.kind !== "ok") : rows;
  const cur = rows.find((r) => r.t.n === sel) ?? rows[0]!;

  const stop = () => {
    audio.current?.pause();
    audio.current = null;
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    setPlaying(null);
    setPos(0);
  };
  const audio = useRef<HTMLAudioElement | null>(null);
  const play = (n: number) => {
    if (playing === n) return stop();
    if (timer.current) clearInterval(timer.current);
    audio.current?.pause();
    audio.current = null;
    const slot = slotsOf(project, n).vo;
    const dur = Math.max(0.5, slot.durationSec);
    setSel(n);
    setPlaying(n);
    setPos(0);
    const src = mediaUrl(slot.media);
    if (src) {
      // Voz real de ElevenLabs: la barra sigue al audio.
      const a = new Audio(src);
      audio.current = a;
      a.ontimeupdate = () => setPos(Math.min(1, a.currentTime / (a.duration || dur)));
      a.onended = () => stop();
      a.onerror = () => stop();
      void a.play().catch(() => stop());
      return;
    }
    let p = 0;
    // Reproducción simulada: avanza la barra al ritmo de la duración real de la voz.
    timer.current = setInterval(() => {
      p += 0.1 / dur;
      if (p >= 1) return stop();
      setPos(p);
    }, 100);
  };
  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
      audio.current?.pause();
    },
    [],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName)) return;
      const i = rows.findIndex((r) => r.t.n === sel);
      if (e.code === "Space") {
        e.preventDefault();
        play(sel);
      }
      if (e.key.toLowerCase() === "l" && rows[i + 1]) setSel(rows[i + 1]!.t.n);
      if (e.key.toLowerCase() === "j" && rows[i - 1]) setSel(rows[i - 1]!.t.n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sel, playing, rows]);

  const est = estimate("vo", [sel]);
  const doRegen = () => {
    const r = regenerate("vo", [sel]);
    setModal(false);
    toast.push(r.ok ? "info" : "error", r.ok ? `Regenerando la voz de ${cur.t.shotId}` : (r.error ?? "No se pudo regenerar"));
  };

  return (
    <>
      <GateHeader
        code="G4"
        meta={
          <>
            <MetaItem label="VOZ" value={cur.vo.voice.toUpperCase()} />
            <MetaItem label="TOTAL" value={`${fmtMS(totalVo)} / ${fmtMS(totalTake)}`} />
            <Status kind="ok" label={`${counts.ok} ok`} />
            <Status kind="warn" label={`${counts.warn} desfasadas`} />
            <Status kind="deny" label={`${counts.deny} no coincide con el guion`} />
          </>
        }
      />
      <div style={{ display: "flex", flexWrap: "wrap", flex: "1 1 auto", alignItems: "stretch" }}>
        <section aria-label="Voces por toma" style={{ flex: "999 1 620px", minWidth: 0, padding: "16px 20px 24px 28px", display: "flex", flexDirection: "column", gap: 10 }}>
          <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--muted)" }}>
            <input type="checkbox" checked={onlyIssues} onChange={(e) => setOnlyIssues(e.target.checked)} style={{ accentColor: "var(--client)", width: 16, height: 16 }} />
            Solo tomas con alertas ({counts.warn + counts.deny})
          </label>
          {visible.map(({ t, vo, v }) => {
            const over = v.ratio > 1;
            const isSel = sel === t.n;
            const isPlay = playing === t.n;
            const b = bars(t.n);
            const limit = Math.min(100, Math.round(100 / Math.max(v.ratio, 1)));
            const transcript = words(vo.transcript);
            const st = VERDICT[v.kind];
            return (
              <div
                key={t.n}
                className="row"
                onClick={() => setSel(t.n)}
                style={{ padding: "12px 14px", borderRadius: 14, background: "var(--panel)", cursor: "pointer", border: `1px solid ${isSel ? "var(--client-line)" : "var(--line)"}`, boxShadow: isSel ? "0 0 0 1px var(--client-line)" : undefined }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                  <button
                    className={`ib ${isPlay ? "ib-on" : ""}`}
                    aria-label={`${isPlay ? "Pausar" : "Reproducir"} voz de ${t.shotId}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      play(t.n);
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      {isPlay ? (
                        <>
                          <rect x="6" y="5" width="4" height="14" rx="1" />
                          <rect x="14" y="5" width="4" height="14" rx="1" />
                        </>
                      ) : (
                        <path d="M7 5v14l12-7z" />
                      )}
                    </svg>
                  </button>
                  <span className="chip">{t.shotId}</span>
                  <span style={{ fontWeight: 600, fontSize: 13 }}>{t.title}</span>
                  <span style={{ flex: "1 1 auto" }} />
                  <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                    VOZ <span style={{ color: over ? "var(--st-warn)" : "var(--ink)" }}>{fmtNum(vo.durationSec)} s</span> / TOMA {t.seconds} s
                  </span>
                  <Status kind={vo.state === "running" ? "run" : st.kind} label={vo.state === "running" ? `Generando ${vo.progress} %` : st.label} />
                </div>
                <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: 2, height: 40, marginTop: 10 }}>
                  {b.map((h, i) => {
                    const played = isPlay && i / b.length < pos;
                    const beyond = i / b.length > 1 / Math.max(v.ratio, 1);
                    return <span key={i} style={{ flex: "1 1 0", height: h, borderRadius: 2, background: played ? "var(--client)" : beyond ? "var(--st-warn)" : "var(--st-run)", opacity: played ? 1 : 0.75 }} />;
                  })}
                </div>
                <div style={{ position: "relative", height: 4, marginTop: 6, borderRadius: 999, background: "var(--panel-3)" }}>
                  <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, borderRadius: 999, width: `${Math.min(100, Math.round(over ? 100 : v.ratio * 100))}%`, background: over ? "var(--st-warn)" : "var(--muted)" }} />
                  <span aria-hidden="true" style={{ position: "absolute", left: `${limit}%`, top: -4, width: 1, height: 12, background: "var(--muted)" }} />
                </div>
                <p style={{ fontSize: 13, marginTop: 10, color: "var(--muted)" }}>
                  {transcript.map((w, i) => (
                    <span key={i} style={v.diff.includes(i) ? { color: "var(--st-deny)", textDecoration: "underline", textUnderlineOffset: 3 } : { color: "var(--ink)" }}>
                      {w}{" "}
                    </span>
                  ))}
                </p>
              </div>
            );
          })}
          <p className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
            // Espacio reproduce · J/L salta de toma · subrayado = diferencia con el guion · la reproducción es de la voz real cuando hay archivo
          </p>
        </section>

        <aside aria-label="Ajustes de voz" style={{ flex: "1 1 320px", maxWidth: "100%", borderLeft: "1px solid var(--line)", padding: "16px 18px", display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="eyebrow">Toma seleccionada · {cur.t.shotId}</div>
          {cur.v.kind !== "ok" ? (
            <div className="panel" style={{ padding: "12px 14px", borderColor: cur.v.kind === "deny" ? "rgba(255,18,198,.5)" : "rgba(224,184,74,.5)" }}>
              <p className={`st ${cur.v.kind === "deny" ? "s-deny" : "s-warn"}`}>{cur.v.kind === "deny" ? "■ Error" : "◐ Aviso"}</p>
              <p style={{ fontSize: 13, marginTop: 6 }}>
                {cur.v.kind === "deny"
                  ? `La voz de la toma ${cur.t.n} no dice lo mismo que el guion. Corregí el texto o regenerala.`
                  : `La voz de la toma ${cur.t.n} dura ${fmtNum(cur.v.overBy)} s más que la toma. Regenerala más pausada o alargá la toma en G5.`}
              </p>
            </div>
          ) : null}
          <label style={{ display: "block" }}>
            <span className="lbl">Voz</span>
            <select className="field" value={cur.vo.voice} onChange={(e) => setVoParams(cur.t.n, { voice: e.target.value })}>
              {clientVoice?.id ? <option>{clientVoice.name ?? clientVoice.id}</option> : null}
              {["Narrador · rioplatense · V2", "Narradora · rioplatense · V1", cur.vo.voice]
                .filter((v, i, a) => a.indexOf(v) === i && v !== (clientVoice?.name ?? clientVoice?.id))
                .map((v) => (
                  <option key={v}>{v}</option>
                ))}
            </select>
            {clientVoice?.id ? (
              <span className="mono" style={{ fontSize: 10, color: "var(--muted)", display: "block", marginTop: 4 }}>
                // ElevenLabs · {clientVoice.id} · {clientVoice.model}
              </span>
            ) : (
              <span className="mono" style={{ fontSize: 10, color: "var(--st-warn)", display: "block", marginTop: 4 }}>
                ◐ Sin voz de ElevenLabs configurada para {client.name}. <Link href={`/c/${client.id}/settings`} style={{ color: "inherit" }}>Cargala en Ajustes del cliente</Link>
              </span>
            )}
          </label>
          <label style={{ display: "block" }}>
            <span className="lbl">Velocidad · {fmtNum(cur.vo.speed, 2)}×</span>
            <input type="range" min={70} max={120} value={Math.round(cur.vo.speed * 100)} onChange={(e) => setVoParams(cur.t.n, { speed: Number(e.target.value) / 100 })} style={{ width: "100%", accentColor: "var(--client)" }} />
          </label>
          <label style={{ display: "block" }}>
            <span className="lbl">Estabilidad · {cur.vo.stability} %</span>
            <input type="range" min={0} max={100} value={cur.vo.stability} onChange={(e) => setVoParams(cur.t.n, { stability: Number(e.target.value) })} style={{ width: "100%", accentColor: "var(--client)" }} />
          </label>
          <label style={{ display: "block" }}>
            <span className="lbl">Texto a locutar</span>
            <textarea className="field" rows={3} value={cur.vo.text} onChange={(e) => setVoParams(cur.t.n, { text: e.target.value })} />
          </label>
          <p className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
            // Pausas: usá «…» o [pausa 300ms] · los tags no se leen en voz alta
          </p>
          <p className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
            // Si la toma sale larga se regenera más pausada: nunca se acelera el audio
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: "auto" }}>
            <Button variant="g" style={{ flex: "1 1 auto" }} onClick={() => play(cur.t.n)}>
              Escuchar previa
            </Button>
            <Button variant="p" style={{ flex: "1 1 auto" }} disabled={cur.vo.state === "running"} onClick={() => setModal(true)}>
              Regenerar · {est.total} cr
            </Button>
          </div>
        </aside>
      </div>
      <CostModal open={modal} onClose={() => setModal(false)} onConfirm={doRegen} title={`Regenerar la voz de ${cur.t.shotId}`} estimate={est} budgetTotal={project.budgetCredits} note="La voz anterior queda archivada; no se pisa lo aprobado" />
    </>
  );
}
