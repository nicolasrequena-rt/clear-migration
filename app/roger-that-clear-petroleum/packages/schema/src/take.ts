import { z } from "zod";

/** Estado de revisión de una toma en G1 (tabla de tomas). */
export const TakeReview = z.enum(["ok", "warn", "deny", "idle"]);
export type TakeReview = z.infer<typeof TakeReview>;

export const OnScreenText = z.object({
  type: z.string(),
  text: z.string(),
  trigger: z.string().optional(),
});
export type OnScreenText = z.infer<typeof OnScreenText>;

/** Esquema de toma (spec §6.2) + los campos que muestra la UI. */
export const Take = z.object({
  n: z.number().int().positive(),
  /** Código visible: SC03-18 (escena 03, toma 18). */
  shotId: z.string().regex(/^SC\d{2}-\d{2}$/),
  module: z.string(),
  /** Título corto de la escena (columna «Escena»). */
  title: z.string(),
  seconds: z.number().positive(),
  /** «Primer plano · 85mm» */
  shotType: z.string(),
  camera: z.string(),
  /** Locución literal del guion. */
  narration: z.string(),
  plate: z.string(),
  characters: z.array(z.string()),
  onScreenText: z.array(OnScreenText),
  refs: z.array(z.string()),
  continuity: z.array(z.string()),
  review: TakeReview,
  /** Nota de aviso de G1 (se calcula con los validadores; esto es una nota manual). */
  note: z.string().nullable().default(null),
  /** Alguien la está editando ahora (presencia). */
  editingBy: z.string().nullable().default(null),
});
export type Take = z.infer<typeof Take>;

export const SlotState = z.enum(["ok", "review", "stale", "error", "running", "idle"]);
export type SlotState = z.infer<typeof SlotState>;

export const SlotVersion = z.object({
  version: z.number().int(),
  state: z.enum(["actual", "rechazada", "archivada"]),
});

/** Un asset generado por toma (frame o clip) con su versión activa. */
export const AssetSlot = z.object({
  state: SlotState,
  /** V01, V02… */
  version: z.number().int().min(1),
  progress: z.number().min(0).max(100),
  prompt: z.string(),
  model: z.string(),
  /** Negativo del prompt (los modelos de imagen sin campo de negativo lo reciben pegado al final). */
  negative: z.string().optional(),
  /** Archivo real del asset, relativo a la carpeta de medios (se sirve por /api/media). */
  media: z.string().optional(),
  history: z.array(SlotVersion),
});
export type AssetSlot = z.infer<typeof AssetSlot>;

export const VoSlot = AssetSlot.extend({
  /** Duración real de la voz generada, en segundos. */
  durationSec: z.number().nonnegative(),
  /** Lo que devolvió el STT (round-trip). Se compara contra el guion. */
  transcript: z.string(),
  /** Palabras con tiempos del STT (segundos desde el inicio de la voz). Con esto las gráficas entran en la palabra real. */
  words: z.array(z.object({ text: z.string(), start: z.number().nonnegative(), end: z.number().nonnegative() })).optional(),
  /** Texto a locutar, con tags y pausas. */
  text: z.string(),
  voice: z.string(),
  speed: z.number().min(0.7).max(1.2),
  stability: z.number().min(0).max(100),
});
export type VoSlot = z.infer<typeof VoSlot>;

export const TakeSlots = z.object({ frame: AssetSlot, clip: AssetSlot, vo: VoSlot });
export type TakeSlots = z.infer<typeof TakeSlots>;
