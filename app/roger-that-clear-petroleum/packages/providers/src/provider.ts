import { RATES, type RateId } from "./catalog";

export interface Cost {
  credits: number;
  usd?: number;
  estimated: boolean;
}

export type JobStatus<O> =
  | { state: "queued"; progress: 0 }
  | { state: "running"; progress: number }
  | { state: "done"; progress: 100; output: O }
  | { state: "failed"; progress: number; error: string };

/**
 * Patrón único de proveedor (spec §4.4). La UI nunca llama a un SDK:
 * todo pasa por un adaptador que implementa esto.
 */
export interface GenProvider<I, O> {
  id: string;
  estimateCost(input: I): Promise<Cost>;
  submit(input: I, idem: string): Promise<{ providerTaskId: string }>;
  poll(providerTaskId: string): Promise<JobStatus<O>>;
}

export interface FakeInput {
  projectId: string;
  takeId: number;
  rate: RateId;
  prompt?: string;
}
export interface FakeOutput {
  url: string;
  version: number;
}

/**
 * Proveedor `fake`: devuelve assets de ejemplo sin gastar (spec §4.4, «Mock/Sandbox»).
 * Determinista: el progreso depende de cuántas veces se consultó, no del reloj.
 */
export class FakeProvider implements GenProvider<FakeInput, FakeOutput> {
  readonly id: string;
  private byIdem = new Map<string, string>();
  private tasks = new Map<string, { polls: number; input: FakeInput; failAfter: number | null }>();
  /** Cuántas consultas hacen falta para terminar. */
  constructor(
    id = "fake",
    private readonly stepsToFinish = 4,
    private readonly failing: (input: FakeInput) => boolean = () => false,
  ) {
    this.id = id;
  }

  async estimateCost(input: FakeInput): Promise<Cost> {
    const r = RATES[input.rate];
    return { credits: r.credits, estimated: r.estimated };
  }

  async submit(input: FakeInput, idem: string): Promise<{ providerTaskId: string }> {
    // Idempotencia: el mismo pedido no crea otra tarea (ni se cobra dos veces).
    const existing = this.byIdem.get(idem);
    if (existing) return { providerTaskId: existing };
    const id = `fake_${this.byIdem.size + 1}`;
    this.byIdem.set(idem, id);
    this.tasks.set(id, { polls: 0, input, failAfter: this.failing(input) ? 2 : null });
    return { providerTaskId: id };
  }

  async poll(providerTaskId: string): Promise<JobStatus<FakeOutput>> {
    const t = this.tasks.get(providerTaskId);
    if (!t) return { state: "failed", progress: 0, error: "Tarea desconocida" };
    t.polls++;
    if (t.failAfter !== null && t.polls >= t.failAfter) {
      return { state: "failed", progress: Math.round((t.polls / this.stepsToFinish) * 100), error: "El proveedor devolvió un error" };
    }
    if (t.polls >= this.stepsToFinish) {
      return { state: "done", progress: 100, output: { url: `fake://${t.input.rate}/${t.input.takeId}`, version: 1 } };
    }
    return { state: "running", progress: Math.round((t.polls / this.stepsToFinish) * 100) };
  }
}
