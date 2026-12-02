import path from "node:path";

/**
 * Resolución segura de rutas de medios: `/api/media?p=…` solo sirve archivos de video, audio e imagen
 * que estén **adentro** de la carpeta de medios configurada (`RT_MEDIA_ROOT`). Nunca sale de ahí.
 */

export const MEDIA_TYPES: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
};

export const DEFAULT_MEDIA_ROOT = "H:/Shared drives/028_CLEAR_PETROLEUM";

export class MediaPathError extends Error {}

/** Devuelve la ruta absoluta y el tipo, o lanza `MediaPathError`. */
export function resolveMediaPath(root: string, rel: string): { abs: string; type: string } {
  if (!rel || rel.includes("\0")) throw new MediaPathError("Ruta vacía");
  const clean = rel.replace(/\\/g, "/");
  if (clean.startsWith("/") || /^[A-Za-z]:/.test(clean)) throw new MediaPathError("La ruta tiene que ser relativa a la carpeta de medios");
  if (clean.split("/").some((s) => s === "..")) throw new MediaPathError("Ruta fuera de la carpeta de medios");
  const type = MEDIA_TYPES[path.extname(clean).toLowerCase()];
  if (!type) throw new MediaPathError("Tipo de archivo no permitido");
  const base = path.resolve(root);
  const abs = path.resolve(base, clean);
  if (abs !== base && !abs.startsWith(base + path.sep)) throw new MediaPathError("Ruta fuera de la carpeta de medios");
  return { abs, type };
}

/** «bytes=0-» / «bytes=100-200» → rango dentro de `size`, o null si no es válido. */
export function parseRange(header: string | null, size: number): { start: number; end: number } | null {
  const m = /^bytes=(\d*)-(\d*)$/.exec(header ?? "");
  if (!m || (m[1] === "" && m[2] === "")) return null;
  let start: number;
  let end: number;
  if (m[1] === "") {
    const n = Number(m[2]);
    start = Math.max(0, size - n);
    end = size - 1;
  } else {
    start = Number(m[1]);
    end = m[2] === "" ? size - 1 : Math.min(Number(m[2]), size - 1);
  }
  return start <= end && start < size ? { start, end } : null;
}

/** URL para el navegador. `w` = ancho máximo (miniatura para las imágenes). */
export function mediaUrl(rel: string | undefined, w?: number): string | null {
  return rel ? `/api/media?p=${encodeURIComponent(rel)}${w ? `&w=${w}` : ""}` : null;
}

/** Referencia a un archivo de la biblioteca del cliente (Ajustes del cliente), para guardarla en un clip del timeline. */
export const clientMediaRef = (clientId: string, assetId: string): string => `client:${clientId}/${assetId}`;

/** URL para el navegador de una referencia de medio: de la carpeta de medios (`/api/media`) o de la biblioteca del cliente. */
export function mediaSrc(ref: string | undefined | null, w?: number): string | null {
  if (!ref) return null;
  if (ref.startsWith("client:")) {
    const [clientId, assetId] = ref.slice("client:".length).split("/");
    return clientId && assetId && /^[0-9a-f]{12}$/.test(assetId) ? `/api/clients/${encodeURIComponent(clientId)}/assets/${assetId}/file` : null;
  }
  return mediaUrl(ref, w);
}
