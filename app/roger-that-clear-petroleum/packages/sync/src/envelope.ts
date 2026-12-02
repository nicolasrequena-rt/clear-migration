/**
 * Envolvente de energía (spec §7.7, paso 1): RMS por ventanas cortas, comprimida y normalizada.
 * Funciones puras y deterministas: la misma señal da siempre la misma envolvente.
 */
export interface Envelope {
  /** Valores por ventana (sin unidad: la correlación es invariante a escala y offset). */
  values: Float32Array;
  /** Duración de cada ventana (s). */
  hopSec: number;
}

export interface EnvelopeOptions {
  /** Ventana (ms). 10 ms da resolución de sobra para cuadros de 24 fps (41,7 ms). */
  hopMs?: number;
  /** Exponente de compresión: <1 acerca las partes fuertes (voz) a las débiles y reduce el peso de la música. */
  power?: number;
}

export function energyEnvelope(samples: ArrayLike<number>, sampleRate: number, opts: EnvelopeOptions = {}): Envelope {
  const hopMs = opts.hopMs ?? 10;
  const power = opts.power ?? 0.5;
  const hop = Math.max(1, Math.round((sampleRate * hopMs) / 1000));
  const n = Math.floor(samples.length / hop);
  const values = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let acc = 0;
    const o = i * hop;
    for (let j = 0; j < hop; j++) {
      const s = samples[o + j] ?? 0;
      acc += s * s;
    }
    values[i] = Math.pow(Math.sqrt(acc / hop), power);
  }
  return { values, hopSec: hop / sampleRate };
}
