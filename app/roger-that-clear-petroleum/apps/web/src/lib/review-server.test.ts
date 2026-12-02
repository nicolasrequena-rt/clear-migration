import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { addComment, approve, createReview, DAY_MS, MAX_BODY, readReview, ReviewInputError, signToken, verifyToken } from "./review-server";

const snap = {
  title: "Plan de evacuación",
  clientName: "Clear Petroleum",
  accent: "#D41920",
  takes: [
    { shotId: "SC00-01", module: "Intro", title: "Cabina", narration: "Son las tres de la mañana.", seconds: 4 },
    { shotId: "SC01-02", module: "Plan", title: "Plan", narration: "Un plan controla la emergencia.", seconds: 5 },
  ],
};

let dir = "";
beforeAll(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), "rt-review-"));
  process.env.RT_DATA_DIR = dir;
  delete process.env.REVIEW_SECRET;
});
afterAll(() => {
  delete process.env.RT_DATA_DIR;
  fs.rmSync(dir, { recursive: true, force: true });
});

describe("token firmado", () => {
  it("un link recién creado se lee y trae el guion", async () => {
    const { token } = await createReview(snap);
    const r = await readReview(token);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.review.snapshot.takes).toHaveLength(2);
  });

  it("rechaza una firma alterada, un id cambiado y basura", async () => {
    const { token } = await createReview(snap);
    const [id, exp, sig] = token.split(".") as [string, string, string];
    expect((await verifyToken(`${id}.${exp}.${sig.slice(0, -1)}${sig.endsWith("A") ? "B" : "A"}`)).ok).toBe(false);
    expect((await verifyToken(`${"0".repeat(16)}.${exp}.${sig}`)).ok).toBe(false);
    expect((await verifyToken(`${id}.${Number(exp) + 99999}.${sig}`)).ok).toBe(false);
    expect((await verifyToken("hola")).ok).toBe(false);
    expect(await readReview("../../etc/passwd")).toEqual({ ok: false, reason: "invalido" });
  });

  it("vence a los 14 días", async () => {
    const now = Date.now();
    const { token } = await createReview(snap, 14, now);
    expect((await readReview(token, now + 13 * DAY_MS)).ok).toBe(true);
    expect(await readReview(token, now + 15 * DAY_MS)).toEqual({ ok: false, reason: "vencido" });
  });

  it("un token bien firmado de un link que no existe da «no_existe»", async () => {
    const t = await signToken("a".repeat(16), Math.floor(Date.now() / 1000) + 1000);
    expect(await readReview(t)).toEqual({ ok: false, reason: "no_existe" });
  });

  it("la clave se guarda y se reutiliza (los links sobreviven a un reinicio)", async () => {
    const t1 = await signToken("b".repeat(16), 1_900_000_000);
    expect(fs.existsSync(path.join(dir, "review-secret"))).toBe(true);
    expect(await signToken("b".repeat(16), 1_900_000_000)).toBe(t1);
  });
});

describe("respuestas del cliente", () => {
  it("guarda comentarios por toma y generales", async () => {
    const { token } = await createReview(snap);
    await addComment(token, { shotId: "SC01-02", body: "Confirmar el nombre del decreto", author: "Gabriela" });
    await addComment(token, { body: "Todo bien en general" });
    const r = await readReview(token);
    if (!r.ok) throw new Error("no ok");
    expect(r.review.comments.map((c) => [c.shotId, c.author])).toEqual([["SC01-02", "Gabriela"], [null, "Revisor del cliente"]]);
  });

  it("valida el largo, la toma y el link", async () => {
    const { token } = await createReview(snap);
    await expect(addComment(token, { body: "   " })).rejects.toBeInstanceOf(ReviewInputError);
    await expect(addComment(token, { body: "x".repeat(MAX_BODY + 1) })).rejects.toBeInstanceOf(ReviewInputError);
    await expect(addComment(token, { shotId: "SC99-99", body: "hola" })).rejects.toBeInstanceOf(ReviewInputError);
    await expect(addComment("basura", { body: "hola" })).rejects.toBeInstanceOf(ReviewInputError);
  });

  it("aprobar es idempotente: no pisa la primera aprobación", async () => {
    const { token } = await createReview(snap);
    const a = await approve(token, "Gabriela", Date.now());
    const b = await approve(token, "Otra persona", Date.now() + 1000);
    expect(b).toEqual(a);
    expect(a.name).toBe("Gabriela");
  });

  it("no acepta un guion inválido al crear", async () => {
    await expect(createReview({ ...snap, takes: [] })).rejects.toThrow();
    await expect(createReview({ ...snap, accent: "rojo" })).rejects.toThrow();
  });
});
