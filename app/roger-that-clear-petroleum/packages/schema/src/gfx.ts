import { z } from "zod";

/**
 * Catálogo de 12 plantillas (spec §10.3), alineado con el motor real `GRAFICAS_SYNC_EDIT_V01.html`.
 * Los `at` son expresiones regulares (texto, sin mayúsculas) que buscan la palabra de la locución que dispara cada elemento.
 */
export const GFX_TEMPLATE_IDS = [
  "key",
  "list",
  "badges",
  "stat_ring",
  "clock",
  "tags",
  "meter",
  "stages",
  "compare",
  "statement",
  "end_card",
  "tracker_chips",
] as const;
export const GfxTemplateId = z.enum(GFX_TEMPLATE_IDS);
export type GfxTemplateId = z.infer<typeof GfxTemplateId>;

export const GFX_POSITIONS = ["bl", "br", "tl", "tr", "c", "bc", "cl", "cr"] as const;
export const GfxPos = z.enum(GFX_POSITIONS);
export type GfxPos = z.infer<typeof GfxPos>;

/** Sombra (scrim) detrás de la gráfica. `auto` la deduce de la posición. */
export const GFX_SCRIMS = ["auto", "none", "full", "r", ...GFX_POSITIONS] as const;
export const GfxScrim = z.enum(GFX_SCRIMS);
export type GfxScrim = z.infer<typeof GfxScrim>;

const T = z.string();
const At = z.string().optional();

export const GFX_PROPS = {
  key: z.object({ kicker: T.optional(), title: T, sub: T.optional(), tone: z.enum(["teal", "red"]).optional(), at: At, subAt: At }),
  list: z.object({ kicker: T.optional(), rows: z.array(z.object({ t: T, n: z.number().int().optional(), sm: z.boolean().optional(), at: At })).min(1).max(6) }),
  badges: z.object({ kicker: T.optional(), cards: z.array(z.object({ k: T, v: T, at: At })).min(1).max(4) }),
  stat_ring: z.object({ kind: z.enum(["ring", "dots"]), value: z.number(), suffix: T.optional(), label: T, at: At }),
  clock: z.object({ time: z.tuple([T, T]), label: T, at: At }),
  tags: z.object({ kicker: T.optional(), tags: z.array(z.object({ t: T, at: At })).min(1).max(6) }),
  meter: z.object({ kicker: T.optional(), mode: z.enum(["build", "on"]), active: z.number().int().optional(), desc: T.optional(), at: z.array(T) }),
  stages: z.object({ items: z.array(z.object({ n: T, title: T, sub: T, at: At })).length(3) }),
  compare: z.object({ bad: T, ok: T, atBad: At, atOk: At }),
  statement: z.object({ kicker: T.optional(), lines: z.array(z.object({ t: T, c: z.enum(["w", "r", "p"]).optional(), sm: z.boolean().optional(), at: At })).min(1).max(3) }),
  end_card: z.object({ title: T, tagline: T, footer: T, at: At }),
  tracker_chips: z.object({ active: z.number().int().min(0).max(2), first: z.boolean(), names: z.array(T).length(3) }),
} as const;

export type GfxPropsOf<K extends GfxTemplateId> = z.infer<(typeof GFX_PROPS)[K]>;

/** Descriptor de formulario (el editor genera los campos de aquí; spec §10.4). */
export type GfxField =
  | { key: string; label: string; kind: "text"; max?: number }
  /** Lista de ítems; cada ítem tiene uno o más textos (`itemKeys`). Sin `itemKeys` son cadenas. */
  | { key: string; label: string; kind: "list"; itemKeys?: { key: string; label: string }[]; min?: number; max?: number };

export interface GfxTemplateDef {
  id: GfxTemplateId;
  /** Etiqueta corta, en mayúsculas, para listas y clips del timeline. */
  short: string;
  label: string;
  /** Campo de texto principal (el «título» del editor), o null. */
  primary: string | null;
  fields: GfxField[];
}

const kicker: GfxField = { key: "kicker", label: "Sobretítulo", kind: "text", max: 36 };

export const GFX_TEMPLATES: Record<GfxTemplateId, GfxTemplateDef> = {
  key: { id: "key", short: "KEY", label: "key · concepto clave", primary: "title", fields: [kicker, { key: "title", label: "Título", kind: "text", max: 28 }, { key: "sub", label: "Subtítulo", kind: "text", max: 60 }] },
  list: { id: "list", short: "LIST", label: "list · lista con ítems", primary: "kicker", fields: [kicker, { key: "rows", label: "Ítems", kind: "list", itemKeys: [{ key: "t", label: "Texto" }], min: 1, max: 6 }] },
  badges: { id: "badges", short: "BADGES", label: "badges · tarjetas normativas", primary: "kicker", fields: [kicker, { key: "cards", label: "Tarjetas", kind: "list", itemKeys: [{ key: "k", label: "Rótulo" }, { key: "v", label: "Valor" }], min: 1, max: 4 }] },
  stat_ring: { id: "stat_ring", short: "STAT", label: "stat · cifra con anillo", primary: "label", fields: [{ key: "value", label: "Valor", kind: "text", max: 3 }, { key: "suffix", label: "Sufijo", kind: "text", max: 3 }, { key: "label", label: "Etiqueta", kind: "text", max: 32 }] },
  clock: { id: "clock", short: "CLOCK", label: "clock · reloj", primary: "label", fields: [{ key: "label", label: "Etiqueta", kind: "text", max: 28 }] },
  tags: { id: "tags", short: "TAGS", label: "tags · etiquetas", primary: "kicker", fields: [kicker, { key: "tags", label: "Etiquetas", kind: "list", itemKeys: [{ key: "t", label: "Texto" }], min: 1, max: 6 }] },
  meter: { id: "meter", short: "METER", label: "meter · baja · media · alta", primary: "kicker", fields: [kicker, { key: "desc", label: "Descripción", kind: "text", max: 80 }] },
  stages: { id: "stages", short: "STAGES", label: "stages · etapas", primary: null, fields: [{ key: "items", label: "Etapas", kind: "list", itemKeys: [{ key: "title", label: "Título" }, { key: "sub", label: "Subtítulo" }], min: 3, max: 3 }] },
  compare: { id: "compare", short: "COMPARE", label: "compare · incorrecto vs correcto", primary: "bad", fields: [{ key: "bad", label: "Incorrecto", kind: "text", max: 40 }, { key: "ok", label: "Correcto", kind: "text", max: 40 }] },
  statement: { id: "statement", short: "STATEMENT", label: "statement · frase destacada", primary: "kicker", fields: [kicker, { key: "lines", label: "Líneas", kind: "list", itemKeys: [{ key: "t", label: "Texto" }], min: 1, max: 3 }] },
  end_card: { id: "end_card", short: "END", label: "end card · cierre con logo", primary: "title", fields: [{ key: "title", label: "Título", kind: "text", max: 24 }, { key: "tagline", label: "Bajada", kind: "text", max: 40 }, { key: "footer", label: "Pie", kind: "text", max: 30 }] },
  tracker_chips: { id: "tracker_chips", short: "TRACKER", label: "tracker · chips de etapa", primary: null, fields: [{ key: "names", label: "Etapas", kind: "list", min: 3, max: 3 }] },
};

export const GfxTiming = z.object({
  mode: z.enum(["voice-anchored", "absolute"]),
  anchor: z.object({ takeId: z.number().int().optional(), word: z.string(), wordIndex: z.number().int() }),
  offsetMs: z.number(),
  end: z.object({ mode: z.enum(["phrase-end", "fixed"]), holdMs: z.number() }),
  override: z.object({ startFrame: z.number().int().nullable(), endFrame: z.number().int().nullable() }),
});
export type GfxTiming = z.infer<typeof GfxTiming>;

export const GfxRenderState = z.enum(["ok", "stale", "run", "idle"]);
export type GfxRenderState = z.infer<typeof GfxRenderState>;

/** Apéndice B de la spec. `props` se valida contra `GFX_PROPS[template]`. */
export const GfxItem = z.object({
  id: z.string(),
  takeId: z.number().int(),
  template: GfxTemplateId,
  props: z.record(z.string(), z.unknown()),
  timing: GfxTiming,
  style: z.object({ scrim: GfxScrim, position: GfxPos }),
  version: z.number().int(),
  render: z.object({ state: GfxRenderState, progress: z.number().min(0).max(100) }),
});
export type GfxItem = z.infer<typeof GfxItem>;

/** Valida los props de un ítem contra el esquema de su plantilla. */
export function parseGfxProps<K extends GfxTemplateId>(template: K, props: unknown): GfxPropsOf<K> {
  return GFX_PROPS[template].parse(props) as GfxPropsOf<K>;
}
