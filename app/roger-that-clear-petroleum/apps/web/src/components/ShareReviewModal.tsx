"use client";

import { useCallback, useEffect, useState } from "react";
import type { ReviewApproval, ReviewComment, ReviewSnapshot } from "@rt/schema";
import { Button, Modal, Status, useToast } from "@rt/ui";
import { useActiveClient, useStudio } from "@/store/studio";

/** Trae lo que respondió el cliente al guardado del proyecto. Devuelve cuántos comentarios nuevos entraron. */
export function useSyncReview(): () => Promise<{ ok: boolean; message?: string }> {
  const token = useStudio((s) => s.ws.project.review?.token);
  const merge = useStudio((s) => s.mergeReview);
  return useCallback(async () => {
    if (!token) return { ok: false };
    try {
      const r = await fetch(`/api/review/${encodeURIComponent(token)}`, { cache: "no-store" });
      const data = (await r.json()) as { comments: ReviewComment[]; approval: ReviewApproval | null; message?: string };
      if (!r.ok) return { ok: false, message: data.message };
      merge({ comments: data.comments, approval: data.approval });
      return { ok: true };
    } catch {
      return { ok: false, message: "No se pudo consultar el link." };
    }
  }, [token, merge]);
}

/**
 * Revisor cliente (spec §7.2): link firmado de solo lectura, con comentarios y «Aprobar contenido técnico».
 * El link muestra una copia del guion de este momento; si el guion cambia, se crea uno nuevo.
 */
export function ShareReviewModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const project = useStudio((s) => s.ws.project);
  const client = useActiveClient();
  const setLink = useStudio((s) => s.setReviewLink);
  const sync = useSyncReview();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const review = project.review;
  const url = review && typeof window !== "undefined" ? `${window.location.origin}/review/${review.token}` : "";
  const expired = review ? new Date(review.expiresAt).getTime() < Date.now() : false;
  const stale = review ? review.takes !== project.takes.length : false;
  const clientComments = project.comments.filter((c) => c.fromClient).length;

  useEffect(() => {
    if (open && review && !expired) void sync();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const create = async () => {
    setBusy(true);
    setErr(null);
    const snapshot: ReviewSnapshot = {
      title: project.title,
      clientName: client.name,
      accent: client.accent,
      deep: client.deep,
      takes: project.takes.map((t) => ({ shotId: t.shotId, module: t.module, title: t.title, narration: t.narration, seconds: t.seconds })),
    };
    try {
      const r = await fetch("/api/review", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(snapshot) });
      const data = (await r.json()) as { token: string; expiresAt: string; message?: string };
      if (!r.ok) setErr(data.message ?? "No se pudo crear el link.");
      else setLink({ token: data.token, createdAt: new Date().toISOString(), expiresAt: data.expiresAt, approvedAt: null, approvedBy: null, takes: project.takes.length });
    } catch {
      setErr("No se pudo crear el link.");
    } finally {
      setBusy(false);
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast.push("ok", "Link copiado");
    } catch {
      toast.push("warn", "No se pudo copiar: seleccionalo y copialo a mano.");
    }
  };

  const refresh = async () => {
    setBusy(true);
    const r = await sync();
    setBusy(false);
    toast.push(r.ok ? "info" : "warn", r.ok ? "Respuestas del cliente al día" : (r.message ?? "No se pudo traer lo que respondió el cliente."));
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      corners
      width={600}
      eyebrow="G1 · Revisión del cliente"
      title="Compartir el guion con el cliente"
      footer={
        <>
          <Button variant="g" onClick={onClose}>
            Cerrar
          </Button>
          {review && !expired ? (
            <Button variant="p" onClick={copy}>
              Copiar link
            </Button>
          ) : (
            <Button variant="p" loading={busy} disabled={project.takes.length === 0} onClick={create}>
              Crear link de revisión
            </Button>
          )}
        </>
      }
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 16 }}>
        <p style={{ fontSize: 14, color: "var(--muted)" }}>
          {client.name} recibe un link firmado, sin cuenta: ve el guion toma por toma, deja comentarios y puede aprobar el contenido técnico. Vence a los 14 días.
        </p>
        {project.takes.length === 0 ? <p className="note">// Todavía no hay guion para compartir: generalo primero.</p> : null}

        {review ? (
          <>
            <label>
              <span className="lbl">Link</span>
              <input className="field mono" readOnly value={url} onFocus={(e) => e.currentTarget.select()} style={{ fontSize: 12 }} />
            </label>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
              {expired ? <Status kind="warn" label="Venció" /> : <Status kind="info" label={`Vence el ${new Date(review.expiresAt).toLocaleDateString("es-AR")}`} />}
              {review.approvedAt ? <Status kind="ok" label={`Aprobado por ${review.approvedBy ?? "el cliente"} · ${new Date(review.approvedAt).toLocaleDateString("es-AR")}`} /> : <Status kind="idle" label="Sin aprobar" />}
              <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                {clientComments} {clientComments === 1 ? "COMENTARIO" : "COMENTARIOS"} DEL CLIENTE
              </span>
            </div>
            {stale ? (
              <p className="panel" style={{ padding: "10px 14px", fontSize: 13, borderColor: "rgba(224,184,74,.5)" }}>
                <Status kind="warn" label="El guion cambió" /> El link muestra la versión con {review.takes} tomas y ahora hay {project.takes.length}. Creá un link nuevo para compartir lo último.
              </p>
            ) : null}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <Button variant="g" size="s" loading={busy} disabled={expired} onClick={refresh}>
                Traer lo que respondió el cliente
              </Button>
              <Button variant="g" size="s" disabled={busy} onClick={create}>
                Crear un link nuevo
              </Button>
            </div>
          </>
        ) : null}
        {err ? (
          <p className="st s-deny" role="alert">
            ■ {err}
          </p>
        ) : null}
      </div>
    </Modal>
  );
}
