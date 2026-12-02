import { z } from "zod";

/** Las 7 puertas de revisión humana (spec §3.1 y §5). */
export const GATE_CODES = ["G1", "G2", "G3", "G4", "G5", "G6", "G7"] as const;
export const GateCode = z.enum(GATE_CODES);
export type GateCode = z.infer<typeof GateCode>;

export const GateStatus = z.enum(["pendiente", "en_revision", "aprobada", "rechazada", "bloqueada"]);
export type GateStatus = z.infer<typeof GateStatus>;

/** Modos de puerta (spec §5.2). */
export const GateMode = z.enum(["manual", "auto-con-alertas", "bloqueada"]);
export type GateMode = z.infer<typeof GateMode>;

export const GateEvent = z.object({
  at: z.string(),
  by: z.string(),
  action: z.enum(["aprobar", "aprobar_con_alertas", "rechazar", "reabrir"]),
  comment: z.string().nullable(),
});
export type GateEvent = z.infer<typeof GateEvent>;

export const Gate = z.object({
  code: GateCode,
  mode: GateMode,
  status: GateStatus,
  reviewer: z.string().nullable(),
  version: z.string(),
  decidedAt: z.string().nullable(),
  comment: z.string().nullable(),
  justification: z.string().nullable(),
  history: z.array(GateEvent),
});
export type Gate = z.infer<typeof Gate>;

export interface GateMeta {
  code: GateCode;
  /** «01».. «07» */
  n: string;
  name: string;
  /** Obligatoria según §3.1 */
  mandatory: boolean;
  defaultMode: GateMode;
  /** Segmento de ruta dentro del proyecto */
  segment: string;
}

export const GATE_META: Record<GateCode, GateMeta> = {
  G1: { code: "G1", n: "01", name: "Guion", mandatory: true, defaultMode: "manual", segment: "g1" },
  G2: { code: "G2", n: "02", name: "First frames", mandatory: true, defaultMode: "manual", segment: "g2" },
  G3: { code: "G3", n: "03", name: "Clips", mandatory: false, defaultMode: "auto-con-alertas", segment: "g3" },
  G4: { code: "G4", n: "04", name: "Voz", mandatory: false, defaultMode: "auto-con-alertas", segment: "g4" },
  G5: { code: "G5", n: "05", name: "Edit", mandatory: true, defaultMode: "manual", segment: "g5" },
  G6: { code: "G6", n: "06", name: "Gráficas", mandatory: true, defaultMode: "manual", segment: "g6" },
  G7: { code: "G7", n: "07", name: "Entrega", mandatory: true, defaultMode: "manual", segment: "g7" },
};

/** Estados del proyecto (spec §5.1). */
export const PROJECT_STATUSES = [
  "draft",
  "script_gen",
  "G1",
  "plan_gen",
  "frames_gen",
  "G2",
  "clips_gen",
  "G3",
  "audio_gen",
  "G4",
  "edit_sync",
  "G5",
  "gfx_edit",
  "G6",
  "packaging",
  "G7",
  "delivered",
] as const;
export const ProjectStatus = z.enum(PROJECT_STATUSES);
export type ProjectStatus = z.infer<typeof ProjectStatus>;
