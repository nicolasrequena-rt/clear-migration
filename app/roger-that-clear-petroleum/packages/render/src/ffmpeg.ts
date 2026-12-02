import { spawn, type ChildProcessByStdio } from "node:child_process";
import type { Writable } from "node:stream";

export interface EncodeOptions {
  fps: number;
  out: string;
  ffmpeg?: string;
}

/**
 * Argumentos de ffmpeg para ProRes 4444 con alfa (spec §10.6): PNG por stdin → `.mov`,
 * `prores_ks -profile:v 4444 -pix_fmt yuva444p10le -vendor apl0`, Rec.709.
 */
export function proresArgs(o: Pick<EncodeOptions, "fps" | "out">): string[] {
  return [
    "-hide_banner", "-loglevel", "error", "-y",
    "-f", "image2pipe", "-framerate", String(o.fps), "-c:v", "png", "-i", "pipe:0",
    "-c:v", "prores_ks", "-profile:v", "4444", "-pix_fmt", "yuva444p10le", "-vendor", "apl0",
    "-r", String(o.fps),
    "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709",
    o.out,
  ];
}

export interface Encoder {
  write(png: Buffer): Promise<void>;
  finish(): Promise<void>;
}

/** Abre ffmpeg y devuelve un escritor de cuadros PNG con contrapresión. */
export function openEncoder(o: EncodeOptions): Encoder {
  const bin = o.ffmpeg ?? process.env.FFMPEG_PATH ?? "ffmpeg";
  const child: ChildProcessByStdio<Writable, null, import("node:stream").Readable> = spawn(bin, proresArgs(o), { stdio: ["pipe", "ignore", "pipe"] });
  let err = "";
  child.stderr.on("data", (d: Buffer) => (err += d.toString()));
  const exited = new Promise<void>((resolve, reject) => {
    child.on("error", (e) => reject(new Error(`No se pudo ejecutar ffmpeg (${bin}): ${e.message}. Definí FFMPEG_PATH.`)));
    child.on("close", (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg terminó con código ${code}: ${err.trim()}`))));
  });
  exited.catch(() => {});
  return {
    write: (png) =>
      new Promise((resolve, reject) => {
        if (child.stdin.destroyed) return reject(new Error(`ffmpeg se cerró antes de tiempo: ${err.trim()}`));
        child.stdin.write(png, (e) => (e ? reject(e) : resolve()));
      }),
    async finish() {
      child.stdin.end();
      await exited;
    },
  };
}
