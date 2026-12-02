"use client";

import { useEffect, useMemo, useState } from "react";
import { applyShotList as previewShotList, clientLibrary, shotMix } from "@rt/core";
import { Button, Modal, Status, TextArea, useToast } from "@rt/ui";
import type { ShotListResponse } from "@/app/api/shotlist/route";
import { useClientProfile } from "@/store/client-profile";
import { useSettings } from "@/store/settings";
import { useActiveClient, useStudio } from "@/store/studio";

const FIELD_LABEL: Record<string, string> = { shotType: "plano", camera: "cámara", plate: "plate", characters: "personajes", onScreenText: "texto sobre video", continuity: "continuidad" };
const ACTION_KIND = { reutilizar: "idle", variante: "warn", nueva: "run" } as const;

/**
 * Etapa 2 · Shot list y plates (spec §7.3). Claude arma, desde el guion aprobado, el plano y la cámara de cada toma, su plate,
 * los personajes y el texto sobre video, más el inventario de plates (reutilizar / variante / nueva). La locución no se toca.
 * Se ve qué cambia toma por toma antes de aplicar.
 */
export function ShotListModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ws = useStudio((s) => s.ws);
  const apply = useStudio((s) => s.applyShotList);
  const model = useSettings((s) => s.model);
  const overrides = useSettings((s) => s.overrides);
  const toast = useToast();
  const project = ws.project;
  const client = useActiveClient();
  const loadProfile = useClientProfile((s) => s.load);
  const profile = useClientProfile((s) => s.profiles[client.id]?.profile);
  const library = useMemo(() => (profile ? clientLibrary(profile) : null), [profile]);
  useEffect(() => {
    if (open) void loadProfile(client);
  }, [open, client, loadProfile]);

  const [cast, setCast] = useState("");
  const [feedback, setFeedback] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [res, setRes] = useState<ShotListResponse | null>(null);
  const [confirm, setConfirm] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const preview = useMemo(() => (res ? previewShotList(project, res.list, library ?? undefined) : null), [res, project, library]);
  const shot = (n: number) => project.takes.find((t) => t.n === n)?.shotId ?? `T${n}`;
  const lostWork = useMemo(
    () => (preview ? preview.changes.filter((c) => ["ok", "review"].includes(project.slots[String(c.take)]?.frame.state ?? "idle") || ["ok", "review"].includes(project.slots[String(c.take)]?.clip.state ?? "idle")).length : 0),
    [preview, project.slots],
  );

  const run = async () => {
    setBusy(true);
    setErr(null);
    setRes(null);
    setConfirm(false);
    try {
      const r = await fetch("/api/shotlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model, overrides, clientName: ws.client.name, rules: ws.client.continuityRules.map((x) => x.text), project, existingPlates: [...new Map([...(library?.plates ?? []), ...(project.plates ?? [])].map((p) => [p.id, { id: p.id, name: p.name }])).values()], characters: library?.characters.map((c) => ({ name: c.name, anchor: c.anchor })), cast: cast || undefined, feedback: feedback || undefined }),
      });
      const data = (await r.json()) as ShotListResponse & { message?: string };
      if (!r.ok) setErr(data.message ?? "No se pudo generar el shot list.");
      else setRes(data);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "No se pudo generar el shot list.");
    } finally {
      setBusy(false);
    }
  };

  const doApply = () => {
    if (!res) return;
    const r = apply(res.list, library ?? undefined);
    toast.push("ok", `Shot list aplicado: ${r.changed.length} tomas cambiaron · ${res.list.plates.length} plates`);
    setRes(null);
    onClose();
  };

  const blocking = res ? res.report.results.filter((r) => res.report.blocking.includes(r.id)) : [];
  const mix = preview ? shotMix(preview.project.takes) : {};
  const rows = preview ? (showAll ? project.takes.map((t) => ({ take: t.n, fields: preview.changes.find((c) => c.take === t.n)?.fields ?? [] })) : preview.changes) : [];

  return (
    <Modal
      open={open}
      onClose={onClose}
      corners
      width={900}
      eyebrow="G2 · Plan"
      title="Shot list y plates con Claude"
      footer={
        <>
          <Button variant="g" onClick={onClose}>
            Cerrar
          </Button>
          {res ? (
            <>
              <Button variant="g" onClick={() => setRes(null)}>
                Volver a pedir
              </Button>
              <Button variant="p" disabled={lostWork > 0 && !confirm} onClick={doApply}>
                Aplicar shot list
              </Button>
            </>
          ) : (
            <Button variant="p" loading={busy} disabled={busy || project.takes.length === 0} onClick={run}>
              Generar shot list
            </Button>
          )}
        </>
      }
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 16, maxHeight: "68vh", overflowY: "auto", paddingRight: 4 }}>
        {!res ? (
          <>
            <p style={{ fontSize: 14, color: "var(--muted)" }}>
              Claude lee las {project.takes.length} tomas del guion (la locución queda tal cual) y arma el plano, la cámara, la plate, los personajes y el texto sobre video de cada una. Después revisan los controles: cobertura, plates, hasta 3 personajes, no más de 2 planos iguales seguidos y distribución 15/35/30/20.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <TextArea label="Cast (opcional)" rows={2} value={cast} onChange={(e) => setCast(e.target.value)} placeholder="Ej.: Yamila, Gabriela, Silvana, José" />
              <TextArea label="Feedback a aplicar (opcional)" rows={2} value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="Ej.: más planos detalle en el módulo 3" />
            </div>
            <p className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
              // Biblioteca de {client.name}: {library?.plates.length ?? 0} plates y {library?.characters.length ?? 0} personajes con hoja (se usan para reutilizar plates y nombrar al cast). Costo: solo tokens de LLM (centavos) con {model}. No gasta créditos de generación.
            </p>
            {busy ? (
              <p className="st s-run" role="status">
                ◐ Claude está armando y revisando el shot list… puede tardar un minuto
              </p>
            ) : null}
            {err ? (
              <div className="panel" style={{ padding: "10px 14px", borderColor: "rgba(224,184,74,.5)" }} role="alert">
                <Status kind="warn" label="No se pudo generar el shot list" />
                <p style={{ fontSize: 13, marginTop: 6 }}>{err}</p>
              </div>
            ) : null}
          </>
        ) : (
          <>
            <div className="mono" style={{ fontSize: 12, display: "flex", gap: 16, flexWrap: "wrap" }}>
              <span>{res.list.takes.length} TOMAS</span>
              <span>{res.list.plates.length} PLATES</span>
              <span>
                {res.rounds} {res.rounds === 1 ? "RONDA" : "RONDAS"}
              </span>
              <span>{(res.usage.input + res.usage.output).toLocaleString("es-AR")} TOKENS</span>
              <span>{Object.entries(mix).map(([k, v]) => `${k.toUpperCase()} ${v}`).join(" · ")}</span>
            </div>
            {res.converged ? (
              <Status kind="ok" label={`Pasa los controles automáticos (${res.report.errors} errores · ${res.report.warnings} avisos)`} />
            ) : (
              <div className="panel" style={{ padding: "10px 14px", borderColor: "rgba(224,184,74,.5)" }}>
                <Status kind="warn" label="No cumple todos los controles después de 3 rondas" />
                <ul style={{ margin: "8px 0 0 18px", fontSize: 13 }}>
                  {blocking.map((b) => (
                    <li key={b.id}>
                      {b.message} <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>{b.meta}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <div className="eyebrow">Plates · inventario</div>
              <div style={{ border: "1px solid var(--line)", borderRadius: 8, overflow: "hidden", marginTop: 6 }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <tbody>
                    {res.list.plates.map((p) => (
                      <tr key={p.id} style={{ borderTop: "1px solid var(--line)" }}>
                        <td className="mono" style={{ padding: "6px 10px", width: 64 }}>{p.id}</td>
                        <td>{p.name}</td>
                        <td style={{ width: 120 }}>
                          <Status kind={ACTION_KIND[p.action]} label={p.action === "nueva" ? "Nueva" : p.action === "variante" ? "Variante" : "Reutilizar"} size={10} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }} className="mono">
              <span style={{ fontSize: 12 }}>{preview?.changes.length ?? 0} TOMAS CAMBIAN</span>
              <label style={{ marginLeft: "auto", display: "inline-flex", gap: 6, alignItems: "center", fontSize: 12 }}>
                <input type="checkbox" checked={showAll} onChange={(e) => setShowAll(e.target.checked)} /> Ver también las que no cambian
              </label>
            </div>
            <div style={{ border: "1px solid var(--line)", borderRadius: 8, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr className="mono" style={{ textAlign: "left", color: "var(--muted)", fontSize: 10 }}>
                    <th style={{ padding: "6px 10px", width: 90 }}>TOMA</th>
                    <th>PLANO · PLATE · PERSONAJES</th>
                    <th style={{ width: 200 }}>QUÉ CAMBIA</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => {
                    const t = preview!.project.takes.find((x) => x.n === r.take)!;
                    return (
                      <tr key={r.take} style={{ borderTop: "1px solid var(--line)", verticalAlign: "top" }}>
                        <td className="mono" style={{ padding: "6px 10px" }}>{shot(r.take)}</td>
                        <td style={{ padding: "6px 0" }}>
                          {t.camera} <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>· {t.plate} · {t.characters.length ? t.characters.join(", ") : "sin personajes"}</span>
                        </td>
                        <td>{r.fields.length ? <Status kind="warn" label={r.fields.map((f) => FIELD_LABEL[f] ?? f).join(", ")} size={10} /> : <Status kind="idle" label="Sin cambios" size={10} />}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {rows.length === 0 ? <p className="note" style={{ padding: 12 }}>// El shot list nuevo es igual al actual.</p> : null}
            </div>

            {lostWork > 0 ? (
              <label className="panel" style={{ padding: "10px 14px", display: "flex", gap: 10, alignItems: "center", fontSize: 13, borderColor: "rgba(224,184,74,.5)" }}>
                <input type="checkbox" checked={confirm} onChange={(e) => setConfirm(e.target.checked)} />
                <span>
                  <strong>{lostWork} {lostWork === 1 ? "toma tiene" : "tomas tienen"} frame o clip generado</strong> y quedan obsoletos al cambiar su plano o su plate: habrá que regenerarlos (con costo). Entiendo y quiero continuar.
                </span>
              </label>
            ) : null}
          </>
        )}
      </div>
    </Modal>
  );
}
