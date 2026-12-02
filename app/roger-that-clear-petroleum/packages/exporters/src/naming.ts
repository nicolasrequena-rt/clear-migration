/**
 * Convención de nombres de entrega (spec Apéndice C): `RT_<CLIENTE>_<PROYECTO>_<TIPO>_<ID>_<MODELO>_V##`.
 * Una sola fuente para el render, el XML y el ZIP: si cambia acá, cambia en todos.
 */

const FROM = "ÁÀÄÂÉÈËÊÍÌÏÎÓÒÖÔÚÙÜÛÑ";
const TO = "AAAAEEEEIIIIOOOOUUUUN";

const stripAccents = (s: string): string => [...s.toUpperCase()].map((c) => (FROM.includes(c) ? TO[FROM.indexOf(c)]! : c)).join("");

/** «Ley · Decreto · ISO» → «LEY-DECRETO-ISO». */
export function slugName(s: string): string {
  return stripAccents(s)
    .replace(/[^A-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

/** «Clear Petroleum» → «CLEAR_PETROLEUM»; «Seguridad en planta · ISO 45001» → «SEGURIDAD_EN_PLANTA_ISO_45001». */
export function slugKey(s: string): string {
  return stripAccents(s)
    .replace(/[^A-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

export interface NamingOptions {
  /** CLEAR_PETROLEUM */
  client: string;
  /** PLAN_DE_EVACUACION */
  project: string;
  /** V01 */
  version?: string;
}

const base = (n: NamingOptions) => `RT_${n.client}_${n.project}`;
const v = (n: NamingOptions) => n.version ?? "V01";
const pad2 = (n: number) => String(n).padStart(2, "0");

export const gfxIndividualName = (n: NamingOptions, take: number, label: string): string => `${base(n)}_GFX_T${pad2(take)}_${slugName(label)}_PRORES4444.mov`;
export const gfxFullName = (n: NamingOptions): string => `${base(n)}_GRAFICAS_COMPLETO_ALPHA_PRORES4444_${v(n)}.mov`;
export const clipName = (n: NamingOptions, take: number, model = "KLING40", ver = "V01"): string => `${base(n)}_CLIP_S${pad2(take)}_${model}_${ver}.mp4`;
export const voiceName = (n: NamingOptions, take: number): string => `${base(n)}_VO_S${pad2(take)}_ELEVENV4_V01.mp3`;
export const musicName = (n: NamingOptions, what: string, model = "ELEVENMUSIC"): string => `${base(n)}_MUSICA_${slugName(what).replace(/-/g, "_")}_${model}_V01.mp3`;
export const editXmlName = (n: NamingOptions, tag = "VO_SUAVE"): string => `${base(n)}_EDIT_${v(n)}_${tag}.xml`;
export const gfxXmlName = (n: NamingOptions): string => `${base(n)}_GRAFICAS_PREMIERE_${v(n)}.xml`;

/** Subcarpetas del ZIP de entrega: de acá salen las rutas relativas del XML (se relinkea con `mediaRoot`). */
export const FOLDERS = {
  clips: "CLIPS",
  voice: "VO",
  music: "MUSICA",
  gfx: "GRAFICAS/INDIVIDUALES",
} as const;
