import { spawn } from "node:child_process";
import { energyEnvelope, type Envelope, type EnvelopeOptions } from "./envelope";

export const DECODE_RATE = 8000;

/**
 * Decodifica el audio de un archivo (mp3, wav, mp4…) a mono 8 kHz y devuelve su envolvente, leyendo el PCM por
 * stdout (no escribe nada a disco: sirve también para un mp4 de varios GB). Necesita ffmpeg (`FFMPEG_PATH`).
 */
export function decodeEnvelope(file: string, opts: EnvelopeOptions & { ffmpeg?: string; fromSec?: number; durSec?: number } = {}): Promise<Envelope> {
  const bin = opts.ffmpeg ?? process.env.FFMPEG_PATH ?? "ffmpeg";
  const args = ["-v", "error", ...(opts.fromSec ? ["-ss", String(opts.fromSec)] : []), "-i", file, ...(opts.durSec ? ["-t", String(opts.durSec)] : []), "-vn", "-ac", "1", "-ar", String(DECODE_RATE), "-f", "f32le", "pipe:1"];
  return new Promise((resolve, reject) => {
    const child = spawn(bin, args, { stdio: ["ignore", "pipe", "pipe"] });
    const chunks: Buffer[] = [];
    let err = "";
    child.stdout.on("data", (c: Buffer) => chunks.push(c));
    child.stderr.on("data", (c: Buffer) => (err += c.toString()));
    child.on("error", (e) => reject(new Error(`No se pudo ejecutar ffmpeg (${bin}): ${e.message}. Definí FFMPEG_PATH.`)));
    child.on("close", (code) => {
      if (code !== 0) return reject(new Error(`ffmpeg falló (${code}) con ${file}: ${err.trim().slice(0, 300)}`));
      const buf = Buffer.concat(chunks);
      const samples = new Float32Array(buf.buffer, buf.byteOffset, Math.floor(buf.byteLength / 4));
      resolve(energyEnvelope(samples, DECODE_RATE, opts));
    });
  });
}
