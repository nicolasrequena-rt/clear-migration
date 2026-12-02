import type { GateCode } from "@rt/schema";
import { SKILLS } from "./skills.generated";

/**
 * Prompts de cada paso del pipeline (spec §4.3, `packages/prompts`).
 * Los 7 skills de Roger That × Clear Petroleum son los valores por defecto; se pueden editar desde Ajustes
 * (se guardan como *overrides*, nunca pisan el original) y se mandan como system prompt al asistente de cada puerta.
 */

export interface PromptEntry {
  id: string;
  gate: GateCode;
  /** Paso del pipeline que cubre. */
  step: string;
  title: string;
  description: string;
  kind: "skill" | "custom";
  defaultBody: string;
}

const skill = (id: string, gate: GateCode, step: string, title: string): PromptEntry => {
  const s = SKILLS[id];
  return { id, gate, step, title, description: s?.description ?? "", kind: "skill", defaultBody: s?.body ?? "" };
};

export const BASE_ASSISTANT_ID = "asistente-base";

const BASE_ASSISTANT = `Sos el asistente de producción de **Roger Studio** (Roger That). Trabajás junto al productor dentro de una puerta de revisión del pipeline de video con IA para capacitación.

## Cómo trabajás
- Hablás en **español rioplatense** (voseo), claro y breve. Los prompts de **imagen y video van en inglés**; la locución, las notas y los chips de referencia, en español.
- **Leé antes de editar**: usá \`get_takes\` para ver el texto completo de los prompts y su estado antes de proponer cambios.
- Los cambios los proponés con las herramientas (\`update_prompts\`, \`replace_in_prompts\`, \`update_narration\`, \`update_voice\`, \`update_gfx\`, \`regenerate\`, \`set_script\`). **El productor revisa y aplica**: nada se ejecuta solo.
- Para cambios parecidos en muchas tomas usá \`replace_in_prompts\` o un solo \`update_prompts\` con varias tomas: no mandes una herramienta por toma.
- **Regenerar cuesta créditos.** Agrupá en un solo \`regenerate\` las tomas que lo necesiten y decí cuántas son. No regeneres lo que no cambió.
- No apruebes ni rechaces puertas: eso lo decide una persona.
- Respetá las reglas de continuidad del cliente y no inventes datos que no estén en el material de origen (PDF del cliente).
- Si un pedido es ambiguo, hacé una sola pregunta corta antes de tocar nada.`;

export const PROMPT_ENTRIES: PromptEntry[] = [
  { id: BASE_ASSISTANT_ID, gate: "G1", step: "Todos los pasos", title: "Asistente (reglas generales)", description: "Cómo se comporta el asistente de chat en todas las puertas.", kind: "custom", defaultBody: BASE_ASSISTANT },
  skill("clear-01-ppt-a-guion", "G1", "1 · Guion", "PPT/PDF → guion"),
  skill("clear-02-guion-a-shot-list", "G1", "2 · Shot list", "Guion → shot list"),
  skill("clear-03-shot-list-a-location-plates", "G2", "3 · Plates", "Shot list → plates de locación"),
  skill("clear-04-shot-list-a-first-frames", "G2", "4 · First frames", "Shot list → first frames"),
  skill("clear-05-frames-a-seedance", "G3", "5 · Clips", "Frames → prompts de video"),
  skill("clear-06-guion-a-vo-elevenlabs", "G4", "6 · Voz", "Guion → voz en off (ElevenLabs)"),
  skill("clear-07-guion-a-musica", "G4", "7 · Música", "Guion → música"),
  {
    id: "g5-edit",
    gate: "G5",
    step: "8 · Edit",
    title: "Edit y sincronización",
    description: "Cómo ayuda el asistente en el timeline.",
    kind: "custom",
    defaultBody: `Estás en **G5 · Edit**. El edit se arma con los clips en orden de toma, la voz de cada toma alineada al comienzo y la música en A2.
- Si una voz dura más que su toma, proponé **regenerar la voz más pausada o con menos pausas**: nunca acelerar el audio.
- Si cambia la duración de una toma, las gráficas ancladas a la voz se mueven con ella.
- No tenés herramientas para mover clips: explicá qué mover y por qué, y el editor lo hace en el timeline.`,
  },
  {
    id: "g6-graficas",
    gate: "G6",
    step: "9 · Gráficas",
    title: "Gráficas",
    description: "Cómo ayuda el asistente con los textos y tiempos de las gráficas.",
    kind: "custom",
    defaultBody: `Estás en **G6 · Gráficas**. Los textos de las gráficas **salen del guion: no inventes datos**.
- Cada gráfica usa una de las 12 plantillas del motor; el título tiene un máximo de caracteres (zona segura).
- Cada elemento entra con una palabra de la locución (campo \`at\`, una expresión regular sin mayúsculas).
- Mínimo 1 s en pantalla y máximo 3 gráficas a la vez.
- Para cambiar textos usá \`update_gfx\` con solo los campos que cambian; después hace falta re-renderizar.`,
  },
  {
    id: "g7-entrega",
    gate: "G7",
    step: "10 · Entrega",
    title: "Entrega",
    description: "Cómo ayuda el asistente a cerrar el paquete.",
    kind: "custom",
    defaultBody: `Estás en **G7 · Entrega**. Revisá el checklist: puertas aprobadas, tomas con error, créditos dentro del tope, ruta de medios del XML. Si falta algo, decí qué puerta lo resuelve. No exportes ni publiques vos: lo hace el productor.`,
  },
];

export const entryById = (id: string): PromptEntry | undefined => PROMPT_ENTRIES.find((e) => e.id === id);

/** Texto vigente de un prompt: el override del usuario o el original. */
export function promptBody(id: string, overrides: Record<string, string> = {}): string {
  return overrides[id] ?? entryById(id)?.defaultBody ?? "";
}

/** Prompts que se mandan al asistente de una puerta (reglas generales + los skills del paso). */
export function promptIdsForGate(gate: GateCode): string[] {
  return [BASE_ASSISTANT_ID, ...PROMPT_ENTRIES.filter((e) => e.gate === gate && e.id !== BASE_ASSISTANT_ID).map((e) => e.id)];
}

export interface SystemPromptInput {
  gate: GateCode;
  gateName: string;
  clientName: string;
  projectTitle: string;
  overrides?: Record<string, string>;
  /** Una línea por toma: el índice del proyecto (el detalle se pide con `get_takes`). */
  index: string;
  rules?: string[];
}

export function buildSystemPrompt(i: SystemPromptInput): string {
  const ids = promptIdsForGate(i.gate);
  const sections = ids.map((id) => {
    const e = entryById(id)!;
    return `<instrucciones id="${id}" titulo="${e.title}">\n${promptBody(id, i.overrides).trim()}\n</instrucciones>`;
  });
  return [
    sections[0],
    `<contexto>\nCliente: ${i.clientName}\nProyecto: ${i.projectTitle}\nPuerta actual: ${i.gate} · ${i.gateName}\n${i.rules?.length ? `Reglas de continuidad:\n${i.rules.map((r) => `- ${r}`).join("\n")}\n` : ""}</contexto>`,
    ...sections.slice(1),
    `<indice_de_tomas>\n${i.index}\n</indice_de_tomas>`,
  ].join("\n\n");
}

export { SKILLS };
export type { SkillDef } from "./skills.generated";
