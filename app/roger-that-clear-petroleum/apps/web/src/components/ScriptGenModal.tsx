"use client";

import { useMemo, useRef, useState } from "react";
import { diffScripts, type ScriptDiffRow } from "@rt/core";
import { formatMinSec } from "@rt/schema";
import { Button, Modal, Status, TextArea, useToast } from "@rt/ui";
import type { ScriptResponse } from "@/app/api/script/route";
import { fileToBase64, sourceFor } from "@/lib/source";
import { useSettings } from "@/store/settings";
import { useStudio } from "@/store/studio";

const KIND_LABEL: Record<ScriptDiffRow["kind"], string> = { igual: "Sin cambios", cambiada: "Cambiada", nueva: "Nueva", quitada: "Quitada" };

/**
 * Etapa 1 · Guion con Claude (spec §7.2). Se adjunta el PDF del cliente (o se pega el contenido), Claude arma la tabla de
 * tomas y los validadores la revisan (hasta 3 rondas). Antes de aplicarla se ve el diff contra el guion actual: nada cambia solo.
 */
export function ScriptGenModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ws = useStudio((s) => s.ws);
  const slug = useStudio((s) => s.activeSlug);
  const apply = useStudio((s) => s.applyAssistant);
  const model = useSettings((s) => s.model);
  const overrides = useSettings((s) => s.overrides);
  const toast = useToast();
  const project = ws.project;

  const remembered = sourceFor(slug);
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState("");
  const [cast, setCast] = useState("");
  const [feedback, setFeedback] = useState("");
  const [useCurrent, setUseCurrent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [res, setRes] = useState<ScriptResponse | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [confirmLoss, setConfirmLoss] = useState(false);
  const aborter = useRef<AbortController | null>(null);

  const src = file ?? remembered ?? null;
  const hasTakes = project.takes.length > 0;
  const hasAssets = Object.values(project.slots).some((s) => s.frame.state !== "idle" || s.clip.state !== "idle" || s.vo.state !== "idle");
  const canRun = !busy && (!!src || text.trim().length > 20 || (useCurrent && hasTakes));

  const diff = useMemo(() => (res ? diffScripts(project.takes, res.draft) : null), [res, project.takes]);

  const run = async () => {
    setBusy(true);
    setErr(null);
    setRes(null);
    setConfirmLoss(false);
    const ctl = new AbortController();
    aborter.current = ctl;
    try {
      let pdf: { name: string; base64: string } | undefined;
      if (src) {
        if (!/\.pdf$/i.test(src.name)) throw new Error("Claude lee PDF. Convertí el PPT a PDF y adjuntalo de nuevo (o pegá el contenido).");
        pdf = { name: src.name, base64: await fileToBase64(src) };
      }
      const r = await fetch("/api/script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: ctl.signal,
        body: JSON.stringify({ model, overrides, clientName: ws.client.name, rules: ws.client.continuityRules.map((x) => x.text), project, pdf, sourceText: text || undefined, cast: cast || undefined, feedback: feedback || undefined, useCurrent: useCurrent && hasTakes }),
      });
      const data = (await r.json()) as ScriptResponse & { message?: string };
      if (!r.ok) setErr(data.message ?? "No se pudo generar el guion.");
      else setRes(data);
    } catch (e) {
      if (!(e instanceof DOMException && e.name === "AbortError")) setErr(e instanceof Error ? e.message : "No se pudo generar el guion.");
    } finally {
      setBusy(false);
    }
  };

  const close = () => {
    aborter.current?.abort();
    onClose();
  };

  const doApply = () => {
    if (!res) return;
    const r = apply({ type: "set_script", takes: res.draft });
    if (!r.ok) return void toast.push("error", r.error ?? "No se pudo aplicar el guion.");
    toast.push("ok", `Guion aplicado: ${res.draft.length} tomas · ${formatMinSec(res.report.totalSeconds)}`);
    setRes(null);
    onClose();
  };

  const rows = diff ? (showAll || !hasTakes ? diff.rows : diff.rows.filter((r) => r.kind !== "igual")) : [];
  const blocking = res ? res.report.results.filter((r) => res.report.blocking.includes(r.id)) : [];

  return (
    <Modal
      open={open}
      onClose={close}
      corners
      width={880}
      eyebrow="G1 · Guion"
      title="Generar el guion con Claude"
      footer={
        <>
          <Button variant="g" onClick={close}>
            {busy ? "Cancelar" : "Cerrar"}
          </Button>
          {res ? (
            <>
              <Button variant="g" onClick={() => setRes(null)}>
                Volver a pedir
              </Button>
              <Button variant="p" disabled={hasAssets && hasTakes && !confirmLoss} onClick={doApply}>
                Aplicar guion
              </Button>
            </>
          ) : (
            <Button variant="p" disabled={!canRun} loading={busy} onClick={run}>
              Generar guion
            </Button>
          )}
        </>
      }
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 16, maxHeight: "68vh", overflowY: "auto", paddingRight: 4 }}>
        {!res ? (
          <>
            <div>
              <span className="lbl">PDF del cliente</span>
              <input className="field" type="file" accept=".pdf,application/pdf" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
              <p className="note" style={{ fontSize: 11, marginTop: 6 }}>
                {src ? `// Se usa ${src.name}.` : "// Sin PDF: pegá el contenido abajo."} Claude lo lee en el servidor; el manual de marca no se envía.
              </p>
            </div>
            <TextArea label="O pegá el contenido del material" rows={4} value={text} onChange={(e) => setText(e.target.value)} placeholder="Opcional si adjuntaste el PDF" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <TextArea label="Cast pedido (opcional)" rows={2} value={cast} onChange={(e) => setCast(e.target.value)} placeholder="Ej.: Yamila (23) y Gabriela, de HSE" />
              <TextArea label="Feedback a aplicar (opcional)" rows={2} value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="Ej.: acortá la introducción, sacá el dato del 94 %" />
            </div>
            {hasTakes ? (
              <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 13 }}>
                <input type="checkbox" checked={useCurrent} onChange={(e) => setUseCurrent(e.target.checked)} />
                Partir del guion actual ({project.takes.length} tomas) y aplicar el feedback
              </label>
            ) : null}
            <p className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
              // Topes del proyecto: hasta {formatMinSec(project.settings.maxDurationSec)} en total · tomas de {project.settings.minShotSeconds} a {project.settings.maxShotSeconds} s · ≤ {project.settings.maxWords} palabras
              <br />
              // Costo: solo tokens de LLM (centavos) con {model}. No gasta créditos de generación. Si algo no cumple los controles, se corrige solo (hasta 3 rondas).
            </p>
            {busy ? (
              <p className="st s-run" role="status">
                ◐ Claude está armando y revisando el guion… puede tardar un minuto
              </p>
            ) : null}
            {err ? (
              <div className="panel" style={{ padding: "10px 14px", borderColor: "rgba(224,184,74,.5)" }} role="alert">
                <Status kind="warn" label="No se pudo generar el guion" />
                <p style={{ fontSize: 13, marginTop: 6 }}>{err}</p>
              </div>
            ) : null}
          </>
        ) : (
          <>
            <div className="mono" style={{ fontSize: 12, display: "flex", gap: 16, flexWrap: "wrap" }}>
              <span>{res.draft.length} TOMAS</span>
              <span>{formatMinSec(res.report.totalSeconds)} / TOPE {formatMinSec(project.settings.maxDurationSec)}</span>
              <span>{res.rounds} {res.rounds === 1 ? "RONDA" : "RONDAS"}</span>
              <span>{(res.usage.input + res.usage.output).toLocaleString("es-AR")} TOKENS</span>
            </div>
            {res.converged ? (
              <Status kind="ok" label={`Pasa los controles automáticos (${res.report.errors} errores · ${res.report.warnings} avisos)`} />
            ) : (
              <div className="panel" style={{ padding: "10px 14px", borderColor: "rgba(224,184,74,.5)" }}>
                <Status kind="warn" label="No cumple todos los controles después de 3 rondas" />
                <ul style={{ margin: "8px 0 0 18px", fontSize: 13 }}>
                  {blocking.map((b) => (
                    <li key={b.id}>
                      {b.message} <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>{b.meta}</span>
                    </li>
                  ))}
                </ul>
                <p className="note" style={{ fontSize: 11, marginTop: 6 }}>// Podés aplicarlo y corregir esas tomas a mano en G1, o volver a pedir con feedback.</p>
              </div>
            )}

            {hasTakes && diff ? (
              <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap", fontSize: 12 }} className="mono">
                <span>{diff.changed} CAMBIADAS</span>
                <span>{diff.added} NUEVAS</span>
                <span>{diff.removed} QUITADAS</span>
                <span>{diff.deltaSeconds >= 0 ? "+" : "−"}{Math.abs(diff.deltaSeconds)} S EN TOTAL</span>
                <label style={{ marginLeft: "auto", display: "inline-flex", gap: 6, alignItems: "center" }}>
                  <input type="checkbox" checked={showAll} onChange={(e) => setShowAll(e.target.checked)} /> Ver también las iguales
                </label>
              </div>
            ) : null}

            <div style={{ border: "1px solid var(--line)", borderRadius: 8, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr className="mono" style={{ textAlign: "left", color: "var(--muted)", fontSize: 10 }}>
                    <th style={{ padding: "6px 10px", width: 46 }}>#</th>
                    <th>LOCUCIÓN{hasTakes ? " (− QUITADO · + AGREGADO)" : ""}</th>
                    <th style={{ width: 64 }}>SEG.</th>
                    <th style={{ width: 110 }}>ESTADO</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => {
                    const t = res.draft[r.n - 1];
                    return (
                      <tr key={r.n} style={{ borderTop: "1px solid var(--line)", verticalAlign: "top" }}>
                        <td className="mono" style={{ padding: "7px 10px" }}>{String(r.n).padStart(2, "0")}</td>
                        <td style={{ padding: "7px 0" }}>
                          {t ? <div className="mono" style={{ fontSize: 10, color: "var(--muted)" }}>{t.module} · {t.title} · {t.shot_type}</div> : null}
                          {hasTakes ? (
                            r.ops.map((o, i) =>
                              o.op === "eq" ? (
                                <span key={i}>{o.text} </span>
                              ) : o.op === "del" ? (
                                <del key={i} style={{ color: "var(--st-deny)" }} aria-label="quitado">
                                  <span aria-hidden="true">−</span>{o.text}{" "}
                                </del>
                              ) : (
                                <ins key={i} style={{ color: "var(--st-ok)", textDecoration: "underline" }} aria-label="agregado">
                                  <span aria-hidden="true">+</span>{o.text}{" "}
                                </ins>
                              ),
                            )
                          ) : (
                            <span>{r.after}</span>
                          )}
                        </td>
                        <td className="mono" style={{ fontSize: 12 }}>
                          {r.secondsAfter ?? r.secondsBefore}
                          {r.kind === "cambiada" && r.secondsBefore !== r.secondsAfter ? <span style={{ color: "var(--muted)" }}> ({r.secondsBefore})</span> : null}
                        </td>
                        <td>{hasTakes ? <Status kind={r.kind === "igual" ? "idle" : r.kind === "quitada" ? "deny" : "warn"} label={KIND_LABEL[r.kind]} size={10} /> : null}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {rows.length === 0 ? <p className="note" style={{ padding: 12 }}>// El guion nuevo es idéntico al actual.</p> : null}
            </div>

            {hasTakes && hasAssets ? (
              <label className="panel" style={{ padding: "10px 14px", display: "flex", gap: 10, alignItems: "center", fontSize: 13, borderColor: "rgba(224,184,74,.5)" }}>
                <input type="checkbox" checked={confirmLoss} onChange={(e) => setConfirmLoss(e.target.checked)} />
                <span>
                  <strong>Aplicar reemplaza el guion y reinicia lo generado</strong> (first frames, clips y voces de las tomas actuales). Entiendo y quiero continuar.
                </span>
              </label>
            ) : null}
          </>
        )}
      </div>
    </Modal>
  );
}
