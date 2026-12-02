import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { ReviewSnapshot, type ReviewApproval, type ReviewComment } from "@rt/schema";

/**
 * Revisión del cliente: link firmado (HMAC) sin cuenta, y almacenamiento de las respuestas en disco.
 * Es el almacenamiento de la etapa local (F0 lo pasa a Postgres): `apps/web/.data/` no se commitea.
 * El link es `<id>.<vence>.<firma>`; el guion y las respuestas viven en el servidor, así el link es corto.
 */

export const DAY_MS = 86_400_000;
export const MAX_COMMENTS = 300;
export const MAX_BODY = 2000;

const dataDir = (): string => process.env.RT_DATA_DIR ?? path.join(process.cwd(), ".data");

let cachedSecret: { dir: string; key: string } | null = null;

/** `REVIEW_SECRET`, o una clave aleatoria que se genera una vez y se guarda en `.data/` (así los links sobreviven a los reinicios). */
async function secret(): Promise<string> {
  if (process.env.REVIEW_SECRET) return process.env.REVIEW_SECRET;
  const dir = dataDir();
  if (cachedSecret?.dir === dir) return cachedSecret.key;
  const file = path.join(dir, "review-secret");
  let key: string;
  try {
    key = (await fs.readFile(file, "utf8")).trim();
  } catch {
    key = crypto.randomBytes(32).toString("hex");
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(file, key, { mode: 0o600, flag: "wx" }).catch(async () => void (key = (await fs.readFile(file, "utf8")).trim()));
  }
  cachedSecret = { dir, key };
  return key;
}

const b64 = (buf: Buffer): string => buf.toString("base64url");

export async function signToken(id: string, expSec: number): Promise<string> {
  const mac = crypto.createHmac("sha256", await secret()).update(`${id}.${expSec}`).digest();
  return `${id}.${expSec}.${b64(mac)}`;
}

export type TokenCheck = { ok: true; id: string; expSec: number } | { ok: false; reason: "invalido" | "vencido" };

export async function verifyToken(token: string, nowMs = Date.now()): Promise<TokenCheck> {
  const m = /^([0-9a-f]{16})\.(\d{9,12})\.([A-Za-z0-9_-]{43})$/.exec(token);
  if (!m) return { ok: false, reason: "invalido" };
  const [, id, exp, sig] = m as unknown as [string, string, string, string];
  const expected = await signToken(id, Number(exp));
  const a = Buffer.from(expected.split(".")[2]!);
  const b = Buffer.from(sig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return { ok: false, reason: "invalido" };
  if (Number(exp) * 1000 < nowMs) return { ok: false, reason: "vencido" };
  return { ok: true, id, expSec: Number(exp) };
}

interface ReviewFile {
  id: string;
  createdAt: string;
  expiresAt: string;
  snapshot: ReviewSnapshot;
  comments: ReviewComment[];
  approval: ReviewApproval | null;
}

const fileOf = (id: string): string => path.join(dataDir(), "reviews", `${id}.json`);

async function save(r: ReviewFile): Promise<void> {
  await fs.mkdir(path.dirname(fileOf(r.id)), { recursive: true });
  const tmp = `${fileOf(r.id)}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(r));
  await fs.rename(tmp, fileOf(r.id));
}

export async function createReview(snapshot: unknown, ttlDays = 14, nowMs = Date.now()): Promise<{ token: string; expiresAt: string }> {
  const snap = ReviewSnapshot.parse(snapshot);
  const id = crypto.randomBytes(8).toString("hex");
  const expMs = nowMs + ttlDays * DAY_MS;
  const expSec = Math.floor(expMs / 1000);
  const expiresAt = new Date(expSec * 1000).toISOString();
  await save({ id, createdAt: new Date(nowMs).toISOString(), expiresAt, snapshot: snap, comments: [], approval: null });
  return { token: await signToken(id, expSec), expiresAt };
}

export type ReadResult = { ok: true; review: ReviewFile } | { ok: false; reason: "invalido" | "vencido" | "no_existe" };

export async function readReview(token: string, nowMs = Date.now()): Promise<ReadResult> {
  const v = await verifyToken(token, nowMs);
  if (!v.ok) return v;
  try {
    return { ok: true, review: JSON.parse(await fs.readFile(fileOf(v.id), "utf8")) as ReviewFile };
  } catch {
    return { ok: false, reason: "no_existe" };
  }
}

export class ReviewInputError extends Error {}

/** Un comentario del cliente. El código de toma tiene que existir en el guion que vio. */
export async function addComment(token: string, input: { shotId?: string | null; body: string; author?: string }, nowMs = Date.now()): Promise<ReviewComment> {
  const r = await readReview(token, nowMs);
  if (!r.ok) throw new ReviewInputError("El link no es válido o venció.");
  const body = (input.body ?? "").trim();
  if (body.length === 0 || body.length > MAX_BODY) throw new ReviewInputError(`El comentario tiene que tener entre 1 y ${MAX_BODY} caracteres.`);
  const shotId = input.shotId ?? null;
  if (shotId !== null && !r.review.snapshot.takes.some((t) => t.shotId === shotId)) throw new ReviewInputError("Esa toma no existe en el guion.");
  if (r.review.comments.length >= MAX_COMMENTS) throw new ReviewInputError("Se llegó al máximo de comentarios de este link.");
  const c: ReviewComment = {
    id: `rv_${crypto.randomBytes(6).toString("hex")}`,
    shotId,
    author: (input.author ?? "").trim().slice(0, 80) || "Revisor del cliente",
    body,
    at: new Date(nowMs).toISOString(),
  };
  await save({ ...r.review, comments: [...r.review.comments, c] });
  return c;
}

export async function approve(token: string, name?: string, nowMs = Date.now()): Promise<ReviewApproval> {
  const r = await readReview(token, nowMs);
  if (!r.ok) throw new ReviewInputError("El link no es válido o venció.");
  const approval: ReviewApproval = r.review.approval ?? { at: new Date(nowMs).toISOString(), name: (name ?? "").trim().slice(0, 80) || "Revisor del cliente" };
  await save({ ...r.review, approval });
  return approval;
}
