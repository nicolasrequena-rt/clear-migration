import { describe, expect, it } from "vitest";
import { contrast, deriveClientTheme, mix, themeForClient, BG } from "./theme";

const round2 = (n: number) => Math.round(n * 100) / 100;

describe("contraste", () => {
  it("coincide con las cifras medidas del PDF contra --bg #0B0B0D", () => {
    expect(round2(contrast("#FF12C6", BG))).toBe(5.76); // acento Roger That
    expect(round2(contrast("#D41920", BG))).toBe(3.71); // Clear Petroleum
    expect(round2(contrast("#FFD400", BG))).toBe(13.74); // Cliente A
    expect(round2(contrast("#0A2A6B", BG))).toBe(1.46); // Cliente B
    expect(contrast("#F4F2F5", BG)).toBeCloseTo(17.7, 1); // --ink (el PDF redondea a 1 decimal)
  });
});

describe("deriveClientTheme (regla de derivación del PDF)", () => {
  it("Roger That: el acento ya pasa 4,5:1, el texto es oscuro sobre el relleno", () => {
    const t = themeForClient("roger-that");
    expect(t.client).toBe("#FF12C6");
    expect(t.text).toBe("#FF12C6");
    expect(t.ink).toBe("#0B0B0D");
    expect(t.line).toBe("#FF12C6");
  });

  it("Clear Petroleum: aclara el texto a #DD474D y mantiene la línea en #D41920", () => {
    const t = themeForClient("clear-petroleum");
    expect(t.text).toBe("#DD474D");
    expect(round2(contrast(t.text, BG))).toBe(4.76);
    expect(t.ink).toBe("#FFFFFF");
    expect(t.line).toBe("#D41920");
    expect(t.soft).toBe("rgba(212,25,32,0.12)");
    expect(t.glow).toBe("rgba(212,25,32,0.5)");
    expect(t.deep).toBe("#003745");
  });

  it("Cliente A · amarillo: no cambia nada y la tinta es oscura", () => {
    const t = themeForClient("cliente-a");
    expect(t.text).toBe("#FFD400");
    expect(t.ink).toBe("#0B0B0D");
    expect(t.line).toBe("#FFD400");
  });

  it("Cliente B · marino: aclara texto y línea a #6C7FA6", () => {
    const t = themeForClient("cliente-b");
    expect(t.client).toBe("#0A2A6B");
    expect(t.text).toBe("#6C7FA6");
    expect(round2(contrast(t.text, BG))).toBe(4.89);
    expect(t.line).toBe("#6C7FA6");
    expect(t.ink).toBe("#FFFFFF");
  });

  it("cualquier acento termina con texto ≥ 4,5:1 y línea ≥ 3:1", () => {
    for (const hex of ["#000000", "#111111", "#1F3A93", "#7A2BFF", "#00A859", "#FF6B70", "#B01BFF", "#222222"]) {
      const t = deriveClientTheme(hex);
      expect(contrast(t.text, BG)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(t.line, BG)).toBeGreaterThanOrEqual(3);
    }
  });

  it("mix a 0 devuelve el color de origen", () => {
    expect(mix("#D41920", "#FFFFFF", 0)).toBe("#D41920");
    expect(mix("#000000", "#FFFFFF", 1)).toBe("#FFFFFF");
  });
});
