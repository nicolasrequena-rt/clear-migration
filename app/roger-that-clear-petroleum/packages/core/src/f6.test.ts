import { describe, expect, it } from "vitest";
import { createPlanEvacuacionWorkspace } from "@rt/fixtures";
import type { Project } from "@rt/schema";
import { applyAction } from "./assistant";
import { buildFrameRequest, buildImageRequests, checkFrameBatch, chunkTakes, FRAME_BATCH, framesToAction, generateFramePrompts, type FrameModel } from "./frames";
import { refine, RefineError } from "./refine";
import { applyShotList, buildShotListRequest, checkShotList, deriveRefs, generateShotList, type ShotList, type ShotListModel } from "./shotlist";

const real = createPlanEvacuacionWorkspace().project;

/** El shot list real del Plan de evacuación expresado como la salida que daría el modelo. */
const realList = (p: Project = real): ShotList => {
  const ids = [...new Set(p.takes.map((t) => t.plate).filter((x) => x !== "—"))];
  return {
    takes: p.takes.map((t) => ({ take: t.n, shot_type: t.shotType, camera: t.camera, plate: t.plate as never, characters: t.characters, on_screen_text: t.onScreenText, continuity: t.continuity })),
    plates: ids.map((id) => ({ id, name: `Plate ${id}`, action: "reutilizar" as const, prompt: "" })),
  };
};

describe("shot list", () => {
  it("el shot list real cubre las 63 tomas, usa plates del inventario y respeta ≤ 3 personajes", () => {
    const r = checkShotList(real, realList());
    expect(r.results.find((x) => x.id === "coverage")!.severity).toBe("ok");
    expect(r.results.find((x) => x.id === "plates")!.severity).toBe("ok");
    expect(r.results.find((x) => x.id === "characters")!.severity).toBe("ok");
    expect(r.errors).toBe(0);
  });

  it("aplicar no toca la locución, los segundos ni el módulo", () => {
    const list = realList();
    list.takes[0] = { ...list.takes[0]!, shot_type: "Plano general", lens: "24mm", camera: "Dolly in lento" };
    const { project, changes } = applyShotList(real, list);
    expect(project.takes.map((t) => [t.narration, t.seconds, t.module])).toEqual(real.takes.map((t) => [t.narration, t.seconds, t.module]));
    expect(project.takes[0]!.shotType).toBe("Plano general");
    expect(project.takes[0]!.camera).toBe("24mm · Dolly in lento");
    expect(changes.find((c) => c.take === 1)!.fields).toEqual(expect.arrayContaining(["shotType", "camera"]));
    expect(project.plates!.length).toBe(list.plates.length);
  });

  it("detecta tomas que faltan, plates inexistentes, más de 3 personajes y planos repetidos", () => {
    const list = realList();
    list.takes = list.takes.slice(0, 40); // faltan 23
    list.takes[3] = { ...list.takes[3]!, plate: "P99" as never };
    list.takes[4] = { ...list.takes[4]!, characters: ["Ana", "Beto", "Carla", "Dani"] };
    for (const i of [10, 11, 12]) list.takes[i] = { ...list.takes[i]!, shot_type: "Plano medio" };
    const r = checkShotList(real, list);
    const ids = r.blocking.map((b) => b.id);
    expect(ids).toEqual(expect.arrayContaining(["coverage", "plates", "characters", "same-shot"]));
  });

  it("los personajes con aclaraciones entre paréntesis cuentan una sola vez", () => {
    const list = realList();
    list.takes[11] = { ...list.takes[11]!, characters: ["Gabriela (solo manos, sostienen la tablet)", "Tomás", "Yamila", "Beatriz (de espaldas)"] };
    expect(checkShotList(real, list).results.find((x) => x.id === "characters")!.severity).toBe("error");
    list.takes[11] = { ...list.takes[11]!, characters: ["Gabriela (solo manos, sostienen la tablet)", "Tomás", "Yamila"] };
    expect(checkShotList(real, list).results.find((x) => x.id === "characters")!.severity).toBe("ok");
  });

  it("las referencias van con la plate primero y la hoja de cada personaje, sin tildes", () => {
    expect(deriveRefs("P9", ["Tomás", "Gabriela (solo manos)"])).toEqual(["Locaciones/P9.png", "Personajes/Tomas.png", "Personajes/Gabriela.png"]);
    expect(deriveRefs("—", [])).toEqual([]);
  });

  it("el pedido incluye la locución literal y las reglas", () => {
    const txt = buildShotListRequest({ project: real, clientName: "Clear Petroleum", existingPlates: [{ id: "P1", name: "Oficina" }], feedback: "Más planos detalle" });
    expect(txt).toContain("Son las tres de la mañana.");
    expect(txt).toContain("P1: Oficina");
    expect(txt).toContain("emit_shot_list");
  });

  it("el bucle corrige: la primera ronda sin cobertura vuelve al modelo y la segunda pasa", async () => {
    const good = realList();
    const bad: ShotList = { ...good, takes: good.takes.slice(0, 30) };
    const fbs: (string | null)[] = [];
    let i = 0;
    const model: ShotListModel = {
      async generate(fb) {
        fbs.push(fb);
        return { input: [bad, good][Math.min(i++, 1)], usage: { input: 10, output: 5 } };
      },
    };
    const r = await generateShotList(real, model);
    expect(r.rounds).toBe(2);
    expect(fbs[1]).toContain("no coincide con el guion");
    expect(r.list.takes).toHaveLength(63);
    expect(r.usage).toEqual({ input: 20, output: 10 });
  });
});

describe("prompts de first frames", () => {
  const withSlots = (n: number[]) => n.map((k) => ({ take: k, prompt: real.slots[String(k)]!.frame.prompt, negative: real.slots[String(k)]!.frame.negative ?? "" }));

  it("los 63 prompts reales pasan los controles sin errores ni prompts vacíos", () => {
    const all = real.takes.map((t) => t.n);
    const r = checkFrameBatch(real, all, withSlots(all));
    expect(r.errors).toBe(0);
    expect(r.blocking).toEqual([]);
  });

  it("detecta un prompt sin «No readable text», sin 16:9, sin «unchanged» y sin negativo", () => {
    const n = 3;
    expect(real.takes.find((t) => t.n === n)!.plate).not.toBe("—");
    const r = checkFrameBatch(real, [n], [{ take: n, prompt: "A medium shot of a worker standing in a room with a helmet and a long description to pass the length.", negative: "" }]);
    expect(r.results.filter((x) => x.severity !== "ok").map((x) => x.id)).toEqual(expect.arrayContaining(["fp-no-text", "fp-aspect", "fp-plate", "fp-negative"]));
  });

  it("parte en lotes y el pedido trae la ficha de cada toma", () => {
    expect(chunkTakes([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    expect(chunkTakes(real.takes.map((t) => t.n)).every((c) => c.length <= FRAME_BATCH)).toBe(true);
    const txt = buildFrameRequest({ project: real, takes: [1, 12], clientName: "Clear Petroleum" });
    expect(txt).toContain("Toma 1 ·");
    expect(txt).toContain("Locución: «Son las tres de la mañana.»");
    expect(txt).toContain("[logo:off]");
  });

  it("el bucle devuelve los fallos al modelo y termina cuando el lote cumple", async () => {
    const batch = [1, 2];
    const good = { frames: withSlots(batch) };
    const bad = { frames: batch.map((k) => ({ take: k, prompt: "x".repeat(60), negative: "n" })) };
    const fbs: (string | null)[] = [];
    let i = 0;
    const model: FrameModel = {
      async generate(fb) {
        fbs.push(fb);
        return { input: [bad, good][Math.min(i++, 1)], usage: { input: 1, output: 1 } };
      },
    };
    const r = await generateFramePrompts(real, batch, model);
    expect(r.rounds).toBe(2);
    expect(r.converged).toBe(true);
    expect(fbs[1]).toContain("No readable text");
  });

  it("los prompts se aplican como update_prompts: el frame queda obsoleto", () => {
    const action = framesToAction([{ take: 2, prompt: "New prompt text that is long enough to be valid for the model.", negative: "bad hands" }]);
    expect(action.edits[0]).toMatchObject({ take: 2, negative: "bad hands" });
    const out = applyAction(real, action);
    expect(out.project.slots["2"]!.frame.prompt).toContain("New prompt text");
    expect(out.project.slots["2"]!.frame.state).toBe("stale");
  });

  it("arma los pedidos de imagen con la plate primero y avisa lo que no se puede pedir", () => {
    const { requests } = buildImageRequests(real, [1, 2]);
    expect(requests).toHaveLength(2);
    expect(requests[0]).toMatchObject({ aspect: "16:9", size: "2K" });
    expect(requests[0]!.refs[0]).toMatch(/^Locaciones\//);
    expect(buildImageRequests(real, [999]).skipped).toEqual([{ take: 999, reason: "La toma no existe" }]);
  });
});

describe("refine", () => {
  it("falla con un error claro si el modelo nunca devuelve el formato", async () => {
    await expect(refine({ maxRounds: 2, generate: async () => ({ input: 1, usage: { input: 0, output: 0 } }), parse: () => ({ ok: false, error: "mal" }), check: () => ({ blocking: 0, feedback: "" }) })).rejects.toBeInstanceOf(RefineError);
  });
});
