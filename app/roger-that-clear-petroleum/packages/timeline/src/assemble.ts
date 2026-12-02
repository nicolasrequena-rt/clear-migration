import { FPS, secondsToFrames, type Timeline, type TimelineClip, type TimelineMarker } from "@rt/schema";
import { assignGreedyTracks, withDuration } from "./ops";

export interface AssembleTake {
  n: number;
  shotId: string;
  module: string;
  seconds: number;
  /** Duración real de la voz generada (s). Si falta, no hay clip de voz. */
  voSeconds?: number;
  /** No tiene medio (clip sin generar). */
  missing?: boolean;
  stale?: boolean;
}

export interface AssembleGfx {
  id: string;
  takeN: number;
  label: string;
  /** Segundos desde el comienzo de la toma. */
  offsetSec: number;
  durationSec: number;
}

export interface AssembleMusic {
  id: string;
  label: string;
  startSec: number;
  durationSec: number;
  gainDb: number;
  /** Archivo de la pista, relativo a la carpeta de medios. */
  media?: string;
}

/** Colchón antes de que arranque la voz dentro de la toma (≈ 0,25 s). */
export const VO_LEAD_FRAMES = 6;

/**
 * Auto-armado del edit inicial (spec §7.7, camino 1): clips en orden de toma, voz alineada al comienzo,
 * música en A2 y gráficas apiladas en G1/G2 sin solapes (asignación greedy).
 */
export function autoAssemble(input: {
  takes: AssembleTake[];
  gfx?: AssembleGfx[];
  music?: AssembleMusic[];
  size?: { w: number; h: number };
}): Timeline {
  const v1: TimelineClip[] = [];
  const a1: TimelineClip[] = [];
  const starts = new Map<number, number>();
  const markers: TimelineMarker[] = [];
  let cursor = 0;
  let lastModule = "";
  for (const t of input.takes) {
    const dur = secondsToFrames(t.seconds);
    starts.set(t.n, cursor);
    const group = `g_t${String(t.n).padStart(2, "0")}`;
    if (t.module !== lastModule) {
      markers.push({ frame: cursor, name: t.module });
      lastModule = t.module;
    }
    v1.push({
      id: `c_t${String(t.n).padStart(2, "0")}`,
      takeId: t.n,
      assetId: `a_clip_${t.n}`,
      label: `T${String(t.n).padStart(2, "0")}`,
      startFrame: cursor,
      durationFrames: dur,
      inFrame: 0,
      linkGroup: group,
      stale: t.stale,
      missing: t.missing,
    });
    if (t.voSeconds !== undefined && t.voSeconds > 0) {
      a1.push({
        id: `vo_t${String(t.n).padStart(2, "0")}`,
        takeId: t.n,
        assetId: `a_vo_${t.n}`,
        label: `VOZ T${String(t.n).padStart(2, "0")}`,
        startFrame: cursor + VO_LEAD_FRAMES,
        durationFrames: Math.max(1, secondsToFrames(t.voSeconds)),
        inFrame: 0,
        gainDb: 0,
        linkGroup: group,
      });
    }
    cursor += dur;
  }

  const gfxSpans = (input.gfx ?? []).map((g) => {
    const start = (starts.get(g.takeN) ?? 0) + secondsToFrames(g.offsetSec);
    return { g, start, end: start + secondsToFrames(g.durationSec) };
  });
  const lanes = assignGreedyTracks(gfxSpans.map((s) => ({ start: s.start, end: s.end })));
  const laneClips: TimelineClip[][] = [[], []];
  gfxSpans.forEach((s, i) => {
    const lane = Math.min(lanes[i], 1); // la UI muestra G1 y G2; más de 2 carriles se apilan en G2 y se avisa como solape
    laneClips[lane].push({
      id: `gfx_${s.g.id}`,
      takeId: s.g.takeN,
      gfxItemId: s.g.id,
      label: s.g.label,
      startFrame: s.start,
      durationFrames: Math.max(1, s.end - s.start),
      inFrame: 0,
      linkGroup: `g_t${String(s.g.takeN).padStart(2, "0")}`,
    });
  });

  const music: TimelineClip[] = (input.music ?? []).map((m) => ({
    id: m.id,
    assetId: `a_${m.id}`,
    ...(m.media ? { media: m.media } : {}),
    label: m.label,
    startFrame: secondsToFrames(m.startSec),
    durationFrames: secondsToFrames(m.durationSec),
    inFrame: 0,
    gainDb: m.gainDb,
    fadeOutFrames: 48,
  }));

  return withDuration({
    version: 1,
    fps: FPS,
    size: input.size ?? { w: 1920, h: 1080 },
    durationFrames: cursor,
    tracks: [
      { id: "V1", kind: "video", clips: v1 },
      { id: "A1", kind: "audio", role: "vo", clips: a1 },
      { id: "A2", kind: "audio", role: "music", clips: music },
      { id: "G1", kind: "gfx", clips: laneClips[0] },
      { id: "G2", kind: "gfx", clips: laneClips[1] },
    ],
    markers,
  });
}
