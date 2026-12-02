import type { ProjectSettings, SourceFact, Take } from "@rt/schema";
import { formatMinSec } from "@rt/schema";
import { wordCount } from "./text";
import { result, type ValidationResult } from "./types";

/**
 * Ritmo de lectura de referencia (palabras por segundo) para estimar la voz antes de generarla.
 * Calibrado con las voces del diseño: «Sin permiso firmado, no se toca ninguna válvula.» (8 palabras) ≈ 4,4 s.
 * **[A CONFIRMAR]** con medidas reales de ElevenLabs v4.
 */
export const EST_WPS = 1.8;

export const fmtNum = (n: number, digits = 1): string => n.toFixed(digits).replace(".", ",");

export function estimateVoSeconds(narration: string): number {
  return wordCount(narration) / EST_WPS;
}

export type ShotClass = "general" | "medio" | "primer" | "detalle" | "inserto";

export function classifyShot(shotType: string): ShotClass {
  const s = shotType.toLowerCase();
  if (s.includes("inserto") || s.includes("infograf")) return "inserto";
  if (s.includes("primer")) return "primer";
  if (s.includes("detalle")) return "detalle";
  if (s.includes("medio") || s.includes("seguimiento")) return "medio";
  return "general";
}

/** Distribución objetivo 15/35/30/20 (spec §7.3). */
export const TARGET_DISTRIBUTION = { general: 0.15, medio: 0.35, primer: 0.3, detalle: 0.2 } as const;

const codes = (takes: Take[], ns: number[], max = 3): string => {
  const list = ns.map((n) => takes.find((t) => t.n === n)?.shotId ?? `T${n}`);
  return list.length <= max ? list.join(" · ") : `${list.slice(0, max).join(" · ")} · +${list.length - max}`;
};

// ---- validadores individuales (spec §7.9) ----

export function sumSeconds(takes: Take[]): number {
  return takes.reduce((acc, t) => acc + t.seconds, 0);
}

export function checkTotalDuration(takes: Take[], s: ProjectSettings): ValidationResult {
  const total = sumSeconds(takes);
  const lo = Math.round(s.targetDurationSec.min / 60);
  const hi = Math.round(s.targetDurationSec.max / 60);
  if (total > s.maxDurationSec) {
    return result("total-duration", "error", `La duración total supera el tope duro de ${formatMinSec(s.maxDurationSec)}`, formatMinSec(total));
  }
  if (total < s.targetDurationSec.min || total > s.targetDurationSec.max) {
    return result("total-duration", "warn", `Duración total fuera del objetivo (${lo}–${hi} min)`, formatMinSec(total));
  }
  return result("total-duration", "ok", `Duración total dentro del objetivo (${lo}–${hi} min)`, formatMinSec(total));
}

export function checkDeclaredDuration(takes: Take[], s: ProjectSettings): ValidationResult {
  const total = sumSeconds(takes);
  return total === s.declaredSeconds
    ? result("declared-duration", "ok", "La suma de las tomas coincide con la duración declarada", formatMinSec(total))
    : result(
        "declared-duration",
        "error",
        "La suma de las tomas no coincide con la duración declarada",
        `${formatMinSec(total)} ≠ ${formatMinSec(s.declaredSeconds)}`,
      );
}

export function checkShotSeconds(takes: Take[], s: ProjectSettings): ValidationResult {
  const bad = takes.filter((t) => t.seconds < s.minShotSeconds || t.seconds > s.maxShotSeconds).map((t) => t.n);
  return bad.length === 0
    ? result("shot-seconds", "ok", `Todas las tomas duran entre ${s.minShotSeconds} y ${s.maxShotSeconds} s`, `${takes.length} tomas`)
    : result("shot-seconds", "warn", `Tomas fuera de ${s.minShotSeconds}–${s.maxShotSeconds} s`, codes(takes, bad), bad);
}

export function checkMaxWords(takes: Take[], s: ProjectSettings): ValidationResult {
  const bad = takes.filter((t) => wordCount(t.narration) > s.maxWords).map((t) => t.n);
  return bad.length === 0
    ? result("max-words", "ok", `Ninguna toma pasa de ${s.maxWords} palabras`, `${takes.length} tomas`)
    : result("max-words", "warn", `Tomas con más de ${s.maxWords} palabras`, codes(takes, bad), bad);
}

export function checkWordsPerSecond(takes: Take[], s: ProjectSettings): ValidationResult {
  const bad = takes
    .filter((t) => {
      const w = wordCount(t.narration) / t.seconds;
      return w > s.maxWps || w < s.minWps;
    })
    .map((t) => t.n);
  return bad.length === 0
    ? result("wps", "ok", `Ritmo entre ${fmtNum(s.minWps)} y ${fmtNum(s.maxWps)} palabras por segundo`, `${takes.length} tomas`)
    : result("wps", "warn", `Ritmo fuera de ${fmtNum(s.minWps)}–${fmtNum(s.maxWps)} pal/s`, codes(takes, bad), bad);
}

export function checkSameShotInRow(takes: Take[], s: ProjectSettings): ValidationResult {
  const bad: number[] = [];
  let run = 1;
  for (let i = 1; i < takes.length; i++) {
    run = takes[i].shotType === takes[i - 1].shotType ? run + 1 : 1;
    if (run > s.maxSameShotInRow) bad.push(takes[i].n);
  }
  return bad.length === 0
    ? result("same-shot", "ok", `Sin más de ${s.maxSameShotInRow} planos iguales seguidos`, `${takes.length} tomas`)
    : result("same-shot", "warn", `Más de ${s.maxSameShotInRow} planos iguales seguidos`, codes(takes, bad), bad);
}

export function shotDistribution(takes: Take[]): Record<ShotClass, number> {
  const d: Record<ShotClass, number> = { general: 0, medio: 0, primer: 0, detalle: 0, inserto: 0 };
  for (const t of takes) d[classifyShot(t.shotType)]++;
  return d;
}

/** ≈ 15/35/30/20 con tolerancia de ±2 tomas (los insertos gráficos no cuentan). */
export function checkShotDistribution(takes: Take[], tolerance = 2): ValidationResult {
  const d = shotDistribution(takes);
  const counted = d.general + d.medio + d.primer + d.detalle;
  const off = (Object.keys(TARGET_DISTRIBUTION) as (keyof typeof TARGET_DISTRIBUTION)[]).filter(
    (k) => Math.abs(d[k] - TARGET_DISTRIBUTION[k] * counted) > tolerance,
  );
  const meta = `G ${d.general} · M ${d.medio} · PP ${d.primer} · D ${d.detalle}`;
  return off.length === 0
    ? result("distribution", "ok", "Distribución de planos cerca de 15/35/30/20", meta)
    : result("distribution", "warn", `Distribución de planos desbalanceada (${off.join(", ")})`, meta);
}

const EMERGENCY = /\b(?:llam\w*|tel[eé]fon\w*|n[uú]mero\w*|marc\w*)\b[^.]*\b(911|107|100|101|103|112)\b/i;

export function checkNoEmergencyNumbers(takes: Take[]): ValidationResult {
  const bad = takes.filter((t) => EMERGENCY.test(t.narration)).map((t) => t.n);
  return bad.length === 0
    ? result("emergency-numbers", "ok", "Sin números de emergencia en el guion", `${takes.length} tomas`)
    : result("emergency-numbers", "error", "El guion nombra números de emergencia", codes(takes, bad), bad);
}

/** «ETS» sí, «ITS» no (regla que ya nos corrigieron). */
export function checkTerminology(takes: Take[]): ValidationResult {
  const bad = takes.filter((t) => /\bITS\b/.test(t.narration)).map((t) => t.n);
  return bad.length === 0
    ? result("terminology", "ok", "Terminología consistente (ETS, RCP, DEA, EPP)", `${takes.length} tomas`)
    : result("terminology", "error", "Usá «ETS», no «ITS»", codes(takes, bad), bad);
}

export function checkSourceFacts(takes: Take[], facts: SourceFact[]): ValidationResult[] {
  const out: ValidationResult[] = [];
  for (const f of facts) {
    const take = takes.find((t) => t.n === f.takeN);
    if (!take) continue;
    if (!new RegExp(f.mustMatch, "i").test(take.narration)) {
      out.push(
        result(
          `fact-${f.id}`,
          "error",
          "Dato distinto al PDF de origen",
          `${take.shotId} · ${f.label.toUpperCase()}`,
          [take.n],
        ),
      );
    }
  }
  return out;
}

export function checkVoEstimate(takes: Take[]): ValidationResult {
  const bad = takes.filter((t) => estimateVoSeconds(t.narration) > t.seconds).map((t) => t.n);
  if (bad.length === 0) return result("vo-estimate", "ok", "Todos los textos en off entran en su toma", `${takes.length} tomas`);
  const first = takes.find((t) => t.n === bad[0])!;
  const over = estimateVoSeconds(first.narration) - first.seconds;
  return result("vo-estimate", "warn", "Texto en off más largo que la toma", `${first.shotId} · +${fmtNum(over)} S`, bad);
}

export function checkOnScreenTemplates(takes: Take[]): ValidationResult {
  const bad = takes.filter((t) => t.onScreenText.some((o) => !o.type)).map((t) => t.n);
  return bad.length === 0
    ? result("osd-template", "ok", "Todas las gráficas tienen plantilla", "")
    : result("osd-template", "warn", "Gráfica sin plantilla", codes(takes, bad), bad);
}

/** Todos los validadores que se ven en G1, ordenados: errores, avisos, ok. */
export function validateScript(takes: Take[], settings: ProjectSettings, facts: SourceFact[] = []): ValidationResult[] {
  const all = [
    checkTotalDuration(takes, settings),
    checkDeclaredDuration(takes, settings),
    checkShotSeconds(takes, settings),
    checkMaxWords(takes, settings),
    checkWordsPerSecond(takes, settings),
    checkSameShotInRow(takes, settings),
    checkShotDistribution(takes),
    checkNoEmergencyNumbers(takes),
    checkTerminology(takes),
    ...checkSourceFacts(takes, facts),
    checkVoEstimate(takes),
    checkOnScreenTemplates(takes),
  ];
  const rank = { error: 0, warn: 1, ok: 2 } as const;
  return all.sort((a, b) => rank[a.severity] - rank[b.severity]);
}

/** Avisos y errores que tiene una toma puntual (para el mensaje debajo de la fila). */
export function issuesForTake(results: ValidationResult[], n: number): ValidationResult[] {
  return results.filter((r) => r.severity !== "ok" && r.takeIds.includes(n));
}
