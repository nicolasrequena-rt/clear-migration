import fs from "node:fs";
import { chromium, type Browser, type Page } from "playwright-core";
import type { BrandKit } from "@rt/schema";
import { buildPageBundle } from "./bundle";
import { openEncoder } from "./ffmpeg";
import { activeAt, frameTime, type Placement, type RenderJob } from "./jobs";

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/usr/bin/google-chrome",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
];

/** Chromium o Chrome instalado (o el que indique `CHROME_PATH`). */
export function findChrome(): string | null {
  return CHROME_CANDIDATES.find((p) => p && fs.existsSync(p)) ?? null;
}

export interface Renderer {
  /** PNG RGBA del cuadro en el instante `T` del edit mostrando `layers` (null = todos). */
  frame(layers: string[] | null, T: number): Promise<Buffer>;
  fontOk: boolean;
  close(): Promise<void>;
}

export interface RendererOptions {
  kit: BrandKit;
  placements: Placement[];
  /** Ancho en píxeles (1920 = tamaño real; menos para previews rápidos). */
  width?: number;
  chrome?: string;
}

/** Abre Chromium headless con el motor cargado y fondo transparente. */
export async function openRenderer(o: RendererOptions): Promise<Renderer> {
  const exe = o.chrome ?? findChrome();
  if (!exe) throw new Error("No encontré Chrome/Chromium. Instalalo o definí CHROME_PATH.");
  const width = o.width ?? 1920;
  const height = Math.round((width * 1080) / 1920);
  const browser: Browser = await chromium.launch({ executablePath: exe, headless: true, args: ["--force-color-profile=srgb", "--font-render-hinting=none", "--disable-lcd-text"] });
  const page: Page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.setContent('<!doctype html><html><head><meta charset="utf-8"></head><body></body></html>');
  await page.addScriptTag({ content: await buildPageBundle() });
  await page.evaluate(({ kit, w }) => (window as never as { __R: { init(k: unknown, w: number): void } }).__R.init(kit, w), { kit: o.kit, w: width });
  await page.evaluate((defs) => (window as never as { __R: { load(d: unknown): number } }).__R.load(defs), o.placements.map((p) => ({ id: p.id, spec: p.spec, voice: p.voice, length: p.length })));
  const family = o.kit.fonts.display;
  const fontOk = await page.evaluate((f) => (window as never as { __R: { fontAvailable(f: string): boolean } }).__R.fontAvailable(f), family);

  let blank: Buffer | null = null;
  const shoot = () => page.screenshot({ type: "png", omitBackground: true });
  return {
    fontOk,
    async frame(layers, T) {
      const list = activeAt(o.placements, layers, T);
      if (list.length === 0) {
        // Cuadro vacío: se calcula una sola vez y se reutiliza (en el video real 7.850 de 9.122 cuadros llevan gráfica).
        if (!blank) {
          await page.evaluate(() => (window as never as { __R: { show(l: unknown[]): number } }).__R.show([]));
          blank = await shoot();
        }
        return blank;
      }
      await page.evaluate((l) => (window as never as { __R: { show(l: unknown): number } }).__R.show(l), list);
      return shoot();
    },
    async close() {
      await browser.close();
    },
  };
}

export interface JobResult {
  file: string;
  frames: number;
  emptyFrames: number;
  seconds: number;
}

export interface RunOptions {
  outDir: string;
  fps?: number;
  ffmpeg?: string;
  onProgress?: (job: RenderJob, done: number, total: number) => void;
}

/** Renderiza un archivo: cuadro por cuadro → PNG → ffmpeg → ProRes 4444 con alfa. */
export async function runJob(r: Renderer, job: RenderJob, all: Placement[], o: RunOptions): Promise<JobResult> {
  const fps = o.fps ?? 24;
  fs.mkdirSync(o.outDir, { recursive: true });
  const enc = openEncoder({ fps, out: `${o.outDir}/${job.file}`, ffmpeg: o.ffmpeg });
  const t0 = performance.now();
  let empty = 0;
  const total = job.endFrame - job.startFrame;
  try {
    for (let f = job.startFrame; f < job.endFrame; f++) {
      const T = frameTime(f, fps);
      if (activeAt(all, job.layers, T).length === 0) empty++;
      await enc.write(await r.frame(job.layers, T));
      o.onProgress?.(job, f - job.startFrame + 1, total);
    }
  } finally {
    await enc.finish();
  }
  return { file: job.file, frames: total, emptyFrames: empty, seconds: (performance.now() - t0) / 1000 };
}
