import { defaultsFor } from "@/lib/client-defaults";
import { fail } from "@/lib/client-http";
import { getProfile, patchProfile } from "@/lib/client-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Perfil del cliente (marca, voz y lista de archivos). Se crea la primera vez. */
export async function GET(req: Request, ctx: { params: Promise<{ id: string }> }): Promise<Response> {
  const { id } = await ctx.params;
  try {
    return Response.json(await getProfile(id, defaultsFor(id, new URL(req.url).searchParams)));
  } catch (e) {
    return fail(e);
  }
}

/** Cambia colores, tipografía y voz de ElevenLabs. */
export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }): Promise<Response> {
  const { id } = await ctx.params;
  try {
    return Response.json(await patchProfile(id, await req.json().catch(() => null), defaultsFor(id, new URL(req.url).searchParams)));
  } catch (e) {
    return fail(e);
  }
}
