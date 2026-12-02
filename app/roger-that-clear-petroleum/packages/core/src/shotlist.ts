import { z } from "zod";
import { Plate, PlateAction, type Project, type Take } from "@rt/schema";
import { checkCoverage, checkMaxCharacters, checkPlates, checkSameShotInRow, checkShotDistribution, classifyShot, namedCharacters, type ValidationResult } from "@rt/validators";
import type { ClientLibrary } from "./library";
import { refine, type RefineResult, type Usage } from "./refine";

/**
 * Etapa 2 · Shot list y plates (spec §7.3). Claude convierte el guion en la tabla maestra de planos (plano y lente, cámara,
 * plate, personajes, texto sobre video, continuidad) y arma el inventario de plates. **No toca la locución ni los segundos**:
 * el guion ya está aprobado en G1. Todo acá es puro; la llamada al modelo vive en `/api/shotlist`.
 */

const TakeNo = z.number().int().positive();
const PlateId = z.string().regex(/^P\d{1,3}[A-Za-z]{0,2}$/);

export const ShotListSchema = z.object({
  takes: z
    .array(
      z.object({
        take: TakeNo,
        /** Clase de plano: «Plano general», «Plano medio», «Primer plano», «Plano detalle» o «Infografía CG». */
        shot_type: z.string().min(1),
        /** Lente: «35mm», «85mm», «100mm macro». */
        lens: z.string().optional(),
        /** Movimiento de cámara: «Estática», «Dolly in lento». */
        camera: z.string().min(1),
        /** Id de plate del inventario («P9»); «—» solo en infografías sin lugar. */
        plate: z.union([PlateId, z.literal("—")]),
        characters: z.array(z.string().min(1)).max(8).default([]),
        on_screen_text: z.array(z.object({ type: z.string().min(1), text: z.string().min(1), trigger: z.string().optional() })).default([]),
        continuity: z.array(z.string().min(1)).max(8).default([]),
      }),
    )
    .min(1)
    .max(300),
  plates: z
    .array(z.object({ id: PlateId, name: z.string().min(1), action: PlateAction, prompt: z.string().default("") }))
    .max(80),
});
export type ShotList = z.infer<typeof ShotListSchema>;

export const SHOT_LIST_TOOL_NAME = "emit_shot_list";

const takeProps = {
  take: { type: "integer" },
  shot_type: { type: "string", description: "Plano general | Plano medio | Primer plano | Plano detalle | Infografía CG" },
  lens: { type: "string" },
  camera: { type: "string" },
  plate: { type: "string", description: "Id de plate del inventario (P9) o — en infografías" },
  characters: { type: "array", items: { type: "string" } },
  on_screen_text: { type: "array", items: { type: "object", properties: { type: { type: "string" }, text: { type: "string" }, trigger: { type: "string" } }, required: ["type", "text"] } },
  continuity: { type: "array", items: { type: "string" } },
};

export const EMIT_SHOT_LIST_TOOL = {
  name: SHOT_LIST_TOOL_NAME,
  description: "Entrega el shot list completo (una fila por toma del guion, sin cambiar la locución) y el inventario de plates. Llamala una sola vez.",
  input_schema: {
    type: "object" as const,
    properties: {
      takes: { type: "array", items: { type: "object", properties: takeProps, required: ["take", "shot_type", "camera", "plate"] } },
      plates: {
        type: "array",
        items: {
          type: "object",
          properties: { id: { type: "string" }, name: { type: "string" }, action: { type: "string", enum: ["reutilizar", "variante", "nueva"] }, prompt: { type: "string", description: "Prompt en inglés con la fórmula de plate" } },
          required: ["id", "name", "action"],
        },
      },
    },
    required: ["takes", "plates"],
  },
};

const noAccents = (s: string): string => s.normalize("NFD").replace(/[̀-ͯ]/g, "");

/** Referencias a adjuntar por convención de carpetas: la plate primero y después la hoja de cada personaje. **[A CONFIRMAR]** para otros clientes. */
export function deriveRefs(plate: string, characters: string[]): string[] {
  const refs = plate && plate !== "—" ? [`Locaciones/${plate}.png`] : [];
  for (const c of namedCharacters({ characters })) {
    const name = noAccents(c).replace(/\s+/g, "_");
    refs.push(`Personajes/${name.charAt(0).toUpperCase()}${name.slice(1)}.png`);
  }
  return refs;
}

export interface ShotListChange {
  /** Campos de la toma que cambian. */
  take: number;
  fields: string[];
}

/** Aplica el shot list al proyecto (puro). La locución, los segundos y el módulo no se tocan nunca. */
export function applyShotList(p: Project, list: ShotList, library?: Pick<ClientLibrary, "plates">): { project: Project; changes: ShotListChange[] } {
  const byTake = new Map(list.takes.map((t) => [t.take, t]));
  const changes: ShotListChange[] = [];
  const takes: Take[] = p.takes.map((t) => {
    const s = byTake.get(t.n);
    if (!s) return t;
    const camera = s.lens ? `${s.lens} · ${s.camera}` : s.camera;
    const next: Take = {
      ...t,
      shotType: s.shot_type,
      camera,
      plate: s.plate,
      characters: s.characters,
      onScreenText: s.on_screen_text,
      continuity: s.continuity,
      refs: deriveRefs(s.plate, s.characters),
    };
    const fields = (["shotType", "camera", "plate", "characters", "onScreenText", "continuity"] as const).filter((k) => JSON.stringify(t[k]) !== JSON.stringify(next[k]));
    if (fields.length) changes.push({ take: t.n, fields });
    return next;
  });
  const prev = new Map((p.plates ?? []).map((x) => [x.id, x]));
  const lib = new Map((library?.plates ?? []).map((x) => [x.id, x]));
  const plates: Plate[] = list.plates.map((x) => {
    const known = lib.get(x.id);
    // Una plate que ya está en la biblioteca del cliente se reutiliza tal cual: su nombre, su prompt y su imagen.
    return {
      id: x.id,
      name: known?.name ?? x.name,
      action: known && x.action === "nueva" ? "reutilizar" : x.action,
      prompt: known?.prompt || x.prompt || prev.get(x.id)?.prompt || "",
      media: prev.get(x.id)?.media,
      assetId: known?.assetId ?? prev.get(x.id)?.assetId,
      approved: prev.get(x.id)?.approved ?? false,
    };
  });
  return { project: { ...p, takes, plates }, changes };
}

export interface ShotListReport {
  results: ValidationResult[];
  /** Lo que obliga a corregir. */
  blocking: ValidationResult[];
  errors: number;
  warnings: number;
}

/** Reglas duras del shot list: cobertura, plates, ≤ 3 personajes, planos seguidos y distribución (spec §7.3). */
const HARD_WARN = new Set(["same-shot", "distribution"]);

export function checkShotList(p: Project, list: ShotList): ShotListReport {
  const { project } = applyShotList(p, list);
  const takes = project.takes;
  const results = [
    checkCoverage(p.takes, list.takes.map((t) => t.take)),
    checkPlates(takes, project.plates ?? []),
    checkMaxCharacters(takes),
    checkSameShotInRow(takes, p.settings),
    checkShotDistribution(takes),
  ];
  const rank = { error: 0, warn: 1, ok: 2 } as const;
  results.sort((a, b) => rank[a.severity] - rank[b.severity]);
  const blocking = results.filter((r) => r.severity === "error" || (r.severity === "warn" && HARD_WARN.has(r.id)));
  return { results, blocking, errors: results.filter((r) => r.severity === "error").length, warnings: results.filter((r) => r.severity === "warn").length };
}

export function shotListFeedback(r: ShotListReport, p: Project): string {
  return [
    "El shot list no pasó los controles automáticos. Corregilo y volvé a llamar a la herramienta con el shot list COMPLETO (todas las tomas y todas las plates):",
    ...r.blocking.map((b) => `- ${b.message} (${b.meta}).${b.takeIds.length ? ` Tomas: ${b.takeIds.slice(0, 20).join(", ")}.` : ""}`),
    `Recordá: no más de ${p.settings.maxSameShotInRow} planos iguales seguidos; distribución de planos cerca de 15 % generales, 35 % medios, 30 % primeros planos y 20 % detalles (±2 tomas); hasta 3 personajes con identidad por toma; cada toma con lugar usa una plate del inventario.`,
  ].join("\n");
}

export interface ShotListRequestInput {
  project: Project;
  clientName: string;
  /** Plates que el cliente ya tiene en su biblioteca (para reutilizar). */
  existingPlates?: { id: string; name: string }[];
  /** Personajes con hoja cargada en Ajustes del cliente (nombre y ancla). */
  characters?: { name: string; anchor?: string }[];
  cast?: string;
  feedback?: string;
}

/** Pedido al modelo: el guion literal (no se cambia) y las reglas de la Etapa 2. */
export function buildShotListRequest(i: ShotListRequestInput): string {
  const lines = i.project.takes.map((t) => `${t.n}. [${t.module}] ${t.title} · ${t.seconds}s — «${t.narration}»`);
  const parts = [
    `Armá el shot list del video «${i.project.title}» para ${i.clientName}. El guion está aprobado: la locución es literal y NO se cambia ni se repite en tu respuesta.`,
    `Guion (${i.project.takes.length} tomas):\n${lines.join("\n")}`,
    "Por cada toma: clase de plano y lente, movimiento de cámara, plate (id del inventario), personajes con identidad (máx. 3), texto sobre video con su palabra gatillo, y notas de continuidad. Armá también el inventario de plates: reutilizar lo que ya existe, variante (otra hora o ángulo del mismo lugar) o nueva; el prompt de plate en inglés con la fórmula (vista, lugar, 5–9 elementos, luz, espacio libre, frase de estilo y de cierre).",
    "Reglas: máximo 2 planos iguales seguidos; distribución cerca de 15/35/30/20 (general/medio/primer plano/detalle) ±2 tomas; hasta 3 personajes interactuando; las infografías usan plate «—».",
  ];
  if (i.existingPlates?.length) parts.push(`Plates ya existentes del cliente (reutilizalas cuando sirvan):\n${i.existingPlates.map((p) => `- ${p.id}: ${p.name}`).join("\n")}`);
  if (i.characters?.length) parts.push(`Personajes con hoja aprobada (usá estos nombres):\n${i.characters.map((c) => `- ${c.name}${c.anchor ? ` · ${c.anchor.slice(0, 160)}` : ""}`).join("\n")}`);
  if (i.cast?.trim()) parts.push(`Cast: ${i.cast.trim()}`);
  if (i.feedback?.trim()) parts.push(`Feedback a aplicar:\n${i.feedback.trim()}`);
  parts.push(`Respondé únicamente llamando a la herramienta ${SHOT_LIST_TOOL_NAME}.`);
  return parts.join("\n\n");
}

export interface ShotListModel {
  generate(feedback: string | null): Promise<{ input: unknown; usage: Usage }>;
}

export interface GenerateShotListResult extends Omit<RefineResult<ShotList>, "value"> {
  list: ShotList;
  report: ShotListReport;
}

export async function generateShotList(p: Project, model: ShotListModel, maxRounds = 3): Promise<GenerateShotListResult> {
  const r = await refine<ShotList>({
    maxRounds,
    generate: (fb) => model.generate(fb),
    parse: (input) => {
      const s = ShotListSchema.safeParse(input);
      return s.success ? { ok: true, value: s.data } : { ok: false, error: s.error.issues.slice(0, 5).map((i) => `${i.path.join(".")}: ${i.message}`).join("; ") };
    },
    check: (v) => {
      const rep = checkShotList(p, v);
      return { blocking: rep.blocking.length, feedback: shotListFeedback(rep, p) };
    },
  });
  const { value, ...rest } = r;
  return { ...rest, list: value, report: checkShotList(p, value) };
}

/** Resumen de planos para mostrar (cuántas tomas de cada clase). */
export function shotMix(takes: Pick<Take, "shotType">[]): Record<string, number> {
  const out: Record<string, number> = {};
  for (const t of takes) {
    const k = classifyShot(t.shotType);
    out[k] = (out[k] ?? 0) + 1;
  }
  return out;
}
