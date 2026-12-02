import crypto from "node:crypto";
import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import {
  ASSET_RULES,
  ClientAssetPatch,
  ClientProfile,
  ClientProfilePatch,
  MIME_BY_EXT,
  emptyClientProfile,
  type ClientAsset,
  type ClientAssetKind,
} from "@rt/schema";

/**
 * Almacenamiento de los perfiles de cliente (Ajustes del cliente) en disco: `apps/web/.data/clients/<id>/` con `profile.json`
 * y los archivos subidos en `files/`. Es la etapa local (F0 lo pasa a Postgres + S3). El manual de marca vive acá y NO se
 * envía a ningún servicio externo.
 */

export const MAX_ASSETS = 300;
export const dataDir = (): string => process.env.RT_DATA_DIR ?? path.join(process.cwd(), ".data");

export class ClientStoreError extends Error {
  constructor(
    message: string,
    public readonly status = 400,
  ) {
    super(message);
    this.name = "ClientStoreError";
  }
}

export const isClientId = (id: string): boolean => /^[a-z0-9][a-z0-9-]{0,59}$/.test(id);
const isAssetId = (id: string): boolean => /^[0-9a-f]{12}$/.test(id);

const dirOf = (clientId: string): string => {
  if (!isClientId(clientId)) throw new ClientStoreError("Cliente inválido", 400);
  return path.join(dataDir(), "clients", clientId);
};

// Un candado por cliente: dos subidas a la vez no se pisan el `profile.json`.
const locks = new Map<string, Promise<unknown>>();
async function withLock<T>(clientId: string, fn: () => Promise<T>): Promise<T> {
  const prev = locks.get(clientId) ?? Promise.resolve();
  const next = prev.then(fn, fn);
  locks.set(clientId, next.catch(() => undefined));
  return next;
}

export interface ProfileDefaults {
  primary: string;
  secondary?: string;
  /** Assets con los que arranca un cliente que ya tiene material en la carpeta de medios (Clear Petroleum). */
  seed?: () => Pick<ClientProfile, "brand" | "voice" | "assets"> | null;
}

async function readProfile(clientId: string): Promise<ClientProfile | null> {
  try {
    const raw = JSON.parse(await fs.readFile(path.join(dirOf(clientId), "profile.json"), "utf8"));
    const p = ClientProfile.safeParse(raw);
    return p.success ? p.data : null;
  } catch {
    return null;
  }
}

async function writeProfile(p: ClientProfile): Promise<void> {
  const dir = dirOf(p.clientId);
  await fs.mkdir(dir, { recursive: true });
  const file = path.join(dir, "profile.json");
  const tmp = `${file}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(p, null, 2));
  await fs.rename(tmp, file);
}

/** El perfil del cliente; si no existe, se crea con los valores por defecto (y el material inicial, si lo hay). */
export async function getProfile(clientId: string, defaults: ProfileDefaults): Promise<ClientProfile> {
  return withLock(clientId, async () => {
    const existing = await readProfile(clientId);
    if (existing) return existing;
    const base = emptyClientProfile(clientId, defaults.primary, defaults.secondary);
    const seed = defaults.seed?.();
    const created: ClientProfile = seed ? { ...base, brand: { ...base.brand, ...seed.brand }, voice: { ...base.voice, ...seed.voice }, assets: seed.assets } : base;
    await writeProfile(created);
    return created;
  });
}

export async function patchProfile(clientId: string, patch: unknown, defaults: ProfileDefaults): Promise<ClientProfile> {
  const parsed = ClientProfilePatch.safeParse(patch);
  if (!parsed.success) throw new ClientStoreError("Los datos del cliente no son válidos: revisá los colores (#RRGGBB) y la voz.");
  const cur = await getProfile(clientId, defaults);
  return withLock(clientId, async () => {
    const next: ClientProfile = {
      ...cur,
      brand: { ...cur.brand, ...parsed.data.brand },
      voice: { ...cur.voice, ...parsed.data.voice, ...(parsed.data.voice?.id !== undefined ? { id: parsed.data.voice.id?.trim() || null } : {}) },
      updatedAt: new Date().toISOString(),
    };
    await writeProfile(next);
    return next;
  });
}

// ---------------------------------------------------------------- validación de archivos

const extOf = (name: string): string => path.extname(name).toLowerCase();

/** Que el contenido sea de verdad lo que dice la extensión (no alcanza con confiar en el nombre). */
export function sniff(ext: string, b: Buffer): boolean {
  const starts = (...bytes: number[]) => bytes.every((v, i) => b[i] === v);
  switch (ext) {
    case ".png":
      return starts(0x89, 0x50, 0x4e, 0x47);
    case ".jpg":
    case ".jpeg":
      return starts(0xff, 0xd8, 0xff);
    case ".webp":
      return b.subarray(0, 4).toString("latin1") === "RIFF" && b.subarray(8, 12).toString("latin1") === "WEBP";
    case ".pdf":
      return b.subarray(0, 5).toString("latin1") === "%PDF-";
    case ".mp3":
      return b.subarray(0, 3).toString("latin1") === "ID3" || (b[0] === 0xff && (b[1]! & 0xe0) === 0xe0);
    case ".wav":
      return b.subarray(0, 4).toString("latin1") === "RIFF" && b.subarray(8, 12).toString("latin1") === "WAVE";
    case ".svg":
      return /<svg[\s>]/i.test(b.subarray(0, 2000).toString("utf8"));
    default:
      return false;
  }
}

/** Un SVG que se muestra en el navegador no puede traer scripts ni manejadores de eventos. */
export function svgIsSafe(text: string): boolean {
  return !/<script|<foreignObject|\son\w+\s*=|javascript:|<!ENTITY/i.test(text);
}

export function checkUpload(kind: ClientAssetKind, originalName: string, bytes: Buffer): { ext: string; mime: string } {
  const rule = ASSET_RULES[kind];
  const ext = extOf(originalName);
  if (!rule.exts.includes(ext)) throw new ClientStoreError(`${rule.label}: solo se aceptan archivos ${rule.exts.join(", ")}.`, 415);
  if (bytes.length === 0) throw new ClientStoreError("El archivo está vacío.");
  if (bytes.length > rule.maxMB * 1024 * 1024) throw new ClientStoreError(`${rule.label}: el archivo pasa el máximo de ${rule.maxMB} MB.`, 413);
  if (!sniff(ext, bytes)) throw new ClientStoreError(`El contenido no coincide con un archivo ${ext}.`, 415);
  if (ext === ".svg" && !svgIsSafe(bytes.toString("utf8"))) throw new ClientStoreError("El SVG tiene scripts o elementos no permitidos.", 415);
  return { ext, mime: MIME_BY_EXT[ext]! };
}

/** Duración de un audio con ffmpeg (`Duration: 00:00:40.05` en stderr). Mejor esfuerzo: sin ffmpeg devuelve null. */
export function probeDuration(file: string): Promise<number | null> {
  const bin = process.env.FFMPEG_PATH ?? "ffmpeg";
  return new Promise((resolve) => {
    let err = "";
    const child = spawn(bin, ["-hide_banner", "-i", file], { stdio: ["ignore", "ignore", "pipe"] });
    child.stderr.on("data", (c: Buffer) => (err += c.toString()));
    child.on("error", () => resolve(null));
    child.on("close", () => {
      const m = /Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/.exec(err);
      resolve(m ? Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) : null);
    });
  });
}

// ---------------------------------------------------------------- assets

export interface UploadInput {
  kind: ClientAssetKind;
  originalName: string;
  bytes: Buffer;
  name?: string;
  code?: string;
  description?: string;
  variant?: "A" | "B";
  role?: "intro" | "final" | "loop" | "otro";
}

export async function addUpload(clientId: string, input: UploadInput, defaults: ProfileDefaults): Promise<{ profile: ClientProfile; asset: ClientAsset }> {
  const { ext, mime } = checkUpload(input.kind, input.originalName, input.bytes);
  const cur = await getProfile(clientId, defaults);
  return withLock(clientId, async () => {
    const profile = (await readProfile(clientId)) ?? cur;
    if (profile.assets.length >= MAX_ASSETS) throw new ClientStoreError(`Se llegó al máximo de ${MAX_ASSETS} archivos por cliente.`);
    const id = crypto.randomBytes(6).toString("hex");
    const stored = `${id}${ext}`;
    const dir = path.join(dirOf(clientId), "files");
    await fs.mkdir(dir, { recursive: true });
    const abs = path.join(dir, stored);
    await fs.writeFile(abs, input.bytes);

    const baseName = (input.name ?? "").trim() || path.basename(input.originalName, ext).replace(/[_-]+/g, " ").trim() || "Sin nombre";
    const meta = ClientAssetPatch.safeParse({ name: baseName.slice(0, 120), code: input.code?.trim().toUpperCase() || undefined, description: input.description?.trim() || undefined, variant: input.variant, role: input.role });
    if (!meta.success) {
      await fs.rm(abs, { force: true });
      throw new ClientStoreError("Los datos del archivo no son válidos (el código de plate es del estilo P9 o P23B).");
    }
    if (input.kind === "plate") {
      const code = meta.data.code;
      if (!code) {
        await fs.rm(abs, { force: true });
        throw new ClientStoreError("Cada plate necesita un código, por ejemplo P9.");
      }
      if (profile.assets.some((a) => a.kind === "plate" && a.code?.toLowerCase() === code.toLowerCase())) {
        await fs.rm(abs, { force: true });
        throw new ClientStoreError(`Ya hay una plate ${code}. Borrala o usá otro código.`, 409);
      }
    }
    const durationSec = input.kind === "music" ? ((await probeDuration(abs)) ?? undefined) : undefined;
    // Un logo nuevo reemplaza al anterior; el manual también.
    const replaced = input.kind === "logo" || input.kind === "manual" ? profile.assets.filter((a) => a.kind === input.kind) : [];
    const asset: ClientAsset = {
      id,
      kind: input.kind,
      ...meta.data,
      name: meta.data.name ?? baseName,
      ...(durationSec ? { durationSec } : {}),
      file: { source: "upload", path: stored, mime, size: input.bytes.length, originalName: input.originalName.slice(0, 200) },
      addedAt: new Date().toISOString(),
    };
    const next: ClientProfile = { ...profile, assets: [...profile.assets.filter((a) => !replaced.includes(a)), asset], updatedAt: asset.addedAt };
    await writeProfile(next);
    for (const r of replaced) if (r.file.source === "upload") await fs.rm(path.join(dir, r.file.path), { force: true });
    return { profile: next, asset };
  });
}

export async function patchAsset(clientId: string, assetId: string, patch: unknown, defaults: ProfileDefaults): Promise<ClientProfile> {
  if (!isAssetId(assetId)) throw new ClientStoreError("Archivo inválido");
  const raw = patch && typeof patch === "object" ? { ...(patch as Record<string, unknown>) } : patch;
  if (raw && typeof raw === "object" && typeof (raw as { code?: unknown }).code === "string") (raw as { code: string }).code = (raw as { code: string }).code.trim().toUpperCase();
  const parsed = ClientAssetPatch.safeParse(raw);
  if (!parsed.success) throw new ClientStoreError("Los datos del archivo no son válidos (el código de plate es del estilo P9 o P23B).");
  const cur = await getProfile(clientId, defaults);
  return withLock(clientId, async () => {
    const profile = (await readProfile(clientId)) ?? cur;
    const a = profile.assets.find((x) => x.id === assetId);
    if (!a) throw new ClientStoreError("No existe ese archivo", 404);
    const code = parsed.data.code;
    if (code && a.kind === "plate" && profile.assets.some((x) => x.id !== a.id && x.kind === "plate" && x.code?.toLowerCase() === code.toLowerCase())) throw new ClientStoreError(`Ya hay una plate ${code}.`, 409);
    const next: ClientProfile = { ...profile, assets: profile.assets.map((x) => (x.id === assetId ? { ...x, ...parsed.data } : x)), updatedAt: new Date().toISOString() };
    await writeProfile(next);
    return next;
  });
}

export async function removeAsset(clientId: string, assetId: string, defaults: ProfileDefaults): Promise<ClientProfile> {
  if (!isAssetId(assetId)) throw new ClientStoreError("Archivo inválido");
  const cur = await getProfile(clientId, defaults);
  return withLock(clientId, async () => {
    const profile = (await readProfile(clientId)) ?? cur;
    const a = profile.assets.find((x) => x.id === assetId);
    if (!a) throw new ClientStoreError("No existe ese archivo", 404);
    const next: ClientProfile = { ...profile, assets: profile.assets.filter((x) => x.id !== assetId), updatedAt: new Date().toISOString() };
    await writeProfile(next);
    // Los archivos que son de la carpeta de medios no se tocan: solo se quita la referencia.
    if (a.file.source === "upload") await fs.rm(path.join(dirOf(clientId), "files", a.file.path), { force: true });
    return next;
  });
}

/** Dónde está el archivo de un asset, para servirlo. Los `media` se resuelven adentro de la carpeta de medios, nunca afuera. */
export function assetFile(clientId: string, a: ClientAsset, mediaRoot: string): { abs: string; mime: string } {
  if (a.file.source === "upload") {
    if (!/^[0-9a-f]{12}\.[a-z0-9]{2,4}$/.test(a.file.path)) throw new ClientStoreError("Archivo inválido", 400);
    return { abs: path.join(dirOf(clientId), "files", a.file.path), mime: a.file.mime };
  }
  const rel = a.file.path.replace(/\\/g, "/");
  const ext = extOf(rel);
  const mime = MIME_BY_EXT[ext];
  if (!mime || rel.startsWith("/") || /^[A-Za-z]:/.test(rel) || rel.split("/").some((s) => s === "..")) throw new ClientStoreError("Ruta fuera de la carpeta de medios", 400);
  const base = path.resolve(mediaRoot);
  const abs = path.resolve(base, rel);
  if (!abs.startsWith(base + path.sep)) throw new ClientStoreError("Ruta fuera de la carpeta de medios", 400);
  return { abs, mime };
}
