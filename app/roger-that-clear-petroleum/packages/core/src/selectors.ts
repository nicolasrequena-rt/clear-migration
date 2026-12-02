import type { AssetSlot, GateCode, Project, SlotState, Take, TakeSlots } from "@rt/schema";
import { detectOverlaps } from "@rt/timeline";
import { reviewVoice, validateScript, countByTake, type IssueCounts, type ValidationResult } from "@rt/validators";

export type SlotKind = "frame" | "clip";

export function slotsOf(project: Project, n: number): TakeSlots {
  const s = project.slots[String(n)];
  if (!s) throw new Error(`La toma ${n} no tiene slots`);
  return s;
}

export interface SlotFilterCounts {
  all: number;
  review: number;
  stale: number;
  error: number;
  ok: number;
  running: number;
}

export function slotCounts(project: Project, kind: SlotKind): SlotFilterCounts {
  const c: SlotFilterCounts = { all: 0, review: 0, stale: 0, error: 0, ok: 0, running: 0 };
  for (const t of project.takes) {
    const st: SlotState = slotsOf(project, t.n)[kind].state;
    c.all++;
    if (st === "review") c.review++;
    else if (st === "stale") c.stale++;
    else if (st === "error") c.error++;
    else if (st === "ok") c.ok++;
    else if (st === "running") c.running++;
  }
  return c;
}

export type SlotFilter = "all" | "review" | "stale" | "error" | "ok";

export function matchesFilter(slot: AssetSlot, f: SlotFilter): boolean {
  if (f === "all") return true;
  return slot.state === f;
}

export function scriptValidation(project: Project): { results: ValidationResult[]; counts: IssueCounts } {
  const results = validateScript(project.takes, project.settings, project.facts);
  return { results, counts: countByTake(results, project.takes.length) };
}

/** Cuántas voces están en cada veredicto (header de G4). */
export function voiceCounts(project: Project): { ok: number; warn: number; deny: number } {
  const c = { ok: 0, warn: 0, deny: 0 };
  for (const t of project.takes) {
    const vo = slotsOf(project, t.n).vo;
    if (vo.state === "idle" || vo.state === "running") continue;
    c[reviewVoice(t, vo).kind]++;
  }
  return c;
}

export function totalSeconds(takes: Take[]): number {
  return takes.reduce((a, t) => a + t.seconds, 0);
}

export function remainingCredits(project: Project): number {
  return project.budgetCredits - project.spentCredits;
}

export function budgetPct(project: Project): number {
  return Math.round((project.spentCredits / project.budgetCredits) * 100);
}

/** Alertas de «Para resolver» del Resumen, derivadas del estado real del proyecto. */
export interface SummaryAlert {
  id: string;
  kind: "warn" | "deny" | "info";
  message: string;
  meta: string;
  cta: string;
  href: "g1" | "g2" | "g3" | "g4" | "g5" | "g6";
}

export function summaryAlerts(project: Project): SummaryAlert[] {
  const out: SummaryAlert[] = [];
  for (const t of project.takes) {
    const s = slotsOf(project, t.n);
    const vo = reviewVoice(t, s.vo);
    if (s.vo.state !== "idle" && vo.kind === "warn") {
      out.push({
        id: `vo-${t.n}`,
        kind: "warn",
        message: `La voz de la toma ${t.n} dura ${vo.overBy.toFixed(1).replace(".", ",")} s más que la toma. Regenerala más pausada.`,
        meta: `${t.shotId} · G4 VOZ`,
        cta: "Ver toma",
        href: "g4",
      });
    }
    if (s.clip.state === "error") {
      out.push({
        id: `clip-${t.n}`,
        kind: "deny",
        message: `No se pudo generar el clip de la toma ${t.n}. Reintentá o cambiá el modelo.`,
        meta: `${t.shotId} · G3 CLIPS · ERROR`,
        cta: "Reintentar",
        href: "g3",
      });
    }
    if (s.frame.state === "stale") {
      out.push({
        id: `frame-${t.n}`,
        kind: "warn",
        message: `El frame de la toma ${t.n} quedó obsoleto: cambió el guion después de aprobarlo.`,
        meta: `${t.shotId} · G2 FRAMES`,
        cta: "Regenerar",
        href: "g2",
      });
    }
  }
  const unresolved = project.comments.filter((c) => !c.resolved && c.gate === "G1");
  if (unresolved.length > 0) {
    out.push({
      id: "comments-g1",
      kind: "info",
      message: `${unresolved[0].author.split(" ")[0]} dejó ${unresolved.length} ${unresolved.length === 1 ? "comentario" : "comentarios"} sin resolver en el guion.`,
      meta: "G1 GUION · HACE 3 H",
      cta: "Abrir",
      href: "g1",
    });
  }
  const rank = { deny: 0, warn: 1, info: 2 } as const;
  return out.sort((a, b) => rank[a.kind] - rank[b.kind]);
}

export interface GateIssueCount {
  warn: number;
  error: number;
}

/**
 * Alertas abiertas por puerta: lo que decide si «Aprobar puerta» abre el modal de justificación.
 * Una puerta con alertas se puede aprobar, pero deja la justificación en el historial.
 */
export function gateIssues(project: Project, code: GateCode): GateIssueCount {
  switch (code) {
    case "G1": {
      const { counts } = scriptValidation(project);
      return { warn: counts.warn, error: counts.error };
    }
    case "G2": {
      const c = slotCounts(project, "frame");
      return { warn: c.review + c.stale + c.running, error: c.error };
    }
    case "G3": {
      const c = slotCounts(project, "clip");
      return { warn: c.review + c.stale + c.running, error: c.error };
    }
    case "G4": {
      const c = voiceCounts(project);
      return { warn: c.warn, error: c.deny };
    }
    case "G5": {
      const v1 = project.timeline.tracks.find((t) => t.id === "V1");
      const flagged = v1 ? v1.clips.filter((c) => c.stale || c.missing).length : 0;
      return { warn: flagged + detectOverlaps(project.timeline).size, error: 0 };
    }
    case "G6": {
      const pending = project.gfx.filter((g) => g.render.state !== "ok").length;
      return { warn: pending, error: 0 };
    }
    case "G7":
      return { warn: 0, error: 0 };
  }
}
