import type { ClientProfile } from "@rt/schema";

/**
 * Lo que el perfil del cliente le aporta al trabajo de Claude y a la generación: las plates ya cargadas (se reutilizan por su
 * código), las hojas de personaje con su ancla literal, y la voz. **El manual de marca no entra acá**: no sale del servidor.
 */
export interface ClientLibrary {
  plates: { id: string; name: string; prompt?: string; assetId: string }[];
  characters: { name: string; anchor?: string; sheets: { assetId: string; variant: "A" | "B" }[] }[];
  voice: { id: string | null; name: string | null; model: string };
}

const key = (s: string): string =>
  s
    .replace(/\([^)]*\)?/g, "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim()
    .toLowerCase();

export function clientLibrary(profile: Pick<ClientProfile, "assets" | "voice">): ClientLibrary {
  const plates = profile.assets
    .filter((a) => a.kind === "plate" && a.code)
    .map((a) => ({ id: a.code!, name: a.name, ...(a.description ? { prompt: a.description } : {}), assetId: a.id }))
    .sort((a, b) => a.id.localeCompare(b.id, "es", { numeric: true }));
  const byName = new Map<string, ClientLibrary["characters"][number]>();
  for (const a of profile.assets.filter((x) => x.kind === "character")) {
    const cur = byName.get(a.name) ?? { name: a.name, sheets: [] };
    cur.sheets.push({ assetId: a.id, variant: a.variant ?? "A" });
    if (a.description && !cur.anchor) cur.anchor = a.description;
    byName.set(a.name, cur);
  }
  const characters = [...byName.values()].sort((a, b) => a.name.localeCompare(b.name, "es"));
  return { plates, characters, voice: profile.voice };
}

/**
 * Las anclas literales de los personajes de una toma. Las anotaciones entre paréntesis («Gabriela (solo manos)») no impiden
 * encontrar al personaje; los que no tienen hoja cargada se devuelven en `missing` (hay que cargarla en Ajustes del cliente).
 */
export function anchorsFor(characters: string[], lib: Pick<ClientLibrary, "characters">): { found: { name: string; anchor: string }[]; missing: string[] } {
  const found: { name: string; anchor: string }[] = [];
  const missing: string[] = [];
  const seen = new Set<string>();
  for (const raw of characters) {
    const k = key(raw);
    if (!k || seen.has(k)) continue;
    seen.add(k);
    const c = lib.characters.find((x) => key(x.name) === k || key(x.name).split(/\s+/)[0] === k.split(/\s+/)[0]);
    if (c?.anchor) found.push({ name: c.name, anchor: c.anchor });
    else if (!c) missing.push(raw.replace(/\([^)]*\)?/g, "").trim());
  }
  return { found, missing };
}
