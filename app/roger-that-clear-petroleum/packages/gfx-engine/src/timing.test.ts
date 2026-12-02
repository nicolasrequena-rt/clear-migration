import { describe, expect, it } from "vitest";
import { anchorTime } from "./timing";

const text = "Ante una emergencia, la gente reacciona con pánico y gritos.";
const words = [
  { text: "Ante", start: 0.1, end: 0.3 },
  { text: "una", start: 0.32, end: 0.5 },
  { text: "emergencia,", start: 0.5, end: 1.2 },
  { text: "la", start: 1.5, end: 1.6 },
  { text: "gente", start: 1.6, end: 2.0 },
  { text: "reacciona", start: 2.0, end: 2.7 },
  { text: "con", start: 2.7, end: 2.9 },
  { text: "pánico", start: 2.9, end: 3.5 },
  { text: "y", start: 3.5, end: 3.6 },
  { text: "gritos.", start: 3.6, end: 4.2 },
];

describe("anchorTime con timestamps por palabra", () => {
  const base = { text, duration: 4.4, lead: 0.3 };

  it("usa el segundo real de la palabra (más el colchón y el adelanto de 0,05 s)", () => {
    expect(anchorTime({ ...base, words }, "p[aá]nico")).toBeCloseTo(0.3 + 2.9 - 0.05, 5);
  });

  it("sin palabras o con palabras vacías usa la estimación proporcional de siempre", () => {
    const prop = anchorTime(base, "p[aá]nico");
    expect(anchorTime({ ...base, words: [] }, "p[aá]nico")).toBe(prop);
    expect(prop).not.toBeCloseTo(0.3 + 2.9 - 0.05, 2);
  });

  it("si el STT no tiene esa palabra cae a la estimación proporcional", () => {
    const sinGente = words.filter((w) => w.text !== "gente");
    // la palabra gatillo existe en el guion pero la ubica por el vecino anterior alineado: nunca da NaN
    expect(Number.isFinite(anchorTime({ ...base, words: sinGente }, "gente"))).toBe(true);
    expect(anchorTime({ ...base, words }, "inexistente")).toBe(anchorTime(base, "inexistente"));
  });
});
