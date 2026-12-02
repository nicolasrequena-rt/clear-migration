import type { BrandKit, GfxPos, GfxScrim, GfxTemplateId } from "@rt/schema";
import { BUILDERS, type Built, type Ctx } from "./builders";
import { scrimBackgrounds, } from "./css";
import { E, P } from "./ease";
import { hexToRgb } from "./palette";
import { anchorTime, type Voice } from "./timing";

export interface MomentItem {
  template: GfxTemplateId;
  /** Props de la plantilla (se asumen válidos: validalos con `parseGfxProps` antes). */
  props: unknown;
  pos: GfxPos;
}

export interface MomentSpec {
  items: MomentItem[];
  /** Sombra detrás de las gráficas. `auto` la deduce de la posición de la primera. */
  scrim?: GfxScrim;
}

/**
 * Un «momento» es lo que aparece en pantalla durante una toma: una o más gráficas (más los chips de etapa)
 * con su sombra. `render(t)` es una función pura de `t` (segundos desde el comienzo del momento).
 */
export class Moment {
  readonly root: HTMLElement;
  readonly length: number;
  /** Segundo en que termina de entrar la última gráfica. */
  readonly reveal: number;
  private readonly scrim: HTMLElement;
  private readonly built: Built[];
  private readonly noScrim: boolean;
  private readonly X: (t: number) => number;

  constructor(spec: MomentSpec, voice: Voice, length: number, kit: BrandKit, drop: (cls?: string) => string) {
    this.length = length;
    this.root = document.createElement("div");
    this.root.className = "mom";
    this.scrim = document.createElement("div");
    this.scrim.className = "scrim";
    const gfx = document.createElement("div");
    gfx.className = "gfx";
    this.root.appendChild(this.scrim);
    this.root.appendChild(gfx);

    const L = length;
    const X = (t: number) => P(t, L - 0.42, 0.38, E.inOut);
    this.X = X;
    const [r, g, b] = hexToRgb(kit.colors.primary);
    const ctx: Ctx = {
      tw: (at) => anchorTime(voice, at),
      L,
      X,
      voice,
      drop,
      red: kit.colors.primary,
      redGlow: `rgba(${r},${g},${b},.85)`,
    };

    const main = spec.items.filter((i) => i.template !== "tracker_chips");
    const chips = spec.items.filter((i) => i.template === "tracker_chips");
    const run = (i: MomentItem): Built => (BUILDERS[i.template] as (c: unknown, p: GfxPos, x: Ctx) => Built)(i.props, i.pos, ctx);
    this.built = [...main.map(run), ...chips.map(run)];
    this.built.forEach((b) => gfx.appendChild(b.el));
    this.reveal = Math.max(0, ...this.built.map((b) => b.reveal));

    const first = main[0];
    const kind = spec.scrim && spec.scrim !== "auto" ? spec.scrim : (first?.pos ?? "bl");
    this.noScrim = spec.scrim === "none" || first?.template === "end_card";
    this.scrim.style.background = this.noScrim ? "none" : (scrimBackgrounds(kit)[kind] ?? scrimBackgrounds(kit).bl!);
  }

  render(t: number): void {
    this.built.forEach((b) => b.upd(t));
    const a = this.noScrim ? 0 : Math.min(P(t, 0.1, 0.6), 1 - this.X(t));
    this.scrim.style.opacity = String(a);
  }
}
