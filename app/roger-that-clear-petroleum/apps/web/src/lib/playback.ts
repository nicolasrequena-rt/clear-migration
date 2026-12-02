import { FPS, type TimelineClip } from "@rt/schema";

/** Decibelios → volumen lineal de un elemento de audio (0…1: el navegador no amplifica). */
export const gainToVolume = (gainDb: number | undefined): number => Math.max(0, Math.min(1, Math.pow(10, (gainDb ?? 0) / 20)));

/** Volumen del clip en un cuadro del timeline: ganancia más fundidos de entrada y salida lineales. */
export function clipVolume(c: Pick<TimelineClip, "startFrame" | "durationFrames" | "gainDb" | "fadeInFrames" | "fadeOutFrames">, frame: number): number {
  let v = gainToVolume(c.gainDb);
  const into = frame - c.startFrame;
  const left = c.startFrame + c.durationFrames - frame;
  if (c.fadeInFrames && c.fadeInFrames > 0 && into < c.fadeInFrames) v *= Math.max(0, into) / c.fadeInFrames;
  if (c.fadeOutFrames && c.fadeOutFrames > 0 && left < c.fadeOutFrames) v *= Math.max(0, left) / c.fadeOutFrames;
  return Math.max(0, Math.min(1, v));
}

/** Segundo del medio que corresponde al cuadro `frame` del timeline para este clip (tiene en cuenta el recorte por la izquierda). */
export const sourceTime = (c: Pick<TimelineClip, "startFrame" | "inFrame">, frame: number): number => (frame - c.startFrame + (c.inFrame ?? 0)) / FPS;

/** ¿El cuadro cae adentro del clip? */
export const isActive = (c: Pick<TimelineClip, "startFrame" | "durationFrames">, frame: number): boolean => frame >= c.startFrame && frame < c.startFrame + c.durationFrames;

/**
 * Qué hacer con un elemento de video/audio para que siga al cabezal. Reproduciendo, se corrige solo si se desfasó más de
 * `tolerance` s (corregir de más corta el sonido); en pausa o al recorrer, se coloca en el cuadro exacto.
 */
export interface SyncAction {
  play: boolean;
  pause: boolean;
  seekTo: number | null;
}

export function planSync(el: { paused: boolean; currentTime: number }, target: number, active: boolean, playing: boolean, tolerance = 0.25): SyncAction {
  if (active && playing) {
    return { play: el.paused, pause: false, seekTo: Math.abs(el.currentTime - target) > tolerance ? target : null };
  }
  return { play: false, pause: !el.paused, seekTo: Math.abs(el.currentTime - target) > 1 / (FPS * 2) ? target : null };
}
