"use client";

import { useState } from "react";
import { formatMinSec, type ReviewApproval, type ReviewComment, type ReviewSnapshot } from "@rt/schema";
import { Button, Status, TextArea, deriveClientTheme, themeToCssVars } from "@rt/ui";

interface Props {
  token: string;
  snapshot: ReviewSnapshot;
  initial: { comments: ReviewComment[]; approval: ReviewApproval | null };
  expiresAt: string;
}

async function post<T>(url: string, body: unknown): Promise<{ ok: true; data: T } | { ok: false; message: string }> {
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = (await r.json()) as T & { message?: string };
    return r.ok ? { ok: true, data } : { ok: false, message: data.message ?? "No se pudo enviar." };
  } catch {
    return { ok: false, message: "No hay conexión. Probá de nuevo." };
  }
}

/**
 * Revisión del cliente (spec §7.2): link firmado, sin cuenta. Solo lectura del guion + comentarios por toma +
 * «Aprobar contenido técnico». Usa la marca del cliente del proyecto. Lo que se envía queda guardado en el servidor.
 */
export function ClientReview({ token, snapshot, initial, expiresAt }: Props) {
  const [comments, setComments] = useState<ReviewComment[]>(initial.comments);
  const [approval, setApproval] = useState<ReviewApproval | null>(initial.approval);
  const [open, setOpen] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const theme = themeToCssVars(deriveClientTheme(snapshot.accent, { deep: snapshot.deep, softAlpha: 0.12 }));
  const modules = [...new Set(snapshot.takes.map((t) => t.module))];
  const total = snapshot.takes.reduce((a, t) => a + t.seconds, 0);
  const api = `/api/review/${encodeURIComponent(token)}`;

  const send = async (shotId: string | null) => {
    if (!text.trim() || busy) return;
    setBusy(true);
    setErr(null);
    const r = await post<ReviewComment>(`${api}/comment`, { shotId, body: text.trim(), author: name.trim() || undefined });
    setBusy(false);
    if (!r.ok) return void setErr(r.message);
    setComments((c) => [...c, r.data]);
    setOpen(null);
    setText("");
  };

  const doApprove = async () => {
    setBusy(true);
    setErr(null);
    const r = await post<ReviewApproval>(`${api}/approve`, { name: name.trim() || undefined });
    setBusy(false);
    if (!r.ok) return void setErr(r.message);
    setApproval(r.data);
  };

  return (
    <div style={{ ...theme, background: "var(--bg)", minHeight: "100vh", display: "flex", justifyContent: "center" } as React.CSSProperties}>
      <div style={{ width: "100%", maxWidth: 560, paddingBottom: 150 }}>
        <header style={{ background: snapshot.accent, color: "#fff", padding: "20px 16px 18px" }}>
          <strong style={{ fontFamily: "var(--ff-montserrat), sans-serif", letterSpacing: ".04em" }}>{snapshot.clientName.toUpperCase()}</strong>
          <h1 style={{ fontFamily: "var(--ff-montserrat), sans-serif", fontWeight: 800, fontSize: 22, marginTop: 10 }}>{snapshot.title}</h1>
          <p className="mono" style={{ fontSize: 11, marginTop: 6, opacity: 0.9 }}>
            {snapshot.takes.length} TOMAS · {formatMinSec(total)}
          </p>
        </header>
        <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 14 }}>
          <p className="st s-info" style={{ whiteSpace: "normal" }}>
            ● Revisión · sin cuenta · vence el {new Date(expiresAt).toLocaleDateString("es-AR")}
          </p>
          <p style={{ fontSize: 14, color: "var(--muted)" }}>
            Leé el guion toma por toma. Si algo no es técnicamente correcto, tocá «Comentar». Cuando esté bien, aprobá el contenido técnico. No hace falta registrarse.
          </p>
          <TextArea label="Tu nombre (opcional)" rows={1} value={name} onChange={(e) => setName(e.target.value)} maxLength={80} />
          {err ? (
            <p className="st s-deny" role="alert" style={{ whiteSpace: "normal" }}>
              ■ {err}
            </p>
          ) : null}
          {modules.map((m) => (
            <section key={m} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <h2 className="eyebrow">{m}</h2>
              {snapshot.takes
                .filter((t) => t.module === m)
                .map((t) => {
                  const mine = comments.filter((c) => c.shotId === t.shotId);
                  return (
                    <article key={t.shotId} className="panel" style={{ padding: "12px 14px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span className="chip">{t.shotId}</span>
                        {mine.length ? <Status kind="ok" label={`${mine.length} ${mine.length === 1 ? "comentario enviado" : "comentarios enviados"}`} size={10} /> : null}
                      </div>
                      <p style={{ fontWeight: 600, fontSize: 14, marginTop: 6 }}>{t.title}</p>
                      <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 3 }}>«{t.narration}»</p>
                      {mine.map((c) => (
                        <p key={c.id} className="note" style={{ fontSize: 12, marginTop: 6 }}>
                          // Tu comentario: {c.body}
                        </p>
                      ))}
                      {open === t.shotId ? (
                        <form
                          style={{ marginTop: 10 }}
                          onSubmit={(e) => {
                            e.preventDefault();
                            void send(t.shotId);
                          }}
                        >
                          <TextArea label="Tu comentario" rows={3} value={text} onChange={(e) => setText(e.target.value)} maxLength={2000} />
                          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                            <Button variant="g" size="s" style={{ minHeight: 44 }} onClick={() => setOpen(null)}>
                              Cancelar
                            </Button>
                            <Button type="submit" variant="p" size="s" style={{ minHeight: 44 }} disabled={!text.trim() || busy} loading={busy}>
                              Enviar
                            </Button>
                          </div>
                        </form>
                      ) : (
                        <Button variant="g" size="s" style={{ marginTop: 10, minHeight: 44 }} onClick={() => (setOpen(t.shotId), setText(""))}>
                          Comentar
                        </Button>
                      )}
                    </article>
                  );
                })}
            </section>
          ))}
        </div>
        <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 560, padding: "10px 16px 12px", background: "linear-gradient(to top,var(--bg) 75%,transparent)", display: "flex", flexDirection: "column", gap: 8, zIndex: 20 }}>
          <Button variant="p" style={{ minHeight: 52, fontSize: 15 }} disabled={!!approval || busy} onClick={doApprove}>
            {approval ? `Contenido técnico aprobado · gracias${approval.name ? `, ${approval.name}` : ""}` : "Aprobar contenido técnico"}
          </Button>
          <p className="mono" style={{ fontSize: 10, color: "var(--muted)", textAlign: "center" }}>
            Hecho con Roger Studio · Roger That
          </p>
        </div>
      </div>
    </div>
  );
}
