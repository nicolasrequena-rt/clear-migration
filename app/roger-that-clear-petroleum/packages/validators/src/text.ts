/** Utilidades de texto para los validadores. Todo puro y determinista. */

/** Palabras de una locución (sin tags `[...]` ni pausas `…`). */
export function words(text: string): string[] {
  return stripTags(text)
    .split(/\s+/)
    .map((w) => w.trim())
    .filter(Boolean);
}

export function wordCount(text: string): number {
  return words(text).length;
}

/** Saca tags de dirección tipo `[pausa 300ms]` o `[serio]`. La locución sin tags tiene que ser = guion. */
export function stripTags(text: string): string {
  return text.replace(/\[[^\]]*\]/g, " ").replace(/\s+/g, " ").trim();
}

/** Compara sin mayúsculas, acentos ni puntuación. */
export function normalizeWord(w: string): string {
  return w
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9ñ]/g, "");
}

/**
 * Diferencias palabra a palabra (LCS). Devuelve los índices de `actual`
 * que no están en `expected` (lo que el diff del G4 subraya en magenta).
 */
export function wordDiff(expected: string, actual: string): { extra: number[]; missing: string[] } {
  const a = words(expected).map(normalizeWord);
  const b = words(actual).map(normalizeWord);
  const dp: number[][] = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const matchedB = new Set<number>();
  const matchedA = new Set<number>();
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      matchedA.add(i);
      matchedB.add(j);
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  const extra = b.map((_, idx) => idx).filter((idx) => !matchedB.has(idx));
  const missingRaw = words(expected);
  const missing = missingRaw.filter((_, idx) => !matchedA.has(idx));
  return { extra, missing };
}
