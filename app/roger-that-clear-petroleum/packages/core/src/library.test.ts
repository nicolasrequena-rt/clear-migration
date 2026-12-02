import { describe, expect, it } from "vitest";
import { CLEAR_PROFILE_SEED, createPlanEvacuacionWorkspace } from "@rt/fixtures";
import { buildFrameRequest } from "./frames";
import { anchorsFor, clientLibrary } from "./library";
import { applyShotList, buildShotListRequest, type ShotList } from "./shotlist";

const seed = CLEAR_PROFILE_SEED();
const lib = clientLibrary(seed);
const real = createPlanEvacuacionWorkspace().project;

describe("biblioteca del cliente", () => {
  it("agrupa las hojas por personaje y ordena las plates por código", () => {
    expect(lib.characters).toHaveLength(13);
    expect(lib.plates.map((p) => p.id).slice(0, 4)).toEqual(["P1", "P2A", "P2B", "P3"]);
    expect(lib.voice).toEqual({ id: "YjsM1DmhZqJjoj4T2qy2", name: "RT_CLEAR_PETROLEUM_MALE", model: "eleven_v4" });
  });

  it("el manual de marca no entra en la biblioteca que viaja al modelo", () => {
    const text = JSON.stringify(lib);
    expect(text).not.toMatch(/MARCA_CLEARPETROLEUM|Manual de marca|\.pdf/i);
    expect(lib).not.toHaveProperty("manual");
  });

  it("encuentra las anclas aunque el nombre traiga tildes o aclaraciones", () => {
    const r = anchorsFor(["Yamila (figura chica)", "Tomás", "Gabriela (solo manos, en el borde)", "Sin Hoja"], lib);
    expect(r.found.map((f) => f.name)).toEqual(["Yamila", "Tomás", "Gabriela"]);
    expect(r.found[0]!.anchor).toMatch(/Yamila, 23/);
    expect(r.missing).toEqual(["Sin Hoja"]);
  });

  it("un personaje con hoja pero sin ancla no se marca como faltante", () => {
    const r = anchorsFor(["Fernanda"], lib);
    expect(r.found).toEqual([]);
    expect(r.missing).toEqual([]);
  });
});

describe("pedidos con la biblioteca", () => {
  it("el shot list recibe los personajes con hoja y las plates existentes", () => {
    const txt = buildShotListRequest({ project: real, clientName: "Clear Petroleum", existingPlates: lib.plates.map((p) => ({ id: p.id, name: p.name })), characters: lib.characters });
    expect(txt).toContain("Personajes con hoja aprobada");
    expect(txt).toContain("- Yamila · Yamila, 23");
    expect(txt).toContain("P9: Cabina de descanso, noche");
  });

  it("los prompts de frame reciben las anclas literales de los personajes de cada toma", () => {
    const n = real.takes.find((t) => t.characters.some((c) => /^Yamila/.test(c)))!.n;
    const txt = buildFrameRequest({ project: real, takes: [n], clientName: "Clear Petroleum", library: lib });
    expect(txt).toContain("Anclas literales (copialas tal cual):");
    expect(txt).toMatch(/- Yamila: «Yamila, 23/);
  });

  it("sin biblioteca el pedido sigue siendo el de antes", () => {
    expect(buildFrameRequest({ project: real, takes: [1], clientName: "Clear Petroleum" })).not.toContain("Anclas literales");
  });
});

describe("aplicar el shot list con la biblioteca", () => {
  const list: ShotList = {
    takes: real.takes.map((t) => ({ take: t.n, shot_type: t.shotType, camera: t.camera, plate: t.plate as never, characters: t.characters, on_screen_text: [], continuity: [] })),
    plates: [
      { id: "P9", name: "Cuarto de descanso", action: "nueva", prompt: "prompt del modelo" },
      { id: "P50", name: "Plate nueva", action: "nueva", prompt: "otra" },
    ],
  };

  it("una plate que ya está en la biblioteca se reutiliza con su nombre, su imagen y su prompt", () => {
    const { project } = applyShotList({ ...real, plates: [] }, list, lib);
    const p9 = project.plates!.find((p) => p.id === "P9")!;
    expect(p9.name).toBe("Cabina de descanso, noche");
    expect(p9.action).toBe("reutilizar");
    expect(p9.assetId).toBe(lib.plates.find((p) => p.id === "P9")!.assetId);
    const p50 = project.plates!.find((p) => p.id === "P50")!;
    expect(p50).toMatchObject({ action: "nueva", name: "Plate nueva" });
    expect(p50.assetId).toBeUndefined();
  });

  it("sin biblioteca se comporta como antes", () => {
    const { project } = applyShotList({ ...real, plates: [] }, list);
    expect(project.plates!.find((p) => p.id === "P9")).toMatchObject({ name: "Cuarto de descanso", action: "nueva" });
  });
});
