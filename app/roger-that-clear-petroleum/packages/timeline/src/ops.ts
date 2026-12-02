import type { Timeline, TimelineClip, TimelineTrack } from "@rt/schema";

/**
 * Operaciones puras sobre el JSON del timeline (spec §9.4). Todo en cuadros enteros.
 * Cada operación devuelve un timeline nuevo; nunca muta el que recibe.
 */

export interface ClipRef {
  track: TimelineTrack;
  clip: TimelineClip;
  index: number;
}

export const endFrame = (c: TimelineClip): number => c.startFrame + c.durationFrames;

export function findClip(tl: Timeline, clipId: string): ClipRef | null {
  for (const track of tl.tracks) {
    const index = track.clips.findIndex((c) => c.id === clipId);
    if (index >= 0) return { track, clip: track.clips[index], index };
  }
  return null;
}

/** Clips que se mueven con éste (misma toma): el `linkGroup`, sin contar el propio. */
export function linkedClips(tl: Timeline, clipId: string): ClipRef[] {
  const ref = findClip(tl, clipId);
  if (!ref?.clip.linkGroup) return [];
  const out: ClipRef[] = [];
  for (const track of tl.tracks) {
    track.clips.forEach((clip, index) => {
      if (clip.id !== clipId && clip.linkGroup === ref.clip.linkGroup) out.push({ track, clip, index });
    });
  }
  return out;
}

/** En estas pistas no se permite solape sin ripple (video y voz). Música y gráficas sí se pueden pisar y se avisa. */
export function isExclusiveTrack(t: TimelineTrack): boolean {
  return t.kind === "video" || (t.kind === "audio" && t.role === "vo");
}

function mapClips(tl: Timeline, fn: (clip: TimelineClip, track: TimelineTrack) => TimelineClip): Timeline {
  return withDuration({
    ...tl,
    tracks: tl.tracks.map((t) => ({ ...t, clips: t.clips.map((c) => fn(c, t)) })),
  });
}

/** Duración total = el final del último clip de video (o de cualquier pista si no hay video). */
export function withDuration(tl: Timeline): Timeline {
  let max = 0;
  for (const t of tl.tracks) for (const c of t.clips) if (t.kind === "video") max = Math.max(max, endFrame(c));
  if (max === 0) for (const t of tl.tracks) for (const c of t.clips) max = Math.max(max, endFrame(c));
  return { ...tl, durationFrames: max };
}

function bump(tl: Timeline): Timeline {
  return { ...tl, version: tl.version + 1 };
}

/**
 * Cuánto se puede mover un clip (sin solapar vecinos en su pista) antes de chocar.
 * Devuelve el delta efectivo: el pedido recortado al espacio libre.
 */
export function clampDelta(tl: Timeline, clipId: string, delta: number, ignore: Set<string> = new Set()): number {
  const ref = findClip(tl, clipId);
  if (!ref) return 0;
  let d = Math.max(delta, -ref.clip.startFrame);
  if (!isExclusiveTrack(ref.track)) return d;
  const others = ref.track.clips.filter((c) => c.id !== clipId && !ignore.has(c.id));
  for (const o of others) {
    if (d > 0 && o.startFrame >= endFrame(ref.clip)) d = Math.min(d, o.startFrame - endFrame(ref.clip));
    if (d < 0 && endFrame(o) <= ref.clip.startFrame) d = Math.max(d, endFrame(o) - ref.clip.startFrame);
  }
  return d;
}

export interface MoveOptions {
  /** Mover también los vinculados (misma toma). Por defecto sí. */
  moveLinked?: boolean;
}

/** Mueve un clip (y sus vinculados). Nunca solapa en pistas exclusivas: recorta el delta al espacio libre. */
export function moveClip(tl: Timeline, clipId: string, delta: number, opts: MoveOptions = {}): Timeline {
  const moveLinked = opts.moveLinked ?? true;
  const ref = findClip(tl, clipId);
  if (!ref) return tl;
  const moving = new Set<string>([clipId]);
  if (moveLinked) for (const l of linkedClips(tl, clipId)) moving.add(l.clip.id);
  // El delta efectivo es el más restrictivo de todos los que se mueven juntos.
  let eff = delta;
  for (const id of moving) {
    const d = clampDelta(tl, id, delta, moving);
    eff = delta >= 0 ? Math.min(eff, d) : Math.max(eff, d);
  }
  if (eff === 0) return tl;
  return bump(mapClips(tl, (c) => (moving.has(c.id) ? { ...c, startFrame: c.startFrame + eff } : c)));
}

/** ±1 cuadro con las flechas. En la voz desvincula: se mueve sola respecto del video. */
export function nudgeClip(tl: Timeline, clipId: string, frames: number): Timeline {
  return moveClip(tl, clipId, frames, { moveLinked: false });
}

export type TrimEdge = "start" | "end";

export interface TrimOptions {
  /** Corre lo que sigue para cerrar o abrir el hueco. */
  ripple?: boolean;
}

export function trimClip(tl: Timeline, clipId: string, edge: TrimEdge, delta: number, opts: TrimOptions = {}): Timeline {
  const ref = findClip(tl, clipId);
  if (!ref) return tl;
  const c = ref.clip;
  let start = c.startFrame;
  let dur = c.durationFrames;
  let inF = c.inFrame;
  if (edge === "end") {
    dur = Math.max(1, c.durationFrames + delta);
  } else {
    const d = Math.min(Math.max(delta, -c.inFrame, -c.startFrame), c.durationFrames - 1);
    start = c.startFrame + d;
    inF = c.inFrame + d;
    dur = c.durationFrames - d;
  }
  // No pisar al vecino en pistas exclusivas.
  if (isExclusiveTrack(ref.track) && !opts.ripple) {
    for (const o of ref.track.clips) {
      if (o.id === clipId) continue;
      if (edge === "end" && o.startFrame >= endFrame(c)) dur = Math.min(dur, o.startFrame - c.startFrame);
      if (edge === "start" && endFrame(o) <= c.startFrame) {
        const minStart = endFrame(o);
        if (start < minStart) {
          const fix = minStart - start;
          start += fix;
          inF += fix;
          dur -= fix;
        }
      }
    }
  }
  const oldEnd = endFrame(c);
  const newEnd = start + dur;
  let next = mapClips(tl, (x) => (x.id === clipId ? { ...x, startFrame: start, durationFrames: dur, inFrame: inF } : x));
  if (opts.ripple && edge === "end" && newEnd !== oldEnd) {
    next = rippleShift(next, oldEnd, newEnd - oldEnd, new Set([clipId]));
  }
  return bump(next);
}

/** Corre todo lo que empieza en `fromFrame` o después (menos la música y lo excluido). */
export function rippleShift(tl: Timeline, fromFrame: number, delta: number, exclude: Set<string> = new Set()): Timeline {
  if (delta === 0) return tl;
  const next = mapClips(tl, (c, t) =>
    c.startFrame >= fromFrame && !exclude.has(c.id) && t.role !== "music"
      ? { ...c, startFrame: Math.max(0, c.startFrame + delta) }
      : c,
  );
  return {
    ...next,
    markers: next.markers.map((m) => (m.frame >= fromFrame ? { ...m, frame: Math.max(0, m.frame + delta) } : m)),
  };
}

/** Corta un clip en `atFrame` (el cabezal). Ambas mitades conservan el `linkGroup`. */
export function splitClip(tl: Timeline, clipId: string, atFrame: number): Timeline {
  const ref = findClip(tl, clipId);
  if (!ref) return tl;
  const c = ref.clip;
  if (atFrame <= c.startFrame || atFrame >= endFrame(c)) return tl;
  const first = atFrame - c.startFrame;
  const a: TimelineClip = { ...c, durationFrames: first };
  const b: TimelineClip = {
    ...c,
    id: `${c.id}_b`,
    startFrame: atFrame,
    durationFrames: c.durationFrames - first,
    inFrame: c.inFrame + first,
    label: `${c.label} ·`,
  };
  return bump(
    withDuration({
      ...tl,
      tracks: tl.tracks.map((t) =>
        t.id === ref.track.id ? { ...t, clips: [...t.clips.slice(0, ref.index), a, b, ...t.clips.slice(ref.index + 1)] } : t,
      ),
    }),
  );
}

export interface DeleteOptions {
  ripple?: boolean;
}

export function deleteClip(tl: Timeline, clipId: string, opts: DeleteOptions = {}): Timeline {
  const ref = findClip(tl, clipId);
  if (!ref) return tl;
  const removedEnd = endFrame(ref.clip);
  const len = ref.clip.durationFrames;
  let next: Timeline = withDuration({
    ...tl,
    tracks: tl.tracks.map((t) => (t.id === ref.track.id ? { ...t, clips: t.clips.filter((c) => c.id !== clipId) } : t)),
  });
  if (opts.ripple) next = rippleShift(next, removedEnd, -len);
  return bump(withDuration(next));
}

/** Clips que se pisan con otro de su misma pista (se pintan con borde magenta punteado). */
export function detectOverlaps(tl: Timeline): Set<string> {
  const out = new Set<string>();
  for (const t of tl.tracks) {
    const sorted = [...t.clips].sort((a, b) => a.startFrame - b.startFrame);
    let reach = -1;
    let reachId = "";
    for (const c of sorted) {
      if (c.startFrame < reach) {
        out.add(c.id);
        out.add(reachId);
      }
      if (endFrame(c) > reach) {
        reach = endFrame(c);
        reachId = c.id;
      }
    }
  }
  return out;
}

/** Puntos de imán: bordes de clips de todas las pistas, marcadores y el cabezal. */
export function snapPoints(tl: Timeline, opts: { exclude?: Set<string>; playhead?: number } = {}): number[] {
  const pts = new Set<number>([0]);
  for (const t of tl.tracks)
    for (const c of t.clips) {
      if (opts.exclude?.has(c.id)) continue;
      pts.add(c.startFrame);
      pts.add(endFrame(c));
    }
  for (const m of tl.markers) pts.add(m.frame);
  if (opts.playhead !== undefined) pts.add(opts.playhead);
  return [...pts].sort((a, b) => a - b);
}

export interface SnapResult {
  frame: number;
  snappedTo: number | null;
}

export function snapFrame(frame: number, points: number[], thresholdFrames: number): SnapResult {
  let best: number | null = null;
  let bestDist = thresholdFrames + 1;
  for (const p of points) {
    const d = Math.abs(p - frame);
    if (d < bestDist) {
      best = p;
      bestDist = d;
    }
  }
  return best !== null && bestDist <= thresholdFrames ? { frame: best, snappedTo: best } : { frame, snappedTo: null };
}

/**
 * Imán al arrastrar: prueba el borde izquierdo y el derecho del clip; gana el que está más cerca.
 * Devuelve el delta ya ajustado.
 */
export function snapMoveDelta(tl: Timeline, clipId: string, delta: number, thresholdFrames: number, playhead?: number): { delta: number; guide: number | null } {
  const ref = findClip(tl, clipId);
  if (!ref) return { delta, guide: null };
  const exclude = new Set<string>([clipId, ...linkedClips(tl, clipId).map((l) => l.clip.id)]);
  const pts = snapPoints(tl, { exclude, playhead });
  const left = snapFrame(ref.clip.startFrame + delta, pts, thresholdFrames);
  const right = snapFrame(endFrame(ref.clip) + delta, pts, thresholdFrames);
  const dl = left.snappedTo !== null ? Math.abs(left.frame - (ref.clip.startFrame + delta)) : Infinity;
  const dr = right.snappedTo !== null ? Math.abs(right.frame - (endFrame(ref.clip) + delta)) : Infinity;
  if (dl === Infinity && dr === Infinity) return { delta, guide: null };
  return dl <= dr
    ? { delta: left.frame - ref.clip.startFrame, guide: left.snappedTo }
    : { delta: right.frame - endFrame(ref.clip), guide: right.snappedTo };
}

/**
 * Asignación *greedy* de pistas (spec §11.1): cada clip va a la primera pista cuyo último clip ya terminó.
 * Garantiza cero solapes por pista. Devuelve el índice de pista de cada span, en el orden recibido.
 */
export function assignGreedyTracks(spans: { start: number; end: number }[]): number[] {
  const order = spans.map((_, i) => i).sort((a, b) => spans[a].start - spans[b].start || spans[a].end - spans[b].end);
  const ends: number[] = [];
  const out = new Array<number>(spans.length).fill(0);
  for (const i of order) {
    let t = ends.findIndex((e) => e <= spans[i].start);
    if (t === -1) {
      t = ends.length;
      ends.push(0);
    }
    ends[t] = spans[i].end;
    out[i] = t;
  }
  return out;
}

/**
 * Reordena escenas: `order` es la lista de `takeId` en el orden nuevo.
 * El video queda pegado toma tras toma; voz y gráficas vinculadas mantienen su desfase respecto del video.
 */
export function reorderTakes(tl: Timeline, order: number[]): Timeline {
  const video = tl.tracks.find((t) => t.kind === "video");
  if (!video) return tl;
  const base = new Map<number, number>();
  for (const c of video.clips) if (c.takeId !== undefined) base.set(c.takeId, c.startFrame);
  const durations = new Map<number, number>();
  for (const c of video.clips) if (c.takeId !== undefined) durations.set(c.takeId, c.durationFrames);
  const newStart = new Map<number, number>();
  let cursor = Math.min(...[...base.values()]);
  for (const id of order) {
    if (!durations.has(id)) continue;
    newStart.set(id, cursor);
    cursor += durations.get(id)!;
  }
  const next = mapClips(tl, (c, t) => {
    if (c.takeId === undefined || t.role === "music") return c;
    const from = base.get(c.takeId);
    const to = newStart.get(c.takeId);
    if (from === undefined || to === undefined) return c;
    return { ...c, startFrame: Math.max(0, c.startFrame - from + to) };
  });
  return bump(next);
}

/** Cambia la duración de una toma (p. ej. la voz regenerada dura más) y corre lo que sigue (spec §9.7). */
export function setTakeDuration(tl: Timeline, takeId: number, newFrames: number): Timeline {
  const video = tl.tracks.find((t) => t.kind === "video");
  const clip = video?.clips.find((c) => c.takeId === takeId);
  if (!clip) return tl;
  return trimClip(tl, clip.id, "end", newFrames - clip.durationFrames, { ripple: true });
}
