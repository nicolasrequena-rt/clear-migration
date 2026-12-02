/**
 * Tema por cliente (PDF «Especificación de UI y UX», sección «Tema por cliente»).
 * El cliente carga un solo color de acento y la app deriva cuatro tokens que pasan contraste
 * contra `--bg`. Fondos, tipografía, layout y el magenta del sistema no cambian nunca.
 */

export const BG = "#0B0B0D";
export const WHITE = "#FFFFFF";

type RGB = [number, number, number];

export function hexToRgb(hex: string): RGB {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex([r, g, b]: RGB): string {
  return `#${[r, g, b].map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join("").toUpperCase()}`;
}

/** Luminancia relativa (WCAG 2.x). */
export function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  }) as RGB;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  const [hi, lo] = la >= lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

/** Mezcla `a` con `b`: `p` = proporción de `b` (0..1). */
export function mix(a: string, b: string, p: number): string {
  const ca = hexToRgb(a);
  const cb = hexToRgb(b);
  return rgbToHex([0, 1, 2].map((i) => ca[i] + (cb[i] - ca[i]) * p) as RGB);
}

export function withAlpha(hex: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${alpha})`;
}

export interface ClientTheme {
  /** Acento del brand kit, sin tocar: relleno del botón primario, progreso y pistas de gráficas. */
  client: string;
  /** Texto con el acento: ≥ 4,5:1 sobre --bg. */
  text: string;
  /** Texto sobre el acento: blanco u oscuro, el de más contraste. */
  ink: string;
  /** Foco, selección, cabezal y borde del primario: ≥ 3:1 sobre --bg. */
  line: string;
  soft: string;
  glow: string;
  deep: string;
}

export interface DeriveOptions {
  /** Color profundo del brand kit (avatar del chip del cliente). */
  deep?: string;
  /** Opacidad de `--client-soft` (10–14 %). */
  softAlpha?: number;
}

export function deriveClientTheme(accent: string, opts: DeriveOptions = {}): ClientTheme {
  const client = accent.toUpperCase();
  // 2 · --client-text: el acento si llega a 4,5:1; si no, se mezcla con blanco de a 5 % hasta llegar.
  let text = client;
  if (contrast(client, BG) < 4.5) {
    for (let p = 0.05; p <= 1.0001; p += 0.05) {
      text = mix(client, WHITE, p);
      if (contrast(text, BG) >= 4.5) break;
    }
  }
  // 3 · --client-ink: blanco u oscuro, el que tenga más contraste contra --client.
  const ink = contrast(WHITE, client) >= contrast(BG, client) ? WHITE : BG;
  // 4 · --client-line: el acento si llega a 3:1; si no, --client-text.
  const line = contrast(client, BG) >= 3 ? client : text;
  // 5 · soft = line al 10–14 %, glow = line al 50 %.
  return {
    client,
    text,
    ink,
    line,
    soft: withAlpha(line, opts.softAlpha ?? 0.12),
    glow: withAlpha(line, 0.5),
    deep: opts.deep ?? client,
  };
}

/** Variables CSS para un contenedor (`style={themeToCssVars(theme)}`). */
export function themeToCssVars(t: ClientTheme): Record<string, string> {
  return {
    "--client": t.client,
    "--client-text": t.text,
    "--client-ink": t.ink,
    "--client-line": t.line,
    "--client-soft": t.soft,
    "--client-glow": t.glow,
    "--client-deep": t.deep,
  };
}

/** Lo que el visor de gráficas toma del brand kit del cliente (fuente, colores, nombre). */
export interface BrandPreview {
  font: string;
  a: string;
  b: string;
  ink: string;
  name: string;
}

export interface ClientPreset {
  key: ClientKey;
  label: string;
  /** Nombre en el chip del header. */
  name: string;
  /** Iniciales en el chip. */
  short: string;
  accent: string;
  deep: string;
  softAlpha: number;
  brand: BrandPreview;
}

export const CLIENT_KEYS = ["roger-that", "clear-petroleum", "cliente-a", "cliente-b"] as const;
export type ClientKey = (typeof CLIENT_KEYS)[number];

/** Los cuatro ajustes de cliente del diseño. */
export const CLIENT_PRESETS: Record<ClientKey, ClientPreset> = {
  "roger-that": {
    key: "roger-that",
    label: "Roger That",
    name: "Roger That",
    short: "RT",
    accent: "#FF12C6",
    deep: "#201E27",
    softAlpha: 0.1,
    brand: { font: "var(--ff-archivo,'Archivo'),sans-serif", a: "#FF12C6", b: "#7A2BFF", ink: "#0B0B0D", name: "Roger That" },
  },
  "clear-petroleum": {
    key: "clear-petroleum",
    label: "Clear Petroleum",
    name: "Clear Petroleum",
    short: "CP",
    accent: "#D41920",
    deep: "#003745",
    softAlpha: 0.12,
    brand: { font: "var(--ff-montserrat,'Montserrat'),sans-serif", a: "#D41920", b: "#003745", ink: "#FFFFFF", name: "CLEAR PETROLEUM" },
  },
  "cliente-a": {
    key: "cliente-a",
    label: "Cliente A · amarillo",
    name: "Cliente A",
    short: "A",
    accent: "#FFD400",
    deep: "#3A3000",
    softAlpha: 0.1,
    brand: { font: "var(--ff-archivo,'Archivo'),sans-serif", a: "#FFD400", b: "#1C1C1C", ink: "#0B0B0D", name: "CLIENTE A" },
  },
  "cliente-b": {
    key: "cliente-b",
    label: "Cliente B · marino",
    name: "Cliente B",
    short: "B",
    accent: "#0A2A6B",
    deep: "#0A2A6B",
    softAlpha: 0.14,
    brand: { font: "var(--ff-inter,'Inter'),sans-serif", a: "#0A2A6B", b: "#E8EEF9", ink: "#FFFFFF", name: "CLIENTE B" },
  },
};

export function themeForClient(key: ClientKey): ClientTheme {
  const p = CLIENT_PRESETS[key];
  return deriveClientTheme(p.accent, { deep: p.deep, softAlpha: p.softAlpha });
}
