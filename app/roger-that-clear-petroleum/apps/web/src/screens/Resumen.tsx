"use client";

import Link from "next/link";
import { activeGates, approvedCount, remainingCredits, scriptValidation, slotCounts, summaryAlerts, totalSeconds } from "@rt/core";
import { GATE_CODES, GATE_META, COST_STAGES, formatMinSec } from "@rt/schema";
import { Status, btnClass, type StatusKind } from "@rt/ui";
import { GATE_STATUS_KIND } from "@/components/AppShell";
import { fmtCredits } from "@/lib/format";
import { useStudio } from "@/store/studio";

const numStyle = (grad: boolean): React.CSSProperties => ({
  fontFamily: "var(--font-display)",
  fontWeight: 900,
  fontSize: 30,
  letterSpacing: "-.02em",
  lineHeight: 1,
  ...(grad ? { background: "var(--grad)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" } : { color: "var(--ink)" }),
});

const ACTIVITY_KIND: Record<string, StatusKind> = { ok: "ok", run: "run", deny: "deny", warn: "warn", idle: "idle" };

export function Resumen({ slug }: { slug: string }) {
  const ws = useStudio((s) => s.ws);
  const { project: p, client } = ws;
  const base = `/p/${slug}`;
  const total = totalSeconds(p.takes);
  const active = activeGates(p);
  const next = active[0] ?? GATE_CODES.find((c) => p.gates.find((g) => g.code === c)!.status !== "aprobada");
  const alerts = summaryAlerts(p);
  const { counts } = scriptValidation(p);
  const clips = slotCounts(p, "clip");
  const spent = p.spentCredits;
  const pct = Math.round((spent / p.budgetCredits) * 100);
  const runningClips = p.takes.filter((t) => p.slots[String(t.n)]!.clip.state === "running");
  const avg = runningClips.length ? Math.round(runningClips.reduce((a, t) => a + p.slots[String(t.n)]!.clip.progress, 0) / runningClips.length) : 100;
  const jobs = clips.running + slotCounts(p, "frame").running + p.gfx.filter((g) => g.render.state === "run").length;

  return (
    <>
      <div style={{ padding: "24px 28px 16px", display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: 16, borderBottom: "1px solid var(--line)", position: "relative", overflow: "hidden" }}>
        <div aria-hidden="true" style={{ position: "absolute", right: -120, top: -160, width: 420, height: 320, borderRadius: "50%", background: "radial-gradient(closest-side,var(--client-glow),transparent)", opacity: 0.35, pointerEvents: "none" }} />
        <div style={{ flex: "1 1 360px", minWidth: 0, position: "relative" }}>
          <div className="eyebrow" style={{ color: "var(--client-text)" }}>
            Proyecto · {client.name}
          </div>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 30, letterSpacing: "-.02em", lineHeight: 1.05, marginTop: 8 }}>{p.title}</h1>
          <p className="mono" style={{ fontSize: 12, color: "var(--muted)", marginTop: 10 }}>
            // PDF de origen: {p.source.name} · {p.takes.length} tomas · {Math.floor(total / 60)} min {Math.round(total % 60)} s
          </p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", position: "relative" }}>
          <Link className={btnClass("g")} href="/review/demo">
            Compartir revisión
          </Link>
          {next ? (
            <Link className={btnClass("p")} href={`${base}/${GATE_META[next].segment}`}>
              Seguir en {next} · {GATE_META[next].name}
            </Link>
          ) : null}
        </div>
      </div>

      <div style={{ padding: "20px 28px", display: "flex", flexDirection: "column", gap: 20 }}>
        <section aria-label="Avance por puertas" className="panel" style={{ padding: "18px 20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, gap: 12, flexWrap: "wrap" }}>
            <h2 style={{ fontSize: 14, fontWeight: 600 }}>Avance por puertas</h2>
            <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
              PUERTA ACTUAL{" "}
              <span style={{ color: "var(--client-text)" }}>
                {active.length ? `${active.join(" · ")}${active.length > 1 ? " EN PARALELO" : ""}` : "—"}
              </span>
            </span>
          </div>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(7,minmax(96px,1fr))", gap: 0, overflowX: "auto" }}>
            {GATE_CODES.map((code, i) => {
              const g = p.gates.find((x) => x.code === code)!;
              const kind = GATE_STATUS_KIND[g.status];
              const done = g.status === "aprobada";
              const rev = g.status === "en_revision";
              const dot: React.CSSProperties = {
                width: 26,
                height: 26,
                flex: "0 0 26px",
                borderRadius: 999,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
                ...(done
                  ? { background: "var(--ink)", color: "var(--bg)" }
                  : rev
                    ? { background: "var(--client-soft)", color: "var(--client-text)", border: "1px solid var(--client-line)", boxShadow: "0 0 18px -4px var(--client-glow)" }
                    : { border: "1px solid var(--line)", color: "var(--muted)" }),
              };
              return (
                <li key={code} style={{ display: "flex", flexDirection: "column", gap: 8, paddingRight: 8 }}>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <span style={dot} aria-hidden="true">
                      {done ? "✓" : rev ? "◆" : GATE_META[code].n.slice(1)}
                    </span>
                    <span aria-hidden="true" style={{ flex: "1 1 auto", height: i === GATE_CODES.length - 1 ? 0 : 1, marginLeft: 6, background: done ? "var(--ink)" : "var(--line)" }} />
                  </div>
                  <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                    {code}
                  </span>
                  <span style={{ fontWeight: 600, fontSize: 13 }}>{GATE_META[code].name}</span>
                  <Status kind={kind} size={10} />
                </li>
              );
            })}
          </ol>
        </section>

        <section aria-label="Cifras del proyecto" style={{ background: "var(--panel)", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", border: "1px solid var(--line)", borderRadius: 16 }}>
          {[
            { v: String(p.takes.length), l: "Tomas", g: false },
            { v: formatMinSec(total), l: "Duración", g: true },
            { v: fmtCredits(spent), l: "Créditos usados", g: false },
            { v: fmtCredits(remainingCredits(p)), l: "Tope restante", g: true },
            { v: `${approvedCount(p)}/7`, l: "Puertas aprobadas", g: false },
          ].map((m, i, arr) => (
            <div key={m.l} style={{ padding: "16px 20px", borderRight: i < arr.length - 1 ? "1px solid var(--line)" : "none" }}>
              <div style={numStyle(m.g)}>{m.v}</div>
              <div className="mono" style={{ fontSize: 11, letterSpacing: ".1em", color: "var(--muted)", textTransform: "uppercase", marginTop: 6 }}>
                {m.l}
              </div>
            </div>
          ))}
        </section>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(380px,1fr))", gap: 20, alignItems: "start" }}>
          <section aria-label="Alertas" className="panel" style={{ overflow: "hidden" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 18px", borderBottom: "1px solid var(--line)" }}>
              <h2 style={{ fontSize: 14, fontWeight: 600 }}>Para resolver</h2>
              <Status kind="warn" label={`${alerts.filter((a) => a.kind !== "info").length} alertas`} />
            </div>
            {alerts.slice(0, 4).map((a) => (
              <div key={a.id} className="row" style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "12px 18px", borderBottom: "1px solid var(--line)", borderLeft: "1px solid transparent" }}>
                <span className={`st ${a.kind === "deny" ? "s-deny" : a.kind === "warn" ? "s-warn" : "s-info"}`} style={{ width: 18, justifyContent: "center", paddingTop: 2 }} aria-hidden="true">
                  {a.kind === "deny" ? "■" : a.kind === "warn" ? "◐" : "●"}
                </span>
                <div style={{ flex: "1 1 auto", minWidth: 0 }}>
                  <p style={{ fontSize: 13 }}>{a.message}</p>
                  <p className="mono" style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>
                    {a.meta}
                  </p>
                </div>
                <Link className={btnClass("g", "s")} href={`${base}/${a.href}`}>
                  {a.cta}
                </Link>
              </div>
            ))}
            {alerts.length === 0 ? <p className="note" style={{ padding: "18px" }}>// Nada para resolver por ahora</p> : null}
            <p className="mono" style={{ fontSize: 11, color: "var(--muted)", padding: "12px 18px" }}>
              // {alerts.length} {alerts.length === 1 ? "alerta" : "alertas"} en total · {counts.ok} tomas sin alertas en el guion
            </p>
          </section>

          <section aria-label="Actividad en vivo" className="panel" style={{ overflow: "hidden" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 18px", borderBottom: "1px solid var(--line)", background: "var(--panel-2)" }}>
              <span className="mono" style={{ fontSize: 11, letterSpacing: ".14em", color: "var(--muted)" }}>
                ACTIVIDAD — EN VIVO · {p.code}
              </span>
              <span className="st s-run">⟳ {jobs} jobs</span>
            </div>
            {p.activity.slice(0, 6).map((e) => {
              const live = e.id === "ev2";
              const kind = live ? (runningClips.length ? "run" : "ok") : ACTIVITY_KIND[e.kind] ?? "idle";
              const label = live ? (runningClips.length ? `Generando ${avg} %` : "Terminado") : e.label;
              return (
                <div key={e.id} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 18px", borderBottom: "1px solid var(--line)" }}>
                  <span style={{ width: 32, height: 32, borderRadius: 11, background: "var(--panel-3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, flex: "0 0 32px" }}>{e.initials}</span>
                  <div style={{ flex: "1 1 auto", minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 600 }}>{e.who}</p>
                    <p className="ellipsis" style={{ fontSize: 12, color: "var(--muted)" }}>
                      {e.what}
                    </p>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 2 }}>
                    <Status kind={kind} label={label} />
                    <span className="mono" style={{ fontSize: 10, color: "var(--muted)" }}>
                      {e.when}
                    </span>
                  </div>
                </div>
              );
            })}
            <div className="mono" style={{ display: "flex", gap: 18, padding: "12px 18px", flexWrap: "wrap" }}>
              <span style={{ fontSize: 11, color: "var(--muted)" }}>● {clips.ok} CLIPS OK</span>
              <span style={{ fontSize: 11, color: "var(--st-warn)" }}>◐ {clips.stale} OBSOLETOS</span>
              <span style={{ fontSize: 11, color: "var(--mag)" }}>■ {clips.error} RECHAZADOS</span>
              <span style={{ fontSize: 11, color: "var(--st-run-text)" }}>⟳ {clips.running} GENERANDO</span>
            </div>
          </section>
        </div>

        <section aria-label="Costo por etapa" className="panel" style={{ padding: "18px 20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, flexWrap: "wrap", marginBottom: 14 }}>
            <h2 style={{ fontSize: 14, fontWeight: 600 }}>Costo por etapa</h2>
            <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
              USADO {fmtCredits(spent)} · TOPE {fmtCredits(p.budgetCredits)} · <span style={{ color: "var(--ink)" }}>{pct} %</span>
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: "14px 24px" }}>
            {COST_STAGES.map((stage) => {
              const v = p.costByStage[stage] ?? 0;
              const w = spent > 0 ? Math.round((v / spent) * 100) : 0;
              return (
                <div key={stage}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
                    <span>{stage}</span>
                    <span className="mono" style={{ color: "var(--muted)", fontSize: 12 }}>
                      {v > 0 ? fmtCredits(v) : "—"}
                    </span>
                  </div>
                  <div style={{ height: 6, borderRadius: 999, background: "var(--panel-3)", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${w}%`, background: "var(--client)", borderRadius: 999 }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
