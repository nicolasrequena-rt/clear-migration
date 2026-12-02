import { CLEAR_PETROLEUM_KIT } from "@rt/gfx-kits";
import { anchorTime, primaryAnchor, type MomentSpec, type Voice } from "@rt/gfx-engine";
import type { BrandKit, GfxItem, Take, VoSlot } from "@rt/schema";
import type { ClientRec } from "@/store/studio";

/** Colchón antes de la voz dentro de la toma (el mismo que arma el timeline: 6 cuadros a 24 fps). */
export const VOICE_LEAD = 6 / 24;

/**
 * Kit del cliente activo. Clear Petroleum usa su kit completo (logos y paleta medida del original); los demás clientes
 * arman el kit a partir de su color de acento: la paleta del motor se deriva mezclando con blanco y negro.
 */
export function kitForClient(client: ClientRec, base: BrandKit = CLEAR_PETROLEUM_KIT): BrandKit {
  if (client.id === "clear-petroleum" || base.id === client.id) return base;
  return {
    ...base,
    id: client.id,
    name: client.name.toUpperCase(),
    colors: { primary: client.accent, secondary: client.deep ?? "#10202A", text: "#FFFFFF", scrim: "rgba(0,0,0,.35)" },
    logo: { color: null, white: null, mark: null, safeMarginPct: base.logo.safeMarginPct },
  };
}

export function voiceFor(take: Take, vo: Pick<VoSlot, "durationSec" | "words">): Voice {
  return { text: take.narration, duration: vo.durationSec, lead: VOICE_LEAD, words: vo.words };
}

/** Ítems de gráfica de una toma → momento del motor. */
export function momentSpec(items: GfxItem[]): MomentSpec {
  const scrim = items.map((i) => i.style.scrim).find((s) => s !== "auto");
  return { items: items.map((i) => ({ template: i.template, props: i.props, pos: i.style.position })), scrim: scrim ?? "auto" };
}

/**
 * Cuándo entra y sale la gráfica dentro de su toma. Con timestamps por palabra del STT (`vo.words`) entra en la
 * palabra real; sin ellos se estima por posición proporcional de caracteres: error típico ±0,3 s (spec §7.7).
 */
export function estimateTiming(take: Take, vo: Pick<VoSlot, "durationSec" | "words">, item: Pick<GfxItem, "template" | "props" | "timing">): { startSec: number; endSec: number; seconds: number } {
  const v = voiceFor(take, vo);
  const startSec = Math.max(0, anchorTime(v, primaryAnchor(item.template, item.props as Record<string, unknown>)) + item.timing.offsetMs / 1000);
  const endSec =
    item.timing.end.mode === "phrase-end" ? Math.min(take.seconds, v.lead + vo.durationSec) + item.timing.end.holdMs / 1000 : startSec + 3;
  return { startSec, endSec, seconds: Math.max(0, endSec - startSec) };
}

/** Palabra de la locución que coincide con el patrón (para marcarla en el selector). */
export function matchedWordIndex(narration: string, at: string | undefined): number {
  if (!at) return -1;
  try {
    const re = new RegExp(at, "i");
    return narration.split(/\s+/).findIndex((w) => re.test(w));
  } catch {
    return -1;
  }
}

/** Patrón regex que encuentra exactamente una palabra de la locución (sin signos). */
export function patternForWord(word: string): string {
  return word.replace(/[.,;:¿?¡!«»"()]/g, "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Código corto de una gráfica («T18», o «T49·2» si la toma tiene varias). */
export function gfxCode(all: GfxItem[], g: GfxItem | undefined): string | undefined {
  if (!g) return undefined;
  const same = all.filter((x) => x.takeId === g.takeId && x.template !== "tracker_chips");
  const base = `T${String(g.takeId).padStart(2, "0")}`;
  return same.length > 1 ? `${base}·${same.findIndex((x) => x.id === g.id) + 1}` : base;
}

/**
 * Cuánto se corrió una gráfica en el timeline respecto de donde la ubica la voz (s, positivo = más tarde).
 * El timeline manda: el preview muestra la gráfica donde está su clip, no donde la pondría el anclaje.
 * Hasta 0,08 s se considera «donde corresponde» (redondeo a cuadros y colchón de la voz).
 */
export function gfxShiftSec(take: Take, vo: Pick<VoSlot, "durationSec" | "words">, item: Pick<GfxItem, "template" | "props">, clipOffsetSec: number): number {
  const a = anchorTime(voiceFor(take, vo), primaryAnchor(item.template, item.props as Record<string, unknown>));
  // Misma regla con la que se arman los clips de gráfica al ensamblar el timeline.
  const expected = Math.min(Math.max(0, a - 0.1), Math.max(0, take.seconds - 1));
  const d = clipOffsetSec - expected;
  return Math.abs(d) <= 0.08 ? 0 : d;
}
