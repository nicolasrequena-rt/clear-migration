import type { Envelope } from "./envelope";

export interface NccResult {
  /** Desplazamiento (en ventanas) de la voz dentro del edit. */
  lag: number;
  /** Correlación normalizada del pico, −1…1. */
  score: number;
  /** Segundo mejor pico fuera del vecino inmediato: si se parece al primero, la ubicación es ambigua. */
  runnerUp: number;
}

/**
 * Correlación cruzada normalizada (Pearson) de `voice` deslizada sobre `edit`, para los desplazamientos
 * `[from, to]` (en ventanas). Cada desplazamiento se calcula con sumas acumuladas del tramo del edit,
 * así que el costo es O(lags × largo de la voz) sin recalcular medias ni varianzas.
 */
export function ncc(edit: Float32Array, voice: Float32Array, from: number, to: number): NccResult {
  const m = voice.length;
  const lo = Math.max(0, Math.floor(from));
  const hi = Math.min(edit.length - m, Math.ceil(to));
  if (m < 2 || hi < lo) return { lag: lo, score: 0, runnerUp: 0 };

  // Prefijos de suma y de suma de cuadrados del edit.
  const s1 = new Float64Array(edit.length + 1);
  const s2 = new Float64Array(edit.length + 1);
  for (let i = 0; i < edit.length; i++) {
    const v = edit[i]!;
    s1[i + 1] = s1[i]! + v;
    s2[i + 1] = s2[i]! + v * v;
  }
  let vMean = 0;
  for (let i = 0; i < m; i++) vMean += voice[i]!;
  vMean /= m;
  const vc = new Float64Array(m);
  let vVar = 0;
  for (let i = 0; i < m; i++) {
    const d = voice[i]! - vMean;
    vc[i] = d;
    vVar += d * d;
  }
  if (vVar === 0) return { lag: lo, score: 0, runnerUp: 0 };

  const scores = new Float64Array(hi - lo + 1);
  for (let lag = lo; lag <= hi; lag++) {
    const sum = s1[lag + m]! - s1[lag]!;
    const sumSq = s2[lag + m]! - s2[lag]!;
    const eVar = sumSq - (sum * sum) / m;
    if (eVar <= 1e-12) continue;
    let dot = 0;
    for (let i = 0; i < m; i++) dot += vc[i]! * edit[lag + i]!; // la media de la voz es 0: no hace falta restar la del edit
    scores[lag - lo] = dot / Math.sqrt(vVar * eVar);
  }

  let best = 0;
  for (let i = 1; i < scores.length; i++) if (scores[i]! > scores[best]!) best = i;
  // Segundo pico: el mejor puntaje fuera de ±0,5 s del primero (≈ la propia cresta).
  const guard = Math.max(2, Math.round(m * 0.05));
  let runner = 0;
  for (let i = 0; i < scores.length; i++) {
    if (Math.abs(i - best) <= guard) continue;
    if (scores[i]! > runner) runner = scores[i]!;
  }
  return { lag: lo + best + parabolicOffset(scores, best), score: scores[best]!, runnerUp: runner };
}

/** Afina el pico con una parábola por los tres puntos vecinos (resolución por debajo de una ventana). */
function parabolicOffset(s: Float64Array, i: number): number {
  if (i <= 0 || i >= s.length - 1) return 0;
  const a = s[i - 1]!;
  const b = s[i]!;
  const c = s[i + 1]!;
  const d = a - 2 * b + c;
  if (d >= 0) return 0;
  return Math.max(-0.5, Math.min(0.5, (0.5 * (a - c)) / d));
}

export type { Envelope };
