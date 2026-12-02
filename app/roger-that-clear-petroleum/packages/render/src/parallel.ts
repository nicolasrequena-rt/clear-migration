import { spawn } from "node:child_process";
import fs from "node:fs";
import { splitJob, type RenderJob } from "./jobs";
import { openRenderer, runJob, type JobResult, type Renderer, type RendererOptions, type RunOptions } from "./renderer";

export interface RenderAllOptions extends RendererOptions, RunOptions {
  jobs: RenderJob[];
  /** Cantidad de Chromium en paralelo. Con más de uno, el archivo completo se parte en tramos y se une al final. */
  workers?: number;
}

/** Une los tramos de un archivo partido sin recodificar (`ffmpeg -f concat -c copy`). */
async function concatParts(parts: string[], out: string, ffmpeg: string): Promise<void> {
  const list = `${out}.lista.txt`;
  fs.writeFileSync(list, parts.map((p) => `file '${p.replace(/\\/g, "/")}'`).join("\n"));
  await new Promise<void>((resolve, reject) => {
    const c = spawn(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", list, "-c", "copy", out], { stdio: "ignore" });
    c.on("error", reject);
    c.on("close", (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg concat terminó con código ${code}`))));
  });
  fs.rmSync(list, { force: true });
  for (const p of parts) fs.rmSync(p, { force: true });
}

/**
 * Renderiza todos los trabajos con `workers` navegadores en paralelo (spec §10.6: con 4 workers, ~5–6 min en vez de 21)
 * y une los tramos del archivo completo. Cada tramo es una tarea de la cola: gana el worker que se libere primero.
 */
export async function renderAll(o: RenderAllOptions): Promise<JobResult[]> {
  const workers = Math.max(1, o.workers ?? 1);
  const split = (j: RenderJob) => (j.kind === "full" && workers > 1 ? splitJob(j, workers) : [j]);
  const queue: RenderJob[] = o.jobs.flatMap(split);
  const results: JobResult[] = [];
  const ffmpeg = o.ffmpeg ?? process.env.FFMPEG_PATH ?? "ffmpeg";
  const renderers: Renderer[] = [];
  try {
    for (let i = 0; i < workers; i++) renderers.push(await openRenderer(o));
    await Promise.all(
      renderers.map(async (r) => {
        for (let j = queue.shift(); j; j = queue.shift()) results.push(await runJob(r, j, o.placements, o));
      }),
    );
  } finally {
    await Promise.all(renderers.map((r) => r.close()));
  }
  for (const job of o.jobs) {
    const parts = split(job);
    if (parts.length === 1) continue;
    const done = results.filter((x) => parts.some((p) => p.file === x.file));
    await concatParts(parts.map((p) => `${o.outDir}/${p.file}`), `${o.outDir}/${job.file}`, ffmpeg);
    for (const d of done) results.splice(results.indexOf(d), 1);
    results.push({
      file: job.file,
      frames: done.reduce((a, d) => a + d.frames, 0),
      emptyFrames: done.reduce((a, d) => a + d.emptyFrames, 0),
      seconds: Math.max(...done.map((d) => d.seconds)),
    });
  }
  return results;
}
