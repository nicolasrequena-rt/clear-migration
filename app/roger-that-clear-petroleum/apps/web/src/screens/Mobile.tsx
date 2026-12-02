"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { approvedCount, checkApprove, gateIssues, gateOf, remainingCredits, scriptValidation, slotsOf, totalSeconds, voiceCounts } from "@rt/core";
import { GATE_CODES, GATE_META, formatMinSec, type GateCode } from "@rt/schema";
import { Button, CornerMarks, Icon, Modal, Status, TextArea, useToast, type IconName } from "@rt/ui";
import { issuesForTake } from "@rt/validators";
import { GATE_STATUS_KIND } from "@/components/AppShell";
import { fmtCredits } from "@/lib/format";
import { useStudio } from "@/store/studio";

/** Ruta del proyecto abierto. */
const useBase = (): string => `/p/${useStudio((s) => s.activeSlug)}`;

/** Marco móvil de 390 px: barra inferior de 72 px con cuatro destinos (PDF, «Responsive»). */
export function MShell({ active, title, children, actions }: { active: "Resumen" | "Revisar" | "Comentarios" | "Más"; title: string; children: ReactNode; actions?: ReactNode }) {
  const tabs: { l: "Resumen" | "Revisar" | "Comentarios" | "Más"; href: string; icon: IconName }[] = [
    { l: "Resumen", href: "/m", icon: "home" },
    { l: "Revisar", href: "/m/g2", icon: "check" },
    { l: "Comentarios", href: "/m/comentarios", icon: "comment" },
    { l: "Más", href: "/m/mas", icon: "menu" },
  ];
  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", display: "flex", justifyContent: "center" }}>
      <div style={{ width: "100%", maxWidth: 480, minHeight: "100vh", display: "flex", flexDirection: "column", position: "relative", borderLeft: "1px solid var(--line)", borderRight: "1px solid var(--line)" }}>
        <header style={{ height: 52, display: "flex", alignItems: "center", gap: 10, padding: "0 16px", borderBottom: "1px solid var(--line)", background: "rgba(11,11,13,.72)", backdropFilter: "blur(12px)", position: "sticky", top: 0, zIndex: 20 }}>
          <span className="mono" role="img" aria-label="Logo Roger That (falta el SVG oficial)" style={{ width: 36, height: 26, border: "1px dashed var(--faint)", borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, color: "var(--muted)" }}>
            LOGO
          </span>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 15 }}>{title}</span>
        </header>
        <main style={{ flex: "1 1 auto", padding: `16px 16px ${actions ? 168 : 96}px`, display: "flex", flexDirection: "column", gap: 16 }}>{children}</main>
        {actions ? (
          <div style={{ position: "fixed", bottom: 72, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 480, padding: "10px 16px", display: "flex", gap: 10, background: "linear-gradient(to top,var(--bg) 70%,transparent)", zIndex: 25 }}>{actions}</div>
        ) : null}
        <nav aria-label="Navegación" style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 480, height: 72, display: "grid", gridTemplateColumns: "repeat(4,1fr)", background: "var(--panel)", borderTop: "1px solid var(--line)", zIndex: 30 }}>
          {tabs.map((t) => (
            <Link key={t.l} href={t.href} aria-current={t.l === active ? "page" : undefined} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, textDecoration: "none", fontSize: 11, fontWeight: 600, minHeight: 44, color: t.l === active ? "var(--ink)" : "var(--muted)" }}>
              <Icon name={t.icon} size={18} />
              {t.l}
              <span style={{ width: 20, height: 3, borderRadius: 999, background: t.l === active ? "var(--client-line)" : "transparent" }} />
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}

const bigBtn: React.CSSProperties = { minHeight: 50, flex: "1 1 0", fontSize: 15 };

// ---------------------------------------------------------------- Resumen

export function MResumen() {
  const BASE = useBase();
  const p = useStudio((s) => s.ws.project);
  const frames = p.takes.filter((t) => ["stale", "review"].includes(slotsOf(p, t.n).frame.state));
  const vc = voiceCounts(p);
  const unread = p.comments.filter((c) => c.unread && !c.resolved).length;
  const pending: { id: string; text: string; meta: string; href: string }[] = [];
  if (frames.length) pending.push({ id: "f", text: `${frames.length} first ${frames.length === 1 ? "frame" : "frames"} para aprobar o rechazar`, meta: "G2 · FIRST FRAMES", href: "/m/g2" });
  const g3 = gateOf(p, "G3");
  if (g3.status === "en_revision") pending.push({ id: "g3", text: "Los clips están listos para tu revisión", meta: "G3 · CLIPS · EN REVISIÓN", href: `${BASE}/g3` });
  if (vc.warn + vc.deny > 0) pending.push({ id: "g4", text: `${vc.warn + vc.deny} voces con alertas`, meta: "G4 · VOZ", href: `${BASE}/g4` });
  if (unread) pending.push({ id: "c", text: `${unread} comentarios sin leer en el guion`, meta: "G1 · COMENTARIOS", href: "/m/comentarios" });
  const n = pending.length;
  return (
    <MShell active="Resumen" title="Roger Studio">
      <div>
        <div className="eyebrow" style={{ color: "var(--client-text)" }}>
          {p.title}
        </div>
        <h1 className="t-screen" style={{ marginTop: 8, fontSize: 26 }}>
          {n === 0 ? "No tenés nada pendiente" : `Tenés ${n} ${n === 1 ? "cosa" : "cosas"} para revisar`}
        </h1>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {[
          [`${approvedCount(p)}/7`, "Puertas", false],
          [formatMinSec(totalSeconds(p.takes)), "Duración", true],
          [String(p.takes.length), "Tomas", false],
          [fmtCredits(remainingCredits(p)), "Créditos", true],
        ].map(([v, l, g]) => (
          <div key={String(l)} className="panel" style={{ padding: "14px 16px" }}>
            <div className={`t-display ${g ? "grad-text" : ""}`} style={{ fontSize: 26 }}>
              {v as string}
            </div>
            <div className="mono" style={{ fontSize: 10, letterSpacing: ".1em", color: "var(--muted)", textTransform: "uppercase", marginTop: 6 }}>
              {l as string}
            </div>
          </div>
        ))}
      </div>
      <section aria-label="Pendientes" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div className="eyebrow">Pendientes</div>
        {pending.map((x) => (
          <Link key={x.id} href={x.href} className="panel row" style={{ padding: "14px 16px", textDecoration: "none", color: "var(--ink)", display: "flex", gap: 12, alignItems: "center", minHeight: 56 }}>
            <span className="st s-warn" aria-hidden="true">
              ◐
            </span>
            <span style={{ flex: "1 1 auto" }}>
              <span style={{ display: "block", fontSize: 14 }}>{x.text}</span>
              <span className="mono" style={{ fontSize: 10, color: "var(--muted)" }}>
                {x.meta}
              </span>
            </span>
            <span aria-hidden="true" style={{ color: "var(--muted)" }}>
              ›
            </span>
          </Link>
        ))}
        {n === 0 ? <p className="note">// Todo al día</p> : null}
      </section>
      <section aria-label="Puertas" className="panel" style={{ overflow: "hidden" }}>
        {GATE_CODES.map((c) => {
          const g = gateOf(p, c);
          return (
            <Link key={c} href={c === "G1" ? "/m/g1" : c === "G2" ? "/m/g2" : `${BASE}/${GATE_META[c].segment}`} style={{ display: "flex", gap: 12, alignItems: "center", padding: "12px 16px", borderBottom: "1px solid var(--line)", textDecoration: "none", color: "var(--ink)", minHeight: 48 }}>
              <span className="mono" style={{ fontSize: 11, color: "var(--muted)", width: 22 }}>
                {GATE_META[c].n}
              </span>
              <span style={{ flex: "1 1 auto", fontSize: 14, fontWeight: 600 }}>
                {c} · {GATE_META[c].name}
              </span>
              <Status kind={GATE_STATUS_KIND[g.status]} size={10} />
            </Link>
          );
        })}
      </section>
    </MShell>
  );
}

// ---------------------------------------------------------------- Aprobar / rechazar puerta

function MobileGateActions({ code }: { code: GateCode }) {
  const project = useStudio((s) => s.ws.project);
  const approve = useStudio((s) => s.approveGate);
  const reject = useStudio((s) => s.rejectGate);
  const toast = useToast();
  const [mode, setMode] = useState<"just" | "rej" | null>(null);
  const [text, setText] = useState("");
  const issues = gateIssues(project, code);
  const check = checkApprove(project, code, issues);
  const g = gateOf(project, code);
  const done = g.status === "aprobada";
  const close = () => (setMode(null), setText(""));
  const doApprove = (j?: string) => {
    const r = approve(code, j);
    toast.push(r.ok ? "ok" : "error", r.ok ? `${code} aprobada` : (r.error ?? "No se pudo aprobar"));
    if (r.ok) close();
  };
  return (
    <>
      {done ? (
        <p className="st s-ok" style={{ width: "100%", justifyContent: "center", minHeight: 50 }}>
          ● {code} aprobada
        </p>
      ) : (
        <>
          <Button variant="d" style={bigBtn} onClick={() => setMode("rej")}>
            Rechazar
          </Button>
          <Button variant="p" style={bigBtn} disabled={!check.allowed} onClick={() => (check.needsJustification ? setMode("just") : doApprove())}>
            Aprobar puerta
          </Button>
        </>
      )}
      <Modal
        open={mode === "just"}
        onClose={close}
        corners
        eyebrow={<span style={{ color: "var(--st-warn)" }}>Aprobar con alertas</span>}
        title={`Hay ${issues.warn + issues.error} alertas abiertas`}
        footer={
          <>
            <Button variant="g" onClick={close}>
              Cancelar
            </Button>
            <Button variant="p" disabled={!text.trim()} onClick={() => doApprove(text)}>
              Aprobar
            </Button>
          </>
        }
      >
        <div style={{ marginTop: 14 }}>
          <TextArea label="Justificación (obligatoria)" rows={3} value={text} onChange={(e) => setText(e.target.value)} />
        </div>
      </Modal>
      <Modal
        open={mode === "rej"}
        onClose={close}
        corners
        eyebrow={<span style={{ color: "var(--mag)" }}>Rechazar puerta</span>}
        title={`¿Qué hay que corregir en ${code}?`}
        footer={
          <>
            <Button variant="g" onClick={close}>
              Cancelar
            </Button>
            <Button
              variant="d"
              disabled={!text.trim()}
              onClick={() => {
                const r = reject(code, text);
                toast.push(r.ok ? "warn" : "error", r.ok ? `${code} rechazada` : (r.error ?? "No se pudo rechazar"));
                close();
              }}
            >
              Rechazar
            </Button>
          </>
        }
      >
        <div style={{ marginTop: 14 }}>
          <TextArea label="Comentario (obligatorio)" rows={3} value={text} onChange={(e) => setText(e.target.value)} />
        </div>
      </Modal>
    </>
  );
}

// ---------------------------------------------------------------- G1 móvil

export function MG1() {
  const p = useStudio((s) => s.ws.project);
  const { results, counts } = useMemo(() => scriptValidation(p), [p]);
  const flagged = p.takes.filter((t) => issuesForTake(results, t.n).length > 0);
  const [all, setAll] = useState(false);
  const list = all ? p.takes : flagged;
  return (
    <MShell active="Revisar" title="G1 · Guion" actions={<MobileGateActions code="G1" />}>
      <div>
        <div className="eyebrow" style={{ color: "var(--client-text)" }}>
          Puerta 01 · G1
        </div>
        <div className="mono" style={{ display: "flex", flexWrap: "wrap", gap: "6px 14px", marginTop: 8 }}>
          <Status kind="ok" label={`${counts.ok} ok`} />
          <Status kind="warn" label={`${counts.warn} avisos`} />
          <Status kind="deny" label={`${counts.error} ${counts.error === 1 ? "error" : "errores"}`} />
        </div>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button className="btn btn-s" aria-pressed={!all} onClick={() => setAll(false)} style={!all ? { background: "var(--panel-3)", border: "1px solid var(--faint)", color: "var(--ink)" } : { background: "transparent", border: "1px solid var(--line)", color: "var(--muted)" }}>
          Con alertas {flagged.length}
        </button>
        <button className="btn btn-s" aria-pressed={all} onClick={() => setAll(true)} style={all ? { background: "var(--panel-3)", border: "1px solid var(--faint)", color: "var(--ink)" } : { background: "transparent", border: "1px solid var(--line)", color: "var(--muted)" }}>
          Todas {p.takes.length}
        </button>
      </div>
      {list.map((t) => {
        const issues = issuesForTake(results, t.n);
        const sev = issues.some((i) => i.severity === "error") ? "deny" : issues.length ? "warn" : "ok";
        return (
          <article key={t.n} className="panel" style={{ padding: "14px 16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <span className="chip">{t.shotId}</span>
              <Status kind={sev === "deny" ? "deny" : sev === "warn" ? "warn" : "ok"} label={sev === "deny" ? "Error" : sev === "warn" ? "Aviso" : "Aprobada"} />
            </div>
            <p style={{ fontWeight: 600, fontSize: 14, marginTop: 8 }}>{t.title}</p>
            <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 4 }}>«{t.narration}»</p>
            {issues.map((i) => (
              <p key={i.id} className="mono" style={{ fontSize: 11, marginTop: 8, color: i.severity === "error" ? "var(--st-deny)" : "var(--st-warn)" }}>
                {i.severity === "error" ? "■" : "◐"} {i.message}
              </p>
            ))}
          </article>
        );
      })}
      {list.length === 0 ? <p className="note">// No hay tomas con alertas</p> : null}
    </MShell>
  );
}

// ---------------------------------------------------------------- G2 móvil: un frame por vez

export function MG2() {
  const p = useStudio((s) => s.ws.project);
  const approveSlots = useStudio((s) => s.approveSlots);
  const addComment = useStudio((s) => s.addComment);
  const toast = useToast();
  const hydrated = useStudio((s) => s.hydrated);
  // Los que hay que decidir se congelan al entrar (ya con el estado guardado) para que el contador no cambie mientras se aprueba.
  const [queue, setQueue] = useState<number[] | null>(null);
  useEffect(() => {
    if (hydrated && queue === null) setQueue(p.takes.filter((t) => ["stale", "review"].includes(slotsOf(p, t.n).frame.state)).map((t) => t.n));
  }, [hydrated, queue, p]);
  const [i, setI] = useState(0);
  const [decided, setDecided] = useState<Record<number, "ok" | "deny">>({});
  const startX = useRef<number | null>(null);
  const [dx, setDx] = useState(0);

  const q = queue ?? [];
  const total = q.length;
  const done = i >= total;
  const t = p.takes.find((x) => x.n === q[i]);
  const slot = t ? slotsOf(p, t.n).frame : null;

  const decide = (d: "ok" | "deny") => {
    if (!t) return;
    if (d === "ok") approveSlots("frame", [t.n]);
    else addComment({ takeCode: t.shotId, gate: "G2", body: "Frame rechazado desde el celular: regenerar." });
    setDecided((cur) => ({ ...cur, [t.n]: d }));
    setI((k) => k + 1);
    setDx(0);
    toast.push(d === "ok" ? "ok" : "warn", d === "ok" ? `${t.shotId} aprobado` : `${t.shotId} rechazado`);
  };

  return (
    <MShell
      active="Revisar"
      title="G2 · First frames"
      actions={
        done ? undefined : (
          <>
            <Button variant="d" style={{ ...bigBtn, minHeight: 52 }} onClick={() => decide("deny")}>
              Rechazar
            </Button>
            <Button variant="p" style={{ ...bigBtn, minHeight: 52 }} onClick={() => decide("ok")}>
              Aprobar
            </Button>
          </>
        )
      }
    >
      {queue === null ? (
        <p className="note">// Cargando…</p>
      ) : total === 0 ? (
        <p className="note">// No hay frames para revisar</p>
      ) : done ? (
        <div style={{ textAlign: "center", padding: "48px 0", display: "flex", flexDirection: "column", gap: 10, alignItems: "center" }}>
          <Status kind="ok" label="Revisión terminada" />
          <p style={{ fontSize: 14, color: "var(--muted)" }}>
            {Object.values(decided).filter((d) => d === "ok").length} aprobados · {Object.values(decided).filter((d) => d === "deny").length} rechazados
          </p>
          <Link href="/m" className="btn btn-g">
            Volver al resumen
          </Link>
        </div>
      ) : (
        <>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div className="eyebrow">Frame {t!.shotId}</div>
            <span className="mono" style={{ fontSize: 12, color: "var(--muted)" }}>
              {i + 1}/{total}
            </span>
          </div>
          <div
            onPointerDown={(e) => {
              startX.current = e.clientX;
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => startX.current !== null && setDx(e.clientX - startX.current)}
            onPointerUp={() => {
              const d = dx;
              startX.current = null;
              if (d > 90) decide("ok");
              else if (d < -90) decide("deny");
              else setDx(0);
            }}
            style={{ position: "relative", aspectRatio: "16/9", borderRadius: 12, background: "radial-gradient(120% 90% at 30% 30%,#3a2f35,#141317 70%)", border: "1px solid var(--line)", touchAction: "pan-y", transform: `translateX(${dx}px) rotate(${dx / 40}deg)`, transition: startX.current === null ? "transform .2s var(--ease)" : "none" }}
          >
            <CornerMarks />
            <span className="mono" style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", fontSize: 11, color: "var(--muted)", letterSpacing: ".1em", whiteSpace: "nowrap" }}>
              FRAME {t!.shotId} · V0{slot!.version}
            </span>
          </div>
          <div role="img" aria-label={`Progreso: ${i} de ${total}`} style={{ display: "flex", gap: 6, justifyContent: "center" }}>
            {q.map((n, k) => (
              <span key={n} style={{ width: 10, height: 10, borderRadius: 999, background: decided[n] === "ok" ? "var(--ink)" : decided[n] === "deny" ? "var(--mag)" : "transparent", border: `1px solid ${k === i ? "var(--client-line)" : "var(--faint)"}` }} />
            ))}
          </div>
          <div className="panel" style={{ padding: "12px 14px" }}>
            <span className="lbl">Motivo de la regeneración</span>
            <p style={{ fontSize: 14 }}>{slot!.state === "stale" ? "Cambió el guion después de aprobar este frame." : "Se regeneró y espera tu revisión."}</p>
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <span className="chip">{t!.plate}</span>
            {t!.characters.map((c) => (
              <span key={c} className="chip">
                {c.toUpperCase()}
              </span>
            ))}
            <span className="chip">{t!.shotType.split(" ").slice(-1)[0]!.toUpperCase()}</span>
          </div>
          <p className="mono" style={{ fontSize: 11, color: "var(--muted)", textAlign: "center" }}>
            <Icon name="swipe" size={12} /> Deslizá a la derecha para aprobar, a la izquierda para rechazar
          </p>
        </>
      )}
    </MShell>
  );
}

// ---------------------------------------------------------------- Comentarios y Más

export function MComentarios() {
  const p = useStudio((s) => s.ws.project);
  const resolve = useStudio((s) => s.resolveComment);
  return (
    <MShell active="Comentarios" title="Comentarios">
      {p.comments.length === 0 ? <p className="note">// Sin comentarios</p> : null}
      {p.comments.map((c) => (
        <article key={c.id} className="panel" style={{ padding: "14px 16px", opacity: c.resolved ? 0.55 : 1, ...(c.unread && !c.resolved ? { borderColor: "var(--client-line)", background: "var(--client-soft)" } : {}) }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ width: 28, height: 28, borderRadius: 9, background: "var(--panel-3)", fontSize: 11, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>{c.initials}</span>
            <strong style={{ fontSize: 14 }}>{c.author}</strong>
            {c.takeCode ? <span className="chip" style={{ marginLeft: "auto" }}>{c.takeCode}</span> : null}
          </div>
          <p style={{ fontSize: 14, marginTop: 8 }}>{c.body}</p>
          {!c.resolved ? (
            <Button variant="g" size="s" style={{ marginTop: 10, minHeight: 44 }} onClick={() => resolve(c.id)}>
              Resolver
            </Button>
          ) : null}
        </article>
      ))}
    </MShell>
  );
}

export function MMas() {
  const BASE = useBase();
  const clients = useStudio((s) => s.clients);
  const activeId = useStudio((s) => s.activeClientId);
  const select = useStudio((s) => s.selectClient);
  const reset = useStudio((s) => s.reset);
  return (
    <MShell active="Más" title="Más">
      <Link className="btn btn-g" href={BASE} style={{ minHeight: 48 }}>
        Abrir la versión de escritorio
      </Link>
      <Link className="btn btn-g" href="/review/demo" style={{ minHeight: 48 }}>
        Ver el link de revisión del cliente
      </Link>
      <div className="panel" style={{ padding: "14px 16px" }}>
        <span className="lbl">Cliente</span>
        <div style={{ display: "grid", gap: 8 }}>
          {clients.map((c) => (
            <button key={c.id} type="button" className="btn btn-g" aria-pressed={c.id === activeId} onClick={() => select(c.id)} style={{ justifyContent: "flex-start", minHeight: 48, ...(c.id === activeId ? { borderColor: "var(--client-line)", background: "var(--client-soft)" } : {}) }}>
              <span aria-hidden="true" style={{ width: 12, height: 12, borderRadius: 4, background: c.accent, border: "1px solid var(--line)" }} />
              {c.name}
            </button>
          ))}
          <Link className="btn btn-g" href="/" style={{ minHeight: 48 }}>
            Ver todos los clientes
          </Link>
        </div>
      </div>
      <Button variant="t" onClick={() => reset()}>
        Restablecer datos de ejemplo
      </Button>
    </MShell>
  );
}

// ---------------------------------------------------------------- Revisión del cliente (sin cuenta)
