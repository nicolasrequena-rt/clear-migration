import Anthropic from "@anthropic-ai/sdk";
import { AssistantError, describeAction, parseToolCall, projectIndex, readTakes, toolsForGate, type ActionSummary, type AssistantAction } from "@rt/core";
import { buildSystemPrompt } from "@rt/prompts";
import { GATE_CODES, GATE_META, Project, type GateCode } from "@rt/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 120;

const MAX_LOOPS = 6;

interface ChatBody {
  gate: string;
  model?: string;
  overrides?: Record<string, string>;
  messages: Anthropic.MessageParam[];
  clientName: string;
  rules?: string[];
  project: unknown;
}

export interface Proposal {
  id: string;
  name: string;
  input: unknown;
  action: AssistantAction;
  summary: ActionSummary;
}

export interface ChatResponse {
  /** Mensajes que el servidor agregó al historial (puede incluir lecturas intermedias). */
  appended: Anthropic.MessageParam[];
  text: string;
  proposals: Proposal[];
  /** Resultados ya resueltos de herramientas del último mensaje (lecturas y errores de validación). */
  pendingResults: Record<string, { content: string; is_error?: boolean }>;
  stopReason: string | null;
  usage: { input: number; output: number };
}

const json = (data: unknown, status = 200) => Response.json(data, { status });

/**
 * Asistente de chat de una puerta. El servidor arma el system prompt (reglas + skills del paso, con los overrides de Ajustes),
 * deja que el modelo **lea** el proyecto con `get_takes` y devuelve sus **propuestas** de cambio: nada se aplica solo.
 * La clave vive solo acá (ANTHROPIC_API_KEY); el navegador nunca la ve.
 */
export async function POST(req: Request): Promise<Response> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return json({ error: "NO_API_KEY", message: "Falta ANTHROPIC_API_KEY. Creá apps/web/.env.local con ANTHROPIC_API_KEY=sk-ant-… y reiniciá el servidor." }, 503);
  }
  let body: ChatBody;
  try {
    body = (await req.json()) as ChatBody;
  } catch {
    return json({ error: "BAD_REQUEST", message: "El pedido no es JSON." }, 400);
  }
  const gate = GATE_CODES.find((g) => g === body.gate) as GateCode | undefined;
  const parsed = Project.safeParse(body.project);
  if (!gate || !parsed.success || !Array.isArray(body.messages) || body.messages.length === 0) {
    return json({ error: "BAD_REQUEST", message: "Faltan datos del proyecto, la puerta o los mensajes." }, 400);
  }
  const project = parsed.data;
  const tools = toolsForGate(gate);
  const apiTools: Anthropic.Tool[] = tools.map((t) => ({ name: t.name, description: t.description, input_schema: t.input_schema as Anthropic.Tool.InputSchema }));
  const system = buildSystemPrompt({
    gate,
    gateName: GATE_META[gate].name,
    clientName: body.clientName,
    projectTitle: project.title,
    overrides: body.overrides,
    index: projectIndex(project),
    rules: body.rules,
  });

  const client = new Anthropic({ apiKey });
  const messages: Anthropic.MessageParam[] = [...body.messages];
  const appended: Anthropic.MessageParam[] = [];
  const usage = { input: 0, output: 0 };

  try {
    for (let loop = 0; loop < MAX_LOOPS; loop++) {
      const res = await client.messages.create({ model: body.model || "claude-sonnet-5-5", max_tokens: 8192, system, tools: apiTools, messages });
      usage.input += res.usage.input_tokens;
      usage.output += res.usage.output_tokens;
      const assistant: Anthropic.MessageParam = { role: "assistant", content: res.content };
      messages.push(assistant);
      appended.push(assistant);

      const text = res.content.filter((b): b is Anthropic.TextBlock => b.type === "text").map((b) => b.text).join("\n").trim();
      const uses = res.content.filter((b): b is Anthropic.ToolUseBlock => b.type === "tool_use");
      if (uses.length === 0) return json({ appended, text, proposals: [], pendingResults: {}, stopReason: res.stop_reason, usage } satisfies ChatResponse);

      const results: Record<string, { content: string; is_error?: boolean }> = {};
      const proposals: Proposal[] = [];
      for (const u of uses) {
        const def = tools.find((t) => t.name === u.name);
        if (!def) {
          results[u.id] = { content: `La herramienta ${u.name} no está disponible en ${gate}.`, is_error: true };
        } else if (def.mode === "read") {
          results[u.id] = { content: readTakes(project, u.input as { takes?: number[]; query?: string }) };
        } else {
          try {
            const action = parseToolCall(u.name, u.input);
            // Se prueba contra el proyecto para detectar errores (toma inexistente, texto no encontrado) antes de mostrárselo a la persona.
            const { applyAction } = await import("@rt/core");
            applyAction(project, action);
            proposals.push({ id: u.id, name: u.name, input: u.input, action, summary: describeAction(action, project) });
          } catch (e) {
            results[u.id] = { content: e instanceof AssistantError ? e.message : "Error al validar la propuesta.", is_error: true };
          }
        }
      }
      // Hay propuestas para revisar: se corta acá. Los resultados de lecturas/errores viajan al próximo turno.
      if (proposals.length > 0) return json({ appended, text, proposals, pendingResults: results, stopReason: res.stop_reason, usage } satisfies ChatResponse);

      // Solo lecturas o errores: el modelo sigue solo.
      const reply: Anthropic.MessageParam = { role: "user", content: uses.map((u) => ({ type: "tool_result" as const, tool_use_id: u.id, content: results[u.id]!.content, is_error: results[u.id]!.is_error })) };
      messages.push(reply);
      appended.push(reply);
    }
    return json({ appended, text: "Llegué al límite de pasos de lectura sin terminar. Probá con un pedido más acotado.", proposals: [], pendingResults: {}, stopReason: "max_loops", usage } satisfies ChatResponse);
  } catch (e) {
    const status = e instanceof Anthropic.APIError ? (e.status ?? 502) : 502;
    return json({ error: "LLM_ERROR", message: e instanceof Error ? e.message : "Error al llamar al modelo." }, status >= 400 && status < 600 ? status : 502);
  }
}
