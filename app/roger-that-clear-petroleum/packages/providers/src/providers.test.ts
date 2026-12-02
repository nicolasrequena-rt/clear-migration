import { describe, expect, it } from "vitest";
import { estimateBatch, fmtCredits, fmtEta, idempotencyKey, FakeProvider, RATES } from "./index";

describe("catálogo de costos (spec §8.1)", () => {
  it("usa los costos medidos del proyecto", () => {
    expect(RATES["image.nano-banana-2-1"].credits).toBe(65);
    expect(RATES["video.kling-40"].credits).toBe(1520);
    expect(RATES["video.seedance-25"].credits).toBe(3520);
  });

  it("63 first frames = 4.095 créditos y 63 clips Kling = 95.760 (spec §7.4 y §7.5)", () => {
    const frames = estimateBatch([{ rate: "image.nano-banana-2-1", takeCodes: [], qty: 63 }], 80000);
    expect(frames.total).toBe(4095);
    const clips = estimateBatch([{ rate: "video.kling-40", takeCodes: [], qty: 63 }], 200000);
    expect(clips.total).toBe(95760);
  });

  it("calcula el presupuesto antes y después y avisa si no alcanza", () => {
    const e = estimateBatch([{ rate: "video.kling-40", takeCodes: ["SC03-18"], qty: 1 }], 52300);
    expect(e.budgetBefore).toBe(52300);
    expect(e.budgetAfter).toBe(50780);
    expect(e.withinBudget).toBe(true);
    expect(estimateBatch([{ rate: "video.kling-40", takeCodes: [], qty: 40 }], 52300).withinBudget).toBe(false);
  });

  it("marca como estimados los ítems [A CONFIRMAR]", () => {
    expect(estimateBatch([{ rate: "tts.elevenlabs-v4", takeCodes: [], qty: 1 }], 1000).hasEstimated).toBe(true);
    expect(estimateBatch([{ rate: "image.nano-banana-2-1", takeCodes: [], qty: 1 }], 1000).hasEstimated).toBe(false);
  });

  it("ignora líneas vacías", () => {
    expect(estimateBatch([{ rate: "video.kling-40", takeCodes: [], qty: 0 }], 10).lines).toHaveLength(0);
  });

  it("formatea créditos y tiempos como en el diseño", () => {
    expect(fmtCredits(52300)).toBe("52.300");
    expect(fmtCredits(1520)).toBe("1.520");
    expect(fmtCredits(60)).toBe("60");
    expect(fmtEta(120)).toBe("2 min");
    expect(fmtEta(12)).toBe("12 s");
  });
});

describe("idempotencia (spec §4.4)", () => {
  it("la misma entrada da la misma clave, sin importar el orden de las propiedades", () => {
    const a = idempotencyKey("p1", 18, "frame", { prompt: "x", refs: ["P5", "FO1"] });
    const b = idempotencyKey("p1", 18, "frame", { refs: ["P5", "FO1"], prompt: "x" });
    expect(a).toBe(b);
    expect(idempotencyKey("p1", 18, "frame", { prompt: "y", refs: ["P5", "FO1"] })).not.toBe(a);
    expect(idempotencyKey("p1", 19, "frame", { prompt: "x", refs: ["P5", "FO1"] })).not.toBe(a);
  });

  it("reenviar el mismo pedido no crea otra tarea (no se paga dos veces)", async () => {
    const p = new FakeProvider();
    const input = { projectId: "p1", takeId: 18, rate: "video.kling-40" as const };
    const k = idempotencyKey("p1", 18, "clip", input);
    const first = await p.submit(input, k);
    const again = await p.submit(input, k);
    expect(again.providerTaskId).toBe(first.providerTaskId);
  });
});

describe("FakeProvider", () => {
  it("avanza el progreso por consulta y termina con un asset de ejemplo", async () => {
    const p = new FakeProvider("fake", 4);
    const { providerTaskId } = await p.submit({ projectId: "p1", takeId: 1, rate: "image.nano-banana-2-1" }, "k1");
    const seen: number[] = [];
    let s = await p.poll(providerTaskId);
    while (s.state === "running") {
      seen.push(s.progress);
      s = await p.poll(providerTaskId);
    }
    expect(seen).toEqual([25, 50, 75]);
    expect(s.state).toBe("done");
    if (s.state === "done") expect(s.output.url).toBe("fake://image.nano-banana-2-1/1");
  });

  it("puede simular un fallo", async () => {
    const p = new FakeProvider("fake", 4, (i) => i.takeId === 7);
    const { providerTaskId } = await p.submit({ projectId: "p1", takeId: 7, rate: "video.kling-40" }, "k7");
    await p.poll(providerTaskId);
    const s = await p.poll(providerTaskId);
    expect(s.state).toBe("failed");
  });
});
