import { defaultsFor, mediaRoot } from "@/lib/client-defaults";
import { fail } from "@/lib/client-http";
import { assetFile, ClientStoreError, getProfile } from "@/lib/client-store";
import { serveFile } from "@/lib/serve-file";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * El archivo de un asset: imágenes (con `?w=` para miniatura), audio con `Range` y el manual de marca como descarga.
 * El manual solo se entrega a quien lo pide acá; la app no lo manda a ningún modelo ni servicio.
 */
export async function GET(req: Request, ctx: { params: Promise<{ id: string; assetId: string }> }): Promise<Response> {
  const { id, assetId } = await ctx.params;
  try {
    const profile = await getProfile(id, defaultsFor(id, new URL(req.url).searchParams));
    const a = profile.assets.find((x) => x.id === assetId);
    if (!a) throw new ClientStoreError("No existe ese archivo", 404);
    const f = assetFile(id, a, mediaRoot());
    // Los archivos subidos pueden reemplazarse: cache corta. Los de la carpeta de medios no cambian seguido.
    return serveFile(req, f.abs, f.mime, { attachmentName: a.kind === "manual" ? a.file.originalName : undefined, maxAgeSec: a.file.source === "upload" ? 60 : 3600 });
  } catch (e) {
    return fail(e);
  }
}
