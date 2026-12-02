"use client";

import { useState, type ReactNode } from "react";
import { checkApprove, gateIssues, gateOf } from "@rt/core";
import { GATE_META, type GateCode } from "@rt/schema";
import { Button, Modal, Status, TextArea, useToast } from "@rt/ui";
import { GATE_STATUS_KIND } from "@/components/AppShell";
import { useStudio } from "@/store/studio";

interface Props {
  code: GateCode;
  /** Datos propios de la pantalla (modelo, total, conteos…) en la línea de estado mono. */
  meta?: ReactNode;
  /** Texto extra junto al estado («re-abierta por cambios»). */
  statusNote?: string;
  /** Cambia el título (G5/G6 usan «G5 · Edit» en una sola línea). */
  title?: string;
  /** Botones adicionales a la izquierda de los de decisión. */
  actions?: ReactNode;
}

const Meta = ({ label, value }: { label: string; value: ReactNode }) => (
  <span style={{ fontSize: 11, color: "var(--muted)" }}>
    {label} <span style={{ color: "var(--ink)" }}>{value}</span>
  </span>
);
export { Meta as MetaItem };

/**
 * Cabecera común de G1–G7 (PDF, «Estructura de la app»): eyebrow «Puerta 0N · GN», título en Archivo 800 de 28 px,
 * «Rechazar con comentario» (fantasma) y «Aprobar puerta» (primario), y una línea de estado mono.
 */
export function GateHeader({ code, meta, statusNote, title, actions }: Props) {
  const project = useStudio((s) => s.ws.project);
  const approve = useStudio((s) => s.approveGate);
  const reject = useStudio((s) => s.rejectGate);
  const reopen = useStudio((s) => s.reopenGate);
  const toast = useToast();
  const gate = gateOf(project, code);
  const issues = gateIssues(project, code);
  const check = checkApprove(project, code, issues);
  const [justOpen, setJustOpen] = useState(false);
  const [rejOpen, setRejOpen] = useState(false);
  const [text, setText] = useState("");
  const kind = GATE_STATUS_KIND[gate.status];
  const open = issues.warn + issues.error;
  const approved = gate.status === "aprobada";

  const doApprove = (justification?: string) => {
    const r = approve(code, justification);
    if (!r.ok) {
      toast.push("error", r.error ?? "No se pudo aprobar.");
      return;
    }
    toast.push("ok", `${code} · ${GATE_META[code].name} aprobada`, () => reopen(code));
    setJustOpen(false);
    setText("");
  };

  const onApprove = () => (check.needsJustification ? setJustOpen(true) : doApprove());

  const onReject = () => {
    const r = reject(code, text);
    if (!r.ok) {
      toast.push("error", r.error ?? "No se pudo rechazar.");
      return;
    }
    toast.push("warn", `${code} rechazada: queda el comentario en el historial`);
    setRejOpen(false);
    setText("");
  };

  return (
    <>
      <div style={{ padding: "20px 28px 16px", borderBottom: "1px solid var(--line)", display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: 16 }}>
          <div style={{ flex: "1 1 360px", minWidth: 0 }}>
            <div className="eyebrow" style={{ color: "var(--client-text)" }}>
              Puerta {GATE_META[code].n} · {code}
            </div>
            <h1 className="t-screen" style={{ marginTop: 6 }}>
              {title ?? GATE_META[code].name}
            </h1>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
            {actions}
            {approved ? (
              <Button variant="g" onClick={() => reopen(code)}>
                Reabrir puerta
              </Button>
            ) : (
              <>
                <Button variant="g" disabled={gate.status === "bloqueada"} onClick={() => setRejOpen(true)}>
                  Rechazar con comentario
                </Button>
                <Button variant="p" disabled={!check.allowed} aria-describedby={check.reason ? `why-${code}` : undefined} onClick={onApprove}>
                  Aprobar puerta
                </Button>
              </>
            )}
          </div>
        </div>
        <div className="mono" style={{ display: "flex", flexWrap: "wrap", gap: "8px 22px", alignItems: "center" }}>
          <Status kind={kind} label={`${STATUS_LABEL[gate.status]}${statusNote ? ` · ${statusNote}` : ""}`} />
          {gate.reviewer ? <Meta label="RESPONSABLE" value={gate.reviewer.toUpperCase()} /> : null}
          <Meta label="VERSIÓN" value={gate.version} />
          {meta}
          {check.reason ? (
            <span id={`why-${code}`} style={{ fontSize: 11, color: "var(--muted)" }}>
              // {check.reason}
            </span>
          ) : null}
          {gate.status === "rechazada" && gate.comment ? (
            <span style={{ fontSize: 11, color: "var(--st-deny)" }}>■ «{gate.comment}»</span>
          ) : null}
          {approved && gate.justification ? (
            <span style={{ fontSize: 11, color: "var(--st-warn)" }} title={gate.justification}>
              ◐ aprobada con alertas · «{gate.justification}»
            </span>
          ) : null}
        </div>
      </div>

      <Modal
        open={justOpen}
        onClose={() => setJustOpen(false)}
        corners
        eyebrow={<span style={{ color: "var(--st-warn)" }}>Aprobar con alertas</span>}
        title={`Hay ${open} ${open === 1 ? "alerta abierta" : "alertas abiertas"} en ${code}`}
        footer={
          <>
            <Button variant="g" onClick={() => setJustOpen(false)}>
              Cancelar
            </Button>
            <Button variant="p" disabled={text.trim().length === 0} onClick={() => doApprove(text)}>
              Aprobar con justificación
            </Button>
          </>
        }
      >
        <p style={{ color: "var(--muted)", marginTop: 8 }}>
          {issues.warn} {issues.warn === 1 ? "aviso" : "avisos"} y {issues.error} {issues.error === 1 ? "error" : "errores"}. Si aprobás igual, dejá una justificación: queda en el historial de la puerta.
        </p>
        <div style={{ marginTop: 16 }}>
          <TextArea label="Justificación (obligatoria)" rows={3} placeholder="Por qué se aprueba con alertas…" value={text} onChange={(e) => setText(e.target.value)} />
        </div>
      </Modal>

      <Modal
        open={rejOpen}
        onClose={() => setRejOpen(false)}
        corners
        eyebrow={<span style={{ color: "var(--mag)" }}>Rechazar puerta</span>}
        title={`¿Qué hay que corregir en ${code}?`}
        footer={
          <>
            <Button variant="g" onClick={() => setRejOpen(false)}>
              Cancelar
            </Button>
            <Button variant="d" disabled={text.trim().length === 0} onClick={onReject}>
              Rechazar con comentario
            </Button>
          </>
        }
      >
        <p style={{ color: "var(--muted)", marginTop: 8 }}>El comentario es obligatorio y queda en el historial. La puerta vuelve a quien la generó.</p>
        <div style={{ marginTop: 16 }}>
          <TextArea label="Comentario (obligatorio)" rows={3} placeholder="Qué falta o qué está mal…" value={text} onChange={(e) => setText(e.target.value)} />
        </div>
      </Modal>
    </>
  );
}

const STATUS_LABEL = {
  aprobada: "Aprobada",
  en_revision: "En revisión",
  pendiente: "Pendiente",
  rechazada: "Rechazada",
  bloqueada: "Bloqueada",
} as const;
