import type Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { buildScriptRequest, EMIT_SCRIPT_TOOL, generateScript, projectIndex, ScriptGenerationError, SCRIPT_TOOL_NAME, type ScriptDraft } from "@rt/core";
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
  /** PDF del cliente (base64). */
  pdf: z.object({ name: z.string(), base64: z.string().min(1) }).optional(),
  sourceText: z.string().max(200_000).optional(),
  cast: z.string().max(2000).optional(),
  feedback: z.string().max(8000).optional(),
  /** Partir del guion que ya tiene el proyecto (para aplicar feedback) en vez de empezar de cero. */
  useCurrent: z.boolean().optional(),
});

export interface ScriptResponse {
  draft: ScriptDraft["takes"];
  report: { results: ValidationResult[]; errors: number; warnings: number; blocking: string[]; totalSeconds: number };
  rounds: number;
  converged: boolean;
  usage: { input: number; output: number };
}

const SYSTEM_TAIL = `

<tarea_actual>
Tu salida en esta tarea es SOLO la llamada a la herramienta ${SCRIPT_TOOL_NAME} con el guion completo como tabla de tomas (título, locución literal, segundos, plano y módulo). No escribas el documento largo del skill: el productor revisa la tabla. Si recibís retroalimentación de los controles automáticos, corregí exactamente eso y volvé a entregar TODAS las tomas.
</tarea_actual>`;

/**
 * Etapa 1 · Guion (spec §7.2): Claude arma el guion con salida estructurada forzada y los validadores deterministas lo
 * revisan; lo que no cumple vuelve al modelo hasta 3 rondas. Solo gasta tokens de LLM. Nada se aplica al proyecto acá:
 * la persona ve el resultado (con su diff) y recién ahí lo aplica. La clave vive solo en el servidor.
 */
export async function POST(req: Request): Promise<Response> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return Response.json(NO_KEY, { status: 503 });

  const body = Body.safeParse(await req.json().catch(() => null));
  const project = Project.safeParse(body.success ? body.data.project : null);
  if (!body.success || !project.success) return Response.json({ error: "BAD_REQUEST", message: "Faltan datos del proyecto o del pedido." }, { status: 400 });
  const b = body.data;
  const p = project.data;
  if (!b.pdf && !b.sourceText?.trim() && !(b.useCurrent && p.takes.length > 0)) {
    return Response.json({ error: "NO_SOURCE", message: "Hace falta el material de origen: adjuntá el PDF o pegá el contenido." }, { status: 400 });
  }

  const current: ScriptDraft["takes"] | undefined = b.useCurrent ? p.takes.map((t) => ({ title: t.title, narration: t.narration, seconds: t.seconds, shot_type: t.shotType, module: t.module })) : undefined;
  const system =
    buildSystemPrompt({
      gate: "G1",
      gateName: GATE_META.G1.name,
      clientName: b.clientName,
      projectTitle: p.title,
      overrides: b.overrides,
      index: p.takes.length ? projectIndex(p) : "(todavía no hay tomas)",
      rules: b.rules,
    }) + SYSTEM_TAIL;

  const first: Anthropic.ContentBlockParam[] = [];
  if (b.pdf) first.push({ type: "document", source: { type: "base64", media_type: "application/pdf", data: b.pdf.base64 }, title: b.pdf.name });
  first.push({ type: "text", text: buildScriptRequest({ project: p, clientName: b.clientName, sourceText: b.sourceText, hasPdf: !!b.pdf, cast: b.cast, feedback: b.feedback, current }) });
  const model = forcedToolModel({ apiKey, model: b.model, system, tool: EMIT_SCRIPT_TOOL, first });

  try {
    const r = await generateScript(p, model, 3);
    return Response.json({
      draft: r.draft,
      report: { results: r.report.results, errors: r.report.errors, warnings: r.report.warnings, blocking: r.report.blocking.map((x) => x.id), totalSeconds: r.report.totalSeconds },
      rounds: r.rounds,
      converged: r.converged,
      usage: r.usage,
    } satisfies ScriptResponse);
  } catch (e) {
    if (e instanceof ScriptGenerationError) return Response.json({ error: "BAD_OUTPUT", message: e.message }, { status: 502 });
    const l = llmError(e);
    return Response.json(l.body, { status: l.status });
  }
}
