import type { GfxPos, GfxPropsOf, GfxTemplateId } from "@rt/schema";
import { clamp, E, P } from "./ease";
import { anchorTime, type Voice } from "./timing";

/**
 * Constructores de las 12 plantillas. Portados del motor original (`GRAFICAS_SYNC_EDIT_V01.html`): mismas clases,
 * mismo DOM y misma matemática de animación. Cada uno devuelve el elemento y una función `upd(t)` pura:
 * mismo `t` + mismos datos ⇒ mismo cuadro (sin `Date.now()` ni `Math.random()`).
 */

export interface Built {
  el: HTMLElement;
  /** Segundo (dentro del momento) en que la gráfica termina de entrar. */
  reveal: number;
  upd(t: number): void;
}

/** Contexto que ve cada constructor. */
export interface Ctx {
  /** Segundo en que entra la palabra que busca el patrón. */
  tw(at?: string): number;
  /** Largo del momento (s). */
  L: number;
  /** Progreso de la salida (0 → 1) en los últimos .42 s. */
  X(t: number): number;
  voice: Voice;
  /** Marca de agua (la gota). */
  drop(cls?: string): string;
  /** Rojo de acento del kit (relleno de los anillos y puntos SVG). */
  red: string;
  /** Resplandor del anillo: el acento con 85 % de opacidad. */
  redGlow: string;
}

/** Clase CSS del original para cada plantilla. */
export const TYPE_OF: Record<GfxTemplateId, string> = {
  key: "key",
  list: "list",
  badges: "badges",
  stat_ring: "stat",
  clock: "clock",
  tags: "tags",
  meter: "meter",
  stages: "stages",
  compare: "compare",
  statement: "statement",
  end_card: "end",
  tracker_chips: "chips",
};

export const POS: Record<GfxPos, string> = {
  bl: "left:120px;bottom:128px;",
  br: "right:120px;bottom:128px;",
  tl: "left:120px;top:110px;",
  tr: "right:120px;top:110px;",
  c: "left:50%;top:50%;transform:translate(-50%,-50%);",
  bc: "left:50%;bottom:128px;transform:translateX(-50%);",
  cl: "left:120px;top:50%;transform:translateY(-50%);",
  cr: "right:150px;top:50%;transform:translateY(-50%);",
};

const H = (html: string): HTMLElement => {
  const d = document.createElement("div");
  d.innerHTML = html.trim();
  return d.firstElementChild as HTMLElement;
};
const esc = (s: unknown): string => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

function splitChars(el: HTMLElement, text: string): HTMLElement[] {
  el.innerHTML = "";
  const chs: HTMLElement[] = [];
  text.split(" ").forEach((w, wi, arr) => {
    const ws = document.createElement("span");
    ws.className = "wd";
    [...w].forEach((c) => {
      const s = document.createElement("span");
      s.className = "ch";
      s.textContent = c;
      ws.appendChild(s);
      chs.push(s);
    });
    el.appendChild(ws);
    if (wi < arr.length - 1) el.appendChild(document.createTextNode(" "));
  });
  return chs;
}

function mount(template: GfxTemplateId, pos: GfxPos, html: string): HTMLElement {
  return H(`<div class="item ${TYPE_OF[template]}" style="${POS[pos]}">${html}</div>`);
}

/** Entrada del sobretítulo (kicker): desliza desde la izquierda. */
function kickerIn(kick: HTMLElement | null, t: number, s: number): void {
  if (!kick) return;
  const k = P(t, s, 0.5);
  kick.style.opacity = String(k);
  kick.style.transform = `translateX(${-34 * (1 - k)}px)`;
}

type Builder<K extends GfxTemplateId> = (c: GfxPropsOf<K>, pos: GfxPos, x: Ctx) => Built;

const key: Builder<"key"> = (c, pos, x) => {
  const el = mount("key", pos, `${c.kicker ? `<div class="kick"></div>` : ""}<div class="panel"><i class="bar"></i>${x.drop("wm")}<div class="ttl"></div>${c.sub ? '<div class="sub"></div>' : ""}</div>`);
  if (c.tone === "red") el.classList.add("red");
  const kick = el.querySelector<HTMLElement>(".kick");
  const panel = el.querySelector<HTMLElement>(".panel")!;
  const bar = el.querySelector<HTMLElement>(".bar")!;
  const sub = el.querySelector<HTMLElement>(".sub");
  if (kick) kick.textContent = c.kicker ?? "";
  const chs = splitChars(el.querySelector<HTMLElement>(".ttl")!, c.title.toUpperCase());
  if (sub) sub.textContent = c.sub ?? "";
  const t0 = c.at ? x.tw(c.at) : 0.35;
  const ts = c.subAt ? Math.max(x.tw(c.subAt), t0 + 0.55) : t0 + 0.6;
  return {
    el,
    reveal: Math.max(t0 + 0.9 + chs.length * 0.02, ts + 0.6),
    upd(t) {
      const X = x.X(t);
      const pb = P(t, t0, 0.4, E.expo);
      const pp = P(t, t0 + 0.04, 0.7, E.expo);
      bar.style.transform = `scaleY(${pb})`;
      panel.style.clipPath = `inset(0 ${(1 - pp) * 100}% 0 0 round 8px 34px 34px 8px)`;
      kickerIn(kick, t, t0);
      chs.forEach((s, i) => {
        const p = P(t, t0 + 0.18 + i * 0.022, 0.55);
        s.style.opacity = String(p);
        s.style.transform = `translateY(${(1 - p) * 52}px)`;
        s.style.filter = `blur(${(1 - p) * 10}px)`;
      });
      if (sub) {
        const p = P(t, ts, 0.55);
        sub.style.opacity = String(p);
        sub.style.transform = `translateY(${(1 - p) * 18}px)`;
      }
      el.style.opacity = String(1 - X);
      el.style.translate = `${-70 * X}px 0`;
    },
  };
};

const list: Builder<"list"> = (c, pos, x) => {
  const rows = c.rows.map((r) => H(`<div class="row${r.sm ? " sm" : ""}"><span class="bul">${r.n ? r.n : x.drop()}</span><span class="tx">${esc(r.t)}</span></div>`));
  const el = mount("list", pos, `${c.kicker ? `<div class="kick"></div>` : ""}<div class="rows"></div>`);
  rows.forEach((r) => el.querySelector(".rows")!.appendChild(r));
  const kick = el.querySelector<HTMLElement>(".kick");
  if (kick) kick.textContent = c.kicker ?? "";
  const ts = c.rows.map((r) => x.tw(r.at || ""));
  const tk = Math.max(0.2, ts[0]! - 0.25);
  return {
    el,
    reveal: Math.max(...ts) + 0.8,
    upd(t) {
      const X = x.X(t);
      kickerIn(kick, t, tk);
      rows.forEach((r, i) => {
        const p = P(t, ts[i]!, 0.65, E.expo);
        const b = P(t, ts[i]! + 0.1, 0.5, E.back);
        r.style.clipPath = `inset(0 ${(1 - p) * 100}% 0 0 round 50px)`;
        r.style.opacity = p > 0 ? "1" : "0";
        r.style.transform = `translateX(${-46 * (1 - p)}px)`;
        (r.querySelector(".bul") as HTMLElement).style.transform = `scale(${0.4 + 0.6 * b})`;
      });
      el.style.opacity = String(1 - X);
      el.style.translate = `${-70 * X}px 0`;
    },
  };
};

const badges: Builder<"badges"> = (c, pos, x) => {
  const el = mount("badges", pos, `${c.kicker ? `<div class="kick"></div>` : ""}<div class="rowb"></div>`);
  const kick = el.querySelector<HTMLElement>(".kick");
  if (kick) kick.textContent = c.kicker ?? "";
  const cards = c.cards.map((k) => {
    const b = H(`<div class="badge"><div class="bk">${esc(k.k)}</div><div class="bv">${esc(k.v)}</div></div>`);
    el.querySelector(".rowb")!.appendChild(b);
    return b;
  });
  const ts = c.cards.map((k) => x.tw(k.at || ""));
  return {
    el,
    reveal: Math.max(...ts) + 0.8,
    upd(t) {
      const X = x.X(t);
      kickerIn(kick, t, Math.max(0.2, ts[0]! - 0.25));
      cards.forEach((b, i) => {
        const p = P(t, ts[i]!, 0.7, E.back);
        const o = P(t, ts[i]!, 0.3);
        b.style.opacity = String(o);
        b.style.transform = `translateY(${(1 - p) * 60}px) scale(${0.7 + 0.3 * p})`;
      });
      el.style.opacity = String(1 - X);
    },
  };
};

const stat: Builder<"stat_ring"> = (c, pos, x) => {
  const C = 2 * Math.PI * 205;
  const inner =
    c.kind === "dots"
      ? `<div class="wrap"><div class="disc"><svg class="ring" viewBox="0 0 500 500">${Array.from({ length: c.value }, (_, i) => {
          const a = (i / c.value) * Math.PI * 2;
          return `<circle class="dt" cx="${250 + 205 * Math.cos(a)}" cy="${250 + 205 * Math.sin(a)}" r="15" fill="${x.red}"/>`;
        }).join("")}</svg><div class="num"><span class="nv">0</span></div></div><div class="lab"></div></div>`
      : `<div class="wrap"><div class="disc"><svg class="ring" viewBox="0 0 500 500"><circle cx="250" cy="250" r="205" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="22"/><circle class="arc" cx="250" cy="250" r="205" fill="none" stroke="${x.red}" stroke-width="22" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" style="filter:drop-shadow(0 0 14px ${x.redGlow})"/></svg><div class="num"><span class="nv">0</span>${c.suffix ? `<small>${c.suffix}</small>` : ""}</div></div><div class="lab"></div></div>`;
  const el = mount("stat_ring", pos, inner);
  const nv = el.querySelector<HTMLElement>(".nv")!;
  const lab = el.querySelector<HTMLElement>(".lab")!;
  const disc = el.querySelector<HTMLElement>(".disc")!;
  const arc = el.querySelector<SVGElement>(".arc");
  const dts = [...el.querySelectorAll<SVGElement>(".dt")];
  lab.appendChild(document.createTextNode(c.label));
  if (c.kind === "dots") lab.style.fontSize = "30px";
  const t0 = x.tw(c.at || "");
  return {
    el,
    reveal: t0 + 1.7,
    upd(t) {
      const X = x.X(t);
      const pd = P(t, t0 - 0.1, 0.7, E.expo);
      const pn = P(t, t0 + 0.1, 1.3, E.out);
      disc.style.transform = `scale(${0.7 + 0.3 * pd})`;
      disc.style.opacity = String(pd);
      nv.textContent = String(Math.round(c.value * pn));
      if (arc) arc.style.strokeDashoffset = String(C * (1 - (c.value / 100) * pn));
      dts.forEach((d, i) => {
        const p = P(t, t0 + 0.15 + i * 0.07, 0.35, E.back);
        d.setAttribute("r", String(15 * p));
      });
      const pl = P(t, t0 + 0.7, 0.6, E.expo);
      lab.style.opacity = String(pl);
      lab.style.transform = `translateY(${(1 - pl) * 40}px)`;
      el.style.opacity = String(1 - X);
      el.style.scale = String(1 - 0.06 * X);
    },
  };
};

const clock: Builder<"clock"> = (c, pos, x) => {
  const el = mount("clock", pos, `<div class="cardc"><div class="dg"><span class="h">${c.time[0]}</span><span class="col">:</span><span class="m">${c.time[1]}</span></div><div class="cl">${esc(c.label)}</div><i class="sec"></i></div>`);
  const card = el.querySelector<HTMLElement>(".cardc")!;
  const col = el.querySelector<HTMLElement>(".col")!;
  const dg = el.querySelector<HTMLElement>(".dg")!;
  const sec = el.querySelector<HTMLElement>(".sec")!;
  const cl = el.querySelector<HTMLElement>(".cl")!;
  const t0 = x.tw(c.at || "") - 0.2;
  return {
    el,
    reveal: t0 + 1.4,
    upd(t) {
      const X = x.X(t);
      const p = P(t, t0, 0.7, E.expo);
      card.style.transform = `scale(${0.85 + 0.15 * p})`;
      card.style.opacity = String(p);
      // Parpadeo de arranque y dos puntos intermitentes: dependen solo de `t`.
      const fl = t < t0 + 0.5 ? (Math.floor((t - t0) * 22) % 3 === 1 ? 0.35 : 1) : 1;
      dg.style.opacity = String(fl);
      col.style.opacity = Math.floor(t * 2) % 2 === 0 ? "1" : "0.25";
      sec.style.width = clamp((t - t0) / (x.L - t0)) * 100 + "%";
      const pl = P(t, t0 + 0.5, 0.6);
      cl.style.opacity = String(pl);
      el.style.opacity = String(1 - X);
    },
  };
};

const tags: Builder<"tags"> = (c, pos, x) => {
  const el = mount("tags", pos, `${c.kicker ? `<div class="kick"></div>` : ""}<div class="tg"></div>`);
  const kick = el.querySelector<HTMLElement>(".kick");
  if (kick) kick.textContent = c.kicker ?? "";
  const tgs = c.tags.map((k) => {
    const g = H(`<div class="tag"><i></i>${esc(k.t)}</div>`);
    el.querySelector(".tg")!.appendChild(g);
    return g;
  });
  const ts = c.tags.map((k) => x.tw(k.at || ""));
  return {
    el,
    reveal: Math.max(...ts) + 0.7,
    upd(t) {
      const X = x.X(t);
      kickerIn(kick, t, Math.max(0.2, ts[0]! - 0.25));
      tgs.forEach((g, i) => {
        const p = P(t, ts[i]!, 0.6, E.back);
        const o = P(t, ts[i]!, 0.25);
        g.style.opacity = String(o);
        g.style.transform = `translateY(${(1 - p) * 34}px) scale(${0.8 + 0.2 * p})`;
      });
      el.style.opacity = String(1 - X);
    },
  };
};

const meter: Builder<"meter"> = (c, pos, x) => {
  const labs = ["Baja", "Media", "Alta"];
  const hs = [150, 240, 330];
  const el = mount("meter", pos, `${c.kicker ? `<div class="kick"></div>` : ""}<div class="bars">${labs.map((l, i) => `<div class="bar3 b${i}" style="height:${hs[i]}px">${l}</div>`).join("")}</div>${c.desc ? `<div class="desc"></div>` : ""}`);
  const kick = el.querySelector<HTMLElement>(".kick");
  if (kick) kick.textContent = c.kicker ?? "";
  const bs = [...el.querySelectorAll<HTMLElement>(".bar3")];
  const desc = el.querySelector<HTMLElement>(".desc");
  if (desc) desc.textContent = c.desc ?? "";
  const ts = c.mode === "build" ? c.at.map((a) => x.tw(a)) : [0.3, 0.45, 0.6];
  const ta = c.mode === "on" ? x.tw(c.at[0]) : 0;
  return {
    el,
    reveal: Math.max(...ts) + 0.9,
    upd(t) {
      const X = x.X(t);
      kickerIn(kick, t, Math.max(0.2, ts[0]! - 0.2));
      bs.forEach((b, i) => {
        const p = P(t, ts[i]!, 0.7, E.back);
        b.style.transform = `scaleY(${Math.max(0.001, p)})`;
        b.style.opacity = String(P(t, ts[i]!, 0.2));
        if (c.mode === "on") {
          const a = P(t, ta, 0.5);
          const on = i === c.active;
          b.style.filter = on ? `brightness(${1 + 0.12 * a})` : `grayscale(${0.9 * a}) brightness(${1 - 0.35 * a})`;
          b.style.opacity = String(on ? 1 : 1 - 0.55 * a);
          b.style.transform = `scaleY(${Math.max(0.001, p)}) scale(${on ? 1 + 0.04 * a : 1})`;
        }
      });
      if (desc) {
        const p = P(t, ta + 0.3, 0.6, E.expo);
        desc.style.opacity = String(p);
        desc.style.transform = `translateY(${(1 - p) * 24}px)`;
      }
      el.style.opacity = String(1 - X);
    },
  };
};

const stages: Builder<"stages"> = (c, pos, x) => {
  const el = mount(
    "stages",
    pos,
    `<div class="st">${c.items
      .map((s, i) => `<div class="card"><div class="cn">${esc(s.n)}</div><div class="ct">${esc(s.title)}</div><div class="cs">${esc(s.sub)}</div>${x.drop("wm")}</div>${i < 2 ? '<svg class="arr" viewBox="0 0 54 54"><path d="M10 27h32M30 14l13 13-13 13"/></svg>' : ""}`)
      .join("")}</div>`,
  );
  const cards = [...el.querySelectorAll<HTMLElement>(".card")];
  const arrs = [...el.querySelectorAll<SVGElement>(".arr")];
  const ts = c.items.map((s) => x.tw(s.at));
  return {
    el,
    reveal: Math.max(...ts) + 1,
    upd(t) {
      const X = x.X(t);
      cards.forEach((k, i) => {
        const p = P(t, ts[i]! - 0.1, 0.8, E.expo);
        k.style.opacity = String(p);
        k.style.transform = `translateY(${(1 - p) * 90}px) scale(${0.9 + 0.1 * p})`;
        (k.querySelector(".cn") as HTMLElement).style.transform = `scale(${0.5 + 0.5 * P(t, ts[i]! + 0.1, 0.6, E.back)})`;
      });
      arrs.forEach((a, i) => {
        a.style.opacity = String(P(t, ts[i + 1]! - 0.25, 0.3));
      });
      el.style.opacity = String(1 - X);
    },
  };
};

const compare: Builder<"compare"> = (c, pos, x) => {
  const X1 = '<svg viewBox="0 0 56 56"><path d="M12 12l32 32M44 12L12 44"/></svg>';
  const OK = '<svg viewBox="0 0 56 56"><path class="ck" d="M10 30l14 14 24-26" stroke-dasharray="80" stroke-dashoffset="0"/></svg>';
  const el = mount("compare", pos, `<div class="cp"><div class="cmp bad"><div class="ic">${X1}</div><div><div class="cl1">Incorrecto</div><div class="cl2">${esc(c.bad)}</div></div></div><div class="cmp ok"><div class="ic">${OK}</div><div><div class="cl1">Correcto</div><div class="cl2">${esc(c.ok)}</div></div></div></div>`);
  const bad = el.querySelector<HTMLElement>(".bad")!;
  const ok = el.querySelector<HTMLElement>(".ok")!;
  const ck = el.querySelector<SVGElement>(".ck")!;
  const tb = x.tw(c.atBad);
  const to = x.tw(c.atOk);
  return {
    el,
    reveal: to + 1,
    upd(t) {
      const X = x.X(t);
      const pb = P(t, tb, 0.6, E.back);
      const po = P(t, to, 0.6, E.back);
      const sh = t > tb + 0.35 && t < tb + 0.95 ? Math.sin((t - tb - 0.35) * 60) * (1 - (t - tb - 0.35) / 0.6) * 10 : 0;
      bad.style.opacity = String(P(t, tb, 0.2));
      bad.style.transform = `translateX(${(1 - pb) * -140 + sh}px)`;
      ok.style.opacity = String(P(t, to, 0.2));
      ok.style.transform = `translateX(${(1 - po) * -140}px) scale(${1 + 0.03 * Math.sin(clamp((t - to - 0.5) / 0.6) * Math.PI)})`;
      ck.style.strokeDashoffset = String(80 * (1 - P(t, to + 0.25, 0.5, E.out)));
      el.style.opacity = String(1 - X);
    },
  };
};

const statement: Builder<"statement"> = (c, pos, x) => {
  const el = mount("statement", pos, `${c.kicker ? `<div class="kick"></div>` : ""}${c.lines.map((l) => `<div class="ln${l.sm ? " sm" : ""}"><span class="sl ${l.c || "w"}">${esc(l.t)}</span></div>`).join("")}`);
  const kick = el.querySelector<HTMLElement>(".kick");
  if (kick) kick.textContent = c.kicker ?? "";
  const sls = [...el.querySelectorAll<HTMLElement>(".sl")];
  const ts = c.lines.map((l) => x.tw(l.at || ""));
  return {
    el,
    reveal: Math.max(...ts) + 0.9,
    upd(t) {
      const X = x.X(t);
      kickerIn(kick, t, Math.max(0.2, ts[0]! - 0.3));
      sls.forEach((s, i) => {
        const p = P(t, ts[i]! - 0.05, 0.75, E.expo);
        s.style.transform = `translateY(${(1 - p) * 115}%)`;
        s.style.opacity = p > 0 ? "1" : "0";
      });
      el.style.opacity = String(1 - X);
      el.style.translate = `${-70 * X}px 0`;
    },
  };
};

const end: Builder<"end_card"> = (c, _pos, x) => {
  const el = H(
    `<div class="item end"><svg class="lg" viewBox="0 0 242 86"><use href="#logow" width="242" height="86"/></svg><div class="big">${esc(c.title)}</div><div class="rl"></div><div class="tl">${esc(c.tagline)}</div><div class="fo">${esc(c.footer)}</div></div>`,
  );
  el.style.position = "absolute";
  el.style.inset = "0";
  const lg = el.querySelector<HTMLElement>(".lg")!;
  const big = el.querySelector<HTMLElement>(".big")!;
  const rl = el.querySelector<HTMLElement>(".rl")!;
  const tl = el.querySelector<HTMLElement>(".tl")!;
  const fo = el.querySelector<HTMLElement>(".fo")!;
  const t0 = x.tw(c.at || "") - 0.1;
  return {
    el,
    reveal: t0 + 2.4,
    upd(t) {
      const r = P(t, t0, 0.9, E.expo) * 150;
      el.style.clipPath = `circle(${r}% at 50% 56%)`;
      const pl = P(t, t0 + 0.55, 0.8, E.expo);
      lg.style.opacity = String(pl);
      lg.style.transform = `translateY(${(1 - pl) * 40}px) scale(${0.92 + 0.08 * pl})`;
      const pb = P(t, t0 + 0.9, 0.7, E.expo);
      big.style.opacity = String(pb);
      big.style.transform = `translateY(${(1 - pb) * 50}px)`;
      rl.style.width = P(t, t0 + 1.2, 0.6, E.expo) * 320 + "px";
      const pt = P(t, t0 + 1.4, 0.7);
      tl.style.opacity = String(pt);
      tl.style.transform = `translateY(${(1 - pt) * 20}px)`;
      fo.style.opacity = String(P(t, t0 + 1.8, 0.6));
    },
  };
};

/** Chips persistentes de etapa (antes · durante · después). `first` = entra animado en la primera toma de la etapa. */
const chips: Builder<"tracker_chips"> = (c, _pos, x) => {
  const act = c.active;
  const el = H(
    `<div class="item chips" style="left:120px;top:84px"><div class="trk">${c.names
      .map((name, i) => `<div class="pill ${i < act ? "done" : i === act ? "act" : "fut"}"><span class="n">${i < act ? "✓" : i + 1}</span>${esc(name)}</div>${i < 2 ? '<i class="con"></i>' : ""}`)
      .join("")}</div></div>`,
  );
  const ac = el.querySelectorAll<HTMLElement>(".pill")[act]!;
  return {
    el,
    reveal: 0.9,
    upd(t) {
      const X = x.X(t);
      const p = c.first ? P(t, 0.15, 0.7, E.expo) : 1;
      el.style.opacity = String(p * (1 - X * 0));
      el.style.translate = `0 ${(1 - p) * -40}px`;
      if (c.first) {
        const pu = P(t, 0.7, 0.5, E.back);
        ac.style.transform = `scale(${1 + 0.07 * Math.sin(pu * Math.PI)})`;
      }
    },
  };
};

export const BUILDERS: { [K in GfxTemplateId]: Builder<K> } = {
  key,
  list,
  badges,
  stat_ring: stat,
  clock,
  tags,
  meter,
  stages,
  compare,
  statement,
  end_card: end,
  tracker_chips: chips,
};

export { anchorTime };
