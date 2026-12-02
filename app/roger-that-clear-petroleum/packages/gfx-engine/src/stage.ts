import type { BrandKit } from "@rt/schema";
import { buildCss } from "./css";
import { Moment, type MomentSpec } from "./moment";
import type { Voice } from "./timing";

export const STAGE_W = 1920;
export const STAGE_H = 1080;

/** Separa un SVG de logo en viewBox + contenido interno (para meterlo como `<symbol>`). */
export function parseSvg(svg: string | null | undefined): { viewBox: string; inner: string } | null {
  if (!svg) return null;
  const m = svg.match(/<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>/i);
  return m ? { viewBox: m[1]!, inner: m[2]! } : null;
}

export interface StageOptions {
  /** Escala del lienzo de 1920×1080 (1 = tamaño real). */
  scale?: number;
  /** Fondo transparente (el render ProRes 4444 con alfa del servidor). */
  transparent?: boolean;
  /** Imagen de fondo (el frame de la toma). */
  background?: string | null;
}

/**
 * Lienzo de 1920×1080 dentro de un shadow DOM: el CSS del motor no se mezcla con el de la app.
 * El mismo código corre en el preview del navegador y en el render del servidor (Chromium headless):
 * lo que ves es lo que se exporta.
 */
export class Stage {
  readonly host: HTMLElement;
  private readonly sw: HTMLElement;
  private readonly stage: HTMLElement;
  private readonly bgh: HTMLElement;
  private readonly mounts: HTMLElement;
  private current: Moment | null = null;
  private scale = 1;

  constructor(parent: HTMLElement, private readonly kit: BrandKit, opts: StageOptions = {}) {
    this.host = document.createElement("div");
    const root = this.host.attachShadow({ mode: "open" });
    const mark = kit.logo.mark;
    const white = parseSvg(kit.logo.white);
    const color = parseSvg(kit.logo.color);
    root.innerHTML = `<style>${buildCss(kit)}</style>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${mark ? `<symbol id="drop" viewBox="${mark.viewBox}"><path d="${mark.d}"/></symbol>` : ""}${color ? `<symbol id="logo" viewBox="${color.viewBox}">${color.inner}</symbol>` : ""}${white ? `<symbol id="logow" viewBox="${white.viewBox}">${white.inner}</symbol>` : ""}</defs></svg>
<div class="sw"><div class="stage"><div class="bgh"></div><div class="mounts"></div></div></div>`;
    this.sw = root.querySelector(".sw")!;
    this.stage = root.querySelector(".stage")!;
    this.bgh = root.querySelector(".bgh")!;
    this.mounts = root.querySelector(".mounts")!;
    parent.appendChild(this.host);
    this.setScale(opts.scale ?? 1);
    this.setTransparent(!!opts.transparent);
    this.setBackground(opts.background ?? null);
  }

  setScale(s: number): void {
    this.scale = s;
    this.stage.style.transform = `scale(${s})`;
    this.sw.style.width = `${STAGE_W * s}px`;
    this.sw.style.height = `${STAGE_H * s}px`;
  }

  setTransparent(on: boolean): void {
    this.stage.dataset.transparent = String(on);
  }

  setBackground(url: string | null): void {
    this.bgh.innerHTML = "";
    if (!url) return;
    const im = document.createElement("img");
    im.className = "bg";
    im.src = url;
    im.alt = "";
    this.bgh.appendChild(im);
  }

  /** Marca de agua con la gota del kit (`<svg><use>`), o vacío si el kit no la trae. */
  private drop = (cls = ""): string => (this.kit.logo.mark ? `<svg class="${cls}" viewBox="0 0 42 74"><use href="#drop" width="42" height="74"/></svg>` : "");

  /** Arma un momento listo para renderizar. */
  createMoment(spec: MomentSpec, voice: Voice, length: number): Moment {
    return new Moment(spec, voice, length, this.kit, this.drop);
  }

  /** Muestra el momento en el instante `t` (segundos desde su comienzo). `null` lo saca de pantalla. */
  show(moment: Moment | null, t = 0): void {
    if (this.current !== moment) {
      if (this.current) this.mounts.removeChild(this.current.root);
      if (moment) this.mounts.appendChild(moment.root);
      this.current = moment;
    }
    moment?.render(t);
  }

  /**
   * Muestra varios momentos a la vez (el archivo «completo» del render superpone las gráficas de tomas que se pisan).
   * Cada uno va con su propio instante. Lo que no está en la lista se desmonta.
   */
  showAll(list: { moment: Moment; t: number }[]): void {
    if (this.current) {
      this.mounts.removeChild(this.current.root);
      this.current = null;
    }
    const keep = new Set(list.map((x) => x.moment.root));
    for (const child of [...this.mounts.children]) if (!keep.has(child as HTMLElement)) this.mounts.removeChild(child);
    for (const { moment, t } of list) {
      if (moment.root.parentElement !== this.mounts) this.mounts.appendChild(moment.root);
      moment.render(t);
    }
  }

  get scaleValue(): number {
    return this.scale;
  }

  destroy(): void {
    this.host.remove();
  }
}
