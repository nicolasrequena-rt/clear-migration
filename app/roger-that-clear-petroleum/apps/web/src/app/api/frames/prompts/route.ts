import { z } from "zod";
import { buildFrameRequest, EMIT_FRAME_PROMPTS_TOOL, FRAME_BATCH, generateFramePrompts, projectIndex, RefineError, type FramePrompts } from "@rt/core";
import { buildSystemPrompt } from "@rt/prompts";
import { GATE_META, Project } from "@rt/schema";
import type { ValidationResult } from "@rt/validators";
import { forcedToolModel, llmError, NO_KEY } from "@/lib/llm";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

const Body = z.object({
  model: z.string().optional(),
  overrides: z.record(z.string(), z.string()).optional(),
  clientName: z.string().min(1),
  rules: z.array(z.string()).optional(),
  project: z.unknown(),
  /** Tomas a escribir. Se piden de a lotes: el cliente llama una vez por lote para mostrar el avance. */
  takes: z.array(z.number().int().positive()).min(1).max(FRAME_BATCH),
  logo: z.enum(["off", "on"]).optional(),
  /** Anclas de personaje de Ajustes del cliente. Nunca viaja el manual de marca. */
  characters: z.array(z.object({ name: z.string().max(120), anchor: z.string().max(4000).optional(), sheets: z.array(z.unknown()).optional() })).max(100).optional(),
  feedback: z.string().max(8000).optional(),
});

export interface FramePromptsResponse {
  frames: FramePrompts["frames"];
  report: { results: ValidationResult[]; errors: number; warnings: number; blocking: string[] };
  rounds: number;
  converged: boolean;
  usage: { input: number; output: number };
}

const TAIL = `

<tarea_actual>
Tu salida en esta tarea es SOLO la llamada a la herramienta emit_frame_prompts con los prompts de first frame (en inglés, un párrafo cada uno, orden fijo del skill) y el negativo de cada toma pedida, ni una más ni una menos. Si recibís retroalimentación de los controles automáticos, corregí exactamente eso y entregá TODAS las tomas del lote.
</tarea_actual>`;

/**
 * Etapa 3 · Prompts de first frames (spec §7.4) de un lote de tomas, con controles automáticos y hasta 3 rondas de corrección.
 * Solo tokens de LLM: generar las imágenes es otro paso, con costo estimado y confirmación.
 */
export async function POST(req: Request): Promise<Response> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return Response.json(NO_KEY, { status: 503 });
  const body = Body.safeParse(await req.json().catch(() => null));
  const project = Project.safeParse(body.success ? body.data.project : null);
  if (!body.success || !project.success) return Response.json({ error: "BAD_REQUEST", message: "Faltan datos del proyecto o del lote." }, { status: 400 });
  const b = body.data;
  const p = project.data;
  const batch = b.takes.filter((n) => p.takes.some((t) => t.n === n));
  if (batch.length === 0) return Response.json({ error: "BAD_REQUEST", message: "Esas tomas no existen en el proyecto." }, { status: 400 });

  const system =
    buildSystemPrompt({ gate: "G2", gateName: GATE_META.G2.name, clientName: b.clientName, projectTitle: p.title, overrides: b.overrides, index: projectIndex(p), rules: b.rules }) + TAIL;
  const model = forcedToolModel({ apiKey, model: b.model, system, tool: EMIT_FRAME_PROMPTS_TOOL, first: [{ type: "text", text: buildFrameRequest({ project: p, takes: batch, clientName: b.clientName, logo: b.logo, feedback: b.feedback, library: b.characters ? { characters: b.characters.map((c) => ({ name: c.name, anchor: c.anchor, sheets: [] })) } : undefined }) }] });

  try {
    const r = await generateFramePrompts(p, batch, model, 3);
    return Response.json({
      frames: r.frames,
      report: { results: r.report.results, errors: r.report.errors, warnings: r.report.warnings, blocking: r.report.blocking.map((x) => x.id) },
      rounds: r.rounds,
      converged: r.converged,
      usage: r.usage,
    } satisfies FramePromptsResponse);
  } catch (e) {
    if (e instanceof RefineError) return Response.json({ error: "BAD_OUTPUT", message: e.message }, { status: 502 });
    const l = llmError(e);
    return Response.json(l.body, { status: l.status });
  }
}
