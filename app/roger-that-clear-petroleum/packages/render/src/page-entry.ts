import { Stage, type Moment, type MomentSpec, type Voice } from "@rt/gfx-engine";
import type { BrandKit } from "@rt/schema";

/**
 * Página del render: corre el MISMO motor `gfx-engine` que el preview del navegador, con fondo transparente.
 * Se empaqueta con esbuild y se inyecta en Chromium headless. Toda la API es síncrona sobre el DOM.
 */
interface Def {
  id: string;
  spec: MomentSpec;
  voice: Voice;
  length: number;
}

const moments = new Map<string, Moment>();
let stage: Stage | null = null;

const api = {
  init(kit: BrandKit, width: number): void {
    document.documentElement.style.background = "transparent";
    document.body.style.cssText = "margin:0;background:transparent;overflow:hidden";
    stage = new Stage(document.body, kit, { transparent: true, scale: width / 1920 });
  },
  load(defs: Def[]): number {
    for (const d of defs) moments.set(d.id, stage!.createMoment(d.spec, d.voice, d.length));
    return moments.size;
  },
  show(list: { id: string; t: number }[]): number {
    stage!.showAll(list.map((x) => ({ moment: moments.get(x.id)!, t: x.t })));
    return list.length;
  },
  /** ¿Está instalada la tipografía? (compara el ancho contra dos tipografías de reserva). */
  fontAvailable(family: string): boolean {
    const c = document.createElement("canvas").getContext("2d")!;
    const probe = "mmmmmmmmmmlli0123456789";
    const w = (f: string) => {
      c.font = `800 72px ${f}`;
      return c.measureText(probe).width;
    };
    return w(`"${family}",monospace`) !== w("monospace") || w(`"${family}",serif`) !== w("serif");
  },
};

(window as unknown as { __R: typeof api }).__R = api;
