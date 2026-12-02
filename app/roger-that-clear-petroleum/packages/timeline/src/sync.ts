import type { Timeline } from "@rt/schema";
import { withDuration } from "./ops";

export interface VoicePlacement {
  take: number;
  /** Cuadro del edit donde arranca la voz (resultado de `@rt/sync`). */
  voiceStart: number;
  needsReview: boolean;
}

export interface ApplySyncOptions {
  /** Por defecto solo se aplican las ubicaciones confiables; con `true` también las que quedaron en revisión. */
  includeReview?: boolean;
}

/**
 * Aplica la sincronización voz↔edit: mueve el clip de voz de cada toma (pista de voz) al cuadro detectado.
 * Los clips de video, música y gráficas no se tocan: el edit importado manda. Devuelve el mismo timeline si
 * no hay nada para cambiar (así el historial de deshacer no suma un paso vacío).
 */
export function applyVoiceSync(tl: Timeline, placements: VoicePlacement[], opts: ApplySyncOptions = {}): Timeline {
  const byTake = new Map(placements.filter((p) => opts.includeReview || !p.needsReview).map((p) => [p.take, p.voiceStart]));
  let changed = false;
  const tracks = tl.tracks.map((t) => {
    if (t.kind !== "audio" || t.role !== "vo") return t;
    return {
      ...t,
      clips: t.clips.map((c) => {
        const to = c.takeId === undefined ? undefined : byTake.get(c.takeId);
        if (to === undefined || Math.max(0, to) === c.startFrame) return c;
        changed = true;
        return { ...c, startFrame: Math.max(0, to) };
      }),
    };
  });
  return changed ? withDuration({ ...tl, tracks, version: tl.version + 1 }) : tl;
}
