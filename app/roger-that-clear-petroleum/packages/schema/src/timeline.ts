import { z } from "zod";

/** Todo el timeline va en cuadros enteros (spec §9.3, regla de CLAUDE.md). */
export const FPS = 24;

export const TimelineClip = z.object({
  id: z.string(),
  takeId: z.number().int().optional(),
  assetId: z.string().optional(),
  /** Archivo del clip (relativo a la carpeta de medios). Para video y voz se toma del slot de la toma; la música lo trae acá. */
  media: z.string().optional(),
  gfxItemId: z.string().optional(),
  label: z.string(),
  startFrame: z.number().int().nonnegative(),
  /** Cuadros que dura en el timeline. */
  durationFrames: z.number().int().positive(),
  /** Desde qué cuadro del medio original arranca (recorte por la izquierda). */
  inFrame: z.number().int().nonnegative().default(0),
  gainDb: z.number().optional(),
  fadeInFrames: z.number().int().optional(),
  fadeOutFrames: z.number().int().optional(),
  /** Los clips con el mismo grupo se mueven juntos (toma = video + voz + gráfica). */
  linkGroup: z.string().optional(),
  stale: z.boolean().optional(),
  missing: z.boolean().optional(),
});
export type TimelineClip = z.infer<typeof TimelineClip>;

export const TRACK_IDS = ["V1", "A1", "A2", "G1", "G2"] as const;

export const TimelineTrack = z.object({
  id: z.string(),
  kind: z.enum(["video", "audio", "gfx"]),
  role: z.enum(["vo", "music", "ambient"]).optional(),
  clips: z.array(TimelineClip),
});
export type TimelineTrack = z.infer<typeof TimelineTrack>;

export const TimelineMarker = z.object({
  frame: z.number().int().nonnegative(),
  name: z.string(),
});
export type TimelineMarker = z.infer<typeof TimelineMarker>;

export const Timeline = z.object({
  version: z.number().int(),
  fps: z.literal(24),
  size: z.object({ w: z.number().int(), h: z.number().int() }),
  durationFrames: z.number().int().nonnegative(),
  tracks: z.array(TimelineTrack),
  markers: z.array(TimelineMarker),
});
export type Timeline = z.infer<typeof Timeline>;

export const secondsToFrames = (s: number, fps: number = FPS): number => Math.round(s * fps);
export const framesToSeconds = (f: number, fps: number = FPS): number => f / fps;

/** HH:MM:SS:FF (como muestra la barra de transporte). */
export function formatTimecode(frame: number, fps: number = FPS): string {
  const total = Math.max(0, Math.round(frame));
  const ff = total % fps;
  const secs = Math.floor(total / fps);
  const ss = secs % 60;
  const mm = Math.floor(secs / 60) % 60;
  const hh = Math.floor(secs / 3600);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(hh)}:${p(mm)}:${p(ss)}:${p(ff)}`;
}

/** mm:ss — para duraciones de proyecto («08:42»). */
export function formatMinSec(seconds: number): string {
  const s = Math.round(seconds);
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}
