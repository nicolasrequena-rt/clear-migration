import { z } from "zod";
import { approve, ReviewInputError } from "@/lib/review-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request, ctx: { params: Promise<{ token: string }> }): Promise<Response> {
  const { token } = await ctx.params;
  const b = z.object({ name: z.string().max(80).optional() }).safeParse(await req.json().catch(() => ({})));
  try {
    return Response.json(await approve(token, b.success ? b.data.name : undefined));
  } catch (e) {
    if (e instanceof ReviewInputError) return Response.json({ error: "REJECTED", message: e.message }, { status: 400 });
    throw e;
  }
}
