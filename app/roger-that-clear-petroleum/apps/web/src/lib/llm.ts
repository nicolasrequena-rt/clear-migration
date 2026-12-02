import Anthropic from "@anthropic-ai/sdk";

/**
 * Plomería común de las llamadas a Claude con salida estructurada forzada (guion, shot list, prompts de frames).
 * La clave vive solo en el servidor. Las rutas arman el system prompt y el pedido; esto mantiene la conversación
 * (el modelo propone → los controles devuelven fallos como `tool_result` con error → el modelo corrige).
 */

export const NO_KEY = { error: "NO_API_KEY", message: "Falta ANTHROPIC_API_KEY. Creá apps/web/.env.local con ANTHROPIC_API_KEY=sk-ant-… y reiniciá el servidor." } as const;

export interface ForcedTool {
  name: string;
  description: string;
  input_schema: Record<string, unknown>;
}

export interface ForcedToolModelOptions {
  apiKey: string;
  model?: string;
  system: string;
  tool: ForcedTool;
  /** Primer mensaje del usuario (puede incluir un PDF). */
  first: Anthropic.ContentBlockParam[];
  maxTokens?: number;
}

/** `generate(feedback)` listo para `refine`: la primera llamada manda `first`; las siguientes responden con los fallos. */
export function forcedToolModel(o: ForcedToolModelOptions): { generate(feedback: string | null): Promise<{ input: unknown; usage: { input: number; output: number } }> } {
  const client = new Anthropic({ apiKey: o.apiKey });
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: o.first }];
  let lastUseId: string | null = null;
  return {
    async generate(feedback) {
      if (feedback !== null) {
        messages.push({ role: "user", content: lastUseId ? [{ type: "tool_result", tool_use_id: lastUseId, content: feedback, is_error: true }] : feedback });
      }
      const res = await client.messages.create({
        model: o.model || "claude-sonnet-5-5",
        max_tokens: o.maxTokens ?? 16000,
        system: o.system,
        tools: [{ name: o.tool.name, description: o.tool.description, input_schema: o.tool.input_schema as Anthropic.Tool.InputSchema }],
        tool_choice: { type: "tool", name: o.tool.name },
        messages,
      });
      messages.push({ role: "assistant", content: res.content });
      const use = res.content.find((c): c is Anthropic.ToolUseBlock => c.type === "tool_use");
      lastUseId = use?.id ?? null;
      return { input: use?.input, usage: { input: res.usage.input_tokens, output: res.usage.output_tokens } };
    },
  };
}

/** Estado HTTP y mensaje para un error de la API del modelo. */
export function llmError(e: unknown): { status: number; body: { error: string; message: string } } {
  const status = e instanceof Anthropic.APIError ? (e.status ?? 502) : 502;
  return { status: status >= 400 && status < 600 ? status : 502, body: { error: "LLM_ERROR", message: e instanceof Error ? e.message : "Error al llamar al modelo." } };
}
