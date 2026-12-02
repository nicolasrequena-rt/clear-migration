/**
 * Estados de la app. Siempre van con marcador + texto mono, nunca solo por color (PDF, «Componentes y estados»).
 */
export type StatusKind = "ok" | "rev" | "warn" | "deny" | "idle" | "run" | "info" | "locked";

export interface StatusDef {
  mark: string;
  label: string;
  cls: string;
  /** Variable CSS del color (para marcadores sueltos). */
  color: string;
}

export const STATUS: Record<StatusKind, StatusDef> = {
  ok: { mark: "●", label: "Aprobada", cls: "s-ok", color: "var(--st-ok)" },
  rev: { mark: "◆", label: "En revisión", cls: "s-rev", color: "var(--client-text)" },
  warn: { mark: "◐", label: "Por revisar", cls: "s-warn", color: "var(--st-warn)" },
  deny: { mark: "■", label: "Rechazada", cls: "s-deny", color: "var(--st-deny)" },
  idle: { mark: "○", label: "Pendiente", cls: "s-idle", color: "var(--muted)" },
  run: { mark: "⟳", label: "Generando", cls: "s-run", color: "var(--st-run-text)" },
  info: { mark: "●", label: "Info", cls: "s-info", color: "var(--st-info)" },
  locked: { mark: "○", label: "Bloqueada", cls: "s-idle", color: "var(--muted)" },
};

export function btnClass(variant: "p" | "g" | "d" | "t" = "g", size: "m" | "s" = "m", extra = ""): string {
  return ["btn", `btn-${variant}`, size === "s" ? "btn-s" : "", extra].filter(Boolean).join(" ");
}
