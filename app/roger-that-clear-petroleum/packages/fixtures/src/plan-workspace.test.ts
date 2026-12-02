import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { Workspace, parseGfxProps } from "@rt/schema";
import { reviewVoice, validateScript } from "@rt/validators";
import { DEFAULT_MEDIA_ROOT, PLAN_SLUG, createPlanEvacuacionWorkspace } from "./index";

const ws = createPlanEvacuacionWorkspace();
const p = ws.project;

describe("proyecto real · Plan de evacuación", () => {
  it("cumple el esquema Zod", () => {
    expect(() => Workspace.parse(ws)).not.toThrow();
    expect(p.slug).toBe(PLAN_SLUG);
  });

  it("63 tomas con locución, prompt de frame, prompt de video y medios reales de cada una", () => {
    expect(p.takes).toHaveLength(63);
    for (const t of p.takes) {
      const s = p.slots[String(t.n)]!;
      expect(t.narration, `T${t.n}`).not.toBe("");
      expect(s.frame.prompt.length, `frame T${t.n}`).toBeGreaterThan(100);
      expect(s.clip.prompt.length, `clip T${t.n}`).toBeGreaterThan(100);
      expect(s.frame.media).toMatch(/FIRST_FRAME_S\d+_V\d+\.png$/);
      expect(s.clip.media).toMatch(/CLIP_S\d+_KLING40_V\d+\.mp4$/);
      expect(s.vo.media).toMatch(/VO_S\d+_ELEVENV4_V\d+\.mp3$/);
    }
  });

  it("el frame activo de cada toma es su versión más alta", () => {
    const t18 = p.slots["18"]!;
    expect(t18.frame.version).toBe(2);
    expect(t18.frame.media).toContain("_S18_V02.png");
    expect(t18.frame.history.at(-1)!.state).toBe("actual");
  });

  it("las voces reales dan duraciones coherentes y coinciden con el guion (round-trip sin diferencias)", () => {
    expect(p.slots["18"]!.vo.durationSec).toBeCloseTo(9.28, 2);
    for (const t of p.takes) expect(reviewVoice(t, p.slots[String(t.n)]!.vo).diff).toEqual([]);
  });

  it("las gráficas son los momentos del motor y cumplen el esquema de su plantilla", () => {
    expect(p.gfx.length).toBeGreaterThan(50);
    for (const g of p.gfx) expect(() => parseGfxProps(g.template, g.props), g.id).not.toThrow();
    expect(p.gfx.some((g) => g.template === "tracker_chips")).toBe(true);
    expect(p.gfx.find((g) => g.takeId === 18)!.template).toBe("badges");
  });

  it("estado de puertas: G1–G5 aprobadas, G6 en revisión y G7 bloqueada", () => {
    expect(p.gates.map((g) => g.status)).toEqual(["aprobada", "aprobada", "aprobada", "aprobada", "aprobada", "en_revision", "bloqueada"]);
  });

  it("el guion real pasa los validadores sin errores", () => {
    const errors = validateScript(p.takes, p.settings, p.facts).filter((r) => r.severity === "error");
    expect(errors.map((e) => e.id)).toEqual([]);
  });

  it.skipIf(!fs.existsSync(DEFAULT_MEDIA_ROOT))("todos los archivos de medios existen en el Shared Drive", () => {
    for (const t of p.takes) {
      const s = p.slots[String(t.n)]!;
      for (const m of [s.frame.media, s.clip.media, s.vo.media]) expect(fs.existsSync(`${DEFAULT_MEDIA_ROOT}/${m}`), m).toBe(true);
    }
  });
});

describe("música del proyecto real", () => {
  it("las dos pistas de música del timeline apuntan a archivos que existen", () => {
    const ws = createPlanEvacuacionWorkspace();
    const music = ws.project.timeline.tracks.find((t) => t.role === "music")!.clips;
    expect(music.length).toBe(2);
    for (const c of music) {
      expect(c.media, c.label).toBeTruthy();
      expect(fs.existsSync(`${DEFAULT_MEDIA_ROOT}/${c.media}`), c.media).toBe(true);
    }
  });
});

describe("plates del proyecto real", () => {
  it("hay una plate por lugar, con su imagen real y aprobada", () => {
    const { plates, takes } = createPlanEvacuacionWorkspace().project;
    expect(plates!.length).toBeGreaterThanOrEqual(14);
    expect(plates!.find((p) => p.id === "P9")!.name).toBe("Cabina de descanso, noche");
    expect(plates!.find((p) => p.id === "P23B")!.action).toBe("variante");
    expect(plates!.find((p) => p.id === "P23")!.action).toBe("nueva");
    for (const p of plates!) expect(fs.existsSync(`${DEFAULT_MEDIA_ROOT}/${p.media}`), p.media).toBe(true);
    // Toda plate usada por una toma está en el inventario.
    const ids = new Set(plates!.map((p) => p.id));
    for (const t of takes) if (t.plate !== "—") expect(ids.has(t.plate), t.shotId).toBe(true);
  });
});
