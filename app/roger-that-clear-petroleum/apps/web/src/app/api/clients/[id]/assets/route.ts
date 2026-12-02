import { ASSET_RULES, ClientAssetKind } from "@rt/schema";
import { defaultsFor } from "@/lib/client-defaults";
import { fail } from "@/lib/client-http";
import { addUpload, ClientStoreError } from "@/lib/client-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 120;

const text = (f: FormDataEntryValue | null): string | undefined => (typeof f === "string" && f.trim() ? f : undefined);

/**
 * Sube un archivo del cliente (multipart): `file`, `kind` y, según el tipo, `name`, `code` (plates), `description`
 * (ancla del personaje o prompt de la plate), `variant` (hoja A/B) y `role` (música). Se valida extensión, contenido y tamaño.
 */
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }): Promise<Response> {
  const { id } = await ctx.params;
  try {
    const form = await req.formData().catch(() => null);
    const file = form?.get("file");
    const kind = ClientAssetKind.safeParse(form?.get("kind"));
    if (!form || !(file instanceof File) || !kind.success) throw new ClientStoreError("Falta el archivo o el tipo (manual, logo, personaje, plate o música).");
    // Se corta antes de leer todo en memoria si ya declara ser más grande que el máximo.
    if (file.size > ASSET_RULES[kind.data].maxMB * 1024 * 1024) throw new ClientStoreError(`${ASSET_RULES[kind.data].label}: el archivo pasa el máximo de ${ASSET_RULES[kind.data].maxMB} MB.`, 413);
    const variant = text(form.get("variant"));
    const role = text(form.get("role"));
    const r = await addUpload(
      id,
      {
        kind: kind.data,
        originalName: file.name,
        bytes: Buffer.from(await file.arrayBuffer()),
        name: text(form.get("name")),
        code: text(form.get("code")),
        description: text(form.get("description")),
        variant: variant === "A" || variant === "B" ? variant : undefined,
        role: role === "intro" || role === "final" || role === "loop" || role === "otro" ? role : undefined,
      },
      defaultsFor(id, new URL(req.url).searchParams),
    );
    return Response.json(r);
  } catch (e) {
    return fail(e);
  }
}
