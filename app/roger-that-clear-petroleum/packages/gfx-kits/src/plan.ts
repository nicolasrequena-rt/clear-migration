import { PLAN, type PlanMoment, type PlanMomentItem } from "./plan-data";

/**
 * Plan de evacuación (Clear Petroleum): sincronía y momentos del video, convertidos al formato de plantillas del motor.
 * Equivale al bloque «SINCRONIA CON EL EDIT» de GRAFICAS_SYNC_EDIT_V01.html.
 */

export const EDIT_LEN = 380.04;
const END_VO_START = 377.3;
const LAST_SOURCE_TAKE_END = 377.1;

type Pos = "bl" | "br" | "tl" | "tr" | "c" | "bc" | "cl" | "cr";

export interface PlanItem {
  template: "key" | "list" | "badges" | "stat_ring" | "clock" | "tags" | "meter" | "stages" | "compare" | "statement" | "end_card" | "tracker_chips";
  props: Record<string, unknown>;
  pos: Pos;
}

export interface PlanTake {
  n: number;
  /** Locución literal. */
  text: string;
  /** Duración real de la voz (s). */
  voiceSeconds: number;
  /** Duración planificada de la toma (s). */
  plannedSeconds: number;
  /** Segundo en que entra la voz dentro del edit. */
  voiceStart: number;
  /** Inicio del momento en el edit (voz − colchón). */
  w0: number;
  /** Largo del momento (s). */
  len: number;
  /** Cuándo se desmonta (s del edit). */
  wend: number;
  scrim?: string;
  items: PlanItem[];
}

export const DEFAULT_STAGES = [
  { n: "1", title: "Antes", sub: "Preparación", at: "antes" },
  { n: "2", title: "Durante", sub: "Respuesta", at: "durante" },
  { n: "3", title: "Después", sub: "Recuperación", at: "despu" },
];
export const STAGE_NAMES: [string, string, string] = ["Antes", "Durante", "Después"];

/** El original usa `sm:1`; el esquema Zod pide booleano (el motor solo mira si es verdadero). */
function normalize(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(normalize);
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === "sm" ? !!x : normalize(x)]));
  return v;
}

/** Convierte un ítem del formato original al de las plantillas (`stat`→`stat_ring`, `end`→`end_card`, …). */
function convert(it: PlanMomentItem): PlanItem {
  const { type, pos, ...raw } = it as PlanMomentItem & { pos?: Pos };
  const rest = normalize(raw) as Record<string, unknown>;
  const p = (pos ?? "bl") as Pos;
  switch (type) {
    case "stat":
      return { template: "stat_ring", props: rest, pos: p };
    case "stages":
      return { template: "stages", props: { items: DEFAULT_STAGES }, pos: p };
    case "end":
      return { template: "end_card", props: { title: "Conocé el plan", tagline: "Para no improvisar mañana", footer: "Salud Ocupacional", at: String(rest.at ?? "") }, pos: p };
    default:
      return { template: type as PlanItem["template"], props: rest, pos: p };
  }
}

function momentItems(m: PlanMoment): PlanItem[] {
  const items = m.items.map(convert);
  if (m.stage) items.push({ template: "tracker_chips", props: { active: m.stage[0], first: !!m.stage[1], names: [...STAGE_NAMES] }, pos: "tl" });
  return items;
}

export interface PlanEvacuacion {
  editLength: number;
  takes: PlanTake[];
  /** Módulos del video: [nombre, tomas]. */
  modules: [string, number[]][];
  lead: number;
  tail: number;
}

/** Arma el video completo. Es determinista: no usa el reloj ni azar. */
export function buildPlanEvacuacion(): PlanEvacuacion {
  const { LEAD, TAIL, G, MODS } = PLAN;
  const VO: Record<string, string> = { ...PLAN.VO, 64: "" };
  const DUR = [...PLAN.DUR];
  const VST = [...PLAN.VST];
  // La toma 64 es la tarjeta de cierre: sin locución, arranca a los 377,3 s del edit.
  VST.push(+(END_VO_START + LEAD).toFixed(2));
  DUR[63] = +(EDIT_LEN - END_VO_START).toFixed(2);

  const ns = Object.keys(G).map(Number).sort((a, b) => a - b);
  const w0: Record<number, number> = {};
  const len: Record<number, number> = {};
  const wend: Record<number, number> = {};
  for (const n of ns) {
    const a = VST[n - 1]!;
    const nextA = n < 64 ? VST[n]! : EDIT_LEN + 1;
    const start = a - LEAD;
    let L = Math.min(LEAD + DUR[n - 1]! + TAIL, nextA - 0.05 - start);
    L = Math.max(L, LEAD + DUR[n - 1]! - 0.25);
    if (G[n]!.items.some((i) => i.type === "end")) L = EDIT_LEN - start;
    if (n === 63) L = LAST_SOURCE_TAKE_END - start;
    w0[n] = start;
    len[n] = L;
    wend[n] = start + L + 0.1;
  }
  // Los chips de etapa no se apagan entre tomas consecutivas de la misma etapa.
  ns.forEach((n, i) => {
    const nx = ns[i + 1];
    if (nx !== undefined && G[n]!.stage && G[nx]!.stage && G[nx]!.stage![0] === G[n]!.stage![0]) wend[n] = Math.max(wend[n]!, w0[nx]! + 0.15);
  });

  const takes: PlanTake[] = ns.map((n) => ({
    n,
    text: VO[n] ?? "",
    voiceSeconds: DUR[n - 1]!,
    plannedSeconds: PLAN.SEC[n - 1] ?? 4,
    voiceStart: VST[n - 1]!,
    w0: w0[n]!,
    len: len[n]!,
    wend: wend[n]!,
    scrim: G[n]!.scrim,
    items: momentItems(G[n]!),
  }));
  return { editLength: EDIT_LEN, takes, modules: MODS, lead: LEAD, tail: TAIL };
}
