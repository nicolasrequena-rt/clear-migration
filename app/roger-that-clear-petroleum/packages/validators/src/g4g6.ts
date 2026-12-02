import type { BrandKit, Take, VoSlot } from "@rt/schema";
import { FPS } from "@rt/schema";
import { fmtNum } from "./g1";
import { normalizeWord, stripTags, wordCount, wordDiff, words } from "./text";
import { result, type ValidationResult } from "./types";

// ---------------------------------------------------------------- G4 · Voz

export type VoiceVerdict = {
  kind: "ok" | "warn" | "deny";
  /** Índices (en la transcripción) de las palabras que difieren del guion. */
  diff: number[];
  /** Cuánto se pasa la voz de la toma, en segundos (0 si entra). */
  overBy: number;
  /** voz / toma */
  ratio: number;
};

/** La locución sin tags tiene que ser idéntica al guion (spec §7.9, apéndice A.2). */
export function literalVO(narration: string, voText: string): boolean {
  const a = words(narration).map(normalizeWord).join(" ");
  const b = words(stripTags(voText)).map(normalizeWord).join(" ");
  return a === b;
}

export function voDuration(take: Take, vo: Pick<VoSlot, "durationSec">): boolean {
  return vo.durationSec <= take.seconds;
}

export function reviewVoice(take: Take, vo: VoSlot): VoiceVerdict {
  const { extra, missing } = wordDiff(take.narration, vo.transcript);
  const overBy = Math.max(0, vo.durationSec - take.seconds);
  const differs = extra.length > 0 || missing.length > 0;
  const kind = differs ? "deny" : overBy > 0.05 ? "warn" : "ok";
  return { kind, diff: extra, overBy, ratio: take.seconds > 0 ? vo.durationSec / take.seconds : 0 };
}

export function validateVoice(takes: Take[], slots: Record<string, { vo: VoSlot }>): ValidationResult[] {
  const out: ValidationResult[] = [];
  const diffs: number[] = [];
  const longs: number[] = [];
  const pace: number[] = [];
  for (const t of takes) {
    const vo = slots[String(t.n)]?.vo;
    if (!vo || vo.state === "idle") continue;
    const v = reviewVoice(t, vo);
    if (v.kind === "deny") diffs.push(t.n);
    if (v.overBy > 0.05) longs.push(t.n);
    const wps = wordCount(vo.transcript) / Math.max(vo.durationSec, 0.1);
    if (wps > 2.8 || wps < 1.2) pace.push(t.n);
  }
  const label = (ns: number[]) => ns.map((n) => takes.find((t) => t.n === n)?.shotId ?? `T${n}`).slice(0, 3).join(" · ");
  out.push(
    diffs.length
      ? result("vo-literal", "error", "La voz no coincide con el guion", label(diffs), diffs)
      : result("vo-literal", "ok", "La voz dice lo mismo que el guion", ""),
  );
  out.push(
    longs.length
      ? result("vo-duration", "warn", "Voz más larga que la toma", label(longs), longs)
      : result("vo-duration", "ok", "Todas las voces entran en su toma", ""),
  );
  out.push(
    pace.length
      ? result("vo-pace", "warn", "Ritmo de voz fuera de 1,2–2,8 pal/s", label(pace), pace)
      : result("vo-pace", "ok", "Ritmo de voz dentro de rango", ""),
  );
  return out;
}

// ---------------------------------------------------------------- G6 · Gráficas

export interface GfxSpan {
  id: string;
  code: string;
  startFrame: number;
  endFrame: number;
}

export function checkGfxMinOnScreen(spans: GfxSpan[], kit: Pick<BrandKit, "rules">): ValidationResult {
  const min = kit.rules.minOnScreenSec * FPS;
  const bad = spans.filter((s) => s.endFrame - s.startFrame < min);
  return bad.length === 0
    ? result("gfx-min", "ok", `≥ ${fmtNum(kit.rules.minOnScreenSec)} s en pantalla`, `${spans.length} gráficas`)
    : result("gfx-min", "warn", `Gráficas con menos de ${fmtNum(kit.rules.minOnScreenSec)} s en pantalla`, bad.map((b) => b.code).join(" · "));
}

/** Máximo de gráficas simultáneas (barrido de eventos). */
export function maxSimultaneous(spans: GfxSpan[]): number {
  const ev: [number, number][] = [];
  for (const s of spans) {
    ev.push([s.startFrame, 1], [s.endFrame, -1]);
  }
  ev.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  let cur = 0;
  let max = 0;
  for (const [, d] of ev) {
    cur += d;
    max = Math.max(max, cur);
  }
  return max;
}

export function checkGfxSimultaneous(spans: GfxSpan[], kit: Pick<BrandKit, "rules">): ValidationResult {
  const m = maxSimultaneous(spans);
  return m <= kit.rules.maxSimultaneous
    ? result("gfx-simul", "ok", `${m} / ${kit.rules.maxSimultaneous} simultáneas`, "")
    : result("gfx-simul", "warn", `${m} gráficas a la vez (máx. ${kit.rules.maxSimultaneous})`, "");
}

export const GFX_TITLE_MAX = 28;

export function checkTitleFits(title: string, max: number = GFX_TITLE_MAX): ValidationResult {
  return title.length <= max
    ? result("gfx-title", "ok", "El título entra en la zona segura", `${title.length} / ${max}`)
    : result("gfx-title", "warn", "El título desborda la zona segura", `${title.length} / ${max}`);
}
