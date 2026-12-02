import { DEFAULT_MEDIA_ROOT, MediaPathError, resolveMediaPath } from "@/lib/media-path";
import { serveFile } from "@/lib/serve-file";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Sirve los medios reales del proyecto (frames, clips, voces) desde la carpeta de medios, con soporte de `Range`
 * para video/audio y miniaturas de las imágenes (los first frames pesan 5–10 MB). Solo para desarrollo local:
 * en producción los assets salen de S3 con URLs firmadas (fase F0).
 */
export async function GET(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const root = process.env.RT_MEDIA_ROOT ?? DEFAULT_MEDIA_ROOT;
  let file: { abs: string; type: string };
  try {
    file = resolveMediaPath(root, url.searchParams.get("p") ?? "");
  } catch (e) {
    return new Response(e instanceof MediaPathError ? e.message : "Ruta inválida", { status: 400 });
  }
  return serveFile(req, file.abs, file.type);
}
