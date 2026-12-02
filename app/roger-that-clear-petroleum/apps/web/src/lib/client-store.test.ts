import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { ClientAsset } from "@rt/schema";
import { addUpload, assetFile, ClientStoreError, getProfile, patchAsset, patchProfile, removeAsset, sniff, svgIsSafe, type ProfileDefaults } from "./client-store";

const PNG = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), Buffer.alloc(64, 1)]);
const MP3 = Buffer.concat([Buffer.from("ID3"), Buffer.alloc(64, 2)]);
const PDF = Buffer.concat([Buffer.from("%PDF-1.7\n"), Buffer.alloc(64, 3)]);
const SVG = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M0 0h10v10z"/></svg>');
const D: ProfileDefaults = { primary: "#D41920", secondary: "#003745" };

let dir = "";
beforeAll(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), "rt-clients-"));
  process.env.RT_DATA_DIR = dir;
  process.env.FFMPEG_PATH = path.join(dir, "no-existe-ffmpeg"); // la duración queda sin medir: el test no depende de ffmpeg
});
afterAll(() => {
  delete process.env.RT_DATA_DIR;
  delete process.env.FFMPEG_PATH;
  fs.rmSync(dir, { recursive: true, force: true });
});

const filesOf = (id: string) => {
  try {
    return fs.readdirSync(path.join(dir, "clients", id, "files"));
  } catch {
    return [];
  }
};

describe("perfil del cliente", () => {
  it("se crea con los colores por defecto y la voz vacía", async () => {
    const p = await getProfile("acme", D);
    expect(p.brand).toEqual({ primary: "#D41920", secondary: "#003745" });
    expect(p.voice).toEqual({ id: null, name: null, model: "eleven_v4" });
    expect(p.assets).toEqual([]);
  });

  it("arranca con el material inicial si hay (Clear Petroleum)", async () => {
    const seeded: ClientAsset = { id: "a".repeat(12), kind: "plate", code: "P9", name: "Cabina", file: { source: "media", path: "x/P9.png", mime: "image/png", size: 0, originalName: "P9.png" }, addedAt: "2026-01-01T00:00:00Z" };
    const p = await getProfile("seeded", { ...D, seed: () => ({ brand: { primary: "#112233" }, voice: { id: "VID", name: "Voz", model: "eleven_v4" }, assets: [seeded] }) });
    expect(p.brand.primary).toBe("#112233");
    expect(p.voice.id).toBe("VID");
    expect(p.assets).toHaveLength(1);
    // La segunda vez lee lo guardado: el seed no pisa lo que cambió la persona.
    await patchProfile("seeded", { voice: { name: "Otra" } }, D);
    expect((await getProfile("seeded", { ...D, seed: () => null })).voice.name).toBe("Otra");
  });

  it("guarda colores y voz, y rechaza lo inválido", async () => {
    const p = await patchProfile("acme", { brand: { primary: "#0A8F5B" }, voice: { id: "  YjsM1DmhZqJjoj4T2qy2 ", name: "RT_ACME_MALE" } }, D);
    expect(p.brand.primary).toBe("#0A8F5B");
    expect(p.brand.secondary).toBe("#003745");
    expect(p.voice).toMatchObject({ id: "YjsM1DmhZqJjoj4T2qy2", name: "RT_ACME_MALE" });
    await expect(patchProfile("acme", { brand: { primary: "rojo" } }, D)).rejects.toBeInstanceOf(ClientStoreError);
    expect((await patchProfile("acme", { voice: { id: "   " } }, D)).voice.id).toBeNull();
  });

  it("rechaza ids de cliente con rutas", async () => {
    await expect(getProfile("../etc", D)).rejects.toBeInstanceOf(ClientStoreError);
    await expect(getProfile("A B", D)).rejects.toBeInstanceOf(ClientStoreError);
  });
});

describe("archivos subidos", () => {
  it("guarda una plate con su código y no deja repetirlo", async () => {
    const { asset } = await addUpload("acme", { kind: "plate", originalName: "cabina.png", bytes: PNG, name: "Cabina de descanso", code: "P9", description: "Interior de cabina" }, D);
    expect(asset).toMatchObject({ kind: "plate", code: "P9", name: "Cabina de descanso" });
    expect(filesOf("acme")).toContain(`${asset.id}.png`);
    await expect(addUpload("acme", { kind: "plate", originalName: "otra.png", bytes: PNG, code: "p9" }, D)).rejects.toMatchObject({ status: 409 });
    await expect(addUpload("acme", { kind: "plate", originalName: "sin-codigo.png", bytes: PNG }, D)).rejects.toBeInstanceOf(ClientStoreError);
    // el archivo de un intento fallido no queda huérfano
    expect(filesOf("acme")).toHaveLength(1);
  });

  it("valida extensión, contenido y tamaño", async () => {
    await expect(addUpload("acme", { kind: "character", originalName: "x.exe", bytes: PNG }, D)).rejects.toMatchObject({ status: 415 });
    await expect(addUpload("acme", { kind: "character", originalName: "falso.png", bytes: Buffer.from("no soy una imagen") }, D)).rejects.toMatchObject({ status: 415 });
    await expect(addUpload("acme", { kind: "manual", originalName: "m.pdf", bytes: Buffer.alloc(0) }, D)).rejects.toBeInstanceOf(ClientStoreError);
    await expect(addUpload("acme", { kind: "logo", originalName: "grande.png", bytes: Buffer.concat([PNG, Buffer.alloc(9 * 1024 * 1024)]) }, D)).rejects.toMatchObject({ status: 413 });
    await expect(addUpload("acme", { kind: "logo", originalName: "malo.svg", bytes: Buffer.from('<svg viewBox="0 0 1 1"><script>alert(1)</script></svg>') }, D)).rejects.toMatchObject({ status: 415 });
  });

  it("el logo y el manual nuevos reemplazan a los anteriores (y borran el archivo viejo)", async () => {
    const a = await addUpload("acme", { kind: "logo", originalName: "logo.svg", bytes: SVG }, D);
    const b = await addUpload("acme", { kind: "logo", originalName: "logo2.png", bytes: PNG }, D);
    expect(b.profile.assets.filter((x) => x.kind === "logo")).toHaveLength(1);
    expect(filesOf("acme")).not.toContain(`${a.asset.id}.svg`);
    await addUpload("acme", { kind: "manual", originalName: "manual.pdf", bytes: PDF }, D);
    const m2 = await addUpload("acme", { kind: "manual", originalName: "manual-v2.pdf", bytes: PDF }, D);
    expect(m2.profile.assets.filter((x) => x.kind === "manual")).toHaveLength(1);
  });

  it("personajes con hoja A y B, y música con su rol", async () => {
    const a = await addUpload("acme", { kind: "character", originalName: "yamila.png", bytes: PNG, name: "Yamila", variant: "A", description: "Yamila, 23, short and sturdy" }, D);
    const b = await addUpload("acme", { kind: "character", originalName: "yamila-rostro.png", bytes: PNG, name: "Yamila", variant: "B" }, D);
    expect([a.asset.variant, b.asset.variant]).toEqual(["A", "B"]);
    const m = await addUpload("acme", { kind: "music", originalName: "intro.mp3", bytes: MP3, name: "Intro tensa", role: "intro" }, D);
    expect(m.asset).toMatchObject({ kind: "music", role: "intro", name: "Intro tensa" });
  });

  it("varias subidas a la vez no se pisan", async () => {
    const before = (await getProfile("paralelo", D)).assets.length;
    await Promise.all(Array.from({ length: 6 }, (_, i) => addUpload("paralelo", { kind: "plate", originalName: `p${i}.png`, bytes: PNG, code: `P${i + 1}` }, D)));
    expect((await getProfile("paralelo", D)).assets.length).toBe(before + 6);
    expect(filesOf("paralelo")).toHaveLength(6);
  });

  it("edita los datos de un archivo y borra el archivo al quitarlo", async () => {
    const { asset } = await addUpload("editar", { kind: "plate", originalName: "p.png", bytes: PNG, code: "P1" }, D);
    const p = await patchAsset("editar", asset.id, { name: "Oficina", code: "P2", description: "Prompt de plate" }, D);
    expect(p.assets[0]).toMatchObject({ name: "Oficina", code: "P2" });
    await expect(patchAsset("editar", asset.id, { code: "no-es-codigo" }, D)).rejects.toBeInstanceOf(ClientStoreError);
    await expect(patchAsset("editar", "0".repeat(12), { name: "x" }, D)).rejects.toMatchObject({ status: 404 });
    const after = await removeAsset("editar", asset.id, D);
    expect(after.assets).toEqual([]);
    expect(filesOf("editar")).toEqual([]);
  });

  it("al quitar un archivo que es de la carpeta de medios solo se borra la referencia", async () => {
    const media = path.join(dir, "media");
    fs.mkdirSync(media, { recursive: true });
    fs.writeFileSync(path.join(media, "P9.png"), PNG);
    const linked: ClientAsset = { id: "b".repeat(12), kind: "plate", code: "P9", name: "Cabina", file: { source: "media", path: "P9.png", mime: "image/png", size: 0, originalName: "P9.png" }, addedAt: "2026-01-01T00:00:00Z" };
    await getProfile("enlazado", { ...D, seed: () => ({ brand: { primary: "#112233" }, voice: { id: null, name: null, model: "eleven_v4" }, assets: [linked] }) });
    await removeAsset("enlazado", linked.id, D);
    expect(fs.existsSync(path.join(media, "P9.png"))).toBe(true);
  });
});

describe("dónde está cada archivo", () => {
  const up = { id: "c".repeat(12), kind: "plate", name: "x", file: { source: "upload", path: `${"c".repeat(12)}.png`, mime: "image/png", size: 1, originalName: "x.png" }, addedAt: "" } as ClientAsset;
  const linked = (p: string) => ({ ...up, file: { source: "media", path: p, mime: "image/png", size: 0, originalName: "x" } }) as ClientAsset;

  it("los subidos viven en la carpeta del cliente", () => {
    expect(assetFile("acme", up, "/m").abs).toBe(path.join(dir, "clients", "acme", "files", `${"c".repeat(12)}.png`));
  });

  it("los enlazados se resuelven adentro de la carpeta de medios y nunca afuera", () => {
    expect(assetFile("acme", linked("a/b/P9.png"), "/media").abs).toBe(path.resolve("/media", "a/b/P9.png"));
    for (const bad of ["../x.png", "/etc/passwd.png", "C:/x.png", "a/../../x.png", "a/script.exe"]) expect(() => assetFile("acme", linked(bad), "/media"), bad).toThrow(ClientStoreError);
  });

  it("un asset subido con un nombre de archivo raro se rechaza", () => {
    expect(() => assetFile("acme", { ...up, file: { ...up.file, path: "../../secreto.png" } }, "/m")).toThrow(ClientStoreError);
  });
});

describe("contenido de los archivos", () => {
  it("reconoce cada formato por sus primeros bytes", () => {
    expect(sniff(".png", PNG)).toBe(true);
    expect(sniff(".png", MP3)).toBe(false);
    expect(sniff(".mp3", MP3)).toBe(true);
    expect(sniff(".mp3", Buffer.from([0xff, 0xfb, 0x90, 0x00]))).toBe(true);
    expect(sniff(".pdf", PDF)).toBe(true);
    expect(sniff(".svg", SVG)).toBe(true);
    expect(sniff(".jpg", Buffer.from([0xff, 0xd8, 0xff, 0xe0]))).toBe(true);
  });

  it("un SVG con scripts, eventos o entidades no es seguro", () => {
    expect(svgIsSafe(SVG.toString())).toBe(true);
    for (const bad of ["<svg><script>1</script></svg>", '<svg onload="x()"/>', '<svg><a href="javascript:x"/></svg>', "<svg><foreignObject/></svg>"]) expect(svgIsSafe(bad), bad).toBe(false);
  });
});
