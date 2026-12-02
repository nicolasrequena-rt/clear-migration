import { z } from "zod";
import { addComment, ReviewInputError } from "@/lib/review-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const Body = z.object({ shotId: z.string().max(20).nullable().optional(), body: z.string(), author: z.string().max(80).optional() });

export async function POST(req: Request, ctx: { params: Promise<{ token: string }> }): Promise<Response> {
  const { token } = await ctx.params;
  const b = Body.safeParse(await req.json().catch(() => null));
  if (!b.success) return Response.json({ error: "BAD_REQUEST", message: "Falta el comentario." }, { status: 400 });
  try {
    return Response.json(await addComment(token, b.data));
  } catch (e) {
    if (e instanceof ReviewInputError) return Response.json({ error: "REJECTED", message: e.message }, { status: 400 });
    throw e;
  }
}
