"use client";

import type { BatchEstimate } from "@rt/providers";
import { Button, Modal } from "@rt/ui";
import { fmtCredits, fmtEta } from "@/lib/format";

/** «Confirmar gasto»: ítems, cantidad, créditos por ítem y subtotal; total con degradé de marca (PDF, «Modal de costo»). */
export function CostModal({
  open,
  onClose,
  onConfirm,
  title,
  estimate: est,
  budgetTotal,
  note,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  estimate: BatchEstimate;
  budgetTotal: number;
  note?: string;
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      halo
      width={560}
      eyebrow="Confirmar gasto"
      title={title}
      footer={
        <>
          <Button variant="g" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="p" disabled={!est.withinBudget || est.total === 0} onClick={onConfirm}>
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
                {l.label} {l.estimated ? <span className="mono" style={{ fontSize: 10, color: "var(--st-warn)" }}>[A CONFIRMAR]</span> : null}
              </td>
              <td className="mono" style={{ textAlign: "right", fontSize: 12, padding: "9px 0" }}>{l.qty}</td>
              <td className="mono" style={{ textAlign: "right", fontSize: 12, padding: "9px 0" }}>{fmtCredits(l.creditsEach)}</td>
              <td className="mono" style={{ textAlign: "right", fontSize: 12, padding: "9px 0" }}>{fmtCredits(l.subtotal)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 18, gap: 12 }}>
        <span className="mono" style={{ fontSize: 11, letterSpacing: ".1em", color: "var(--muted)" }}>TOTAL</span>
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
          <div style={{ width: `${Math.max(0, (est.budgetAfter / budgetTotal) * 100)}%`, background: "var(--ink)" }} />
          <div style={{ width: `${Math.min(100, (est.total / budgetTotal) * 100)}%`, background: "var(--client)" }} />
        </div>
        <p className="mono" style={{ fontSize: 11, color: "var(--muted)", marginTop: 8 }}>
          // Tiempo estimado: {fmtEta(est.etaSeconds)} · {note ?? "Se reemplaza la versión actual, la anterior queda en el historial"}
        </p>
        {!est.withinBudget ? (
          <p className="mono" style={{ fontSize: 11, color: "var(--st-deny)", marginTop: 6 }}>■ El lote supera el presupuesto restante</p>
        ) : null}
      </div>
    </Modal>
  );
}
