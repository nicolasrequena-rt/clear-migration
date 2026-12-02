export type Severity = "ok" | "warn" | "error";

/** Todo validador devuelve esto (spec §7.9): `{ok, severity, message, takeIds[]}`. */
export interface ValidationResult {
  id: string;
  ok: boolean;
  severity: Severity;
  message: string;
  /** Línea mono chica: códigos de toma y dato clave. */
  meta: string;
  takeIds: number[];
}

export function result(
  id: string,
  severity: Severity,
  message: string,
  meta: string,
  takeIds: number[] = [],
): ValidationResult {
  return { id, ok: severity === "ok", severity, message, meta, takeIds };
}

export interface IssueCounts {
  ok: number;
  warn: number;
  error: number;
}

/** Cuenta tomas (no validadores): una toma con error y aviso cuenta como error. */
export function countByTake(results: ValidationResult[], totalTakes: number): IssueCounts {
  const err = new Set<number>();
  const warn = new Set<number>();
  let globalWarn = 0;
  let globalErr = 0;
  for (const r of results) {
    if (r.severity === "ok") continue;
    if (r.takeIds.length === 0) {
      if (r.severity === "error") globalErr++;
      else globalWarn++;
      continue;
    }
    for (const t of r.takeIds) (r.severity === "error" ? err : warn).add(t);
  }
  for (const t of err) warn.delete(t);
  const flagged = err.size + warn.size;
  return {
    ok: Math.max(0, totalTakes - flagged),
    warn: warn.size + globalWarn,
    error: err.size + globalErr,
  };
}
