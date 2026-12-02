/**
 * Palabras con tiempos (STT con word timestamps) y anclaje de la palabra gatillo de una gráfica.
 * Sin tiempos reales, el motor sigue usando la posición proporcional de caracteres (`anchorTime`).
 */
export interface TimedWord {
  text: string;
  /** Segundos desde el inicio del audio de la toma. */
  start: number;
  end: number;
}

const strip = (s: string): string =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

/**
 * Convierte la respuesta cruda de un STT con palabras a `TimedWord[]`.
 * **[A CONFIRMAR]** la forma exacta de la API de ElevenLabs: se acepta `{ words: [{ text, start, end, type? }] }`
 * y se descartan los elementos que no son palabras (`type` = "spacing" / "audio_event").
 */
export function normalizeSttWords(raw: unknown): TimedWord[] {
  const list = (raw as { words?: unknown } | null)?.words;
  if (!Array.isArray(list)) return [];
  const out: TimedWord[] = [];
  for (const w of list as Array<Record<string, unknown>>) {
    if (w.type !== undefined && w.type !== "word") continue;
    const text = typeof w.text === "string" ? w.text : typeof w.word === "string" ? w.word : "";
    const start = Number(w.start);
    const end = Number(w.end);
    if (!text.trim() || !Number.isFinite(start) || !Number.isFinite(end)) continue;
    out.push({ text: text.trim(), start, end: Math.max(start, end) });
  }
  return out.sort((a, b) => a.start - b.start);
}

export interface WordAlignment {
  /** Para cada palabra del guion, su palabra STT (índice) o −1 si no se encontró. */
  map: number[];
  /** Palabras del guion que el STT no dijo (voz saltada). */
  missing: string[];
  /** Palabras del STT que no están en el guion (agregadas o mal pronunciadas). */
  extra: string[];
}

/** Alineación de palabras guion↔STT por subsecuencia común más larga (tolera palabras saltadas o agregadas). */
export function alignWords(narration: string, words: TimedWord[]): WordAlignment {
  const script = narration.split(/\s+/).filter((w) => strip(w));
  const a = script.map(strip);
  const b = words.map((w) => strip(w.text));
  const n = a.length;
  const m = b.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i]![j] = a[i] === b[j] ? dp[i + 1]![j + 1]! + 1 : Math.max(dp[i + 1]![j]!, dp[i]![j + 1]!);
  const map = new Array<number>(n).fill(-1);
  const used = new Set<number>();
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      map[i] = j;
      used.add(j);
      i++;
      j++;
    } else if (dp[i + 1]![j]! >= dp[i]![j + 1]!) i++;
    else j++;
  }
  return {
    map,
    missing: script.filter((_, k) => map[k] === -1),
    extra: words.filter((_, k) => !used.has(k)).map((w) => w.text),
  };
}

/**
 * Segundo (desde el inicio del audio de la toma) en que se dice la palabra que busca `at` (regex sobre el guion,
 * sin mayúsculas). Devuelve `null` si no hay coincidencia o el STT no dijo esa palabra: quien llama usa entonces la
 * estimación proporcional.
 */
export function triggerTime(narration: string, words: TimedWord[], at: string | undefined, alignment: WordAlignment = alignWords(narration, words)): number | null {
  if (!at || words.length === 0) return null;
  let idx: number;
  try {
    idx = narration.search(new RegExp(at, "i"));
  } catch {
    return null;
  }
  if (idx < 0) return null;
  // Índice de palabra del guion al que pertenece el carácter `idx`.
  const script = narration.split(/\s+/).filter((w) => strip(w));
  let pos = 0;
  for (let k = 0; k < script.length; k++) {
    const at0 = narration.indexOf(script[k]!, pos);
    if (at0 < 0) break;
    const end = at0 + script[k]!.length;
    pos = end;
    if (idx < end) {
      const w = alignment.map[k]!;
      if (w >= 0) return words[w]!.start;
      // Palabra que el STT no dijo: se usa el vecino anterior alineado.
      for (let p = k - 1; p >= 0; p--) if (alignment.map[p]! >= 0) return words[alignment.map[p]!]!.end;
      return null;
    }
  }
  return null;
}
