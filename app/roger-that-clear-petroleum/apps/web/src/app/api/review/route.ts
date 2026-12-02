import { ReviewSnapshot } from "@rt/schema";
import { createReview } from "@/lib/review-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Crea el link de revisión del cliente (spec §7.2): guarda una copia del guion y devuelve el token firmado (14 días).
 * **[A CONFIRMAR]** En la etapa local no hay autenticación; con auth (F0) solo la podrá llamar el productor.
 */
export async function POST(req: Request): Promise<Response> {
  const parsed = ReviewSnapshot.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "BAD_REQUEST", message: "El guion no es válido para compartir: hace falta al menos una toma." }, { status: 400 });
  const r = await createReview(parsed.data);
  return Response.json(r);
}
