import { z } from "zod";
import type { Project, Take } from "@rt/schema";
import { checkFramePrompts, type ValidationResult } from "@rt/validators";
import type { AssistantAction } from "./assistant";
import { anchorsFor, type ClientLibrary } from "./library";
import { refine, type RefineResult, type Usage } from "./refine";

/**
 * Etapa 3 · Prompts de first frames (spec §7.4). Claude escribe, por toma, el prompt de imagen en inglés con el orden fijo del
 * skill (referencias, plano y lente, anclas de personaje, acción, EPP, uniforme, entorno, luz, «sin texto», estilo, 16:9) y el
 * negativo. Los controles automáticos lo revisan; lo que falla vuelve al modelo. Se pide por lotes de tomas.
 */

export const FRAME_BATCH = 12;

export const FramePromptsSchema = z.object({
  frames: z
    .array(z.object({ take: z.number().int().positive(), prompt: z.string().min(1), negative: z.string().default(""), notes: z.string().optional() }))
    .min(1)
    .max(40),
});
export type FramePrompts = z.infer<typeof FramePromptsSchema>;

export const FRAME_TOOL_NAME = "emit_frame_prompts";

export const EMIT_FRAME_PROMPTS_TOOL = {
  name: FRAME_TOOL_NAME,
  description: "Entrega los prompts de first frame de las tomas pedidas (en inglés) con su negativo. Llamala una sola vez con todas las tomas del lote.",
  input_schema: {
    type: "object" as const,
    properties: {
      frames: {
        type: "array",
        items: {
          type: "object",
          properties: { take: { type: "integer" }, prompt: { type: "string", description: "Prompt en inglés, un solo párrafo, en el orden fijo del skill" }, negative: { type: "string" }, notes: { type: "string", description: "Notas en español para quien revisa (qué mirar, qué regenerar)" } },
          required: ["take", "prompt", "negative"],
        },
      },
    },
    required: ["frames"],
  },
};

/** Parte las tomas en lotes de `size` (los prompts son largos: una sola llamada con 63 tomas se cortaría). */
export function chunkTakes(ns: number[], size = FRAME_BATCH): number[][] {
  const out: number[][] = [];
  for (let i = 0; i < ns.length; i += size) out.push(ns.slice(i, i + size));
  return out;
}

export interface FrameRequestInput {
  project: Project;
  takes: number[];
  clientName: string;
  /** Decisión de logo del skill: por defecto pecho liso, sin logos. */
  logo?: "off" | "on";
  feedback?: string;
  /** Biblioteca del cliente: de acá salen las anclas literales de cada personaje. */
  library?: Pick<ClientLibrary, "characters">;
}

/** Pedido al modelo con la ficha de cada toma del lote. */
export function buildFrameRequest(i: FrameRequestInput): string {
  const plates = new Map((i.project.plates ?? []).map((p) => [p.id, p]));
  const rows = i.takes
    .map((n) => i.project.takes.find((t) => t.n === n))
    .filter((t): t is Take => !!t)
    .map((t) => {
      const plate = plates.get(t.plate);
      const anchors = i.library ? anchorsFor(t.characters, i.library) : null;
      return [
        `### Toma ${t.n} · ${t.shotId} · ${t.shotType} · ${t.seconds}s`,
        `Locución: «${t.narration}»`,
        `Cámara: ${t.camera}`,
        `Plate: ${t.plate === "—" ? "sin plate (infografía/objeto)" : `${t.plate}${plate ? ` · ${plate.name}` : ""}`}`,
        `Personajes: ${t.characters.length ? t.characters.join(", ") : "ninguno"}`,
        anchors?.found.length ? `Anclas literales (copialas tal cual):\n${anchors.found.map((a) => `- ${a.name}: «${a.anchor}»`).join("\n")}` : "",
        anchors?.missing.length ? `Sin hoja cargada (no inventes su ancla; marcalo en notas): ${anchors.missing.join(", ")}` : "",
        t.onScreenText.length ? `Texto sobre el video (NO dentro del frame, dejar espacio libre): ${t.onScreenText.map((o) => o.text).join(" / ")}` : "",
        t.continuity.length ? `Continuidad: ${t.continuity.join("; ")}` : "",
      ]
        .filter(Boolean)
        .join("\n");
    });
  const parts = [
    `Escribí los prompts de first frame de las tomas ${i.takes.join(", ")} del video «${i.project.title}» para ${i.clientName}, con el orden fijo y las frases literales del skill. Logo: ${i.logo === "on" ? "[logo:on]" : "[logo:off] (pecho izquierdo liso)"}. Ningún texto dentro del frame.`,
    rows.join("\n\n"),
  ];
  if (i.feedback?.trim()) parts.push(`Feedback a aplicar:\n${i.feedback.trim()}`);
  parts.push(`Respondé únicamente llamando a la herramienta ${FRAME_TOOL_NAME}, con exactamente estas tomas.`);
  return parts.join("\n\n");
}

const HARD_WARN = new Set(["fp-no-text", "fp-aspect", "fp-plate"]);

export interface FrameReport {
  results: ValidationResult[];
  blocking: ValidationResult[];
  errors: number;
  warnings: number;
}

/** Controles de un lote: solo se miran las tomas pedidas. */
export function checkFrameBatch(p: Project, batch: number[], frames: FramePrompts["frames"]): FrameReport {
  const takes = p.takes.filter((t) => batch.includes(t.n));
  const results = checkFramePrompts(takes, frames);
  const blocking = results.filter((r) => r.severity === "error" || (r.severity === "warn" && HARD_WARN.has(r.id)));
  return { results, blocking, errors: results.filter((r) => r.severity === "error").length, warnings: results.filter((r) => r.severity === "warn").length };
}

export function frameFeedback(r: FrameReport): string {
  return [
    "Los prompts no pasaron los controles automáticos. Corregilos y volvé a llamar a la herramienta con TODAS las tomas del lote:",
    ...r.blocking.map((b) => `- ${b.message} (${b.meta}).${b.takeIds.length ? ` Tomas: ${b.takeIds.slice(0, 20).join(", ")}.` : ""}`),
    "Recordá: cada prompt incluye «No readable text, letters or numbers anywhere in the frame.», «16:9 aspect ratio», y —si la toma tiene plate— «attached location plate … unchanged». El negativo va en su campo.",
  ].join("\n");
}

export interface FrameModel {
  generate(feedback: string | null): Promise<{ input: unknown; usage: Usage }>;
}

export interface GenerateFramesResult extends Omit<RefineResult<FramePrompts>, "value"> {
  frames: FramePrompts["frames"];
  report: FrameReport;
}

/** Genera y corrige los prompts de un lote (hasta `maxRounds` rondas). */
export async function generateFramePrompts(p: Project, batch: number[], model: FrameModel, maxRounds = 3): Promise<GenerateFramesResult> {
  const r = await refine<FramePrompts>({
    maxRounds,
    generate: (fb) => model.generate(fb),
    parse: (input) => {
      const s = FramePromptsSchema.safeParse(input);
      return s.success ? { ok: true, value: s.data } : { ok: false, error: s.error.issues.slice(0, 5).map((x) => `${x.path.join(".")}: ${x.message}`).join("; ") };
    },
    check: (v) => {
      const rep = checkFrameBatch(p, batch, v.frames);
      return { blocking: rep.blocking.length, feedback: frameFeedback(rep) };
    },
  });
  const { value, ...rest } = r;
  return { ...rest, frames: value.frames, report: checkFrameBatch(p, batch, value.frames) };
}

/** Prompts → acción `update_prompts` del asistente: marca los frames y lo que depende de ellos como obsoletos y entra en el historial. */
export function framesToAction(frames: FramePrompts["frames"]): Extract<AssistantAction, { type: "update_prompts" }> {
  return { type: "update_prompts", kind: "frame", edits: frames.map((f) => ({ take: f.take, prompt: f.prompt, ...(f.negative.trim() ? { negative: f.negative } : {}) })) };
}

/**
 * Pedido de imagen que recibe un adaptador de proveedor (Nano Banana 2.1, 2K, 16:9) con las referencias en orden:
 * primero la plate y después las hojas de personaje. **[A CONFIRMAR]** el contrato real con la API de Magnific.
 */
export interface ImageRequest {
  take: number;
  prompt: string;
  negative: string;
  /** Archivos a adjuntar, relativos a la carpeta de medios; la plate va primera. */
  refs: string[];
  aspect: "16:9";
  size: "2K";
}

export function buildImageRequests(p: Project, takes: number[]): { requests: ImageRequest[]; skipped: { take: number; reason: string }[] } {
  const requests: ImageRequest[] = [];
  const skipped: { take: number; reason: string }[] = [];
  for (const n of takes) {
    const t = p.takes.find((x) => x.n === n);
    const slot = p.slots[String(n)]?.frame;
    if (!t || !slot) skipped.push({ take: n, reason: "La toma no existe" });
    else if (!slot.prompt.trim()) skipped.push({ take: n, reason: "Falta el prompt" });
    else requests.push({ take: n, prompt: slot.prompt, negative: slot.negative ?? "", refs: t.refs, aspect: "16:9", size: "2K" });
  }
  return { requests, skipped };
}
