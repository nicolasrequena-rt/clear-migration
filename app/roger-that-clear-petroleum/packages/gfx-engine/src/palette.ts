import type { BrandKit } from "@rt/schema";

type RGB = [number, number, number];

export function hexToRgb(hex: string): RGB {
  const h = hex.replace("#", "");
  const f = h.length === 3 ? [...h].map((c) => c + c).join("") : h;
  const n = parseInt(f, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex([r, g, b]: RGB): string {
  return `#${[r, g, b].map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join("")}`;
}

const mix = (a: string, b: string, p: number): string => {
  const x = hexToRgb(a);
  const y = hexToRgb(b);
  return rgbToHex([0, 1, 2].map((i) => x[i]! + (y[i]! - x[i]!) * p) as RGB);
};

export const PALETTE_KEYS = [
  "teal2", "teal3", "tealL", "tealDeep", "tealDark", "meterLow1", "meterLow2", "meterMid1", "cmpOk1",
  "redHi", "redLo", "redSoft", "cmpBad1", "cmpBad2", "meterHi",
  "shadow", "shadowText", "scrimA", "scrimB", "pillFut", "redShadow", "redShadow2", "stageBg",
] as const;
export type PaletteKey = (typeof PALETTE_KEYS)[number];
export type Palette = Record<PaletteKey | "red" | "teal", string>;

/**
 * Paleta completa del motor: los colores del kit (`primary` → rojo de acento, `secondary` → color profundo)
 * y sus variantes. Lo que el kit no fija se deriva mezclando con blanco o negro.
 */
export function resolvePalette(kit: BrandKit): Palette {
  const red = kit.colors.primary;
  const teal = kit.colors.secondary;
  const d: Record<PaletteKey, string> = {
    teal2: mix(teal, "#ffffff", 0.1),
    teal3: mix(teal, "#ffffff", 0.3),
    tealL: mix(teal, "#ffffff", 0.6),
    tealDeep: mix(teal, "#000000", 0.35),
    tealDark: mix(teal, "#000000", 0.15),
    meterLow1: mix(teal, "#ffffff", 0.75),
    meterLow2: mix(teal, "#ffffff", 0.55),
    meterMid1: mix(teal, "#ffffff", 0.18),
    cmpOk1: mix(teal, "#ffffff", 0.08),
    redHi: mix(red, "#ffffff", 0.08),
    redLo: mix(red, "#000000", 0.15),
    redSoft: mix(red, "#ffffff", 0.45),
    cmpBad1: mix(red, "#ffffff", 0.06),
    cmpBad2: mix(red, "#000000", 0.1),
    meterHi: mix(red, "#ffffff", 0.12),
    shadow: mix(teal, "#000000", 0.7),
    shadowText: mix(teal, "#000000", 0.65),
    scrimA: mix(teal, "#000000", 0.55),
    scrimB: mix(teal, "#000000", 0.6),
    pillFut: mix(teal, "#000000", 0.55),
    redShadow: mix(red, "#000000", 0.7),
    redShadow2: mix(red, "#000000", 0.78),
    stageBg: mix(teal, "#000000", 0.8),
  };
  return { red, teal, ...d, ...(kit.colors.palette as Partial<Record<PaletteKey, string>> | undefined) };
}
