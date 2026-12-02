import type { GfxTemplateId } from "@rt/schema";

type Props = Record<string, unknown>;

/** Contenido inicial de cada plantilla (para «agregar gráfica» y para cambiar de plantilla). */
export function defaultProps(t: GfxTemplateId): Props {
  switch (t) {
    case "key":
      return { kicker: "", title: "Concepto clave", sub: "" };
    case "list":
      return { kicker: "Lista", rows: [{ t: "Primer punto" }, { t: "Segundo punto" }] };
    case "badges":
      return { kicker: "", cards: [{ k: "Norma", v: "000" }] };
    case "stat_ring":
      return { kind: "ring", value: 50, suffix: "%", label: "Dato" };
    case "clock":
      return { time: ["00", "00"], label: "Hora" };
    case "tags":
      return { kicker: "", tags: [{ t: "Etiqueta" }] };
    case "meter":
      return { kicker: "Magnitud", mode: "build", at: ["baja", "media", "alta"] };
    case "stages":
      return {
        items: [
          { n: "1", title: "Antes", sub: "Preparación", at: "antes" },
          { n: "2", title: "Durante", sub: "Respuesta", at: "durante" },
          { n: "3", title: "Después", sub: "Recuperación", at: "despu" },
        ],
      };
    case "compare":
      return { bad: "Lo incorrecto", ok: "Lo correcto", atBad: "error", atOk: "correcto" };
    case "statement":
      return { kicker: "", lines: [{ t: "Frase destacada", c: "w" }] };
    case "end_card":
      return { title: "Cierre", tagline: "", footer: "" };
    case "tracker_chips":
      return { active: 0, first: true, names: ["Antes", "Durante", "Después"] };
  }
}

const str = (v: unknown): string => (typeof v === "string" ? v : "");
const arr = (v: unknown): Props[] => (Array.isArray(v) ? (v as Props[]) : []);

/** Patrón (regex en texto) que dispara la primera aparición de la gráfica. */
export function primaryAnchor(t: GfxTemplateId, p: Props): string | undefined {
  switch (t) {
    case "key":
    case "stat_ring":
    case "clock":
    case "end_card":
      return typeof p.at === "string" ? p.at : undefined;
    case "list":
      return arr(p.rows)[0]?.at as string | undefined;
    case "badges":
      return arr(p.cards)[0]?.at as string | undefined;
    case "tags":
      return arr(p.tags)[0]?.at as string | undefined;
    case "statement":
      return arr(p.lines)[0]?.at as string | undefined;
    case "stages":
      return arr(p.items)[0]?.at as string | undefined;
    case "compare":
      return typeof p.atBad === "string" ? p.atBad : undefined;
    case "meter":
      return Array.isArray(p.at) ? (p.at[0] as string | undefined) : undefined;
    case "tracker_chips":
      return undefined;
  }
}

/** Cambia la palabra gatillo principal (la que mueve el editor de G6). */
export function withPrimaryAnchor(t: GfxTemplateId, p: Props, at: string): Props {
  const first = (list: unknown, key = "at"): Props[] => arr(list).map((x, i) => (i === 0 ? { ...x, [key]: at } : x));
  switch (t) {
    case "key":
    case "stat_ring":
    case "clock":
    case "end_card":
      return { ...p, at };
    case "list":
      return { ...p, rows: first(p.rows) };
    case "badges":
      return { ...p, cards: first(p.cards) };
    case "tags":
      return { ...p, tags: first(p.tags) };
    case "statement":
      return { ...p, lines: first(p.lines) };
    case "stages":
      return { ...p, items: first(p.items) };
    case "compare":
      return { ...p, atBad: at };
    case "meter":
      return { ...p, at: Array.isArray(p.at) ? p.at.map((x, i) => (i === 0 ? at : x)) : [at] };
    case "tracker_chips":
      return p;
  }
}

/** Textos de una gráfica sin importar la plantilla: un título y una lista de ítems. */
export function extractText(t: GfxTemplateId, p: Props): { title: string; items: string[] } {
  switch (t) {
    case "key":
      return { title: str(p.title) || str(p.kicker), items: str(p.sub) ? [str(p.sub)] : [] };
    case "list":
      return { title: str(p.kicker), items: arr(p.rows).map((r) => str(r.t)) };
    case "badges":
      return { title: str(p.kicker), items: arr(p.cards).map((c) => `${str(c.k)} ${str(c.v)}`.trim()) };
    case "stat_ring":
      return { title: str(p.label), items: [`${str(p.value) || p.value}${str(p.suffix)}`] };
    case "clock":
      return { title: str(p.label), items: [`${(p.time as string[] | undefined)?.join(":") ?? ""}`] };
    case "tags":
      return { title: str(p.kicker), items: arr(p.tags).map((x) => str(x.t)) };
    case "stages":
      return { title: "", items: arr(p.items).map((x) => str(x.title)) };
    case "compare":
      return { title: "", items: [str(p.bad), str(p.ok)] };
    case "statement":
      return { title: str(p.kicker), items: arr(p.lines).map((l) => str(l.t)) };
    case "end_card":
      return { title: str(p.title), items: [str(p.tagline), str(p.footer)].filter(Boolean) };
    case "meter":
      return { title: str(p.kicker), items: str(p.desc) ? [str(p.desc)] : [] };
    case "tracker_chips":
      return { title: "", items: Array.isArray(p.names) ? (p.names as string[]) : [] };
  }
}

/**
 * Cambia de plantilla conservando el texto (spec §10.4: «cuando los esquemas son compatibles»).
 * Los disparadores (`at`) se descartan: los elementos entran con la voz hasta que se vuelvan a elegir.
 */
export function convertProps(from: GfxTemplateId, to: GfxTemplateId, p: Props): Props {
  if (from === to) return p;
  const { title, items } = extractText(from, p);
  const d = defaultProps(to);
  const clean = (s: string) => s.trim();
  switch (to) {
    case "key":
      return { ...d, title: clean(title || items[0] || "") || "Concepto clave", sub: items[title ? 0 : 1] ?? "" };
    case "list":
      return { ...d, kicker: title, rows: (items.length ? items : ["Primer punto"]).slice(0, 6).map((t) => ({ t })) };
    case "badges":
      return { ...d, kicker: title, cards: (items.length ? items : ["000"]).slice(0, 4).map((v) => ({ k: "Dato", v })) };
    case "tags":
      return { ...d, kicker: title, tags: (items.length ? items : ["Etiqueta"]).slice(0, 6).map((t) => ({ t })) };
    case "statement":
      return { ...d, kicker: "", lines: [title, ...items].filter(Boolean).slice(0, 3).map((t, i) => ({ t, c: i === 1 ? "r" : "w" })) };
    case "compare":
      return { ...d, bad: items[0] ?? title, ok: items[1] ?? "" };
    case "stat_ring":
      return { ...d, label: title || items[0] || "Dato" };
    case "clock":
      return { ...d, label: title || items[0] || "Hora" };
    case "end_card":
      return { ...d, title: title || items[0] || "Cierre", tagline: items[0] && title ? items[0] : "" };
    case "meter":
      return { ...d, kicker: title };
    case "stages":
    case "tracker_chips":
      return d;
  }
}
