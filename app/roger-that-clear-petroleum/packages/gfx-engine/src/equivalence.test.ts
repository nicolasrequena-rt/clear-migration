// @vitest-environment jsdom
import fs from "node:fs";
import path from "node:path";
import { JSDOM } from "jsdom";
import { beforeAll, describe, expect, it } from "vitest";
import { buildPlanEvacuacion, CLEAR_PETROLEUM_KIT, PLAN, type PlanTake } from "@rt/gfx-kits";
import { anchorTime, Stage, type Moment } from "./index";

/**
 * Prueba de equivalencia (spec F1): el motor portado tiene que dar **exactamente el mismo DOM y los mismos estilos**
 * que el motor original `GRAFICAS_SYNC_EDIT_V01.html` en cualquier instante. Se corre el script original en un jsdom
 * aparte y se compara cuadro a cuadro con los 55 momentos del video.
 */

interface Ref {
  Moment: new (n: number) => { root: HTMLElement; render(t: number): void; L: number };
  W0: Record<number, number>;
  LEN: Record<number, number>;
  WEND: Record<number, number>;
  TAKES: number[];
  tw(n: number, pat: RegExp | string): number;
  /** RegExp del realm del original: `instanceof` no cruza ventanas. */
  RE: RegExpConstructor;
}

let ref: Ref;
let stage: Stage;
const plan = buildPlanEvacuacion();
const byN = new Map<number, PlanTake>(plan.takes.map((t) => [t.n, t]));

beforeAll(() => {
  const file = path.resolve(__dirname, "../reference/GRAFICAS_SYNC_EDIT_V01.html");
  const html = fs.readFileSync(file, "utf8");
  const start = html.indexOf("<script>") + "<script>".length;
  const end = html.indexOf("</script>", start);
  const script = html.slice(start, end) + "\nwindow.__ref={Moment,W0,LEN,WEND,TAKES,tw,RE:RegExp};";
  const dom = new JSDOM(html.slice(0, html.indexOf("<script>")) + '<div id="root"></div>', { runScripts: "outside-only", url: "http://localhost/?t=0", pretendToBeVisual: true });
  dom.window.eval(script);
  ref = (dom.window as unknown as { __ref: Ref }).__ref;
  stage = new Stage(document.body, CLEAR_PETROLEUM_KIT);
});

const mine = (t: PlanTake): Moment =>
  stage.createMoment(
    { items: t.items.map((i) => ({ template: i.template, props: i.props, pos: i.pos })), scrim: (t.scrim as never) ?? "auto" },
    { text: t.text, duration: t.voiceSeconds, lead: plan.lead },
    t.len,
  );

describe("tiempos del edit", () => {
  it("momentos: mismos 56 que el original", () => {
    expect(plan.takes).toHaveLength(56);
    expect(plan.takes.map((t) => t.n)).toEqual(ref.TAKES);
  });

  it("inicio, largo y fin de cada momento coinciden con el original", () => {
    for (const t of plan.takes) {
      expect(t.w0).toBeCloseTo(ref.W0[t.n]!, 9);
      expect(t.len).toBeCloseTo(ref.LEN[t.n]!, 9);
      expect(t.wend).toBeCloseTo(ref.WEND[t.n]!, 9);
    }
  });

  it("anchorTime = tw del original para todos los disparadores de todas las tomas", () => {
    let checked = 0;
    for (const t of plan.takes) {
      if (t.n === 64) continue; // sin locución: el original da NaN y la tarjeta queda fija; acá entra animada
      const pats: string[] = [];
      const scan = (v: unknown) => {
        if (typeof v === "string") return;
        if (Array.isArray(v)) v.forEach(scan);
        else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) (/^(at|subAt|atBad|atOk)$/.test(k) && typeof x === "string" ? pats.push(x) : scan(x));
      };
      t.items.forEach((i) => {
        scan(i.props);
        if (Array.isArray((i.props as { at?: unknown }).at)) pats.push(...((i.props as { at: string[] }).at));
      });
      for (const p of new Set(pats)) {
        const expected = ref.tw(t.n, new ref.RE(p, "i"));
        const got = anchorTime({ text: t.text, duration: t.voiceSeconds, lead: plan.lead }, p);
        expect(got, `T${t.n} /${p}/`).toBeCloseTo(expected, 9);
        checked++;
      }
    }
    expect(checked).toBeGreaterThan(100);
  });

  it("locución vacía (cierre): entra con la voz, sin NaN", () => {
    const v = anchorTime({ text: "", duration: 2.7, lead: 0.3 }, "");
    expect(Number.isFinite(v)).toBe(true);
    expect(v).toBeCloseTo(0.3 - 0.05, 9);
  });
});

describe("cuadros: DOM y estilos idénticos al original", () => {
  for (const t of buildPlanEvacuacion().takes.filter((x) => x.n !== 64)) {
    it(`T${String(t.n).padStart(2, "0")} · ${t.items.map((i) => i.template).join("+")}`, () => {
      const a = new ref.Moment(t.n);
      const b = mine(t);
      for (const s of [0, 0.4, 1.1, 2.0, 3.3, t.len - 0.42, t.len - 0.2, t.len]) {
        a.render(s);
        b.render(s);
        expect(b.root.outerHTML, `t=${s.toFixed(2)}`).toBe(a.root.outerHTML);
      }
    });
  }
});

describe("determinismo (render(t) es una función pura de t)", () => {
  it("el mismo t da el mismo cuadro sin importar el recorrido previo", () => {
    for (const n of [1, 10, 13, 18, 26, 30, 49, 60]) {
      const t = byN.get(n)!;
      const direct = mine(t);
      direct.render(2.4);
      const travelled = mine(t);
      for (const s of [5, 0.2, 3.9, 1, 2.4]) travelled.render(s);
      expect(travelled.root.outerHTML, `T${n}`).toBe(direct.root.outerHTML);
    }
  });
});

describe("tarjeta de cierre (T64)", () => {
  it("anima de verdad: arranca recortada y termina completa", () => {
    const t = byN.get(64)!;
    const m = mine(t);
    const end = m.root.querySelector<HTMLElement>(".end")!;
    m.render(0);
    expect(end.style.opacity === "" || Number(end.style.opacity) <= 1).toBe(true);
    const lg0 = m.root.querySelector<HTMLElement>(".lg")!.style.opacity;
    m.render(t.len);
    const lg1 = m.root.querySelector<HTMLElement>(".lg")!.style.opacity;
    expect(Number(lg0)).toBe(0);
    expect(Number(lg1)).toBe(1);
  });
});

describe("kit", () => {
  it("el texto de la VO existe para cada toma con gráfica", () => {
    for (const t of plan.takes) if (t.n !== 64) expect(PLAN.VO[String(t.n)], `T${t.n}`).toBeTruthy();
  });
});
