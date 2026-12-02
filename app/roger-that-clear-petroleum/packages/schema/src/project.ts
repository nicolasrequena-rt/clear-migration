import { z } from "zod";
import { BrandKit, Client } from "./brand";
import { Gate, ProjectStatus } from "./gates";
import { GfxItem } from "./gfx";
import { Take, TakeSlots } from "./take";
import { Timeline } from "./timeline";
import { Plate } from "./plate";
import { ProjectReview } from "./review";

export const ProjectSettings = z.object({
  fps: z.literal(24),
  size: z.object({ w: z.number().int(), h: z.number().int() }),
  /** Tope duro de duración del video, en segundos. */
  maxDurationSec: z.number(),
  /** Rango objetivo de duración (validador de G1). */
  targetDurationSec: z.object({ min: z.number(), max: z.number() }),
  /** Duración declarada del guion, en segundos (validador `sumSeconds`). */
  declaredSeconds: z.number(),
  minShotSeconds: z.number(),
  maxShotSeconds: z.number(),
  maxWords: z.number().int(),
  maxWps: z.number(),
  minWps: z.number(),
  /** Máx. de planos iguales seguidos. */
  maxSameShotInRow: z.number().int(),
});
export type ProjectSettings = z.infer<typeof ProjectSettings>;

export const COST_STAGES = ["Guion", "First frames", "Clips", "Voz", "Gráficas"] as const;
export type CostStage = (typeof COST_STAGES)[number];

/** Dato del PDF de origen que el guion tiene que respetar (alerta «Dato distinto al PDF»). */
export const SourceFact = z.object({
  id: z.string(),
  takeN: z.number().int(),
  label: z.string(),
  /** Regex (texto) que el guion tiene que cumplir. */
  mustMatch: z.string(),
  expected: z.string(),
  page: z.number().int(),
});
export type SourceFact = z.infer<typeof SourceFact>;

export const ProjectComment = z.object({
  id: z.string(),
  takeCode: z.string().nullable(),
  gate: z.string(),
  author: z.string(),
  initials: z.string(),
  body: z.string(),
  at: z.string(),
  resolved: z.boolean(),
  unread: z.boolean(),
  fromClient: z.boolean(),
});
export type ProjectComment = z.infer<typeof ProjectComment>;

export const ActivityKind = z.enum(["ok", "run", "deny", "warn", "idle"]);
export const ActivityEvent = z.object({
  id: z.string(),
  initials: z.string(),
  who: z.string(),
  what: z.string(),
  kind: ActivityKind,
  label: z.string(),
  when: z.string(),
});
export type ActivityEvent = z.infer<typeof ActivityEvent>;

export const ExportRecord = z.object({
  id: z.string(),
  version: z.string(),
  label: z.string(),
  at: z.string(),
  by: z.string(),
  state: z.enum(["enviado", "generando", "error"]),
});
export type ExportRecord = z.infer<typeof ExportRecord>;

export const Project = z.object({
  id: z.string(),
  clientId: z.string(),
  title: z.string(),
  slug: z.string(),
  /** Código corto que se ve en la actividad en vivo (CP-ISO45001). */
  code: z.string(),
  status: ProjectStatus,
  source: z.object({ name: z.string(), pages: z.number().int() }),
  settings: ProjectSettings,
  budgetCredits: z.number().int(),
  spentCredits: z.number().int(),
  costByStage: z.record(z.string(), z.number()),
  gates: z.array(Gate),
  takes: z.array(Take),
  slots: z.record(z.string(), TakeSlots),
  facts: z.array(SourceFact),
  timeline: Timeline,
  gfx: z.array(GfxItem),
  comments: z.array(ProjectComment),
  activity: z.array(ActivityEvent),
  exports: z.array(ExportRecord),
  /** Plates (lugares) que usan los first frames. */
  plates: z.array(Plate).optional(),
  /** Link de revisión del cliente (sin cuenta), si se creó. */
  review: ProjectReview.optional(),
  /** Ruta local donde se descomprime el paquete (para los `pathurl` del XML, spec §11.1). */
  mediaRoot: z.string(),
});
export type Project = z.infer<typeof Project>;

/** Todo lo que necesita la app para pintar un proyecto. */
export const Workspace = z.object({
  client: Client,
  brandKit: BrandKit,
  project: Project,
});
export type Workspace = z.infer<typeof Workspace>;
