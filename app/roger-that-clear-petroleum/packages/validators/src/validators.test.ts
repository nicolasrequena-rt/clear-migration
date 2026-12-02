import { describe, expect, it } from "vitest";
import type { ProjectSettings, Take } from "@rt/schema";
import {
  checkNoEmergencyNumbers,
  checkSameShotInRow,
  checkShotDistribution,
  checkShotSeconds,
  checkSourceFacts,
  checkTerminology,
  checkTotalDuration,
  checkVoEstimate,
  checkWordsPerSecond,
  classifyShot,
  countByTake,
  estimateVoSeconds,
  literalVO,
  maxSimultaneous,
  reviewVoice,
  stripTags,
  validateScript,
  wordCount,
  wordDiff,
} from "./index";

const settings: ProjectSettings = {
  fps: 24,
  size: { w: 1920, h: 1080 },
  maxDurationSec: 600,
  targetDurationSec: { min: 480, max: 600 },
  declaredSeconds: 30,
  minShotSeconds: 3,
  maxShotSeconds: 10,
  maxWords: 18,
  maxWps: 2.8,
  minWps: 1.2,
  maxSameShotInRow: 2,
};

const take = (n: number, over: Partial<Take> = {}): Take => ({
  n,
  shotId: `SC01-${String(n).padStart(2, "0")}`,
  module: "M1",
  title: `Toma ${n}`,
  seconds: 6,
  shotType: "General 24mm",
  camera: "Estática",
  narration: "Cada turno empieza con el mismo chequeo de seguridad.",
  plate: "P1",
  characters: [],
  onScreenText: [],
  refs: [],
  continuity: [],
  review: "ok",
  note: null,
  editingBy: null,
  ...over,
});

describe("texto", () => {
  it("cuenta palabras ignorando tags y pausas", () => {
    expect(wordCount("Hola [pausa 300ms] mundo [serio] cruel")).toBe(3);
    expect(stripTags("a [x] b")).toBe("a b");
  });

  it("la locución sin tags tiene que ser literal al guion", () => {
    expect(literalVO("Sin permiso firmado, no se toca.", "Sin [pausa 200ms] permiso firmado, no se toca.")).toBe(true);
    expect(literalVO("Sin permiso firmado, no se toca.", "Sin permiso firmado no se toca nada.")).toBe(false);
  });

  it("wordDiff marca la palabra de la transcripción que no está en el guion", () => {
    const d = wordDiff("El plan cubre 11 contingencias.", "El plan cubre diez contingencias.");
    expect(d.extra).toEqual([3]);
    expect(d.missing).toEqual(["11"]);
    expect(wordDiff("a b c", "a b c")).toEqual({ extra: [], missing: [] });
  });
});

describe("validadores de G1", () => {
  it("suma de segundos contra el rango objetivo y el tope duro", () => {
    const ten = Array.from({ length: 10 }, (_, i) => take(i + 1, { seconds: 10 })); // 100 s
    expect(checkTotalDuration(ten, settings).severity).toBe("warn"); // < 8 min
    const ok = Array.from({ length: 64 }, (_, i) => take(i + 1, { seconds: 8 })); // 512 s
    expect(checkTotalDuration(ok, settings).severity).toBe("ok");
    const long = Array.from({ length: 64 }, (_, i) => take(i + 1, { seconds: 10 })); // 640 s
    expect(checkTotalDuration(long, settings).severity).toBe("error");
  });

  it("segundos por toma", () => {
    const r = checkShotSeconds([take(1, { seconds: 2 }), take(2), take(3, { seconds: 11 })], settings);
    expect(r.severity).toBe("warn");
    expect(r.takeIds).toEqual([1, 3]);
  });

  it("palabras por segundo", () => {
    const r = checkWordsPerSecond([take(1, { narration: "una dos", seconds: 6 })], settings);
    expect(r.takeIds).toEqual([1]);
    expect(checkWordsPerSecond([take(1)], settings).severity).toBe("ok");
  });

  it("no más de 2 planos iguales seguidos", () => {
    const t = [take(1), take(2), take(3), take(4, { shotType: "Primer plano 85mm" })];
    const r = checkSameShotInRow(t, settings);
    expect(r.takeIds).toEqual([3]);
  });

  it("clasifica planos y valida la distribución 15/35/30/20", () => {
    expect(classifyShot("Primer plano 85mm")).toBe("primer");
    expect(classifyShot("Seguimiento 35mm")).toBe("medio");
    expect(classifyShot("Inserto gráfico")).toBe("inserto");
    const types = [
      ...Array(15).fill("General 24mm"),
      ...Array(35).fill("Plano medio 50mm"),
      ...Array(30).fill("Primer plano 85mm"),
      ...Array(20).fill("Detalle 100mm"),
    ];
    expect(checkShotDistribution(types.map((s, i) => take(i + 1, { shotType: s }))).severity).toBe("ok");
    expect(checkShotDistribution(Array.from({ length: 100 }, (_, i) => take(i + 1))).severity).toBe("warn");
  });

  it("detecta números de emergencia y «ITS»", () => {
    const e = checkNoEmergencyNumbers([take(1, { narration: "Llamá al 107 de inmediato." }), take(2)]);
    expect(e.severity).toBe("error");
    expect(e.takeIds).toEqual([1]);
    expect(checkNoEmergencyNumbers([take(1, { narration: "Son 100 metros hasta la salida." })]).severity).toBe("ok");
    expect(checkTerminology([take(1, { narration: "Una ITS es grave." })]).severity).toBe("error");
    expect(checkTerminology([take(1, { narration: "Una ETS es grave." })]).severity).toBe("ok");
  });

  it("cruza datos contra el PDF de origen", () => {
    const facts = [{ id: "f1", takeN: 5, label: "Contingencias", mustMatch: "\\b(11|once)\\b", expected: "11", page: 14 }];
    const bad = checkSourceFacts([take(5, { narration: "El plan cubre 10 contingencias." })], facts);
    expect(bad).toHaveLength(1);
    expect(bad[0].severity).toBe("error");
    expect(checkSourceFacts([take(5, { narration: "El plan cubre 11 contingencias." })], facts)).toHaveLength(0);
  });

  it("estima la voz y avisa cuando no entra", () => {
    const t = take(1, { narration: "Sin permiso firmado, no se toca ninguna válvula.", seconds: 4 });
    expect(estimateVoSeconds(t.narration)).toBeCloseTo(4.44, 1);
    const r = checkVoEstimate([t]);
    expect(r.severity).toBe("warn");
    expect(r.meta).toBe("SC01-01 · +0,4 S");
  });

  it("cuenta por toma: ok / avisos / errores", () => {
    const takes = [take(1), take(2, { seconds: 2 }), take(3, { narration: "Llamá al 911 ya." })];
    const results = validateScript(takes, settings);
    const c = countByTake(results, takes.length);
    // Tomas: la 1 está limpia (ok), la 2 tiene aviso, la 3 error. A eso se suman las alertas globales
    // (duración total y distribución de planos = avisos; suma ≠ declarada = error), que no pertenecen a ninguna toma.
    expect(c).toEqual({ ok: 1, warn: 3, error: 2 });
    // errores primero
    expect(results[0].severity).toBe("error");
  });
});

describe("G4 · voz", () => {
  const vo = (durationSec: number, transcript: string) => ({
    state: "ok" as const,
    version: 1,
    progress: 100,
    prompt: "",
    model: "eleven_v4",
    history: [],
    durationSec,
    transcript,
    text: transcript,
    voice: "Narrador",
    speed: 0.92,
    stability: 65,
  });

  it("veredicto: ok, desfasada o difiere del guion", () => {
    const t = take(1, { narration: "Sin permiso firmado, no se toca ninguna válvula.", seconds: 4 });
    expect(reviewVoice(t, vo(3.9, t.narration)).kind).toBe("ok");
    const warn = reviewVoice(t, vo(4.4, t.narration));
    expect(warn.kind).toBe("warn");
    expect(warn.overBy).toBeCloseTo(0.4, 5);
    expect(reviewVoice(t, vo(3.9, "Sin permiso firmado, no se toca ninguna llave.")).kind).toBe("deny");
  });
});

describe("G6 · gráficas simultáneas", () => {
  it("barrido de eventos", () => {
    const s = (id: string, a: number, b: number) => ({ id, code: id, startFrame: a, endFrame: b });
    expect(maxSimultaneous([s("a", 0, 10), s("b", 10, 20)])).toBe(1);
    expect(maxSimultaneous([s("a", 0, 10), s("b", 5, 20), s("c", 6, 8)])).toBe(3);
    expect(maxSimultaneous([])).toBe(0);
  });
});
