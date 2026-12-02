import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { ClientProfile } from "@rt/schema";
import { CLEAR_PROFILE_SEED } from "./clear-profile";
import { DEFAULT_MEDIA_ROOT } from "./plan-workspace";

describe("perfil inicial de Clear Petroleum", () => {
  const seed = CLEAR_PROFILE_SEED();

  it("es un perfil válido con la voz del proyecto y los colores de la marca", () => {
    const p = ClientProfile.parse({ clientId: "clear-petroleum", version: 1, ...seed, updatedAt: "2026-01-01T00:00:00Z" });
    expect(p.voice).toEqual({ id: "YjsM1DmhZqJjoj4T2qy2", name: "RT_CLEAR_PETROLEUM_MALE", model: "eleven_v4" });
    expect(p.brand.primary).toBe("#D41920");
    expect(p.brand.secondary).toBe("#003745");
  });

  it("trae el manual, 13 hojas de personaje, plates con código único y las 2 pistas de música", () => {
    const by = (k: string) => seed.assets.filter((a) => a.kind === k);
    expect(by("manual")).toHaveLength(1);
    expect(by("character")).toHaveLength(13);
    expect(by("music").map((m) => m.role)).toEqual(["intro", "final"]);
    const codes = by("plate").map((a) => a.code);
    expect(new Set(codes).size).toBe(codes.length);
    expect(codes).toEqual(expect.arrayContaining(["P9", "P23B", "P8C"]));
    expect(new Set(seed.assets.map((a) => a.id)).size).toBe(seed.assets.length);
  });

  it("los personajes principales traen su ancla de prompt", () => {
    const yamila = seed.assets.find((a) => a.kind === "character" && a.name === "Yamila")!;
    expect(yamila.description).toMatch(/Yamila, 23/);
  });

  it("los archivos enlazados existen en la carpeta de medios", () => {
    for (const a of seed.assets) expect(fs.existsSync(`${DEFAULT_MEDIA_ROOT}/${a.file.path}`), a.file.path).toBe(true);
  });
});
