import { readReview } from "@/lib/review-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STATUS = { invalido: 404, vencido: 410, no_existe: 404 } as const;

/** Lo que respondió el cliente hasta ahora (la app del productor lo trae a G1). */
export async function GET(_req: Request, ctx: { params: Promise<{ token: string }> }): Promise<Response> {
  const { token } = await ctx.params;
  const r = await readReview(token);
  if (!r.ok) return Response.json({ error: r.reason.toUpperCase(), message: r.reason === "vencido" ? "El link venció." : "El link no es válido." }, { status: STATUS[r.reason] });
  return Response.json({ comments: r.review.comments, approval: r.review.approval, expiresAt: r.review.expiresAt });
}
