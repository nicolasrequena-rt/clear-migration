export { fmtCredits, fmtEta } from "@rt/providers";
export { fmtNum } from "@rt/validators";
export { formatMinSec, formatTimecode, framesToSeconds, secondsToFrames } from "@rt/schema";

/** «4,0 s» */
export const fmtSec = (s: number, digits = 1): string => `${s.toFixed(digits).replace(".", ",")} s`;

/** Fecha corta del historial: «14/11». */
export function fmtDayMonth(iso: string): string {
  const d = new Date(iso);
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export const initialsOf = (name: string): string =>
  name
    .split(/[\s.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("");
