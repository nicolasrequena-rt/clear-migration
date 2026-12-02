import { z } from "zod";
import { buildShotListRequest, EMIT_SHOT_LIST_TOOL, generateShotList, projectIndex, RefineError, type ShotList } from "@rt/core";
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
  existingPlates: z.array(z.object({ id: z.string(), name: z.string() })).optional(),
  /** Personajes con hoja cargada en Ajustes del cliente (nombre y ancla). Nunca viaja el manual de marca. */
  characters: z.array(z.object({ name: z.string().max(120), anchor: z.string().max(4000).optional() })).max(100).optional(),
  cast: z.string().max(2000).optional(),
  feedback: z.string().max(8000).optional(),
});

export interface ShotListResponse {
  list: ShotList;
  report: { results: ValidationResult[]; errors: number; warnings: number; blocking: string[] };
  rounds: number;
  converged: boolean;
  usage: { input: number; output: number };
}

const TAIL = `

<tarea_actual>
Tu salida en esta tarea es SOLO la llamada a la herramienta emit_shot_list: una fila por toma del guion aprobado (la locución NO se repite ni se cambia) y el inventario de plates. Si recibís retroalimentación de los controles automáticos, corregí exactamente eso y entregá TODAS las tomas y plates.
</tarea_actual>`;

/**
 * Etapa 2 · Shot list y plates (spec §7.3): Claude arma la tabla de planos desde el guion aprobado y los validadores
 * (cobertura, plates, ≤ 3 personajes, planos seguidos, distribución 15/35/30/20) la revisan hasta 3 rondas. Solo tokens de LLM.
 * Nada se aplica al proyecto acá: la persona ve el resultado y lo aplica.
 */
export async function POST(req: Request): Promise<Response> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return Response.json(NO_KEY, { status: 503 });
  const body = Body.safeParse(await req.json().catch(() => null));
  const project = Project.safeParse(body.success ? body.data.project : null);
  if (!body.success || !project.success) return Response.json({ error: "BAD_REQUEST", message: "Faltan datos del proyecto o del pedido." }, { status: 400 });
  const b = body.data;
  const p = project.data;
  if (p.takes.length === 0) return Response.json({ error: "NO_SCRIPT", message: "Todavía no hay guion: armalo y aprobalo en G1 primero." }, { status: 400 });

  const system =
    buildSystemPrompt({ gate: "G2", gateName: GATE_META.G2.name, clientName: b.clientName, projectTitle: p.title, overrides: b.overrides, index: projectIndex(p), rules: b.rules }) + TAIL;
  const model = forcedToolModel({ apiKey, model: b.model, system, tool: EMIT_SHOT_LIST_TOOL, first: [{ type: "text", text: buildShotListRequest({ project: p, clientName: b.clientName, existingPlates: b.existingPlates, characters: b.characters, cast: b.cast, feedback: b.feedback }) }] });

  try {
    const r = await generateShotList(p, model, 3);
    return Response.json({
      list: r.list,
      report: { results: r.report.results, errors: r.report.errors, warnings: r.report.warnings, blocking: r.report.blocking.map((x) => x.id) },
      rounds: r.rounds,
      converged: r.converged,
      usage: r.usage,
    } satisfies ShotListResponse);
  } catch (e) {
    if (e instanceof RefineError) return Response.json({ error: "BAD_OUTPUT", message: e.message }, { status: 502 });
    const l = llmError(e);
    return Response.json(l.body, { status: l.status });
  }
}
