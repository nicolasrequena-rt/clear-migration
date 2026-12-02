import fs from "node:fs";
import { z } from "zod";
import { summarize, syncVoices, type VoiceSync } from "@rt/sync";
import { decodeEnvelope } from "@rt/sync/node";
import { DEFAULT_MEDIA_ROOT, MediaPathError, resolveMediaPath } from "@/lib/media-path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

const Body = z.object({
  /** Edit (mp4 o audio) relativo a la carpeta de medios. */
  edit: z.string().min(1),
  takes: z
    .array(
      z.object({
        take: z.number().int().positive(),
        /** Voz de la toma, relativa a la carpeta de medios. */
        vo: z.string().min(1),
        /** Segundo del edit donde se espera que arranque (acota la búsqueda). */
        expectedStart: z.number().nonnegative().optional(),
      }),
    )
    .min(1)
    .max(300),
  windowSec: z.number().positive().max(120).optional(),
});

export interface SyncResponse {
  results: VoiceSync[];
  summary: ReturnType<typeof summarize>;
  editSeconds: number;
}

/**
 * Sincronización voz↔edit (spec §7.7): decodifica el audio del edit y de cada voz con ffmpeg y las ubica por
 * correlación cruzada normalizada de envolventes. Solo lee archivos de la carpeta de medios; no gasta créditos.
 */
export async function POST(req: Request): Promise<Response> {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "BAD_REQUEST", message: "Pedido inválido: hace falta el edit y la lista de tomas con su voz." }, { status: 400 });
  const { edit, takes, windowSec } = parsed.data;
  const root = process.env.RT_MEDIA_ROOT ?? DEFAULT_MEDIA_ROOT;

  let editPath: string;
  let voPaths: string[];
  try {
    editPath = resolveMediaPath(root, edit).abs;
    voPaths = takes.map((t) => resolveMediaPath(root, t.vo).abs);
  } catch (e) {
    return Response.json({ error: "BAD_PATH", message: e instanceof MediaPathError ? e.message : "Ruta inválida" }, { status: 400 });
  }
  const missing = [editPath, ...voPaths].find((p) => !fs.existsSync(p));
  if (missing) return Response.json({ error: "NOT_FOUND", message: "No se encontró un archivo. ¿Está montado el Shared Drive? (RT_MEDIA_ROOT)" }, { status: 404 });

  try {
    const editEnv = await decodeEnvelope(editPath);
    const voices = [];
    for (let i = 0; i < takes.length; i++) voices.push({ take: takes[i]!.take, envelope: await decodeEnvelope(voPaths[i]!), expectedStart: takes[i]!.expectedStart });
    const results = syncVoices(editEnv, voices, { windowSec });
    const body: SyncResponse = { results, summary: summarize(results), editSeconds: editEnv.values.length * editEnv.hopSec };
    return Response.json(body);
  } catch (e) {
    const message = e instanceof Error ? e.message : "No se pudo sincronizar";
    const noFfmpeg = /No se pudo ejecutar ffmpeg/.test(message);
    return Response.json({ error: noFfmpeg ? "NO_FFMPEG" : "SYNC_FAILED", message }, { status: noFfmpeg ? 503 : 500 });
  }
}
