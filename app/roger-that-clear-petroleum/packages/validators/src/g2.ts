import type { Plate, Take } from "@rt/schema";
import { result, type ValidationResult } from "./types";

/** Anotaciones que lo vuelven figura de fondo: no cuenta como personaje con identidad (el skill pide ancla completa solo a los 3 principales). */
const BACKGROUND_NOTE = /fondo|figura|desenfoc|borde|lejos|distan|silueta|sin rostro/i;
/** Entradas que no son personajes con nombre: extras, manos anónimas, vehículos, aclaraciones sueltas. */
const NOT_A_CHARACTER = /^(figuras?|extras?|fondo|background|manos?\b|sin\s|ambulancia|cami[oó]n|veh[ií]culo|fila de)|an[oó]nim/i;

/** Personajes con identidad de una toma: sin aclaraciones entre paréntesis y sin figuras de fondo ni objetos. */
export function namedCharacters(t: Pick<Take, "characters">): string[] {
  const names = t.characters
    .filter((c) => {
      const note = /\(([^)]*)\)?/.exec(c)?.[1] ?? "";
      return !BACKGROUND_NOTE.test(note);
    })
    .map((c) => c.replace(/\([^)]*\)?/g, "").trim())
    .filter((c) => c && !NOT_A_CHARACTER.test(c));
  return [...new Set(names.map((n) => n.toLowerCase()))];
}

const codes = (takes: Take[], ns: number[], max = 3): string => {
  const c = ns.slice(0, max).map((n) => takes.find((t) => t.n === n)?.shotId ?? `T${n}`);
  return c.join(" · ") + (ns.length > max ? ` · +${ns.length - max}` : "");
};

/** «≤ 3 personajes interactuando» (spec §7.3): con más, el modelo pierde la identidad de cada uno. */
export function checkMaxCharacters(takes: Take[], max = 3): ValidationResult {
  const bad = takes.filter((t) => namedCharacters(t).length > max).map((t) => t.n);
  return bad.length === 0
    ? result("characters", "ok", `Ninguna toma tiene más de ${max} personajes`, `${takes.length} tomas`)
    : result("characters", "error", `Tomas con más de ${max} personajes con identidad`, codes(takes, bad), bad);
}

/** Toda toma con lugar tiene una plate del inventario (las infografías no la llevan). */
export function checkPlates(takes: Take[], plates: Plate[]): ValidationResult {
  const ids = new Set(plates.map((p) => p.id));
  const bad = takes.filter((t) => !/infogr/i.test(t.shotType) && (t.plate === "—" || t.plate === "" || !ids.has(t.plate))).map((t) => t.n);
  return bad.length === 0
    ? result("plates", "ok", "Todas las tomas tienen su plate", `${plates.length} plates`)
    : result("plates", "error", "Tomas sin plate o con una plate que no está en el inventario", codes(takes, bad), bad);
}

/** Cada toma del guion aparece una vez en el shot list. */
export function checkCoverage(takes: Take[], covered: number[]): ValidationResult {
  const seen = new Map<number, number>();
  for (const n of covered) seen.set(n, (seen.get(n) ?? 0) + 1);
  const missing = takes.filter((t) => !seen.has(t.n)).map((t) => t.n);
  const dup = [...seen.entries()].filter(([, c]) => c > 1).map(([n]) => n);
  const unknown = [...seen.keys()].filter((n) => !takes.some((t) => t.n === n));
  const bad = [...new Set([...missing, ...dup])];
  if (bad.length === 0 && unknown.length === 0) return result("coverage", "ok", "El shot list cubre todas las tomas", `${takes.length} tomas`);
  const msg = [missing.length && `faltan ${missing.length}`, dup.length && `repetidas ${dup.length}`, unknown.length && `inexistentes ${unknown.length}`].filter(Boolean).join(", ");
  return result("coverage", "error", `El shot list no coincide con el guion (${msg})`, codes(takes, bad), bad);
}

export interface FramePromptLike {
  take: number;
  prompt: string;
  negative: string;
}

/** Largo a partir del cual el prompt se vuelve difícil de seguir para el modelo de imagen. **[A CONFIRMAR]** con el proveedor. */
export const PROMPT_SOFT_LIMIT = 3000;

/**
 * Controles de cada prompt de first frame (skill «Shot list → first frames»): sin texto dentro del cuadro, 16:9, la plate
 * «unchanged» cuando la toma tiene plate, y negativo no vacío. Cada uno devuelve un resultado con las tomas afectadas.
 */
export function checkFramePrompts(takes: Take[], frames: FramePromptLike[], opts: { textInFrame?: boolean } = {}): ValidationResult[] {
  const byTake = new Map(takes.map((t) => [t.n, t]));
  const list = frames.filter((f) => byTake.has(f.take));
  const flag = (pred: (f: FramePromptLike, t: Take) => boolean): number[] => list.filter((f) => pred(f, byTake.get(f.take)!)).map((f) => f.take);
  const total = `${list.length} frames`;
  const out: ValidationResult[] = [];

  const missing = takes.filter((t) => !list.some((f) => f.take === t.n)).map((t) => t.n);
  out.push(missing.length ? result("fp-coverage", "error", "Faltan prompts de frame", codes(takes, missing), missing) : result("fp-coverage", "ok", "Hay un prompt por toma", total));

  const empty = flag((f) => f.prompt.trim().length < 40);
  out.push(empty.length ? result("fp-empty", "error", "Prompts vacíos o demasiado cortos", codes(takes, empty), empty) : result("fp-empty", "ok", "Todos los prompts tienen contenido", total));

  if (!opts.textInFrame) {
    const t = flag((f) => !/no readable text/i.test(f.prompt));
    out.push(t.length ? result("fp-no-text", "warn", "Falta la frase «No readable text» (el modelo escribe letras en carteles y pantallas)", codes(takes, t), t) : result("fp-no-text", "ok", "Ningún frame lleva texto legible", total));
  }

  const ar = flag((f) => !/16:9/.test(f.prompt));
  out.push(ar.length ? result("fp-aspect", "warn", "Falta indicar 16:9", codes(takes, ar), ar) : result("fp-aspect", "ok", "Todos los prompts piden 16:9", total));

  const plate = flag((f, t) => t.plate !== "—" && t.plate !== "" && !/unchanged/i.test(f.prompt));
  out.push(plate.length ? result("fp-plate", "warn", "La toma tiene plate pero el prompt no dice «unchanged» (el modelo reinventa el lugar)", codes(takes, plate), plate) : result("fp-plate", "ok", "Los prompts respetan la plate", total));

  const neg = flag((f) => f.negative.trim().length === 0);
  out.push(neg.length ? result("fp-negative", "warn", "Prompts sin negativo", codes(takes, neg), neg) : result("fp-negative", "ok", "Todos los prompts tienen negativo", total));

  const long = flag((f) => f.prompt.length > PROMPT_SOFT_LIMIT);
  out.push(long.length ? result("fp-length", "warn", `Prompts de más de ${PROMPT_SOFT_LIMIT} caracteres`, codes(takes, long), long) : result("fp-length", "ok", "Largo de los prompts razonable", total));

  const rank = { error: 0, warn: 1, ok: 2 } as const;
  return out.sort((a, b) => rank[a.severity] - rank[b.severity]);
}
