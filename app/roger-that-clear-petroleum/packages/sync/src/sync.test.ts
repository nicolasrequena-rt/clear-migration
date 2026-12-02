import { describe, expect, it } from "vitest";
import { alignWords, energyEnvelope, normalizeSttWords, syncVoice, syncVoices, triggerTime, type Envelope } from "./index";

/** PRNG determinista (los tests no usan Math.random). */
function rng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

/** «Voz» sintética: ráfagas de ruido con envolvente irregular (como sílabas). */
function voice(seconds: number, seed: number, rate = 8000): Float32Array {
  const r = rng(seed);
  const out = new Float32Array(Math.round(seconds * rate));
  let amp = 0;
  let hold = 0;
  for (let i = 0; i < out.length; i++) {
    if (hold-- <= 0) {
      amp = r() < 0.25 ? 0 : 0.2 + r() * 0.8;
      hold = Math.round(rate * (0.05 + r() * 0.15));
    }
    out[i] = amp * (r() * 2 - 1);
  }
  return out;
}

function mix(total: number, parts: Array<{ at: number; sig: Float32Array }>, noise: number, seed: number, rate = 8000): Float32Array {
  const r = rng(seed);
  const out = new Float32Array(Math.round(total * rate));
  for (let i = 0; i < out.length; i++) out[i] = noise * (r() * 2 - 1);
  for (const p of parts) {
    const o = Math.round(p.at * rate);
    for (let i = 0; i < p.sig.length && o + i < out.length; i++) out[o + i]! += p.sig[i]!;
  }
  return out;
}

const env = (s: Float32Array): Envelope => energyEnvelope(s, 8000);

describe("sync voz ↔ edit (NCC)", () => {
  const v1 = voice(4, 1);
  const v2 = voice(5, 2);
  const v3 = voice(3.5, 3);
  const edit = env(mix(30, [{ at: 2, sig: v1 }, { at: 9.5, sig: v2 }, { at: 20.25, sig: v3 }], 0.15, 99));

  it("ubica cada voz en su sitio buscando en todo el edit (con ruido de fondo)", () => {
    const res = syncVoices(edit, [
      { take: 1, envelope: env(v1) },
      { take: 2, envelope: env(v2) },
      { take: 3, envelope: env(v3) },
    ]);
    // 24 fps: 2 s = 48, 9,5 s = 228, 20,25 s = 486 (±1 cuadro)
    expect(Math.abs(res[0]!.voiceStart - 48)).toBeLessThanOrEqual(1);
    expect(Math.abs(res[1]!.voiceStart - 228)).toBeLessThanOrEqual(1);
    expect(Math.abs(res[2]!.voiceStart - 486)).toBeLessThanOrEqual(1);
    for (const r of res) {
      expect(r.confidence).toBeGreaterThan(0.85);
      expect(r.needsReview).toBe(false);
    }
  });

  it("el fin cae a duración de voz de distancia del inicio", () => {
    const r = syncVoice(edit, { take: 2, envelope: env(v2) });
    expect(Math.abs(r.voiceEnd - r.voiceStart - 5 * 24)).toBeLessThanOrEqual(1);
  });

  it("acotar la ventana alrededor del tiempo esperado da el mismo resultado", () => {
    const wide = syncVoice(edit, { take: 2, envelope: env(v2) });
    const narrow = syncVoice(edit, { take: 2, envelope: env(v2), expectedStart: 9 }, { windowSec: 2 });
    expect(narrow.voiceStart).toBe(wide.voiceStart);
  });

  it("una voz que no está en el edit queda en revisión", () => {
    const other = voice(4, 777);
    const r = syncVoice(edit, { take: 9, envelope: env(other) });
    expect(r.confidence).toBeLessThan(0.85);
    expect(r.needsReview).toBe(true);
    expect(r.reason).toBe("baja_confianza");
  });

  it("marca fuera de orden una voz que arranca antes de que termine la anterior", () => {
    const res = syncVoices(edit, [
      { take: 1, envelope: env(v2) }, // la toma 1 cae en 9,5 s
      { take: 2, envelope: env(v1) }, // la toma 2 cae en 2 s (antes)
    ]);
    expect(res.find((r) => r.take === 2)!.reason).toBe("fuera_de_orden");
    expect(res.find((r) => r.take === 2)!.needsReview).toBe(true);
  });

  it("es determinista", () => {
    const a = syncVoice(edit, { take: 1, envelope: env(v1) });
    const b = syncVoice(edit, { take: 1, envelope: env(v1) });
    expect(a).toEqual(b);
  });

  it("un silencio total no rompe: confianza 0 y revisión", () => {
    const r = syncVoice(edit, { take: 1, envelope: env(new Float32Array(8000 * 2)) });
    expect(r.confidence).toBe(0);
    expect(r.reason).toBe("sin_senal");
  });
});

describe("palabras con tiempos", () => {
  const narration = "Ante una emergencia, la gente reacciona con pánico y gritos.";
  const raw = {
    words: [
      { text: "Ante", start: 0.1, end: 0.3, type: "word" },
      { text: " ", start: 0.3, end: 0.32, type: "spacing" },
      { text: "una", start: 0.32, end: 0.5, type: "word" },
      { text: "emergencia,", start: 0.5, end: 1.2, type: "word" },
      { text: "la", start: 1.5, end: 1.6, type: "word" },
      { text: "gente", start: 1.6, end: 2.0, type: "word" },
      { text: "reacciona", start: 2.0, end: 2.7, type: "word" },
      { text: "con", start: 2.7, end: 2.9, type: "word" },
      { text: "pánico", start: 2.9, end: 3.5, type: "word" },
      { text: "y", start: 3.5, end: 3.6, type: "word" },
      { text: "gritos.", start: 3.6, end: 4.2, type: "word" },
    ],
  };
  const words = normalizeSttWords(raw);

  it("descarta los espacios y ordena", () => {
    expect(words).toHaveLength(10);
    expect(words[0]!.text).toBe("Ante");
  });

  it("ubica la palabra gatillo con su tiempo real", () => {
    expect(triggerTime(narration, words, "p[aá]nico")).toBeCloseTo(2.9, 5);
    expect(triggerTime(narration, words, "gente")).toBeCloseTo(1.6, 5);
    expect(triggerTime(narration, words, undefined)).toBeNull();
    expect(triggerTime(narration, words, "inexistente")).toBeNull();
    expect(triggerTime(narration, words, "(")).toBeNull();
  });

  it("detecta palabras saltadas y agregadas (round-trip)", () => {
    const stt = normalizeSttWords({ words: raw.words.filter((w) => w.text !== "gente").concat([{ text: "ahora", start: 4.3, end: 4.6, type: "word" }]) });
    const al = alignWords(narration, stt);
    expect(al.missing).toEqual(["gente"]);
    expect(al.extra).toEqual(["ahora"]);
  });

  it("si el STT saltó la palabra gatillo, usa el fin de la anterior", () => {
    const stt = normalizeSttWords({ words: raw.words.filter((w) => w.text !== "gente") });
    expect(triggerTime(narration, stt, "gente")).toBeCloseTo(1.6, 5); // fin de «la»
  });

  it("ignora acentos y mayúsculas al alinear", () => {
    const al = alignWords("PÁNICO y gritos", normalizeSttWords({ words: [{ text: "panico", start: 0, end: 1 }, { text: "y", start: 1, end: 1.1 }, { text: "gritos", start: 1.1, end: 2 }] }));
    expect(al.missing).toEqual([]);
    expect(al.extra).toEqual([]);
  });
});
