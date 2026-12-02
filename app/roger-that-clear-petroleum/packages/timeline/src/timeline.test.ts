import { describe, expect, it } from "vitest";
import type { Timeline } from "@rt/schema";
import {
  addMusicClip,
  applyVoiceSync,
  assignGreedyTracks,
  autoAssemble,
  canRedo,
  canUndo,
  commit,
  createHistory,
  deleteClip,
  detectOverlaps,
  endFrame,
  findClip,
  linkedClips,
  moveClip,
  redo,
  reorderTakes,
  setTakeDuration,
  snapFrame,
  snapMoveDelta,
  splitClip,
  trimClip,
  undo,
} from "./index";

const base = (): Timeline =>
  autoAssemble({
    takes: [
      { n: 1, shotId: "SC01-01", module: "Intro", seconds: 6, voSeconds: 5.4 },
      { n: 2, shotId: "SC01-02", module: "Intro", seconds: 5, voSeconds: 4.5 },
      { n: 3, shotId: "SC01-03", module: "Módulo 1", seconds: 4, voSeconds: 4.2 },
    ],
    gfx: [
      { id: "gi_1", takeN: 1, label: "KEY", offsetSec: 2, durationSec: 4 },
      { id: "gi_3", takeN: 3, label: "LIST", offsetSec: 0.4, durationSec: 3.6 },
    ],
    music: [{ id: "m_intro", label: "MÚSICA INTRO", startSec: 0, durationSec: 10, gainDb: -14 }],
  });

describe("autoAssemble", () => {
  it("arma V1 pegado, voz con colchón, marcadores por módulo y duración total", () => {
    const tl = base();
    const v1 = tl.tracks.find((t) => t.id === "V1")!;
    expect(v1.clips.map((c) => [c.startFrame, c.durationFrames])).toEqual([
      [0, 144],
      [144, 120],
      [264, 96],
    ]);
    expect(tl.durationFrames).toBe(360);
    expect(tl.markers).toEqual([
      { frame: 0, name: "Intro" },
      { frame: 264, name: "Módulo 1" },
    ]);
    const a1 = tl.tracks.find((t) => t.id === "A1")!;
    expect(a1.clips[0].startFrame).toBe(6);
    expect(a1.clips[0].linkGroup).toBe("g_t01");
  });
});

describe("mover", () => {
  it("mover un clip arrastra a sus vinculados (voz y gráfica de la misma toma)", () => {
    const tl = base();
    // Dejamos lugar libre después de la toma 3 para poder moverla hacia adelante.
    const moved = moveClip(tl, "c_t03", 10);
    expect(findClip(moved, "c_t03")!.clip.startFrame).toBe(274);
    expect(findClip(moved, "vo_t03")!.clip.startFrame).toBe(274 + 6);
    expect(findClip(moved, "gfx_gi_3")!.clip.startFrame).toBe(findClip(tl, "gfx_gi_3")!.clip.startFrame + 10);
    // No toca otras tomas.
    expect(findClip(moved, "c_t02")!.clip.startFrame).toBe(144);
  });

  it("sin ripple no permite solapar video en la misma pista", () => {
    const tl = base();
    expect(moveClip(tl, "c_t02", -50)).toBe(tl); // choca con la toma 1: delta efectivo 0
    expect(moveClip(tl, "c_t01", 30)).toBe(tl); // choca con la toma 2
  });

  it("sin vinculados mueve solo la voz (desvincula) y recorta contra el vecino", () => {
    const tl = base();
    const m = moveClip(tl, "vo_t01", 3, { moveLinked: false });
    expect(findClip(m, "vo_t01")!.clip.startFrame).toBe(9);
    expect(findClip(m, "c_t01")!.clip.startFrame).toBe(0);
    expect(linkedClips(tl, "c_t01").map((l) => l.clip.id).sort()).toEqual(["gfx_gi_1", "vo_t01"]);
  });

  it("no se va a cuadros negativos", () => {
    const tl = base();
    const m = moveClip(tl, "vo_t01", -100, { moveLinked: false });
    expect(findClip(m, "vo_t01")!.clip.startFrame).toBe(0);
  });
});

describe("recortar, dividir y borrar", () => {
  it("recortar el borde derecho con ripple corre lo que sigue y la música no", () => {
    const tl = base();
    const t = trimClip(tl, "c_t01", "end", -24, { ripple: true });
    expect(findClip(t, "c_t01")!.clip.durationFrames).toBe(120);
    expect(findClip(t, "c_t02")!.clip.startFrame).toBe(120);
    expect(findClip(t, "vo_t02")!.clip.startFrame).toBe(120 + 6);
    expect(findClip(t, "m_intro")!.clip.startFrame).toBe(0);
    expect(t.markers[1].frame).toBe(240);
    expect(t.durationFrames).toBe(336);
  });

  it("recortar el borde izquierdo avanza el in y conserva el final", () => {
    const tl = base();
    const t = trimClip(tl, "vo_t01", "start", 10);
    const c = findClip(t, "vo_t01")!.clip;
    expect(c.startFrame).toBe(16);
    expect(c.inFrame).toBe(10);
    expect(endFrame(c)).toBe(endFrame(findClip(tl, "vo_t01")!.clip));
  });

  it("dividir parte el clip en el cabezal, sin perder cuadros", () => {
    const tl = base();
    const s = splitClip(tl, "c_t01", 50);
    const v1 = s.tracks.find((t) => t.id === "V1")!.clips;
    expect(v1).toHaveLength(4);
    expect(v1[0].durationFrames + v1[1].durationFrames).toBe(144);
    expect(v1[1].startFrame).toBe(50);
    expect(v1[1].inFrame).toBe(50);
    expect(splitClip(tl, "c_t01", 0)).toBe(tl);
    expect(splitClip(tl, "c_t01", 144)).toBe(tl);
  });

  it("borrar con ripple cierra el hueco", () => {
    const tl = base();
    const d = deleteClip(tl, "c_t02", { ripple: true });
    expect(findClip(d, "c_t02")).toBeNull();
    expect(findClip(d, "c_t03")!.clip.startFrame).toBe(144);
    expect(d.durationFrames).toBe(240);
  });
});

describe("imán, solapes y pistas", () => {
  it("snapFrame engancha dentro del umbral", () => {
    expect(snapFrame(98, [0, 100, 200], 4)).toEqual({ frame: 100, snappedTo: 100 });
    expect(snapFrame(110, [0, 100, 200], 4)).toEqual({ frame: 110, snappedTo: null });
  });

  it("snapMoveDelta engancha el borde derecho al vecino", () => {
    const tl = base();
    // la voz de T01 termina en 6+130=136; al arrastrarla 6 cuadros llegaría a 142 → el borde del video (144) está a 2.
    const r = snapMoveDelta(tl, "vo_t01", 6, 4);
    expect(r.guide).not.toBeNull();
  });

  it("detecta clips solapados en una misma pista", () => {
    const tl = base();
    const g1 = tl.tracks.find((t) => t.id === "G1")!;
    const overlapped: Timeline = {
      ...tl,
      tracks: tl.tracks.map((t) =>
        t.id === "G1"
          ? { ...t, clips: [...g1.clips, { ...g1.clips[0], id: "dup", startFrame: g1.clips[0].startFrame + 10 }] }
          : t,
      ),
    };
    expect([...detectOverlaps(overlapped)].sort()).toEqual(["dup", g1.clips[0].id].sort());
    expect(detectOverlaps(tl).size).toBe(0);
  });

  it("asignación greedy: cero solapes por pista", () => {
    const spans = [
      { start: 0, end: 10 },
      { start: 5, end: 15 },
      { start: 10, end: 20 },
      { start: 12, end: 14 },
    ];
    const lanes = assignGreedyTracks(spans);
    expect(lanes).toEqual([0, 1, 0, 2]);
    for (let a = 0; a < spans.length; a++)
      for (let b = a + 1; b < spans.length; b++)
        if (lanes[a] === lanes[b]) expect(spans[a].end <= spans[b].start || spans[b].end <= spans[a].start).toBe(true);
  });
});

describe("reordenar y cambiar duración", () => {
  it("reordenar escenas mueve voz y gráfica con su toma", () => {
    const tl = base();
    const r = reorderTakes(tl, [3, 1, 2]);
    expect(findClip(r, "c_t03")!.clip.startFrame).toBe(0);
    expect(findClip(r, "c_t01")!.clip.startFrame).toBe(96);
    expect(findClip(r, "c_t02")!.clip.startFrame).toBe(96 + 144);
    // la voz y la gráfica de la toma 3 viajan con ella, manteniendo su desfase
    expect(findClip(r, "vo_t03")!.clip.startFrame).toBe(6);
    expect(findClip(r, "gfx_gi_3")!.clip.startFrame).toBe(findClip(tl, "gfx_gi_3")!.clip.startFrame - 264);
    expect(r.durationFrames).toBe(tl.durationFrames);
  });

  it("si la voz regenerada dura más, la toma se alarga y se corre el resto (spec §9.7)", () => {
    const tl = base();
    const r = setTakeDuration(tl, 2, 130);
    expect(findClip(r, "c_t02")!.clip.durationFrames).toBe(130);
    expect(findClip(r, "c_t03")!.clip.startFrame).toBe(274);
    expect(r.durationFrames).toBe(370);
  });
});

describe("historial", () => {
  it("deshacer y rehacer", () => {
    const tl = base();
    let h = createHistory(tl);
    h = commit(h, moveClip(tl, "c_t03", 10));
    h = commit(h, splitClip(h.present, "c_t01", 50));
    expect(h.past).toHaveLength(2);
    h = undo(h);
    expect(findClip(h.present, "c_t01_b")).toBeNull();
    expect(canRedo(h)).toBe(true);
    h = undo(h);
    expect(h.present).toBe(tl);
    expect(canUndo(h)).toBe(false);
    h = redo(h);
    expect(findClip(h.present, "c_t03")!.clip.startFrame).toBe(274);
  });

  it("un cambio nulo no ensucia la pila y un cambio nuevo borra el «rehacer»", () => {
    const tl = base();
    let h = createHistory(tl);
    h = commit(h, tl);
    expect(h.past).toHaveLength(0);
    h = commit(h, moveClip(tl, "c_t03", 10));
    h = undo(h);
    h = commit(h, splitClip(tl, "c_t01", 50));
    expect(h.future).toHaveLength(0);
  });
});

describe("applyVoiceSync", () => {
  const voiceOf = (tl: Timeline, n: number) => tl.tracks.find((t) => t.role === "vo")!.clips.find((c) => c.takeId === n)!;

  it("mueve la voz de cada toma al cuadro detectado y no toca el video", () => {
    const tl = base();
    const out = applyVoiceSync(tl, [
      { take: 1, voiceStart: 20, needsReview: false },
      { take: 2, voiceStart: 200, needsReview: false },
    ]);
    expect(voiceOf(out, 1).startFrame).toBe(20);
    expect(voiceOf(out, 2).startFrame).toBe(200);
    expect(voiceOf(out, 3).startFrame).toBe(voiceOf(tl, 3).startFrame);
    expect(findClip(out, "c_t02")!.clip.startFrame).toBe(findClip(tl, "c_t02")!.clip.startFrame);
    expect(out.version).toBe(tl.version + 1);
    expect(tl).toEqual(base()); // no muta
  });

  it("ignora las tomas en revisión salvo que se pida", () => {
    const tl = base();
    const p = [{ take: 1, voiceStart: 33, needsReview: true }];
    expect(applyVoiceSync(tl, p)).toBe(tl);
    expect(voiceOf(applyVoiceSync(tl, p, { includeReview: true }), 1).startFrame).toBe(33);
  });

  it("si ya está donde dice la sincronización devuelve el mismo timeline", () => {
    const tl = base();
    expect(applyVoiceSync(tl, [{ take: 1, voiceStart: voiceOf(tl, 1).startFrame, needsReview: false }])).toBe(tl);
  });
});

describe("addMusicClip", () => {
  const track = { trackId: "abc123abc123", label: "Intro tensa", media: "client:acme/abc123abc123", durationSec: 40, startFrame: 24 };
  const musicOf = (t: Timeline) => t.tracks.find((x) => x.role === "music")!.clips;

  it("agrega la pista en A2 con su duración, ganancia y fundido, sin tocar lo demás", () => {
    const tl = base();
    const out = addMusicClip(tl, track);
    const added = musicOf(out).find((c) => c.media === track.media)!;
    expect(added).toMatchObject({ startFrame: 24, durationFrames: 960, gainDb: -14, fadeOutFrames: 48, label: "INTRO TENSA" });
    expect(musicOf(out)).toHaveLength(musicOf(tl).length + 1);
    expect(out.version).toBe(tl.version + 1);
    expect(tl).toEqual(base()); // no muta
    expect(out.tracks.find((t) => t.kind === "video")).toEqual(tl.tracks.find((t) => t.kind === "video"));
  });

  it("sin duración conocida usa 60 s, y crea la pista si no existía", () => {
    const tl = base();
    const noMusic: Timeline = { ...tl, tracks: tl.tracks.filter((t) => t.role !== "music") };
    const out = addMusicClip(noMusic, { ...track, durationSec: undefined });
    expect(musicOf(out)).toHaveLength(1);
    expect(musicOf(out)[0]!.durationFrames).toBe(60 * 24);
  });

  it("las pistas quedan ordenadas por inicio y un cuadro negativo se lleva a 0", () => {
    const out = addMusicClip(addMusicClip(base(), { ...track, startFrame: 5000 }), { ...track, trackId: "def456def456", startFrame: -10 });
    const starts = musicOf(out).map((c) => c.startFrame);
    expect(starts).toEqual([...starts].sort((a, b) => a - b));
    expect(starts[0]).toBe(0);
  });
});
