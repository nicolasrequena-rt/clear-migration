import type { Project, Take } from "@rt/schema";
import { formatMinSec } from "@rt/schema";
import { validateScript, wordCount, type ValidationResult } from "@rt/validators";
import { ASSISTANT_TOOLS, ScriptDraftSchema, scriptToProject, type ScriptDraft } from "./assistant";
import { refine, RefineError } from "./refine";

/**
 * Etapa 1 · Guion (spec §7.2). La generación con Claude es un bucle: el modelo propone el guion, los validadores
 * deterministas (§7.9) lo revisan y lo que no cumple vuelve al modelo como retroalimentación. Todo lo de acá es puro;
 * quien llama al modelo es la ruta del servidor (`/api/script`).
 */

export const SCRIPT_TOOL_NAME = "emit_script";

/** Herramienta de salida forzada: el modelo solo puede responder con el guion estructurado. */
export const EMIT_SCRIPT_TOOL = (() => {
  const base = ASSISTANT_TOOLS.find((t) => t.name === "set_script")!;
  return { name: SCRIPT_TOOL_NAME, description: "Entrega el guion completo como tabla de tomas. Llamala una sola vez, con todas las tomas.", input_schema: base.input_schema };
})();

/** Validadores que son reglas duras del skill (tope, 3–6 s, ≤ 18 palabras, ritmo, planos seguidos): se corrigen siempre. */
const HARD_WARN = new Set(["shot-seconds", "max-words", "wps", "same-shot"]);

export interface DraftReport {
  takes: Take[];
  results: ValidationResult[];
  /** Lo que obliga a corregir: errores y las reglas duras avisadas. */
  blocking: ValidationResult[];
  errors: number;
  warnings: number;
  totalSeconds: number;
}

/** Corre los validadores de G1 sobre un guion que todavía no se aplicó al proyecto. */
export function checkDraft(project: Project, draft: ScriptDraft["takes"]): DraftReport {
  const takes = scriptToProject(project, draft).takes;
  const totalSeconds = takes.reduce((a, t) => a + t.seconds, 0);
  const results = validateScript(takes, { ...project.settings, declaredSeconds: totalSeconds });
  const blocking = results.filter((r) => r.severity === "error" || (r.severity === "warn" && HARD_WARN.has(r.id)));
  return {
    takes,
    results,
    blocking,
    errors: results.filter((r) => r.severity === "error").length,
    warnings: results.filter((r) => r.severity === "warn").length,
    totalSeconds,
  };
}

/** Texto para devolverle al modelo lo que falló, con las tomas puntuales. */
export function draftFeedback(report: DraftReport, project: Project): string {
  const lines = report.blocking.map((r) => {
    const where = r.takeIds.length ? ` Tomas: ${r.takeIds.slice(0, 20).join(", ")}${r.takeIds.length > 20 ? "…" : ""}.` : "";
    return `- ${r.message} (${r.meta}).${where}`;
  });
  const s = project.settings;
  return [
    "El guion no pasó los controles automáticos. Corregilo y volvé a llamar a la herramienta con el guion COMPLETO (todas las tomas):",
    ...lines,
    `Recordá: tope duro ${formatMinSec(s.maxDurationSec)} en total; cada toma de ${s.minShotSeconds} a ${s.maxShotSeconds} s, hasta ${s.maxWords} palabras y entre ${s.minWps} y ${s.maxWps} palabras por segundo; sin números de emergencia; no repitas más de ${s.maxSameShotInRow} planos iguales seguidos.`,
  ].join("\n");
}

export interface ScriptRequestInput {
  project: Project;
  clientName: string;
  /** Texto del material de origen pegado (si no se adjunta el PDF). */
  sourceText?: string;
  hasPdf: boolean;
  /** Cast pedido por el cliente. */
  cast?: string;
  /** Feedback del cliente o del productor sobre una versión anterior. */
  feedback?: string;
  /** Guion actual (para pedir cambios sobre él en vez de empezar de cero). */
  current?: ScriptDraft["takes"];
}

/** Pedido al modelo: entradas y topes de la Etapa 1 (spec §7.2). */
export function buildScriptRequest(i: ScriptRequestInput): string {
  const s = i.project.settings;
  const parts = [
    `Armá el guion del video «${i.project.title}» para ${i.clientName} a partir del material de origen${i.hasPdf ? " adjunto (PDF)" : ""}.`,
    `Topes: duración total hasta ${formatMinSec(s.maxDurationSec)} (tope duro, objetivo ${formatMinSec(s.targetDurationSec.min)}–${formatMinSec(s.targetDurationSec.max)}); cada toma de ${s.minShotSeconds} a ${s.maxShotSeconds} s y hasta ${s.maxWords} palabras; ritmo de ${s.minWps} a ${s.maxWps} palabras por segundo.`,
    "Narrador en tercera persona, español rioplatense con voseo. Sin números de emergencia. Terminología del cliente (por ejemplo «ETS», no «ITS»). Agrupá las tomas en módulos y variá los planos (no más de 2 iguales seguidos).",
  ];
  if (i.cast?.trim()) parts.push(`Cast pedido: ${i.cast.trim()}`);
  if (i.sourceText?.trim()) parts.push(`<material_de_origen>\n${i.sourceText.trim()}\n</material_de_origen>`);
  if (i.current?.length) parts.push(`Guion actual (partí de este y aplicá los cambios pedidos, manteniendo lo que no cambia):\n${i.current.map((t, n) => `${n + 1}. [${t.module}] ${t.title} · ${t.seconds}s · ${t.shot_type} — ${t.narration}`).join("\n")}`);
  if (i.feedback?.trim()) parts.push(`Feedback a aplicar:\n${i.feedback.trim()}`);
  parts.push(`Respondé únicamente llamando a la herramienta ${SCRIPT_TOOL_NAME}.`);
  return parts.join("\n\n");
}

// ---------------------------------------------------------------- bucle de generación

export interface ScriptModel {
  /** Pide el guion al modelo. `feedback` = lo que falló en la ronda anterior (null en la primera). Devuelve la entrada cruda de la herramienta. */
  generate(feedback: string | null): Promise<{ input: unknown; usage: { input: number; output: number } }>;
}

export interface GenerateScriptResult {
  draft: ScriptDraft["takes"];
  report: DraftReport;
  /** Rondas usadas (1 = salió bien a la primera). */
  rounds: number;
  /** El guion pasó todos los controles duros. */
  converged: boolean;
  usage: { input: number; output: number };
}

export class ScriptGenerationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ScriptGenerationError";
  }
}

/** Genera y corrige hasta `maxRounds` veces; devuelve la mejor versión (la que menos reglas duras rompe). */
export async function generateScript(project: Project, model: ScriptModel, maxRounds = 3): Promise<GenerateScriptResult> {
  try {
    const r = await refine<ScriptDraft>({
      maxRounds,
      generate: (fb) => model.generate(fb),
      parse: (input) => {
        const p = ScriptDraftSchema.safeParse(input);
        return p.success ? { ok: true, value: p.data } : { ok: false, error: p.error.issues.slice(0, 5).map((i) => `${i.path.join(".")}: ${i.message}`).join("; ") };
      },
      check: (v) => {
        const report = checkDraft(project, v.takes);
        return { blocking: report.blocking.length, feedback: draftFeedback(report, project) };
      },
    });
    return { draft: r.value.takes, report: checkDraft(project, r.value.takes), rounds: r.rounds, converged: r.converged, usage: r.usage };
  } catch (e) {
    if (e instanceof RefineError) throw new ScriptGenerationError(e.message);
    throw e;
  }
}

// ---------------------------------------------------------------- diff literal

export type DiffOp = { op: "eq" | "add" | "del"; text: string };

/** Diff por palabras (subsecuencia común más larga): lo que se quitó, lo que se agregó y lo que quedó igual. */
export function diffWords(before: string, after: string): DiffOp[] {
  const a = before.split(/\s+/).filter(Boolean);
  const b = after.split(/\s+/).filter(Boolean);
  const dp: number[][] = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) dp[i]![j] = a[i] === b[j] ? dp[i + 1]![j + 1]! + 1 : Math.max(dp[i + 1]![j]!, dp[i]![j + 1]!);
  const ops: DiffOp[] = [];
  let i = 0;
  let j = 0;
  const push = (op: DiffOp["op"], text: string) => {
    const last = ops[ops.length - 1];
    if (last && last.op === op) last.text += ` ${text}`;
    else ops.push({ op, text });
  };
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      push("eq", a[i]!);
      i++;
      j++;
    } else if (dp[i + 1]![j]! >= dp[i]![j + 1]!) push("del", a[i++]!);
    else push("add", b[j++]!);
  }
  while (i < a.length) push("del", a[i++]!);
  while (j < b.length) push("add", b[j++]!);
  return ops;
}

export interface ScriptDiffRow {
  /** Posición en el guion (1…). */
  n: number;
  kind: "igual" | "cambiada" | "nueva" | "quitada";
  before: string | null;
  after: string | null;
  ops: DiffOp[];
  secondsBefore: number | null;
  secondsAfter: number | null;
}

export interface ScriptDiff {
  rows: ScriptDiffRow[];
  changed: number;
  added: number;
  removed: number;
  /** Segundos de diferencia en el total (positivo = el nuevo es más largo). */
  deltaSeconds: number;
}

/** Compara el guion actual del proyecto con uno nuevo, toma por toma (por posición): el «diff literal» de la locución. */
export function diffScripts(current: Pick<Take, "narration" | "seconds">[], next: ScriptDraft["takes"]): ScriptDiff {
  const len = Math.max(current.length, next.length);
  const rows: ScriptDiffRow[] = [];
  for (let k = 0; k < len; k++) {
    const a = current[k];
    const b = next[k];
    if (a && b) {
      const same = a.narration.trim() === b.narration.trim() && a.seconds === b.seconds;
      rows.push({ n: k + 1, kind: same ? "igual" : "cambiada", before: a.narration, after: b.narration, ops: diffWords(a.narration, b.narration), secondsBefore: a.seconds, secondsAfter: b.seconds });
    } else if (b) {
      rows.push({ n: k + 1, kind: "nueva", before: null, after: b.narration, ops: diffWords("", b.narration), secondsBefore: null, secondsAfter: b.seconds });
    } else if (a) {
      rows.push({ n: k + 1, kind: "quitada", before: a.narration, after: null, ops: diffWords(a.narration, ""), secondsBefore: a.seconds, secondsAfter: null });
    }
  }
  return {
    rows,
    changed: rows.filter((r) => r.kind === "cambiada").length,
    added: rows.filter((r) => r.kind === "nueva").length,
    removed: rows.filter((r) => r.kind === "quitada").length,
    deltaSeconds: next.reduce((s, t) => s + t.seconds, 0) - current.reduce((s, t) => s + t.seconds, 0),
  };
}

/** Palabras totales de un guion (para mostrar el tamaño de lo generado). */
export const scriptWords = (draft: ScriptDraft["takes"]): number => draft.reduce((a, t) => a + wordCount(t.narration), 0);
