"use client";

import { useMemo, useState } from "react";
import { formatTimecode } from "@rt/schema";
import { Button, Modal, Status, useToast } from "@rt/ui";
import type { SyncResponse } from "@/app/api/sync/route";
import { useStudio } from "@/store/studio";

const REASON: Record<string, string> = {
  ok: "Sincronizada",
  baja_confianza: "Confianza baja",
  ambigua: "Ubicación ambigua",
  fuera_de_orden: "Fuera de orden",
  sin_senal: "Sin señal",
};

/**
 * Sincronizar las voces con un edit hecho a mano (spec §7.7, camino 2): se indica el mp4 (o su audio) y la app
 * calcula dónde cae cada voz. Lo confiable (≥ 85 %) se aplica solo; lo dudoso queda para revisar.
 */
export function SyncModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const project = useStudio((s) => s.ws.project);
  const apply = useStudio((s) => s.syncVoicesToEdit);
  const toast = useToast();
  const [edit, setEdit] = useState("");
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState<SyncResponse | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [withReview, setWithReview] = useState(false);

  const takes = useMemo(
    () => project.takes.flatMap((t) => (project.slots[String(t.n)]?.vo.media ? [{ take: t.n, vo: project.slots[String(t.n)]!.vo.media! }] : [])),
    [project.takes, project.slots],
  );
  const shot = (n: number) => project.takes.find((t) => t.n === n)?.shotId ?? `T${n}`;
  const valid = edit.trim().length > 3 && takes.length > 0;

  const run = async () => {
    setBusy(true);
    setErr(null);
    setRes(null);
    try {
      const r = await fetch("/api/sync", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ edit: edit.trim(), takes }) });
      const data = (await r.json()) as SyncResponse & { message?: string };
      if (!r.ok) setErr(data.message ?? "No se pudo sincronizar.");
      else setRes(data);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "No se pudo sincronizar.");
    } finally {
      setBusy(false);
    }
  };

  const doApply = () => {
    if (!res) return;
    apply(res.results, withReview);
    const n = res.results.filter((r) => withReview || !r.needsReview).length;
    toast.push("ok", `Voces ubicadas: ${n} de ${res.results.length}. Podés deshacer con Ctrl+Z.`);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      corners
      width={680}
      eyebrow="G5 · Edit"
      title="Sincronizar voces con un edit"
      footer={
        <>
          <Button variant="g" onClick={onClose}>
            Cancelar
          </Button>
          {res ? (
            <Button variant="p" onClick={doApply}>
              Aplicar al timeline
            </Button>
          ) : (
            <Button variant="p" disabled={!valid || busy} loading={busy} onClick={run}>
              Sincronizar
            </Button>
          )}
        </>
      }
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 16 }}>
        <label>
          <span className="lbl">Edit (mp4 o audio), ruta dentro de la carpeta de medios</span>
          <input className="field" value={edit} onChange={(e) => setEdit(e.target.value)} placeholder="RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION/05_ENTREGA/…_EDIT_V01.mp4" autoComplete="off" spellCheck={false} />
        </label>
        <p className="note" style={{ fontSize: 11 }}>
          // Usa la envolvente de energía de cada voz ({takes.length} con archivo) y la correlación cruzada con el audio del edit. No gasta créditos y no sube nada a ningún servicio.
        </p>

        {err ? (
          <div className="panel" style={{ padding: "10px 14px", borderColor: "rgba(224,184,74,.5)" }} role="alert">
            <Status kind="warn" label="No se pudo sincronizar" />
            <p style={{ fontSize: 13, marginTop: 6 }}>{err}</p>
          </div>
        ) : null}

        {res ? (
          <>
            <div className="mono" style={{ fontSize: 12, display: "flex", gap: 16, flexWrap: "wrap" }}>
              <span>
                {res.summary.ok}/{res.summary.total} SINCRONIZADAS
              </span>
              <span>CONFIANZA MEDIA {(res.summary.mean * 100).toFixed(1)}%</span>
              <span>MÍNIMA {(res.summary.min * 100).toFixed(1)}%</span>
            </div>
            <div style={{ maxHeight: 280, overflowY: "auto", border: "1px solid var(--line)", borderRadius: 8 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                <thead>
                  <tr className="mono" style={{ textAlign: "left", color: "var(--muted)", fontSize: 10 }}>
                    <th style={{ padding: "6px 10px" }}>TOMA</th>
                    <th>INICIO</th>
                    <th>FIN</th>
                    <th>CONFIANZA</th>
                    <th>ESTADO</th>
                  </tr>
                </thead>
                <tbody>
                  {[...res.results]
                    .sort((a, b) => a.take - b.take)
                    .map((r) => (
                      <tr key={r.take} style={{ borderTop: "1px solid var(--line)" }}>
                        <td className="mono" style={{ padding: "5px 10px" }}>
                          {shot(r.take)}
                        </td>
                        <td className="mono">{formatTimecode(r.voiceStart)}</td>
                        <td className="mono">{formatTimecode(r.voiceEnd)}</td>
                        <td className="mono">{(r.confidence * 100).toFixed(1)}%</td>
                        <td>{r.needsReview ? <Status kind="warn" label={REASON[r.reason] ?? r.reason} size={11} /> : <Status kind="ok" label={REASON.ok} size={11} />}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
            {res.summary.review > 0 ? (
              <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 13 }}>
                <input type="checkbox" checked={withReview} onChange={(e) => setWithReview(e.target.checked)} />
                Aplicar también las {res.summary.review} que quedaron en revisión
              </label>
            ) : null}
          </>
        ) : null}
      </div>
    </Modal>
  );
}
