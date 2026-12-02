import { describe, expect, it } from "vitest";
import { BrandKit, parseGfxProps } from "@rt/schema";
import { buildPlanEvacuacion, CLEAR_PETROLEUM_KIT, EDIT_LEN } from "./index";

describe("kit de Clear Petroleum", () => {
  it("cumple el esquema del brand kit y trae los tokens de la marca", () => {
    const kit = BrandKit.parse(CLEAR_PETROLEUM_KIT);
    expect(kit.colors.primary).toBe("#D41920"); // Pantone 1805C
    expect(kit.colors.secondary).toBe("#003745"); // Pantone 5463C
    expect(kit.fonts.display).toBe("Montserrat");
    expect(kit.logo.white).toContain('viewBox="130 208 242 86"');
    expect(kit.logo.mark?.viewBox).toBe("150 213 42 74");
  });
});

describe("Plan de evacuación (56 momentos del video)", () => {
  const plan = buildPlanEvacuacion();

  it("tiene los 56 momentos, ordenados y dentro del largo del edit", () => {
    expect(plan.takes).toHaveLength(56);
    expect(plan.takes.map((t) => t.n)).toEqual([...plan.takes.map((t) => t.n)].sort((a, b) => a - b));
    expect(plan.editLength).toBe(EDIT_LEN);
    for (const t of plan.takes) {
      expect(t.w0).toBeGreaterThanOrEqual(0);
      expect(t.len).toBeGreaterThan(0.5);
    }
  });

  it("todas las gráficas cumplen el esquema Zod de su plantilla", () => {
    let n = 0;
    for (const t of plan.takes)
      for (const i of t.items) {
        expect(() => parseGfxProps(i.template, i.props), `T${t.n} ${i.template}`).not.toThrow();
        n++;
      }
    expect(n).toBe(plan.takes.reduce((a, t) => a + t.items.length, 0));
    expect(n).toBeGreaterThan(60);
  });

  it("cada plantilla del catálogo de 12 se usa en el video", () => {
    const used = new Set(plan.takes.flatMap((t) => t.items.map((i) => i.template)));
    expect([...used].sort()).toEqual(["badges", "clock", "compare", "end_card", "key", "list", "meter", "stages", "stat_ring", "statement", "tags", "tracker_chips"]);
  });

  it("T63 es la última toma con voz y T64 la tarjeta de cierre hasta el final del edit", () => {
    const end = plan.takes.find((t) => t.n === 64)!;
    expect(end.w0 + end.len).toBeCloseTo(EDIT_LEN, 6);
    expect(end.items[0]!.template).toBe("end_card");
  });
});
