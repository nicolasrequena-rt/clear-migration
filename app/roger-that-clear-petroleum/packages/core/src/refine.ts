/**
 * Bucle genérico «el modelo propone → los validadores revisan → lo que falla vuelve al modelo». Lo usan el guion (G1),
 * el shot list y los prompts de first frames (G2). Sin SDK: quien llama al modelo se inyecta, así el bucle es testeable.
 */

export interface Usage {
  input: number;
  output: number;
}

export interface RefineOptions<T> {
  /** Pide al modelo; `feedback` es lo que falló en la ronda anterior (null en la primera). Devuelve la entrada cruda de la herramienta. */
  generate(feedback: string | null): Promise<{ input: unknown; usage: Usage }>;
  /** Valida la forma (Zod). */
  parse(input: unknown): { ok: true; value: T } | { ok: false; error: string };
  /** Controles de contenido: cuántas reglas duras rompe y el texto para devolverle al modelo. */
  check(value: T): { blocking: number; feedback: string };
  maxRounds?: number;
}

export interface RefineResult<T> {
  value: T;
  /** Rondas usadas (1 = salió bien a la primera). */
  rounds: number;
  converged: boolean;
  usage: Usage;
  /** Reglas duras que rompe la versión devuelta. */
  blocking: number;
}

export class RefineError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "RefineError";
  }
}

/** Itera hasta `maxRounds` (3 por defecto) y devuelve la mejor versión: la que menos reglas duras rompe. */
export async function refine<T>(o: RefineOptions<T>): Promise<RefineResult<T>> {
  const max = o.maxRounds ?? 3;
  const usage: Usage = { input: 0, output: 0 };
  let feedback: string | null = null;
  let best: { value: T; blocking: number } | null = null;
  let rounds = 0;
  for (let r = 1; r <= max; r++) {
    rounds = r;
    const out = await o.generate(feedback);
    usage.input += out.usage.input;
    usage.output += out.usage.output;
    const parsed = o.parse(out.input);
    if (!parsed.ok) {
      feedback = `La salida no tiene el formato pedido: ${parsed.error}. Llamá a la herramienta con todo el contenido.`;
      continue;
    }
    const c = o.check(parsed.value);
    if (!best || c.blocking < best.blocking) best = { value: parsed.value, blocking: c.blocking };
    if (c.blocking === 0) return { value: parsed.value, rounds, converged: true, usage, blocking: 0 };
    feedback = c.feedback;
  }
  if (!best) throw new RefineError("El modelo no devolvió una salida con el formato pedido.");
  return { value: best.value, rounds, converged: false, usage, blocking: best.blocking };
}
