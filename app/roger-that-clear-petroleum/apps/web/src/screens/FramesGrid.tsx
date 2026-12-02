"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { slotCounts, slotsOf, remainingCredits, type SlotFilter } from "@rt/core";
import { Button, Chip, CornerMarks, Modal, Status, useToast, type StatusKind } from "@rt/ui";
import { fmtCredits, fmtEta } from "@/lib/format";
import { mediaUrl } from "@/lib/media-path";
import { assetUrl } from "@/store/client-profile";
import { EmptyProject } from "@/components/EmptyProject";
import { FramePromptsModal } from "@/components/FramePromptsModal";
import { GateHeader, MetaItem } from "@/components/GateHeader";
import { ShotListModal } from "@/components/ShotListModal";
import { useStudio } from "@/store/studio";
import type { SlotState } from "@rt/schema";

const TONES = ["#2b2a33", "#33282f", "#24303a", "#2f2b24", "#2a2436", "#26302b"];

const SLOT_STATUS: Record<SlotState, { kind: StatusKind; label: (p: number) => string }> = {
  ok: { kind: "ok", label: () => "Aprobada" },
  review: { kind: "warn", label: () => "Por revisar" },
  stale: { kind: "warn", label: () => "Obsoleta" },
  error: { kind: "deny", label: () => "Error" },
  running: { kind: "run", label: (p) => `${p} %` },
  idle: { kind: "idle", label: () => "Pendiente" },
};

const FILTERS: { key: SlotFilter; label: string }[] = [
  { key: "all", label: "Todas" },
  { key: "review", label: "Por revisar" },
  { key: "stale", label: "Obsoletas" },
  { key: "error", label: "Con error" },
  { key: "ok", label: "Aprobadas" },
];

/** Tamaños de la grilla: ancho mínimo de cada tarjeta y ancho de la miniatura que se pide al servidor. */
const SIZES = [
  { key: "s", label: "Chica", min: 200, thumb: 420 },
  { key: "m", label: "Media", min: 300, thumb: 640 },
  { key: "l", label: "Grande", min: 440, thumb: 960 },
  { key: "xl", label: "Enorme", min: 640, thumb: 1280 },
] as const;
type SizeKey = (typeof SIZES)[number]["key"];
const SIZE_STORE = "rt-grid-size";

/** Demora antes de reproducir al pasar el mouse: evita bajar un clip por cada tarjeta que se cruza. */
const HOVER_DELAY_MS = 180;

/** G2 (first frames) y G3 (clips) comparten grilla: G3 reutiliza la de G2 con comparador frame ↔ clip. */
export function FramesGrid({ mode }: { mode: "frame" | "clip" }) {
  const empty = useStudio((s) => s.ws.project.takes.length === 0);
  return empty ? <EmptyProject gate={mode === "frame" ? "G2" : "G3"} text={`Todavía no hay ${mode === "frame" ? "first frames" : "clips"}`} /> : <FramesGridInner mode={mode} />;
}

function FramesGridInner({ mode }: { mode: "frame" | "clip" }) {
  const project = useStudio((s) => s.ws.project);
  const estimate = useStudio((s) => s.estimate);
  const regenerate = useStudio((s) => s.regenerate);
  const approveSlots = useStudio((s) => s.approveSlots);
  const addComment = useStudio((s) => s.addComment);
  const toast = useToast();
  const code = mode === "frame" ? "G2" : "G3";
  const noun = mode === "frame" ? "frame" : "clip";
  const [filter, setFilter] = useState<SlotFilter>("all");
  const [sel, setSel] = useState<number[]>(() => project.takes.filter((t) => slotsOf(project, t.n)[mode].state === "stale").map((t) => t.n));
  const [focus, setFocus] = useState<number>(() => sel[0] ?? 1);
  const [modal, setModal] = useState(false);
  const [shotOpen, setShotOpen] = useState(false);
  const [promptsOpen, setPromptsOpen] = useState(false);
  const [size, setSize] = useState<SizeKey>("s");
  const [hoverN, setHoverN] = useState<number | null>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sz = SIZES.find((x) => x.key === size) ?? SIZES[0];

  // El tamaño elegido se recuerda por navegador (y se lee después de montar, para no desfasar el HTML del servidor).
  useEffect(() => {
    try {
      const v = localStorage.getItem(SIZE_STORE) as SizeKey | null;
      if (v && SIZES.some((x) => x.key === v)) setSize(v);
    } catch {
      /* sin almacenamiento: queda el tamaño por defecto */
    }
  }, []);
  const chooseSize = (k: SizeKey) => {
    setSize(k);
    try {
      localStorage.setItem(SIZE_STORE, k);
    } catch {
      /* idem */
    }
  };
  useEffect(() => () => void (hoverTimer.current && clearTimeout(hoverTimer.current)), []);
  const startHover = (n: number) => {
    if (mode !== "clip") return;
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setHoverN(n), HOVER_DELAY_MS);
  };
  const stopHover = (n: number) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = null;
    setHoverN((cur) => (cur === n ? null : cur));
  };

  const counts = slotCounts(project, mode);
  const visible = project.takes.filter((t) => filter === "all" || slotsOf(project, t.n)[mode].state === filter);
  const idsToCharge = sel.length ? sel : [focus];
  const est = useMemo(() => estimate(mode, idsToCharge), [estimate, mode, idsToCharge, project.spentCredits]);
  const focusTake = project.takes.find((t) => t.n === focus) ?? project.takes[0]!;
  const fslot = slotsOf(project, focusTake.n)[mode];
  const frameSlot = slotsOf(project, focusTake.n).frame;
  const plateOf = (project.plates ?? []).find((x) => x.id === focusTake.plate);
  const setPlateApproved = useStudio((st) => st.setPlateApproved);
  const model = fslot.model;
  const prev = fslot.history.filter((h) => h.version !== fslot.version).slice(-1)[0];

  const click = (n: number, e: React.MouseEvent) => {
    setFocus(n);
    if (e.shiftKey) {
      const a = visible.findIndex((t) => t.n === focus);
      const b = visible.findIndex((t) => t.n === n);
      const [lo, hi] = a < b ? [a, b] : [b, a];
      setSel(visible.slice(lo, hi + 1).map((t) => t.n));
    } else if (e.metaKey || e.ctrlKey) {
      setSel((cur) => (cur.includes(n) ? cur.filter((x) => x !== n) : [...cur, n]));
    } else {
      setSel([n]);
    }
  };

  const doRegenerate = () => {
    const r = regenerate(mode, idsToCharge);
    setModal(false);
    if (!r.ok) toast.push("error", r.error ?? "No se pudo lanzar la generación.");
    else toast.push("info", `Generando ${idsToCharge.length} ${noun}${idsToCharge.length === 1 ? "" : "s"} · ${fmtCredits(est.total)} cr`);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (modal || /INPUT|TEXTAREA|SELECT/.test(t.tagName) || e.metaKey || e.ctrlKey) return;
      if (e.key.toLowerCase() === "a") approveSlots(mode, idsToCharge);
      if (e.key.toLowerCase() === "r") setModal(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modal, mode, idsToCharge, approveSlots]);

  const staleNote = mode === "frame" && counts.stale > 0 ? "re-abierta por cambios" : undefined;

  return (
    <>
      {mode === "frame" ? (
        <>
          <ShotListModal open={shotOpen} onClose={() => setShotOpen(false)} />
          <FramePromptsModal open={promptsOpen} onClose={() => setPromptsOpen(false)} selected={sel} />
        </>
      ) : null}
      <GateHeader
        code={code}
        actions={
          mode === "frame" ? (
            <>
              <Button variant="g" title="Plano, cámara, plate, personajes y texto sobre video de cada toma, y el inventario de plates" onClick={() => setShotOpen(true)}>
                Shot list con Claude
              </Button>
              <Button variant="g" title="Prompt en inglés y negativo de cada first frame, por lotes, con controles automáticos" onClick={() => setPromptsOpen(true)}>
                Prompts con Claude
              </Button>
            </>
          ) : undefined
        }
        statusNote={staleNote}
        title={mode === "frame" ? "First frames" : "Clips"}
        meta={
          <>
            <MetaItem label="MODELO" value={model.toUpperCase()} />
            {mode === "frame" ? <MetaItem label="BIBLIOTECA" value={`${focusTake.plate} · ${focusTake.characters[0] ? "FO1" : "—"} · V0${fslot.version}`} /> : null}
            <Status kind="ok" label={String(counts.ok)} />
            <Status kind="warn" label={`${counts.stale + counts.review} ${counts.stale ? "obsoletas" : "por revisar"}`} />
            <Status kind="deny" label={`${counts.error} ${counts.error === 1 ? "error" : "errores"}`} />
            <Status kind="run" label={`${counts.running} generando`} />
          </>
        }
      />
      <div style={{ display: "flex", flexWrap: "wrap", flex: "1 1 auto", alignItems: "stretch" }}>
        <section aria-label={`Grilla de ${noun}s`} style={{ flex: "999 1 600px", minWidth: 0, padding: "16px 20px 24px 28px", display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            {FILTERS.map((f) => {
              const n = f.key === "all" ? counts.all : counts[f.key];
              const on = filter === f.key;
              return (
                <button
                  key={f.key}
                  className="btn btn-s"
                  aria-pressed={on}
                  onClick={() => setFilter(f.key)}
                  style={on ? { background: "var(--panel-3)", color: "var(--ink)", border: "1px solid var(--faint)" } : { background: "transparent", color: "var(--muted)", border: "1px solid var(--line)" }}
                >
                  {f.label}{" "}
                  <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                    {n}
                  </span>
                </button>
              );
            })}
            <span style={{ flex: "1 1 auto" }} />
            <div role="group" aria-label="Tamaño de la grilla" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
              <span className="mono" style={{ fontSize: 10, color: "var(--muted)", marginRight: 4 }}>
                TAMAÑO
              </span>
              {SIZES.map((x) => {
                const on = x.key === size;
                return (
                  <button
                    key={x.key}
                    type="button"
                    className="btn btn-s"
                    aria-pressed={on}
                    title={`Grilla ${x.label.toLowerCase()}`}
                    onClick={() => chooseSize(x.key)}
                    style={on ? { background: "var(--client-soft)", color: "var(--client-text)", border: "1px solid var(--client-line)" } : { background: "transparent", color: "var(--muted)", border: "1px solid var(--line)" }}
                  >
                    {x.key.toUpperCase()}
                  </button>
                );
              })}
            </div>
            <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
              {sel.length} {sel.length === 1 ? "SELECCIONADA" : "SELECCIONADAS"}
            </span>
            <Button variant="p" size="s" disabled={sel.length === 0} onClick={() => setModal(true)}>
              Regenerar selección · {fmtCredits(est.total)} cr
            </Button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: `repeat(auto-fill,minmax(min(${sz.min}px,100%),1fr))`, gap: 14 }}>
            {visible.map((t, i) => {
              const s = slotsOf(project, t.n)[mode];
              const st = SLOT_STATUS[s.state];
              const selected = sel.includes(t.n);
              return (
                <div
                  key={t.n}
                  className="row"
                  role="button"
                  tabIndex={0}
                  aria-pressed={selected}
                  aria-label={`${t.shotId} ${t.title}: ${st.label(s.progress)}`}
                  onClick={(e) => click(t.n, e)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && startHover(t.n)}
                  onPointerLeave={() => stopHover(t.n)}
                  onFocus={() => startHover(t.n)}
                  onBlur={() => stopHover(t.n)}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), click(t.n, e as never))}
                  style={{ borderRadius: 14, overflow: "hidden", background: "var(--panel)", cursor: "pointer", border: `1px solid ${selected ? "var(--client-line)" : "var(--line)"}`, boxShadow: selected ? "0 0 0 1px var(--client-line)" : undefined }}
                >
                  <div
                    style={{
                      position: "relative",
                      aspectRatio: "16/9",
                      background:
                        s.state === "running"
                          ? "repeating-linear-gradient(135deg,#1a1920 0 10px,#201e27 10px 20px)"
                          : s.state === "error"
                            ? "var(--panel-2)"
                            : `radial-gradient(120% 90% at ${20 + ((t.n * 7) % 60)}% 30%,${TONES[t.n % 6]},#121116 75%)`,
                      outline: s.state === "stale" ? "1px dashed rgba(224,184,74,.6)" : undefined,
                      outlineOffset: -6,
                    }}
                  >
                    {slotsOf(project, t.n).frame.media ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={mediaUrl(slotsOf(project, t.n).frame.media, sz.thumb)!} alt="" loading="lazy" decoding="async" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: s.state === "running" ? 0.35 : 1 }} />
                    ) : null}
                    {mode === "clip" && hoverN === t.n && s.media && s.state !== "running" && s.state !== "error" ? <HoverClip src={mediaUrl(s.media)!} version={s.version} /> : null}
                    <span className="mono" style={{ position: "absolute", left: 8, top: 8, fontSize: 10, letterSpacing: ".1em", color: "rgba(244,242,245,.85)", textShadow: "0 1px 6px rgba(0,0,0,.8)" }}>
                      {t.shotId}
                    </span>
                    {selected ? (
                      <span style={{ position: "absolute", right: 8, top: 8, width: 20, height: 20, borderRadius: 6, background: "var(--client)", color: "var(--client-ink)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }} aria-hidden="true">
                        ✓
                      </span>
                    ) : null}
                    {s.state === "running" ? (
                      <div style={{ position: "absolute", left: 10, right: 10, bottom: 10, height: 4, borderRadius: 999, background: "rgba(255,255,255,.1)", overflow: "hidden" }}>
                        <div style={{ width: `${s.progress}%`, height: "100%", background: "var(--st-run)" }} />
                      </div>
                    ) : null}
                    {s.state === "error" ? (
                      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <span className="st s-deny">■ Error · reintentar</span>
                      </div>
                    ) : null}
                  </div>
                  <div style={{ padding: "10px 12px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                    <span className="ellipsis" style={{ fontSize: 12, fontWeight: 600 }}>
                      {t.title}
                    </span>
                    <Status kind={st.kind} label={st.label(s.progress)} size={10} />
                  </div>
                </div>
              );
            })}
          </div>
          {visible.length === 0 ? <p className="note">// No hay {noun}s con ese filtro</p> : null}
          <p className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
            // Clic para seleccionar · Shift+clic para rango · Ctrl+clic suma · A aprueba · R regenera
          </p>
        </section>

        <aside aria-label={`${noun[0]!.toUpperCase()}${noun.slice(1)} seleccionado`} style={{ flex: "1 1 360px", maxWidth: "100%", borderLeft: "1px solid var(--line)", padding: "16px 18px", display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div className="eyebrow">Visor</div>
            <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
              {focusTake.n} / {project.takes.length}
            </span>
          </div>
          {mode === "frame" ? (
            <Viewer label={`FRAME ${focusTake.shotId} · V0${fslot.version}`} tone={TONES[focusTake.n % 6]!} image={mediaUrl(fslot.media, 960)} />
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <Viewer small label={`FRAME · V0${frameSlot.version}`} tone={TONES[focusTake.n % 6]!} image={mediaUrl(frameSlot.media, 640)} />
              <Viewer small label={`CLIP · V0${fslot.version}`} tone={TONES[(focusTake.n + 2) % 6]!} video={mediaUrl(fslot.media)} poster={mediaUrl(frameSlot.media, 640)} />
            </div>
          )}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 8 }}>
            <div>
              <div style={{ aspectRatio: "16/9", borderRadius: 8, background: "linear-gradient(135deg,#2a2530,#141317)", border: "1px solid var(--line)" }} />
              <p className="mono" style={{ fontSize: 10, color: "var(--muted)", marginTop: 4 }}>
                {prev ? `V0${prev.version} · ${prev.state.toUpperCase()}` : "SIN VERSIÓN PREVIA"}
              </p>
            </div>
            <div>
              <div style={{ aspectRatio: "16/9", borderRadius: 8, background: `radial-gradient(120% 90% at 30% 30%,${TONES[focusTake.n % 6]},#141317 70%)`, border: "1px solid var(--client-line)", overflow: "hidden" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {frameSlot.media ? <img src={mediaUrl(frameSlot.media, 420)!} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : null}
              </div>
              <p className="mono" style={{ fontSize: 10, color: "var(--client-text)", marginTop: 4 }}>
                V0{fslot.version} · ACTUAL
              </p>
            </div>
          </div>
          {mode === "frame" && plateOf ? (
            <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 10, alignItems: "center" }}>
              <div style={{ aspectRatio: "16/9", borderRadius: 8, overflow: "hidden", background: "var(--panel-2)", border: "1px solid var(--line)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {plateOf.assetId || plateOf.media ? <img src={plateOf.assetId ? assetUrl(project.clientId, plateOf.assetId, 320) : mediaUrl(plateOf.media, 320)!} alt={`Plate ${plateOf.id}`} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : null}
              </div>
              <div>
                <p className="mono" style={{ fontSize: 10, color: "var(--muted)" }}>
                  PLATE {plateOf.id} · {plateOf.action.toUpperCase()}
                </p>
                <p style={{ fontSize: 13, fontWeight: 600 }}>{plateOf.name}</p>
                <button type="button" className="btn btn-s" style={{ marginTop: 6 }} aria-pressed={plateOf.approved} onClick={() => setPlateApproved(plateOf.id, !plateOf.approved)}>
                  {plateOf.approved ? "● Plate aprobada" : "○ Aprobar plate"}
                </button>
              </div>
            </div>
          ) : null}
          <div>
            <span className="lbl">Prompt</span>
            <p style={{ fontSize: 13, color: "var(--muted)", background: "var(--panel)", border: "1px solid var(--line)", borderRadius: 10, padding: "10px 12px" }}>{fslot.prompt}</p>
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <Chip>{focusTake.plate}</Chip>
            {focusTake.characters.map((c) => (
              <Chip key={c}>{c.toUpperCase()}</Chip>
            ))}
            <Chip>{focusTake.shotType.split(" ").slice(-1)[0]!.toUpperCase()}</Chip>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: "auto" }}>
            <Button variant="g" style={{ flex: "1 1 auto" }} onClick={() => {
                addComment({ takeCode: focusTake.shotId, gate: code, body: `Revisar ${noun} de ${focusTake.shotId}` });
                toast.push("info", "Comentario agregado");
              }}>
              Comentar
            </Button>
            <Button variant="g" style={{ flex: "1 1 auto" }} onClick={() => (setSel([focusTake.n]), setModal(true))}>
              Regenerar · {fmtCredits(estimate(mode, [focusTake.n]).total)} cr
            </Button>
            <Button variant="p" style={{ flex: "1 1 100%" }} disabled={fslot.state === "ok" || fslot.state === "running"} onClick={() => (approveSlots(mode, [focusTake.n]), toast.push("ok", `${focusTake.shotId} aprobado`))}>
              Aprobar {noun}
            </Button>
          </div>
        </aside>
      </div>

      <Modal
        open={modal}
        onClose={() => setModal(false)}
        halo
        width={560}
        eyebrow="Confirmar gasto"
        title={`Regenerar ${idsToCharge.length} ${noun}${idsToCharge.length === 1 ? "" : "s"}`}
        footer={
          <>
            <Button variant="g" onClick={() => setModal(false)}>
              Cancelar
            </Button>
            <Button variant="p" disabled={!est.withinBudget} onClick={doRegenerate}>
              Generar ({fmtCredits(est.total)} créditos)
            </Button>
          </>
        }
      >
        <table className="tbl" style={{ marginTop: 16 }}>
          <thead>
            <tr>
              {["Ítem", "Cant.", "Cr / ítem", "Subtotal"].map((h, i) => (
                <th key={h} scope="col" style={{ textAlign: i ? "right" : "left", padding: "6px 0", fontSize: 10, letterSpacing: ".12em" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {est.lines.map((l) => (
              <tr key={l.rate}>
                <td style={{ padding: "9px 0", fontSize: 13 }}>
                  {l.label}{" "}
                  {l.takeCodes.slice(0, 4).map((c) => (
                    <span key={c} className="chip" style={{ marginRight: 4 }}>
                      {c}
                    </span>
                  ))}
                  {l.takeCodes.length > 4 ? <span className="chip">+{l.takeCodes.length - 4}</span> : null}
                  {l.estimated ? <span className="mono" style={{ fontSize: 10, color: "var(--st-warn)" }}> [A CONFIRMAR]</span> : null}
                </td>
                <td className="mono" style={{ textAlign: "right", fontSize: 12, padding: "9px 0" }}>
                  {l.qty}
                </td>
                <td className="mono" style={{ textAlign: "right", fontSize: 12, padding: "9px 0" }}>
                  {fmtCredits(l.creditsEach)}
                </td>
                <td className="mono" style={{ textAlign: "right", fontSize: 12, padding: "9px 0" }}>
                  {fmtCredits(l.subtotal)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 18, gap: 12 }}>
          <span className="mono" style={{ fontSize: 11, letterSpacing: ".1em", color: "var(--muted)" }}>
            TOTAL
          </span>
          <span className="t-display grad-text">{fmtCredits(est.total)} cr</span>
        </div>
        <div style={{ marginTop: 16 }}>
          <div className="mono" style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 11, color: "var(--muted)" }}>PRESUPUESTO RESTANTE</span>
            <span style={{ fontSize: 11, color: est.withinBudget ? "var(--ink)" : "var(--st-deny)" }}>
              {fmtCredits(est.budgetBefore)} → {fmtCredits(est.budgetAfter)}
            </span>
          </div>
          <div style={{ height: 8, borderRadius: 999, background: "var(--panel-3)", marginTop: 8, overflow: "hidden", display: "flex" }}>
            <div style={{ width: `${Math.max(0, (est.budgetAfter / project.budgetCredits) * 100)}%`, background: "var(--ink)" }} />
            <div style={{ width: `${Math.min(100, (est.total / project.budgetCredits) * 100)}%`, background: "var(--client)" }} />
          </div>
          <p className="mono" style={{ fontSize: 11, color: "var(--muted)", marginTop: 8 }}>
            // Tiempo estimado: {fmtEta(est.etaSeconds)} · Se reemplaza la versión actual, la anterior queda en el historial
          </p>
          {!est.withinBudget ? (
            <p className="mono" style={{ fontSize: 11, color: "var(--st-deny)", marginTop: 6 }}>
              ■ El lote supera el presupuesto restante ({fmtCredits(remainingCredits(project))} cr)
            </p>
          ) : null}
        </div>
      </Modal>
    </>
  );
}

/** Vista previa del clip al pasar el mouse: se reproduce en silencio y en bucle sobre el first frame, que se ve hasta que llega el primer cuadro. */
function HoverClip({ src, version }: { src: string; version: number }) {
  const [ready, setReady] = useState(false);
  return (
    <>
      <video
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        onLoadedData={() => setReady(true)}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", background: "transparent", opacity: ready ? 1 : 0, transition: "opacity .15s" }}
      />
      <span className="mono" style={{ position: "absolute", right: 8, bottom: 8, fontSize: 9, letterSpacing: ".1em", color: "rgba(244,242,245,.9)", textShadow: "0 1px 6px rgba(0,0,0,.9)", pointerEvents: "none" }}>
        {ready ? "▶ CLIP" : "CARGANDO…"} · V0{version}
      </span>
    </>
  );
}

function Viewer({ label, tone, small, image, video, poster }: { label: string; tone: string; small?: boolean; image?: string | null; video?: string | null; poster?: string | null }) {
  return (
    <div style={{ position: "relative", aspectRatio: "16/9", borderRadius: 12, background: `radial-gradient(120% 90% at 30% 30%,${tone},#141317 70%)`, border: "1px solid var(--line)", overflow: "hidden" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {image ? <img src={image} alt={label} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} /> : null}
      {video ? <video src={video} poster={poster ?? undefined} controls preload="none" playsInline aria-label={label} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", background: "#000" }} /> : null}
      <CornerMarks />
      {!image && !video ? (
        <span className="mono" style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", fontSize: small ? 9 : 11, color: "var(--muted)", letterSpacing: ".1em", whiteSpace: "nowrap" }}>
          {label}
        </span>
      ) : (
        <span className="mono" style={{ position: "absolute", left: 14, bottom: 10, fontSize: 10, color: "rgba(244,242,245,.9)", letterSpacing: ".1em", textShadow: "0 1px 6px rgba(0,0,0,.9)", pointerEvents: "none" }}>
          {label}
        </span>
      )}
    </div>
  );
}
