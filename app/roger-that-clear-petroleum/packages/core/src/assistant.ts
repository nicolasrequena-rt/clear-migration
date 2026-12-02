import { z } from "zod";
import type { GfxItem, Project, SlotState, Take, TakeSlots } from "@rt/schema";
import { autoAssemble } from "@rt/timeline";

/**
 * Herramientas del asistente de chat de cada puerta. Todo acá es puro: el servidor valida y describe las llamadas,
 * el cliente las aplica sobre el proyecto (y las de regenerar pasan por el modal de costo). La IA **propone**; las personas aprueban.
 */

export class AssistantError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AssistantError";
  }
}

const Kind = z.enum(["frame", "clip"]);
const TakeNo = z.number().int().positive();

const Schemas = {
  update_prompts: z.object({ kind: Kind, edits: z.array(z.object({ take: TakeNo, prompt: z.string().min(1), negative: z.string().optional() })).min(1).max(70) }),
  replace_in_prompts: z.object({ kind: Kind, field: z.enum(["prompt", "negative"]).default("prompt"), find: z.string().min(1), replace: z.string(), takes: z.array(TakeNo).optional() }),
  update_narration: z.object({ edits: z.array(z.object({ take: TakeNo, text: z.string().min(1) })).min(1).max(70) }),
  update_voice: z.object({ edits: z.array(z.object({ take: TakeNo, text: z.string().min(1) })).min(1).max(70) }),
  update_gfx: z.object({ id: z.string().min(1), props: z.record(z.string(), z.unknown()) }),
  regenerate: z.object({ kind: z.enum(["frame", "clip", "vo", "gfx"]), takes: z.array(TakeNo).min(1).max(70) }),
  set_script: z.object({
    takes: z
      .array(z.object({ title: z.string().min(1), narration: z.string().min(1), seconds: z.number().min(2).max(15), shot_type: z.string().default("Plano medio"), module: z.string().default("Módulo 1") }))
      .min(1)
      .max(120),
  }),
} as const;

/** Esquema del guion: lo comparten el asistente de chat (`set_script`) y la generación dedicada de G1. */
export const ScriptDraftSchema = Schemas.set_script;
export type ScriptDraft = z.infer<typeof ScriptDraftSchema>;

export type AssistantAction =
  | ({ type: "update_prompts" } & z.infer<typeof Schemas.update_prompts>)
  | ({ type: "replace_in_prompts" } & z.infer<typeof Schemas.replace_in_prompts>)
  | ({ type: "update_narration" } & z.infer<typeof Schemas.update_narration>)
  | ({ type: "update_voice" } & z.infer<typeof Schemas.update_voice>)
  | ({ type: "update_gfx" } & z.infer<typeof Schemas.update_gfx>)
  | ({ type: "regenerate" } & z.infer<typeof Schemas.regenerate>)
  | ({ type: "set_script" } & z.infer<typeof Schemas.set_script>);

export interface ToolDef {
  name: string;
  description: string;
  input_schema: { type: "object"; properties: Record<string, unknown>; required?: string[] };
  /** Se ejecuta en el servidor (lee el proyecto) o es una propuesta que aplica el cliente. */
  mode: "read" | "propose";
  gates: string[];
}

const takeList = { type: "array", items: { type: "integer" }, description: "Números de toma (n)." };
const ALL = ["G1", "G2", "G3", "G4", "G5", "G6", "G7"];

export const ASSISTANT_TOOLS: ToolDef[] = [
  {
    name: "get_takes",
    mode: "read",
    gates: ALL,
    description: "Lee tomas del proyecto con locución, prompts completos (frame y clip), negativos, estado y gráficas. Pedí solo las que necesitás (máx. 12 por llamada) o buscá por texto.",
    input_schema: { type: "object", properties: { takes: takeList, query: { type: "string", description: "Texto a buscar en la locución, el lugar o los prompts." } } },
  },
  {
    name: "update_prompts",
    mode: "propose",
    gates: ["G2", "G3"],
    description: "Propone nuevos prompts completos para varias tomas a la vez. kind=frame es el first frame (imagen); kind=clip es el prompt de video. Los prompts van en inglés. Las tomas cambiadas quedan obsoletas hasta regenerarlas.",
    input_schema: {
      type: "object",
      properties: { kind: { type: "string", enum: ["frame", "clip"] }, edits: { type: "array", items: { type: "object", properties: { take: { type: "integer" }, prompt: { type: "string" }, negative: { type: "string" } }, required: ["take", "prompt"] } } },
      required: ["kind", "edits"],
    },
  },
  {
    name: "replace_in_prompts",
    mode: "propose",
    gates: ["G2", "G3"],
    description: "Busca y reemplaza un texto literal en los prompts (o negativos) de muchas tomas: ideal para cambios globales como un color, el estilo o una regla de continuidad. Sin `takes` aplica a todas.",
    input_schema: {
      type: "object",
      properties: { kind: { type: "string", enum: ["frame", "clip"] }, field: { type: "string", enum: ["prompt", "negative"] }, find: { type: "string" }, replace: { type: "string" }, takes: takeList },
      required: ["kind", "find", "replace"],
    },
  },
  {
    name: "update_narration",
    mode: "propose",
    gates: ["G1"],
    description: "Propone una nueva locución (en español, voseo) para varias tomas. Lo generado a partir de esas tomas queda obsoleto.",
    input_schema: { type: "object", properties: { edits: { type: "array", items: { type: "object", properties: { take: { type: "integer" }, text: { type: "string" } }, required: ["take", "text"] } } }, required: ["edits"] },
  },
  {
    name: "update_voice",
    mode: "propose",
    gates: ["G4"],
    description: "Propone el texto a locutar (con pausas) de varias tomas. Sin tags, tiene que ser idéntico a la locución del guion.",
    input_schema: { type: "object", properties: { edits: { type: "array", items: { type: "object", properties: { take: { type: "integer" }, text: { type: "string" } }, required: ["take", "text"] } } }, required: ["edits"] },
  },
  {
    name: "update_gfx",
    mode: "propose",
    gates: ["G6"],
    description: "Cambia los textos de una gráfica (props de su plantilla). Mandá solo los campos que cambian. La gráfica queda desactualizada hasta re-renderizarla.",
    input_schema: { type: "object", properties: { id: { type: "string", description: "Id de la gráfica (gi_…)." }, props: { type: "object" } }, required: ["id", "props"] },
  },
  {
    name: "regenerate",
    mode: "propose",
    gates: ["G2", "G3", "G4", "G6"],
    description: "Pide regenerar en lote imágenes (frame), clips, voces (vo) o gráficas (gfx). El productor ve el costo estimado y confirma antes de gastar créditos. Agrupá todo en una sola llamada.",
    input_schema: { type: "object", properties: { kind: { type: "string", enum: ["frame", "clip", "vo", "gfx"] }, takes: takeList }, required: ["kind", "takes"] },
  },
  {
    name: "set_script",
    mode: "propose",
    gates: ["G1"],
    description: "Crea (o reemplaza) el guion del proyecto como tabla de tomas a partir del material de origen. Cada toma: título, locución (≤ 18 palabras), segundos, tipo de plano y módulo.",
    input_schema: {
      type: "object",
      properties: { takes: { type: "array", items: { type: "object", properties: { title: { type: "string" }, narration: { type: "string" }, seconds: { type: "number" }, shot_type: { type: "string" }, module: { type: "string" } }, required: ["title", "narration", "seconds"] } } },
      required: ["takes"],
    },
  },
];

export const toolsForGate = (gate: string): ToolDef[] => ASSISTANT_TOOLS.filter((t) => t.gates.includes(gate));

/** Valida lo que mandó el modelo. Los errores vuelven al modelo como resultado de la herramienta para que se corrija. */
export function parseToolCall(name: string, input: unknown): AssistantAction {
  const s = (Schemas as Record<string, z.ZodType>)[name];
  if (!s) throw new AssistantError(`Herramienta desconocida: ${name}`);
  const r = s.safeParse(input);
  if (!r.success) throw new AssistantError(`Entrada inválida para ${name}: ${r.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`);
  return { type: name, ...(r.data as object) } as AssistantAction;
}

// ---------------------------------------------------------------- lectura

const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n)}…` : s);

/** Índice del proyecto para el system prompt: una línea por toma. */
export function projectIndex(p: Project): string {
  if (p.takes.length === 0) return "(el proyecto todavía no tiene tomas)";
  return p.takes
    .map((t) => {
      const s = p.slots[String(t.n)];
      const st = (x: { state: SlotState; version: number } | undefined) => (x ? `${x.state}·V${x.version}` : "—");
      return `T${t.n} ${t.shotId} | ${t.shotType} | ${t.seconds}s | «${clip(t.narration, 70)}» | frame ${st(s?.frame)} · clip ${st(s?.clip)} · voz ${s?.vo ? `${s.vo.state} ${s.vo.durationSec.toFixed(1)}s` : "—"}`;
    })
    .join("\n");
}

/** Herramienta de lectura: devuelve el detalle completo de las tomas pedidas (JSON). */
export function readTakes(p: Project, input: { takes?: number[]; query?: string }): string {
  let list: Take[] = p.takes;
  if (input.takes?.length) list = list.filter((t) => input.takes!.includes(t.n));
  if (input.query) {
    const q = input.query.toLowerCase();
    list = list.filter((t) => {
      const s = p.slots[String(t.n)];
      return [t.narration, t.title, t.shotId, s?.frame.prompt, s?.clip.prompt].some((x) => x?.toLowerCase().includes(q));
    });
  }
  const total = list.length;
  list = list.slice(0, 12);
  const out = list.map((t) => {
    const s = p.slots[String(t.n)];
    return {
      n: t.n,
      shotId: t.shotId,
      module: t.module,
      shotType: t.shotType,
      seconds: t.seconds,
      narration: t.narration,
      plate: t.plate,
      characters: t.characters,
      frame: s ? { state: s.frame.state, version: s.frame.version, prompt: s.frame.prompt, negative: s.frame.negative } : null,
      clip: s ? { state: s.clip.state, version: s.clip.version, prompt: s.clip.prompt, negative: s.clip.negative } : null,
      voice: s ? { state: s.vo.state, durationSec: s.vo.durationSec, text: s.vo.text } : null,
      gfx: p.gfx.filter((g) => g.takeId === t.n).map((g) => ({ id: g.id, template: g.template, props: g.props, render: g.render.state })),
    };
  });
  return JSON.stringify({ total_coincidencias: total, devueltas: out.length, tomas: out });
}

// ---------------------------------------------------------------- descripción y aplicación

export interface ActionSummary {
  title: string;
  lines: string[];
  /** Tomas afectadas. */
  takes: number[];
}

const code = (p: Project, n: number) => p.takes.find((t) => t.n === n)?.shotId ?? `T${n}`;

export function describeAction(a: AssistantAction, p: Project): ActionSummary {
  switch (a.type) {
    case "update_prompts":
      return { title: `Cambiar el prompt de ${a.kind === "frame" ? "first frame" : "video"} de ${a.edits.length} ${a.edits.length === 1 ? "toma" : "tomas"}`, lines: a.edits.slice(0, 6).map((e) => `${code(p, e.take)}: ${clip(e.prompt, 140)}`), takes: a.edits.map((e) => e.take) };
    case "replace_in_prompts": {
      const ns = affected(p, a);
      return { title: `Reemplazar «${clip(a.find, 40)}» por «${clip(a.replace, 40)}» en ${ns.length} ${ns.length === 1 ? "prompt" : "prompts"} de ${a.kind === "frame" ? "frame" : "video"}`, lines: ns.slice(0, 8).map((n) => code(p, n)), takes: ns };
    }
    case "update_narration":
      return { title: `Cambiar la locución de ${a.edits.length} ${a.edits.length === 1 ? "toma" : "tomas"}`, lines: a.edits.slice(0, 6).map((e) => `${code(p, e.take)}: «${clip(e.text, 120)}»`), takes: a.edits.map((e) => e.take) };
    case "update_voice":
      return { title: `Cambiar el texto a locutar de ${a.edits.length} ${a.edits.length === 1 ? "toma" : "tomas"}`, lines: a.edits.slice(0, 6).map((e) => `${code(p, e.take)}: «${clip(e.text, 120)}»`), takes: a.edits.map((e) => e.take) };
    case "update_gfx":
      return { title: `Cambiar la gráfica ${a.id}`, lines: Object.entries(a.props).slice(0, 6).map(([k, v]) => `${k}: ${clip(JSON.stringify(v), 100)}`), takes: p.gfx.filter((g) => g.id === a.id).map((g) => g.takeId) };
    case "regenerate":
      return { title: `Regenerar ${a.takes.length} ${KIND_NOUN[a.kind]} en lote`, lines: [a.takes.slice(0, 20).map((n) => code(p, n)).join(" · ") + (a.takes.length > 20 ? ` · +${a.takes.length - 20}` : ""), "Vas a ver el costo antes de confirmar."], takes: a.takes };
    case "set_script":
      return { title: `Crear el guion: ${a.takes.length} tomas · ${a.takes.reduce((s, t) => s + t.seconds, 0)} s`, lines: a.takes.slice(0, 5).map((t, i) => `${i + 1}. ${clip(t.narration, 100)}`), takes: a.takes.map((_, i) => i + 1) };
  }
}

const KIND_NOUN = { frame: "first frames", clip: "clips", vo: "voces", gfx: "gráficas" } as const;

function affected(p: Project, a: Extract<AssistantAction, { type: "replace_in_prompts" }>): number[] {
  return p.takes
    .filter((t) => !a.takes || a.takes.includes(t.n))
    .filter((t) => (p.slots[String(t.n)]?.[a.kind][a.field] ?? "").includes(a.find))
    .map((t) => t.n);
}

function patchSlots(p: Project, n: number, fn: (s: TakeSlots) => TakeSlots): Project {
  const s = p.slots[String(n)];
  if (!s) throw new AssistantError(`La toma ${n} no existe.`);
  return { ...p, slots: { ...p.slots, [String(n)]: fn(s) } };
}

const stale = (state: SlotState): SlotState => (state === "ok" || state === "review" ? "stale" : state);

export interface ApplyResult {
  project: Project;
  /** Tomas que cambiaron. */
  changed: number[];
}

/** Aplica una propuesta al proyecto (sin mutar). `regenerate` no se aplica acá: pasa por el modal de costo. */
export function applyAction(p: Project, a: AssistantAction): ApplyResult {
  switch (a.type) {
    case "update_prompts": {
      let next = p;
      for (const e of a.edits) next = patchSlots(next, e.take, (s) => ({ ...s, [a.kind]: { ...s[a.kind], prompt: e.prompt, negative: e.negative ?? s[a.kind].negative, state: stale(s[a.kind].state) } }));
      return { project: next, changed: a.edits.map((e) => e.take) };
    }
    case "replace_in_prompts": {
      const ns = affected(p, a);
      if (ns.length === 0) throw new AssistantError(`No encontré «${a.find}» en ningún prompt${a.takes ? " de esas tomas" : ""}.`);
      let next = p;
      for (const n of ns) next = patchSlots(next, n, (s) => ({ ...s, [a.kind]: { ...s[a.kind], [a.field]: (s[a.kind][a.field] ?? "").split(a.find).join(a.replace), state: a.field === "prompt" ? stale(s[a.kind].state) : s[a.kind].state } }));
      return { project: next, changed: ns };
    }
    case "update_narration": {
      let next = p;
      for (const e of a.edits) {
        if (!next.takes.some((t) => t.n === e.take)) throw new AssistantError(`La toma ${e.take} no existe.`);
        next = { ...next, takes: next.takes.map((t) => (t.n === e.take ? { ...t, narration: e.text } : t)) };
        next = patchSlots(next, e.take, (s) => ({ ...s, frame: { ...s.frame, state: stale(s.frame.state) }, clip: { ...s.clip, state: stale(s.clip.state) }, vo: { ...s.vo, text: e.text, state: stale(s.vo.state) } }));
      }
      return { project: next, changed: a.edits.map((e) => e.take) };
    }
    case "update_voice": {
      let next = p;
      for (const e of a.edits) next = patchSlots(next, e.take, (s) => ({ ...s, vo: { ...s.vo, text: e.text, state: stale(s.vo.state) } }));
      return { project: next, changed: a.edits.map((e) => e.take) };
    }
    case "update_gfx": {
      const g = p.gfx.find((x) => x.id === a.id);
      if (!g) throw new AssistantError(`No existe la gráfica ${a.id}.`);
      const patched: GfxItem = { ...g, props: { ...g.props, ...a.props }, version: g.version + 1, render: g.render.state === "run" ? g.render : { state: "stale", progress: 100 } };
      return { project: { ...p, gfx: p.gfx.map((x) => (x.id === a.id ? patched : x)) }, changed: [g.takeId] };
    }
    case "regenerate":
      return { project: p, changed: [] };
    case "set_script":
      return { project: scriptToProject(p, a.takes), changed: a.takes.map((_, i) => i + 1) };
  }
}

/** Guion → tomas con slots vacíos y un timeline inicial (auto-armado). */
export function scriptToProject(p: Project, script: Extract<AssistantAction, { type: "set_script" }>["takes"]): Project {
  const pad = (n: number) => String(n).padStart(2, "0");
  const modules = [...new Set(script.map((t) => t.module))];
  const takes: Take[] = script.map((t, i) => ({
    n: i + 1,
    shotId: `SC${pad(modules.indexOf(t.module) + 1)}-${pad(i + 1)}`,
    module: t.module,
    title: t.title,
    seconds: t.seconds,
    shotType: t.shot_type,
    camera: "Estática",
    narration: t.narration,
    plate: "—",
    characters: [],
    onScreenText: [],
    refs: [],
    continuity: [],
    review: "idle",
    note: null,
    editingBy: null,
  }));
  const idle = (model: string) => ({ state: "idle" as const, version: 1, progress: 0, prompt: "", model, history: [] });
  const slots: Record<string, TakeSlots> = {};
  for (const t of takes) {
    slots[String(t.n)] = { frame: idle("Nano Banana 2.1"), clip: idle("Kling 4.0"), vo: { ...idle("eleven_v4"), durationSec: 0, transcript: "", text: t.narration, voice: "Narrador · rioplatense · V2", speed: 1, stability: 65 } };
  }
  const total = takes.reduce((a, t) => a + t.seconds, 0);
  const timeline = autoAssemble({ takes: takes.map((t) => ({ n: t.n, shotId: t.shotId, module: t.module, seconds: t.seconds, missing: true })), size: p.settings.size });
  return { ...p, takes, slots, gfx: [], timeline, settings: { ...p.settings, declaredSeconds: total } };
}

/** Proyecto vacío: sin tomas (se llena con el guion en G1). */
export function emptyProjectData(input: { id: string; slug: string; clientId: string; title: string; code: string; sourceName: string; budgetCredits: number; maxDurationSec: number; mediaRoot: string }): Project {
  const timeline = autoAssemble({ takes: [] });
  const gate = (code: string, status: Project["gates"][number]["status"]) => ({
    code: code as Project["gates"][number]["code"],
    mode: status === "bloqueada" ? ("bloqueada" as const) : code === "G3" || code === "G4" ? ("auto-con-alertas" as const) : ("manual" as const),
    status,
    reviewer: null,
    version: "V01",
    decidedAt: null,
    comment: null,
    justification: null,
    history: [],
  });
  return {
    id: input.id,
    clientId: input.clientId,
    title: input.title,
    slug: input.slug,
    code: input.code,
    status: "G1",
    source: { name: input.sourceName, pages: 0 },
    settings: {
      fps: 24,
      size: { w: 1920, h: 1080 },
      maxDurationSec: input.maxDurationSec,
      targetDurationSec: { min: Math.round(input.maxDurationSec * 0.6), max: input.maxDurationSec },
      declaredSeconds: 0,
      minShotSeconds: 3,
      maxShotSeconds: 10,
      maxWords: 18,
      maxWps: 2.8,
      minWps: 1.2,
      maxSameShotInRow: 2,
    },
    budgetCredits: input.budgetCredits,
    spentCredits: 0,
    costByStage: { Guion: 0, "First frames": 0, Clips: 0, Voz: 0, Gráficas: 0 },
    gates: ["G1", "G2", "G3", "G4", "G5", "G6", "G7"].map((c) => gate(c, c === "G1" ? "en_revision" : c === "G7" ? "bloqueada" : "pendiente")),
    takes: [],
    slots: {},
    facts: [],
    timeline,
    gfx: [],
    comments: [],
    activity: [],
    exports: [],
    mediaRoot: input.mediaRoot,
  };
}
