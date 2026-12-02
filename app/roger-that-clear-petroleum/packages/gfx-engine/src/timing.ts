import { triggerTime, type TimedWord } from "@rt/sync";

/**
 * Anclaje de las gráficas a la voz.
 *
 * Con timestamps por palabra del STT (`words`, fase F4) la palabra gatillo se ubica en el segundo real en que se dice.
 * Sin ellos, o si el STT no dijo esa palabra, se estima por **posición proporcional de caracteres** dentro de la
 * locución (spec §7.7, error típico ±0,3 s): es la misma fórmula del motor original (`tw`).
 */
export interface Voice {
  /** Locución literal de la toma (sin tags). */
  text: string;
  /** Duración real de la voz generada (s). */
  duration: number;
  /** Colchón antes de que arranque la voz dentro de la toma (s). */
  lead: number;
  /** Palabras con tiempos (segundos desde el inicio del audio de la voz). */
  words?: TimedWord[];
}

/** Constantes del motor original. */
export const LEAD = 0.3;
export const TAIL = 0.6;

/** Segundo (dentro de la toma) en que entra la palabra que busca `at` (regex en texto, sin mayúsculas). */
export function anchorTime(v: Voice, at: string | undefined): number {
  if (v.words && v.words.length > 0) {
    const t = triggerTime(v.text, v.words, at);
    if (t !== null) return Math.max(0.2, v.lead + t - 0.05);
  }
  let i = 0;
  if (at) {
    try {
      i = v.text.search(new RegExp(at, "i"));
    } catch {
      i = -1; // regex inválida: se trata como «no encontrada»
    }
  }
  // Locución vacía (la tarjeta de cierre) o palabra no encontrada: entra con la voz.
  const f = i < 0 || v.text.length === 0 ? 0 : i / v.text.length;
  return Math.max(0.2, v.lead + f * v.duration * 0.94 - 0.05);
}

/** Largo de una toma: lo planificado, o lo que dure la voz con colchón al inicio y al final (máx. 8 s). */
export function takeLength(plannedSeconds: number, voiceSeconds: number, lead = LEAD, tail = TAIL): number {
  return Math.min(8, Math.max(plannedSeconds, lead + voiceSeconds + tail));
}
