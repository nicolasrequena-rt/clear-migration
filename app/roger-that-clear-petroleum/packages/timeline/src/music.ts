import { secondsToFrames, type Timeline, type TimelineClip } from "@rt/schema";
import { withDuration } from "./ops";

export interface MusicInput {
  /** Identifica la pista (el id del asset del cliente). */
  trackId: string;
  label: string;
  /** Referencia al archivo para el reproductor (`client:<cliente>/<asset>` o ruta de la carpeta de medios). */
  media: string;
  /** Duración de la pista (s). Si no se pudo medir se usa `fallbackSec`. */
  durationSec?: number;
  startFrame: number;
  gainDb?: number;
}

/** Cuánto dura una pista cuya duración no se conoce (el clip se puede recortar después en el timeline). */
export const FALLBACK_MUSIC_SEC = 60;

/**
 * Agrega una pista de la biblioteca del cliente a la pista de música (A2) en el cuadro indicado, con fundido de salida de 2 s.
 * Si la música se pasa del final del video no se recorta: el editor la ajusta. Puro: devuelve un timeline nuevo.
 */
export function addMusicClip(tl: Timeline, m: MusicInput): Timeline {
  const clip: TimelineClip = {
    id: `m_${m.trackId}_${tl.version}`,
    assetId: `a_music_${m.trackId}`,
    media: m.media,
    label: m.label.toUpperCase().slice(0, 40),
    startFrame: Math.max(0, Math.round(m.startFrame)),
    durationFrames: Math.max(1, secondsToFrames(m.durationSec ?? FALLBACK_MUSIC_SEC)),
    inFrame: 0,
    gainDb: m.gainDb ?? -14,
    fadeOutFrames: 48,
  };
  let placed = false;
  const tracks = tl.tracks.map((t) => {
    if (placed || t.kind !== "audio" || t.role !== "music") return t;
    placed = true;
    return { ...t, clips: [...t.clips, clip].sort((a, b) => a.startFrame - b.startFrame) };
  });
  const out = placed ? tracks : [...tracks, { id: "A2", kind: "audio" as const, role: "music" as const, clips: [clip] }];
  return withDuration({ ...tl, tracks: out, version: tl.version + 1 });
}
