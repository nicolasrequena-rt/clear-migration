import { defaultsFor } from "@/lib/client-defaults";
import { fail } from "@/lib/client-http";
import { patchAsset, removeAsset } from "@/lib/client-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string; assetId: string }> };

/** Cambia el nombre, código, descripción, hoja o rol de un archivo. */
export async function PATCH(req: Request, ctx: Ctx): Promise<Response> {
  const { id, assetId } = await ctx.params;
  try {
    return Response.json(await patchAsset(id, assetId, await req.json().catch(() => null), defaultsFor(id, new URL(req.url).searchParams)));
  } catch (e) {
    return fail(e);
  }
}

/** Quita un archivo. Si estaba subido se borra del disco; si es de la carpeta de medios solo se quita la referencia. */
export async function DELETE(req: Request, ctx: Ctx): Promise<Response> {
  const { id, assetId } = await ctx.params;
  try {
    return Response.json(await removeAsset(id, assetId, defaultsFor(id, new URL(req.url).searchParams)));
  } catch (e) {
    return fail(e);
  }
}
