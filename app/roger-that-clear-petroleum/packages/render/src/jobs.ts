import { extractText, type MomentSpec, type Voice } from "@rt/gfx-engine";
import { gfxFullName, gfxIndividualName, slugName, type NamingOptions } from "@rt/exporters";
import type { PlanEvacuacion } from "@rt/gfx-kits";

/**
 * Planificación del render (spec §10.6). Todo acá es puro y determinista: no toca el navegador ni ffmpeg,
 * así que se prueba sin ellos.
 */

export const FPS = 24;

/** Un momento ubicado en la línea de tiempo del edit. */
export interface Placement {
  id: string;
  take: number;
  /** Nombre legible para el archivo individual. */
  label: string;
  /** Segundo del edit en que se monta. */
  start: number;
  /** Segundo del edit en que se desmonta. */
  end: number;
  /** Largo del momento (s): `t` va de 0 a esto. */
  length: number;
  spec: MomentSpec;
  voice: Voice;
}

export interface RenderJob {
  kind: "full" | "individual";
  /** Nombre del archivo sin carpeta. */
  file: string;
  /** Primer cuadro (incluido) y último (excluido). */
  startFrame: number;
  endFrame: number;
  /** Momentos que se dibujan en este archivo. */
  layers: string[];
  /** Si es un tramo de un archivo más grande: el nombre final al que se une. */
  partOf?: string;
}

/** Margen con el que el original monta un momento antes de su inicio. */
export const MOUNT_LEAD = 0.05;

export const frameTime = (frame: number, fps: number = FPS): number => frame / fps;

/** Momentos en pantalla en el instante `T` del edit, cada uno con su `t` local. */
export function activeAt(all: Placement[], layers: string[] | null, T: number): { id: string; t: number }[] {
  const out: { id: string; t: number }[] = [];
  for (const p of all) {
    if (layers && !layers.includes(p.id)) continue;
    if (T >= p.start - MOUNT_LEAD && T <= p.end) out.push({ id: p.id, t: T - p.start });
  }
  return out;
}

/** Los nombres de entrega viven en @rt/exporters: una sola fuente para el render, el XML y el ZIP. */
export { slugName, type NamingOptions };

export const individualName = (p: Placement, n: NamingOptions): string => gfxIndividualName(n, p.take, p.label);
export const fullName = (n: NamingOptions): string => gfxFullName(n);

export interface PlanOptions extends NamingOptions {
  fps?: number;
  /** Largo del edit (s): el archivo completo cubre todo, con cuadros transparentes. */
  editLength: number;
  /** Solo estas tomas. */
  only?: number[];
  /** Rango de cuadros [desde, hasta) para renders parciales. */
  range?: [number, number];
  full?: boolean;
  individual?: boolean;
}

/** Trabajos de render: un archivo completo (una pieza con todas las gráficas) y uno individual por momento. */
export function planJobs(all: Placement[], o: PlanOptions): RenderJob[] {
  const fps = o.fps ?? FPS;
  const picked = o.only?.length ? all.filter((p) => o.only!.includes(p.take)) : all;
  const clip = (a: number, b: number): [number, number] => {
    const [r0, r1] = o.range ?? [0, Infinity];
    return [Math.max(a, r0), Math.min(b, r1)];
  };
  const jobs: RenderJob[] = [];
  if (o.full ?? true) {
    const [a, b] = clip(0, Math.ceil(o.editLength * fps));
    if (b > a) jobs.push({ kind: "full", file: fullName(o), startFrame: a, endFrame: b, layers: picked.map((p) => p.id) });
  }
  if (o.individual ?? true) {
    for (const p of picked) {
      const [a, b] = clip(Math.max(0, Math.floor((p.start - MOUNT_LEAD) * fps)), Math.ceil(p.end * fps) + 1);
      if (b > a) jobs.push({ kind: "individual", file: individualName(p, o), startFrame: a, endFrame: b, layers: [p.id] });
    }
  }
  return jobs;
}

/** Momentos del video «Plan de evacuación» listos para renderizar. */
export function placementsFromPlan(plan: PlanEvacuacion): Placement[] {
  return plan.takes.map((t) => {
    const first = t.items.find((i) => i.template !== "tracker_chips") ?? t.items[0]!;
    const ex = extractText(first.template, first.props);
    const label = ex.title || ex.items[0] || (first.template === "end_card" ? "Cierre" : first.template === "clock" ? "03:00" : first.template);
    return {
      id: `T${String(t.n).padStart(2, "0")}`,
      take: t.n,
      label,
      start: t.w0,
      end: t.wend,
      length: t.len,
      spec: { items: t.items.map((i) => ({ template: i.template, props: i.props, pos: i.pos })), scrim: (t.scrim ?? "auto") as never },
      voice: { text: t.text, duration: t.voiceSeconds, lead: plan.lead },
    };
  });
}

/** Cuadros del trabajo en los que no hay nada en pantalla (se escriben como cuadro transparente precalculado). */
export function emptyFrames(job: RenderJob, all: Placement[], fps: number = FPS): number {
  let n = 0;
  for (let f = job.startFrame; f < job.endFrame; f++) if (activeAt(all, job.layers, frameTime(f, fps)).length === 0) n++;
  return n;
}

/**
 * Parte un trabajo en `parts` tramos contiguos de cuadros (para renderizarlos en paralelo y unirlos con
 * `ffmpeg -f concat -c copy`, spec §10.6). Los tramos no se pisan y cubren todo el rango.
 */
export function splitJob(job: RenderJob, parts: number): RenderJob[] {
  const total = job.endFrame - job.startFrame;
  const n = Math.max(1, Math.min(parts, total));
  if (n === 1) return [job];
  const base = job.file.replace(/\.mov$/, "");
  return Array.from({ length: n }, (_, i) => {
    const a = job.startFrame + Math.floor((total * i) / n);
    const b = job.startFrame + Math.floor((total * (i + 1)) / n);
    return { ...job, file: `${base}.parte${String(i + 1).padStart(2, "0")}.mov`, startFrame: a, endFrame: b, partOf: job.file };
  });
}
