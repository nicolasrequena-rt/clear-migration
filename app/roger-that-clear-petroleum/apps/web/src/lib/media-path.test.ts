import path from "node:path";
import { describe, expect, it } from "vitest";
import { MediaPathError, mediaUrl, parseRange, resolveMediaPath } from "./media-path";

const root = path.resolve("/srv/media");

describe("resolveMediaPath", () => {
  it("resuelve archivos permitidos adentro de la carpeta de medios", () => {
    const r = resolveMediaPath(root, "PROYECTO/03_AI/00_IMAGENES/FIRST_FRAMES/FF_S01_V01.png");
    expect(r.type).toBe("image/png");
    expect(r.abs.startsWith(root)).toBe(true);
    expect(resolveMediaPath(root, "a/b.mp4").type).toBe("video/mp4");
    expect(resolveMediaPath(root, "a/b.MP3").type).toBe("audio/mpeg");
  });

  it("rechaza salir de la carpeta, rutas absolutas y tipos no permitidos", () => {
    for (const bad of ["../secreto.mp4", "a/../../x.png", "/etc/passwd.png", "C:/Windows/x.png", "C:\\x.png", "a/b.exe", "a/b.json", "a/b", "", "a/b.png\0.exe", "..\\x.png"]) {
      expect(() => resolveMediaPath(root, bad), bad).toThrow(MediaPathError);
    }
  });

  it("acepta barras invertidas de Windows dentro de la carpeta", () => {
    expect(resolveMediaPath(root, "a\\b\\c.png").abs).toBe(path.resolve(root, "a/b/c.png"));
  });
});

describe("parseRange", () => {
  it("rangos de bytes del navegador (video/audio)", () => {
    expect(parseRange("bytes=0-", 1000)).toEqual({ start: 0, end: 999 });
    expect(parseRange("bytes=100-199", 1000)).toEqual({ start: 100, end: 199 });
    expect(parseRange("bytes=900-5000", 1000)).toEqual({ start: 900, end: 999 });
    expect(parseRange("bytes=-100", 1000)).toEqual({ start: 900, end: 999 });
  });
  it("ignora lo inválido", () => {
    expect(parseRange(null, 1000)).toBeNull();
    expect(parseRange("bytes=2000-", 1000)).toBeNull();
    expect(parseRange("bytes=5-1", 1000)).toBeNull();
    expect(parseRange("items=0-1", 1000)).toBeNull();
  });
});

describe("mediaUrl", () => {
  it("codifica la ruta y pide miniatura con w", () => {
    expect(mediaUrl("a b/c.png", 480)).toBe("/api/media?p=a%20b%2Fc.png&w=480");
    expect(mediaUrl(undefined)).toBeNull();
  });
});

describe("referencias de medios del cliente", () => {
  it("una referencia del cliente apunta a su archivo; una ruta normal, a /api/media", async () => {
    const { clientMediaRef, mediaSrc } = await import("./media-path");
    expect(mediaSrc(clientMediaRef("clear-petroleum", "0123456789ab"))).toBe("/api/clients/clear-petroleum/assets/0123456789ab/file");
    expect(mediaSrc("a/b.mp3")).toBe("/api/media?p=a%2Fb.mp3");
    expect(mediaSrc(undefined)).toBeNull();
    expect(mediaSrc("client:x/no-es-un-id")).toBeNull();
  });
});
