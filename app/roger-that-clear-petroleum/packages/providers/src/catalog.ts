/**
 * Catálogo de costos de referencia (spec §8.1, créditos de Magnific, medidos en «Tres de la mañana»).
 * Los ítems con `estimated: true` son supuestos: **[A CONFIRMAR]** con el proveedor.
 */
export const RATE_IDS = [
  "image.nano-banana-2-1",
  "video.kling-40",
  "video.seedance-25",
  "music.elevenmusic-v2-40s",
  "music.elevenmusic-v2-300s",
  "music.lyria-3-pro",
  "tts.elevenlabs-v4",
  "gfx.render",
] as const;
export type RateId = (typeof RATE_IDS)[number];

export interface Rate {
  id: RateId;
  provider: string;
  label: string;
  credits: number;
  /** Segundos que tarda una unidad, para el «Tiempo estimado» del modal. */
  etaSeconds: number;
  estimated: boolean;
}

export const RATES: Record<RateId, Rate> = {
  "image.nano-banana-2-1": { id: "image.nano-banana-2-1", provider: "magnific", label: "First frame · Nano Banana 2.1 · 2K", credits: 65, etaSeconds: 40, estimated: false },
  "video.kling-40": { id: "video.kling-40", provider: "magnific", label: "Clip · Kling 4.0 · 720p · 8 s", credits: 1520, etaSeconds: 180, estimated: false },
  "video.seedance-25": { id: "video.seedance-25", provider: "magnific", label: "Clip · Seedance 2.5 · 720p · 8 s (con audio)", credits: 3520, etaSeconds: 240, estimated: false },
  "music.elevenmusic-v2-40s": { id: "music.elevenmusic-v2-40s", provider: "magnific", label: "Música · ElevenLabs Music v2 · 40 s", credits: 800, etaSeconds: 60, estimated: false },
  "music.elevenmusic-v2-300s": { id: "music.elevenmusic-v2-300s", provider: "magnific", label: "Música · ElevenLabs Music v2 · 300 s", credits: 6000, etaSeconds: 150, estimated: false },
  "music.lyria-3-pro": { id: "music.lyria-3-pro", provider: "magnific", label: "Música · Lyria 3 Pro · 30–180 s", credits: 160, etaSeconds: 60, estimated: false },
  // El costo de TTS por carácter es [A CONFIRMAR] (spec §8.1): 60 cr es el valor que muestra el diseño.
  "tts.elevenlabs-v4": { id: "tts.elevenlabs-v4", provider: "elevenlabs", label: "Voz · ElevenLabs v4 · por toma", credits: 60, etaSeconds: 12, estimated: true },
  // El render de gráficas corre en nuestros workers; el diseño muestra 30 cr por gráfica. [A CONFIRMAR] política de costo.
  "gfx.render": { id: "gfx.render", provider: "interno", label: "Render · ProRes 4444 alfa · por gráfica", credits: 30, etaSeconds: 12, estimated: true },
};

export interface BatchItem {
  rate: RateId;
  /** Códigos de toma que entran en la línea (chips del modal). */
  takeCodes: string[];
  qty: number;
}

export interface BatchLine {
  rate: RateId;
  label: string;
  qty: number;
  creditsEach: number;
  subtotal: number;
  takeCodes: string[];
  estimated: boolean;
}

export interface BatchEstimate {
  lines: BatchLine[];
  total: number;
  etaSeconds: number;
  budgetBefore: number;
  budgetAfter: number;
  withinBudget: boolean;
  hasEstimated: boolean;
}

/**
 * Costo previo de un lote (equivalente a `simulate_cost`). Siempre se muestra y se confirma antes de gastar.
 * `budgetRemaining` = tope del proyecto − créditos gastados.
 */
export function estimateBatch(items: BatchItem[], budgetRemaining: number): BatchEstimate {
  const lines: BatchLine[] = items
    .filter((i) => i.qty > 0)
    .map((i) => {
      const r = RATES[i.rate];
      return {
        rate: i.rate,
        label: r.label,
        qty: i.qty,
        creditsEach: r.credits,
        subtotal: r.credits * i.qty,
        takeCodes: i.takeCodes,
        estimated: r.estimated,
      };
    });
  const total = lines.reduce((a, l) => a + l.subtotal, 0);
  // Los trabajos de un mismo tipo corren de a 4 en paralelo; el tiempo es el del tipo más lento.
  const etaSeconds = Math.max(
    0,
    ...lines.map((l) => Math.ceil(l.qty / 4) * RATES[l.rate].etaSeconds),
  );
  return {
    lines,
    total,
    etaSeconds,
    budgetBefore: budgetRemaining,
    budgetAfter: budgetRemaining - total,
    withinBudget: total <= budgetRemaining,
    hasEstimated: lines.some((l) => l.estimated),
  };
}

/** Hash determinista (FNV-1a) para la clave de idempotencia: no usa crypto, corre igual en cliente y servidor. */
export function idempotencyKey(projectId: string, takeId: number | string, kind: string, inputs: unknown): string {
  const raw = `${projectId}|${takeId}|${kind}|${stableStringify(inputs)}`;
  let h = 0x811c9dc5;
  for (let i = 0; i < raw.length; i++) {
    h ^= raw.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return `idem_${h.toString(16).padStart(8, "0")}`;
}

function stableStringify(v: unknown): string {
  if (v === null || typeof v !== "object") return JSON.stringify(v) ?? "null";
  if (Array.isArray(v)) return `[${v.map(stableStringify).join(",")}]`;
  const o = v as Record<string, unknown>;
  return `{${Object.keys(o)
    .sort()
    .map((k) => `${JSON.stringify(k)}:${stableStringify(o[k])}`)
    .join(",")}}`;
}

/** 1.520 · formato es-AR sin depender de ICU del runtime. */
export function fmtCredits(n: number): string {
  const s = Math.abs(Math.round(n)).toString();
  const out = s.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return n < 0 ? `−${out}` : out;
}

/** «2 min» / «45 s» */
export function fmtEta(seconds: number): string {
  if (seconds < 60) return `${Math.max(1, Math.round(seconds))} s`;
  return `${Math.round(seconds / 60)} min`;
}
