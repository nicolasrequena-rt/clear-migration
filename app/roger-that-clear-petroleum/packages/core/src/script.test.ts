import { describe, expect, it } from "vitest";
import { createPlanEvacuacionWorkspace } from "@rt/fixtures";
import { buildScriptRequest, checkDraft, diffScripts, diffWords, draftFeedback, generateScript, ScriptGenerationError, EMIT_SCRIPT_TOOL, type ScriptModel } from "./script";
import { emptyProjectData, type ScriptDraft } from "./assistant";

const real = createPlanEvacuacionWorkspace().project;
/** El guion real del Plan de evacuación (63 tomas) como borrador. */
const realDraft: ScriptDraft["takes"] = real.takes.map((t) => ({ title: t.title, narration: t.narration, seconds: t.seconds, shot_type: t.shotType, module: t.module }));

const empty = () => emptyProjectData({ id: "prj_x", slug: "x", clientId: "c", title: "Trabajo en altura", code: "TA", sourceName: "a.pdf", budgetCredits: 50000, maxDurationSec: 120, mediaRoot: "/m" });

/** Un guion corto y correcto para un proyecto de 2 minutos. */
const good = (n = 24): ScriptDraft["takes"] =>
  Array.from({ length: n }, (_, i) => ({
    title: `Escena ${i + 1}`,
    narration: "Revisá el arnés antes de subir, siempre.",
    seconds: 4,
    shot_type: ["Plano general", "Plano medio", "Primer plano", "Plano detalle"][i % 4]!,
    module: i < 12 ? "Antes de subir" : "Durante el trabajo",
  }));

describe("validación del borrador", () => {
  it("el guion real de 63 tomas / 4:33 no tiene errores (solo avisos de ritmo en tomas puntuales)", () => {
    const r = checkDraft(real, realDraft);
    expect(r.takes).toHaveLength(63);
    expect(r.errors).toBe(0);
    expect(r.blocking.map((x) => x.id).sort()).toEqual(["max-words", "wps"]);
    expect(Math.round(r.totalSeconds)).toBeGreaterThan(250);
  });

  it("detecta el tope duro, las palabras de más y los números de emergencia", () => {
    const p = empty();
    const bad: ScriptDraft["takes"] = [
      ...good(40), // 160 s > 120 s
      { title: "Largo", narration: Array.from({ length: 30 }, () => "palabra").join(" "), seconds: 4, shot_type: "Plano medio", module: "X" },
      { title: "Llamá", narration: "Ante un accidente, llamá al 911 ya mismo.", seconds: 4, shot_type: "Primer plano", module: "X" },
    ];
    const r = checkDraft(p, bad);
    const ids = r.blocking.map((x) => x.id);
    expect(ids).toEqual(expect.arrayContaining(["total-duration", "max-words", "emergency-numbers"]));
    expect(draftFeedback(r, p)).toContain("tope duro");
  });
});

describe("pedido al modelo", () => {
  it("incluye los topes, el cast y el feedback, y pide usar la herramienta", () => {
    const txt = buildScriptRequest({ project: empty(), clientName: "Clear Petroleum", hasPdf: true, cast: "Yamila y Gabriela", feedback: "Acortá la intro" });
    expect(txt).toContain("Clear Petroleum");
    expect(txt).toContain("02:00");
    expect(txt).toContain("Yamila y Gabriela");
    expect(txt).toContain("Acortá la intro");
    expect(txt).toContain("emit_script");
    expect(EMIT_SCRIPT_TOOL.input_schema.required).toEqual(["takes"]);
  });
});

describe("bucle de generación", () => {
  const model = (outputs: unknown[]): ScriptModel & { feedbacks: (string | null)[] } => {
    const feedbacks: (string | null)[] = [];
    let i = 0;
    return {
      feedbacks,
      async generate(fb) {
        feedbacks.push(fb);
        return { input: outputs[Math.min(i++, outputs.length - 1)], usage: { input: 1000, output: 500 } };
      },
    };
  };

  it("si sale bien a la primera, termina en una ronda", async () => {
    const m = model([{ takes: good() }]);
    const r = await generateScript(empty(), m);
    expect(r.rounds).toBe(1);
    expect(r.converged).toBe(true);
    expect(m.feedbacks).toEqual([null]);
  });

  it("devuelve los errores al modelo y usa la versión corregida", async () => {
    const tooLong = good(40);
    const m = model([{ takes: tooLong }, { takes: good(24) }]);
    const r = await generateScript(empty(), m);
    expect(r.rounds).toBe(2);
    expect(r.converged).toBe(true);
    expect(r.draft).toHaveLength(24);
    expect(m.feedbacks[1]).toContain("tope duro");
    expect(r.usage).toEqual({ input: 2000, output: 1000 });
  });

  it("una salida con formato inválido se corrige en la ronda siguiente", async () => {
    const m = model([{ takes: [{ title: "", narration: "x" }] }, { takes: good() }]);
    const r = await generateScript(empty(), m);
    expect(r.rounds).toBe(2);
    expect(m.feedbacks[1]).toContain("formato");
  });

  it("si no converge devuelve la mejor versión y lo avisa", async () => {
    const worse = [...good(60), { title: "Larga", narration: Array.from({ length: 30 }, () => "palabra").join(" "), seconds: 4, shot_type: "Plano medio", module: "X" }]; // muy larga y con una locución de más
    const better = good(34); // algo larga
    const m = model([{ takes: worse }, { takes: better }, { takes: worse }]);
    const r = await generateScript(empty(), m, 3);
    expect(r.converged).toBe(false);
    expect(r.rounds).toBe(3);
    expect(r.draft).toHaveLength(34);
  });

  it("si nunca devuelve algo válido, falla con un error claro", async () => {
    await expect(generateScript(empty(), model([{ nada: true }]), 2)).rejects.toBeInstanceOf(ScriptGenerationError);
  });
});

describe("diff literal", () => {
  it("marca palabras quitadas y agregadas", () => {
    const d = diffWords("Son las tres de la mañana.", "Son las tres de la madrugada.");
    expect(d.map((o) => o.op)).toEqual(["eq", "del", "add"]);
    expect(d[1]!.text).toBe("mañana.");
    expect(d[2]!.text).toBe("madrugada.");
  });

  it("compara el guion actual con el nuevo toma por toma", () => {
    const cur = [
      { narration: "Hola mundo.", seconds: 4 },
      { narration: "Segunda toma.", seconds: 4 },
      { narration: "Sobra.", seconds: 3 },
    ];
    const next: ScriptDraft["takes"] = [
      { title: "a", narration: "Hola mundo.", seconds: 4, shot_type: "Plano medio", module: "M" },
      { title: "b", narration: "Segunda toma nueva.", seconds: 5, shot_type: "Plano medio", module: "M" },
      { title: "c", narration: "Una más.", seconds: 4, shot_type: "Plano medio", module: "M" },
      { title: "d", narration: "Y otra.", seconds: 4, shot_type: "Plano medio", module: "M" },
    ];
    const d = diffScripts(cur, next);
    expect(d.rows.map((r) => r.kind)).toEqual(["igual", "cambiada", "cambiada", "nueva"]);
    expect(d.changed).toBe(2);
    expect(d.added).toBe(1);
    expect(d.deltaSeconds).toBe(17 - 11);
    expect(diffScripts(next, next.slice(0, 3)).removed).toBe(1);
  });
});
