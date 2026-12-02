import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Readable } from "node:stream";
import { parseRange } from "@/lib/media-path";

export interface ServeOptions {
  /** Si se pasa, el navegador lo descarga con ese nombre (manual de marca). */
  attachmentName?: string;
  /** Cache-Control. Los archivos subidos cambian, así que el cliente usa uno corto. */
  maxAgeSec?: number;
}

/**
 * Sirve un archivo del disco con soporte de `Range` (video y audio), miniaturas de imágenes (`?w=`, en webp, cacheadas en la
 * carpeta temporal) y cabeceras seguras: `nosniff` siempre y, para SVG, un `sandbox` que impide ejecutar nada aunque el archivo
 * se abra directo.
 */
export async function serveFile(req: Request, abs: string, type: string, opts: ServeOptions = {}): Promise<Response> {
  let stat: fs.Stats;
  try {
    stat = await fs.promises.stat(abs);
    if (!stat.isFile()) throw new Error("no es un archivo");
  } catch {
    return new Response("No se encontró el archivo. ¿Está montado el Shared Drive? (RT_MEDIA_ROOT)", { status: 404 });
  }
  const maxAge = opts.maxAgeSec ?? 3600;
  const safe: Record<string, string> = { "X-Content-Type-Options": "nosniff", "Cache-Control": `public, max-age=${maxAge}` };
  if (type === "image/svg+xml") safe["Content-Security-Policy"] = "sandbox; default-src 'none'; style-src 'unsafe-inline'";
  if (opts.attachmentName) safe["Content-Disposition"] = `attachment; filename*=UTF-8''${encodeURIComponent(opts.attachmentName)}`;

  const url = new URL(req.url);
  const w = Number(url.searchParams.get("w") ?? 0);
  if (w > 0 && type.startsWith("image/") && type !== "image/svg+xml") {
    const width = Math.min(Math.max(Math.round(w), 64), 1920);
    const key = crypto.createHash("sha1").update(`${abs}|${stat.mtimeMs}|${width}`).digest("hex");
    const dir = path.join(os.tmpdir(), "rt-thumbs");
    const cached = path.join(dir, `${key}.webp`);
    try {
      if (!fs.existsSync(cached)) {
        fs.mkdirSync(dir, { recursive: true });
        const sharp = (await import("sharp")).default;
        await sharp(abs).resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toFile(cached);
      }
      return new Response(Readable.toWeb(fs.createReadStream(cached)) as ReadableStream, { headers: { ...safe, "Content-Type": "image/webp" } });
    } catch {
      // Sin sharp o con un error de decodificación: se sirve el original.
    }
  }

  const range = parseRange(req.headers.get("range"), stat.size);
  const headers = { ...safe, "Content-Type": type, "Accept-Ranges": "bytes" };
  if (range) {
    const stream = fs.createReadStream(abs, { start: range.start, end: range.end });
    return new Response(Readable.toWeb(stream) as ReadableStream, { status: 206, headers: { ...headers, "Content-Range": `bytes ${range.start}-${range.end}/${stat.size}`, "Content-Length": String(range.end - range.start + 1) } });
  }
  return new Response(Readable.toWeb(fs.createReadStream(abs)) as ReadableStream, { headers: { ...headers, "Content-Length": String(stat.size) } });
}
