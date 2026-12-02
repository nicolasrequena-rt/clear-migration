import { GATE_CODES, GATE_META, type Gate, type GateCode, type GateEvent, type Project, type ProjectStatus } from "@rt/schema";

export class GateError extends Error {
  constructor(
    public readonly code: "justification_required" | "comment_required" | "blocked" | "prerequisite" | "unknown_gate",
    message: string,
  ) {
    super(message);
    this.name = "GateError";
  }
}

export interface IssueCount {
  warn: number;
  error: number;
}

export function gateOf(project: Project, code: GateCode): Gate {
  const g = project.gates.find((x) => x.code === code);
  if (!g) throw new GateError("unknown_gate", `No existe la puerta ${code}`);
  return g;
}

/** Puertas G1–G6 que todavía no están aprobadas: lo que bloquea G7 («Faltan 4 puertas»). */
export function missingGates(project: Project): GateCode[] {
  return GATE_CODES.filter((c) => c !== "G7" && gateOf(project, c).status !== "aprobada");
}

export function approvedCount(project: Project): number {
  return project.gates.filter((g) => g.status === "aprobada").length;
}

/** Puertas obligatorias anteriores a `code` que faltan aprobar. */
export function missingPrerequisites(project: Project, code: GateCode): GateCode[] {
  const idx = GATE_CODES.indexOf(code);
  return GATE_CODES.slice(0, idx).filter((c) => GATE_META[c].mandatory && gateOf(project, c).status !== "aprobada");
}

export interface ApproveCheck {
  allowed: boolean;
  /** Hay alertas abiertas: se puede aprobar, pero con justificación. */
  needsJustification: boolean;
  reason: string | null;
}

export function checkApprove(project: Project, code: GateCode, issues: IssueCount = { warn: 0, error: 0 }): ApproveCheck {
  if (project.takes.length === 0 && code !== "G7") {
    return { allowed: false, needsJustification: false, reason: "Todavía no hay tomas: armá el guion en G1" };
  }
  if (code === "G7") {
    const missing = missingGates(project);
    if (missing.length > 0) {
      return { allowed: false, needsJustification: false, reason: `Faltan ${missing.length} ${missing.length === 1 ? "puerta" : "puertas"}` };
    }
  }
  const prereq = missingPrerequisites(project, code);
  if (prereq.length > 0) {
    return { allowed: false, needsJustification: false, reason: `Primero aprobá ${prereq.join(", ")}` };
  }
  return { allowed: true, needsJustification: issues.warn + issues.error > 0, reason: null };
}

export interface DecisionOptions {
  by: string;
  /** ISO. Se pasa de afuera para que la función siga siendo pura. */
  at: string;
  justification?: string;
  issues?: IssueCount;
}

function patchGate(project: Project, code: GateCode, patch: (g: Gate) => Gate): Project {
  return { ...project, gates: project.gates.map((g) => (g.code === code ? patch(g) : g)) };
}

/** Aprueba una puerta. Con alertas abiertas exige justificación (queda en el historial). */
export function approveGate(project: Project, code: GateCode, opts: DecisionOptions): Project {
  const check = checkApprove(project, code, opts.issues);
  if (!check.allowed) throw new GateError(check.reason?.startsWith("Faltan") ? "blocked" : "prerequisite", check.reason ?? "No se puede aprobar");
  const justification = opts.justification?.trim() ?? "";
  if (check.needsJustification && justification.length === 0) {
    throw new GateError("justification_required", "Hay alertas abiertas: dejá una justificación para aprobar.");
  }
  const ev: GateEvent = {
    at: opts.at,
    by: opts.by,
    action: check.needsJustification ? "aprobar_con_alertas" : "aprobar",
    comment: check.needsJustification ? justification : null,
  };
  const next = patchGate(project, code, (g) => ({
    ...g,
    status: "aprobada",
    reviewer: opts.by,
    decidedAt: opts.at,
    comment: null,
    justification: check.needsJustification ? justification : null,
    history: [...g.history, ev],
  }));
  return unlockDownstream(next);
}

/** Rechaza con comentario obligatorio. Devuelve la puerta a `rechazada` y bloquea G7 de nuevo. */
export function rejectGate(project: Project, code: GateCode, opts: Omit<DecisionOptions, "justification"> & { comment: string }): Project {
  const comment = opts.comment.trim();
  if (comment.length === 0) throw new GateError("comment_required", "El rechazo necesita un comentario.");
  const next = patchGate(project, code, (g) => ({
    ...g,
    status: "rechazada",
    reviewer: opts.by,
    decidedAt: opts.at,
    comment,
    history: [...g.history, { at: opts.at, by: opts.by, action: "rechazar", comment }],
  }));
  return lockDownstream(next);
}

/** Vuelve a abrir una puerta aprobada (p. ej. G1 para corregir un dato). Bloquea G7 de nuevo. */
export function reopenGate(project: Project, code: GateCode, opts: { by: string; at: string; comment?: string }): Project {
  const next = patchGate(project, code, (g) => ({
    ...g,
    status: "en_revision",
    decidedAt: null,
    justification: null,
    history: [...g.history, { at: opts.at, by: opts.by, action: "reabrir", comment: opts.comment ?? null }],
  }));
  return lockDownstream(next);
}

/** G7 se habilita cuando G1–G6 están aprobadas; si se desaprueba algo, vuelve a bloquearse. */
export function unlockDownstream(project: Project): Project {
  const g7 = gateOf(project, "G7");
  if (g7.status === "bloqueada" && missingGates(project).length === 0) {
    return patchGate(project, "G7", (g) => ({ ...g, status: "en_revision", mode: "manual" }));
  }
  return project;
}

export function lockDownstream(project: Project): Project {
  const g7 = gateOf(project, "G7");
  if (g7.status !== "aprobada" && missingGates(project).length > 0) {
    return patchGate(project, "G7", (g) => ({ ...g, status: "bloqueada", mode: "bloqueada" }));
  }
  return project;
}

/** Estado del proyecto (spec §5.1) a partir de las puertas: la primera que no está aprobada. */
export function deriveProjectStatus(project: Project): ProjectStatus {
  const order: GateCode[] = ["G1", "G2", "G3", "G4", "G5", "G6", "G7"];
  const first = order.find((c) => gateOf(project, c).status !== "aprobada");
  if (!first) return "delivered";
  return first;
}

/** Puertas «actuales» (en revisión), p. ej. «G3 · G4 en paralelo». */
export function activeGates(project: Project): GateCode[] {
  return project.gates.filter((g) => g.status === "en_revision").map((g) => g.code);
}
