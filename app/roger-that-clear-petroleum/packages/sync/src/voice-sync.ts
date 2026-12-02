import { FPS, secondsToFrames } from "@rt/schema";
import type { Envelope } from "./envelope";
import { ncc } from "./ncc";

/** Por debajo de esta confianza la toma pasa a revisión manual (spec §7.7). */
export const REVIEW_THRESHOLD = 0.85;

export interface VoiceInput {
  take: number;
  envelope: Envelope;
  /** Segundo del edit donde se espera que arranque (p. ej. el inicio de la toma en un auto-armado). Sin esto, busca en todo el edit. */
  expectedStart?: number;
}

export interface VoiceSync {
  take: number;
  /** Inicio y fin de la voz en cuadros enteros del edit. */
  voiceStart: number;
  voiceEnd: number;
  /** Valor NCC del pico, 0…1. */
  confidence: number;
  /** Cuán por encima del segundo mejor pico quedó el elegido (0…1): bajo = ubicación ambigua. */
  margin: number;
  needsReview: boolean;
  reason: "ok" | "baja_confianza" | "ambigua" | "fuera_de_orden" | "sin_senal";
}

export interface SyncOptions {
  fps?: number;
  /** Mitad de la ventana de búsqueda alrededor de `expectedStart` (s). */
  windowSec?: number;
  threshold?: number;
}

export function syncVoice(edit: Envelope, voice: VoiceInput, opts: SyncOptions = {}): VoiceSync {
  const fps = opts.fps ?? FPS;
  const threshold = opts.threshold ?? REVIEW_THRESHOLD;
  const win = opts.windowSec ?? 4;
  const hop = edit.hopSec;
  const from = voice.expectedStart === undefined ? 0 : (voice.expectedStart - win) / hop;
  const to = voice.expectedStart === undefined ? edit.values.length : (voice.expectedStart + win) / hop;
  const r = ncc(edit.values, voice.envelope.values, from, to);
  const confidence = Math.max(0, Math.min(1, r.score));
  const startSec = Math.max(0, r.lag * hop);
  const endSec = startSec + voice.envelope.values.length * voice.envelope.hopSec;
  const margin = confidence > 0 ? Math.max(0, (confidence - Math.max(0, r.runnerUp)) / confidence) : 0;
  const reason: VoiceSync["reason"] = confidence === 0 ? "sin_senal" : confidence < threshold ? "baja_confianza" : margin < 0.05 && voice.expectedStart === undefined ? "ambigua" : "ok";
  return {
    take: voice.take,
    voiceStart: secondsToFrames(startSec, fps),
    voiceEnd: secondsToFrames(endSec, fps),
    confidence,
    margin,
    needsReview: reason !== "ok",
    reason,
  };
}

/**
 * Ubica la voz de cada toma dentro del edit. Las voces se procesan en orden de toma: si alguna cae antes de que
 * termine la anterior, se marca `fuera_de_orden` para revisión (el edit pudo reordenarse a mano).
 */
export function syncVoices(edit: Envelope, voices: VoiceInput[], opts: SyncOptions = {}): VoiceSync[] {
  const out = voices.map((v) => syncVoice(edit, v, opts));
  const sorted = [...out].sort((a, b) => a.take - b.take);
  let prevEnd = -Infinity;
  const late = new Set<number>();
  for (const s of sorted) {
    if (s.voiceStart < prevEnd - 1) late.add(s.take);
    prevEnd = Math.max(prevEnd, s.voiceEnd);
  }
  return out.map((s) => (late.has(s.take) && s.reason === "ok" ? { ...s, needsReview: true, reason: "fuera_de_orden" as const } : s));
}

/** Resumen para mostrar: cuántas tomas quedaron sincronizadas y la confianza mínima/media. */
export function summarize(res: VoiceSync[]): { total: number; ok: number; review: number; min: number; mean: number } {
  const confs = res.map((r) => r.confidence);
  return {
    total: res.length,
    ok: res.filter((r) => !r.needsReview).length,
    review: res.filter((r) => r.needsReview).length,
    min: confs.length ? Math.min(...confs) : 0,
    mean: confs.length ? confs.reduce((a, b) => a + b, 0) / confs.length : 0,
  };
}
