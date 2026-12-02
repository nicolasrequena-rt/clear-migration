import { describe, expect, it } from "vitest";
import { Project } from "@rt/schema";
import { createPlanEvacuacionWorkspace } from "@rt/fixtures";
import { buildSystemPrompt, promptBody, promptIdsForGate } from "@rt/prompts";
import { ASSISTANT_TOOLS, AssistantError, applyAction, describeAction, emptyProjectData, parseToolCall, projectIndex, readTakes, toolsForGate } from "./assistant";

const p = createPlanEvacuacionWorkspace().project;

describe("herramientas del asistente", () => {
  it("cada puerta ve solo sus herramientas, y la única de lectura es get_takes", () => {
    expect(toolsForGate("G2").map((t) => t.name)).toEqual(expect.arrayContaining(["get_takes", "update_prompts", "replace_in_prompts", "regenerate"]));
    expect(toolsForGate("G1").map((t) => t.name)).toEqual(expect.arrayContaining(["update_narration", "set_script"]));
    expect(toolsForGate("G4").map((t) => t.name)).toContain("update_voice");
    expect(toolsForGate("G6").map((t) => t.name)).toContain("update_gfx");
    expect(toolsForGate("G2").map((t) => t.name)).not.toContain("update_narration");
    expect(ASSISTANT_TOOLS.filter((t) => t.mode === "read").map((t) => t.name)).toEqual(["get_takes"]);
  });

  it("valida la entrada del modelo y devuelve errores que se pueden corregir", () => {
    expect(() => parseToolCall("update_prompts", { kind: "frame", edits: [] })).toThrow(AssistantError);
    expect(() => parseToolCall("nada", {})).toThrow(/desconocida/);
    expect(parseToolCall("regenerate", { kind: "frame", takes: [1, 2] })).toEqual({ type: "regenerate", kind: "frame", takes: [1, 2] });
    expect(parseToolCall("replace_in_prompts", { kind: "frame", find: "a", replace: "b" })).toMatchObject({ field: "prompt" });
  });
});

describe("lectura", () => {
  it("el índice lista las 63 tomas y el detalle devuelve el prompt completo", () => {
    expect(projectIndex(p).split("\n")).toHaveLength(63);
    const r = JSON.parse(readTakes(p, { takes: [18] }));
    expect(r.tomas).toHaveLength(1);
    expect(r.tomas[0].frame.prompt.length).toBeGreaterThan(300);
    expect(r.tomas[0].voice.durationSec).toBeCloseTo(9.28, 2);
  });

  it("busca por texto y limita a 12 tomas por llamada", () => {
    const r = JSON.parse(readTakes(p, { query: "the" }));
    expect(r.devueltas).toBeLessThanOrEqual(12);
    expect(r.total_coincidencias).toBeGreaterThan(12);
    expect(JSON.parse(readTakes(p, { query: "decreto" })).tomas.some((t: { n: number }) => t.n === 18)).toBe(true);
  });
});

describe("aplicar propuestas", () => {
  it("replace_in_prompts cambia todos los prompts que lo contienen y los deja obsoletos", () => {
    const find = "Use the attached references";
    const expected = p.takes.filter((t) => p.slots[String(t.n)]!.frame.prompt.includes(find)).map((t) => t.n);
    expect(expected.length).toBeGreaterThan(20);
    const a = parseToolCall("replace_in_prompts", { kind: "frame", find, replace: "Use the attached reference sheets" });
    expect(describeAction(a, p).takes).toEqual(expected);
    const r = applyAction(p, a);
    expect(r.changed).toEqual(expected);
    for (const n of expected) {
      const s = r.project.slots[String(n)]!.frame;
      expect(s.prompt).toContain("Use the attached reference sheets");
      expect(s.prompt).not.toContain(find);
      expect(s.state).toBe("stale");
    }
    expect(r.project.slots["18"]!.clip.state).toBe("ok");
    expect(p.slots["18"]!.frame.state).toBe("ok"); // no muta el original
  });

  it("si no encuentra el texto lo dice (el modelo lo recibe y se corrige)", () => {
    expect(() => applyAction(p, parseToolCall("replace_in_prompts", { kind: "clip", find: "zzz-no-existe", replace: "x" }))).toThrow(/No encontré/);
  });

  it("update_prompts, update_narration y update_voice marcan lo derivado como obsoleto", () => {
    const a = applyAction(p, parseToolCall("update_prompts", { kind: "clip", edits: [{ take: 5, prompt: "New clip prompt" }, { take: 6, prompt: "Other" }] }));
    expect(a.project.slots["5"]!.clip).toMatchObject({ prompt: "New clip prompt", state: "stale" });
    const b = applyAction(p, parseToolCall("update_narration", { edits: [{ take: 18, text: "La ley manda." }] }));
    expect(b.project.takes.find((t) => t.n === 18)!.narration).toBe("La ley manda.");
    expect(b.project.slots["18"]).toMatchObject({ frame: { state: "stale" }, clip: { state: "stale" }, vo: { state: "stale", text: "La ley manda." } });
    expect(() => applyAction(p, parseToolCall("update_narration", { edits: [{ take: 999, text: "x" }] }))).toThrow(/no existe/);
    const c = applyAction(p, parseToolCall("update_voice", { edits: [{ take: 3, text: "Hola [pausa 200ms] mundo" }] }));
    expect(c.project.slots["3"]!.vo.text).toBe("Hola [pausa 200ms] mundo");
  });

  it("update_gfx mezcla solo los campos que cambian y deja la gráfica desactualizada", () => {
    const g = p.gfx.find((x) => x.takeId === 18 && x.template === "badges")!;
    const r = applyAction(p, parseToolCall("update_gfx", { id: g.id, props: { kicker: "Marco normativo" } }));
    const n = r.project.gfx.find((x) => x.id === g.id)!;
    expect(n.props).toMatchObject({ kicker: "Marco normativo" });
    expect((n.props as { cards: unknown[] }).cards).toEqual((g.props as { cards: unknown[] }).cards);
    expect(n.render.state).toBe("stale");
    expect(() => applyAction(p, parseToolCall("update_gfx", { id: "nope", props: {} }))).toThrow(/No existe/);
  });

  it("regenerate no cambia el proyecto: lo resuelve el modal de costo", () => {
    const a = parseToolCall("regenerate", { kind: "frame", takes: [1, 2, 3] });
    expect(applyAction(p, a).project).toBe(p);
    expect(describeAction(a, p).title).toContain("3 first frames");
  });
});

describe("proyecto nuevo", () => {
  const empty = emptyProjectData({ id: "prj_x", slug: "x", clientId: "c", title: "Nuevo", code: "X", sourceName: "a.pdf", budgetCredits: 50000, maxDurationSec: 300, mediaRoot: "/m" });

  it("es un proyecto válido, sin tomas, con G1 en revisión y G7 bloqueada", () => {
    expect(() => Project.parse(empty)).not.toThrow();
    expect(empty.takes).toHaveLength(0);
    expect(empty.gates.map((g) => g.status)).toEqual(["en_revision", "pendiente", "pendiente", "pendiente", "pendiente", "pendiente", "bloqueada"]);
  });

  it("set_script crea las tomas, los slots vacíos y el timeline", () => {
    const script = [
      { title: "Apertura", narration: "Son las tres.", seconds: 4, module: "Intro" },
      { title: "Ronda", narration: "Empieza el turno.", seconds: 5, module: "Intro" },
      { title: "Cierre", narration: "Volvé a casa.", seconds: 4, module: "Cierre" },
    ];
    const q = applyAction(empty, parseToolCall("set_script", { takes: script })).project;
    expect(() => Project.parse(q)).not.toThrow();
    expect(q.takes.map((t) => t.shotId)).toEqual(["SC01-01", "SC01-02", "SC02-03"]);
    expect(q.slots["2"]!.frame.state).toBe("idle");
    expect(q.timeline.durationFrames).toBe(13 * 24);
    expect(q.settings.declaredSeconds).toBe(13);
  });
});

describe("prompts por paso", () => {
  it("cada puerta recibe las reglas generales y los skills de su paso", () => {
    expect(promptIdsForGate("G2")).toEqual(["asistente-base", "clear-03-shot-list-a-location-plates", "clear-04-shot-list-a-first-frames"]);
    expect(promptIdsForGate("G4")).toContain("clear-06-guion-a-vo-elevenlabs");
  });

  it("un override pisa el skill original solo en el system prompt", () => {
    const sys = buildSystemPrompt({ gate: "G3", gateName: "Clips", clientName: "Clear", projectTitle: "Plan", index: "T1 …", overrides: { "clear-05-frames-a-seedance": "REGLA PROPIA: clips de 5 s." } });
    expect(sys).toContain("REGLA PROPIA: clips de 5 s.");
    expect(sys).not.toContain(promptBody("clear-05-frames-a-seedance").slice(0, 200));
    expect(sys).toContain("<indice_de_tomas>");
    expect(sys).toContain("Proyecto: Plan");
  });
});
