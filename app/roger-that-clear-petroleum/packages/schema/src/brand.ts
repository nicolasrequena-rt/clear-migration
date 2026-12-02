import { z } from "zod";

/** Brand kit por cliente (spec §10.2). Son tokens: nunca el PDF del manual de marca. */
export const BrandKit = z.object({
  id: z.string(),
  version: z.number().int(),
  name: z.string(),
  colors: z.object({
    primary: z.string(),
    secondary: z.string(),
    text: z.string(),
    scrim: z.string(),
    /**
     * Variantes del acento y del color profundo que usa el motor (degradés, sombras, barras).
     * Si faltan se derivan mezclando con blanco/negro; Clear Petroleum las fija a mano para igualar el original.
     */
    palette: z.record(z.string(), z.string()).optional(),
  }),
  pantone: z.object({ primary: z.string(), secondary: z.string() }).partial().optional(),
  fonts: z.object({ display: z.string(), weights: z.array(z.number().int()) }),
  logo: z.object({
    /** SVG completo del logo en colores (`<svg viewBox=…>…</svg>`). */
    color: z.string().nullable(),
    /** SVG completo del logo en blanco (cierre sobre fondo oscuro). */
    white: z.string().nullable(),
    /** Marca de agua (la gota de Clear): viewBox + trazado. */
    mark: z.object({ viewBox: z.string(), d: z.string() }).nullable().optional(),
    safeMarginPct: z.number(),
  }),
  motion: z.object({
    easeIn: z.string(),
    inMs: z.number(),
    outMs: z.number(),
    stagger: z.number(),
  }),
  layout: z.object({
    safeAreaPct: z.object({ x: z.number(), y: z.number() }),
    lowerThird: z.object({ x: z.number(), y: z.number() }),
  }),
  rules: z.object({
    minOnScreenSec: z.number(),
    maxSimultaneous: z.number().int(),
    scrim: z.boolean(),
  }),
});
export type BrandKit = z.infer<typeof BrandKit>;

export const Client = z.object({
  id: z.string(),
  name: z.string(),
  /** Iniciales del chip del header. */
  short: z.string(),
  brandKitId: z.string(),
  /** Reglas de continuidad (spec §6.3) que viajan al prompt y a la validación. */
  continuityRules: z.array(
    z.object({
      id: z.string(),
      text: z.string(),
      scope: z.string(),
    }),
  ),
});
export type Client = z.infer<typeof Client>;
