"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { checkFrameBatch, chunkTakes, clientLibrary, framesToAction, type FramePrompts } from "@rt/core";
import { Button, Modal, Status, TextArea, useToast } from "@rt/ui";
import type { FramePromptsResponse } from "@/app/api/frames/prompts/route";
import { useClientProfile } from "@/store/client-profile";
import { useSettings } from "@/store/settings";
import { useActiveClient, useStudio } from "@/store/studio";

type Scope = "pendientes" | "todas" | "seleccion";

/**
 * Etapa 3 · Prompts de first frames (spec §7.4). Claude escribe el prompt en inglés y el negativo de cada toma, de a lotes de 12,
 * y los controles automáticos revisan cada lote (sin texto en el cuadro, 16:9, plate «unchanged», negativo). Se ve el resultado
 * y recién ahí se aplica. Generar las imágenes es otro paso, con costo estimado y confirmación.
 */
export function FramePromptsModal({ open, onClose, selected }: { open: boolean; onClose: () => void; selected: number[] }) {
  const ws = useStudio((s) => s.ws);
  const applyAssistant = useStudio((s) => s.applyAssistant);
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

  const [scope, setScope] = useState<Scope>("pendientes");
  const [feedback, setFeedback] = useState("");
  const [logoOn, setLogoOn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [frames, setFrames] = useState<FramePrompts["frames"] | null>(null);
  const [stats, setStats] = useState<{ rounds: number; tokens: number; unconverged: number }>({ rounds: 0, tokens: 0, unconverged: 0 });
  const [confirm, setConfirm] = useState(false);
  const aborter = useRef<AbortController | null>(null);

  const targets = useMemo(() => {
    const all = project.takes.map((t) => t.n);
    if (scope === "todas") return all;
    if (scope === "seleccion") return selected.filter((n) => all.includes(n));
    return all.filter((n) => {
      const f = project.slots[String(n)]?.frame;
      return !f || f.prompt.trim().length === 0 || f.state === "idle" || f.state === "stale";
    });
  }, [scope, selected, project.takes, project.slots]);

  const report = useMemo(() => (frames ? checkFrameBatch(project, frames.map((f) => f.take), frames) : null), [frames, project]);
  const withMedia = useMemo(() => (frames ?? []).filter((f) => ["ok", "review"].includes(project.slots[String(f.take)]?.frame.state ?? "idle")).length, [frames, project.slots]);
  const shot = (n: number) => project.takes.find((t) => t.n === n)?.shotId ?? `T${n}`;

  const run = async () => {
    if (targets.length === 0) return;
    setBusy(true);
    setErr(null);
    setFrames(null);
    setConfirm(false);
    const ctl = new AbortController();
    aborter.current = ctl;
    const batches = chunkTakes(targets);
    setProgress({ done: 0, total: batches.length });
    const acc: FramePrompts["frames"] = [];
    let rounds = 0;
    let tokens = 0;
    let unconverged = 0;
    try {
      for (const [i, batch] of batches.entries()) {
        const r = await fetch("/api/frames/prompts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: ctl.signal,
          body: JSON.stringify({ model, overrides, clientName: ws.client.name, rules: ws.client.continuityRules.map((x) => x.text), project, takes: batch, characters: library?.characters.map((c) => ({ name: c.name, anchor: c.anchor })), logo: logoOn ? "on" : "off", feedback: feedback || undefined }),
        });
        const data = (await r.json()) as FramePromptsResponse & { message?: string };
        if (!r.ok) throw new Error(`Lote ${i + 1} de ${batches.length}: ${data.message ?? "falló"}`);
        acc.push(...data.frames.filter((f) => batch.includes(f.take)));
        rounds += data.rounds;
        tokens += data.usage.input + data.usage.output;
        if (!data.converged) unconverged++;
        setProgress({ done: i + 1, total: batches.length });
      }
    } catch (e) {
      if (!(e instanceof DOMException && e.name === "AbortError")) setErr(e instanceof Error ? e.message : "No se pudieron generar los prompts.");
    } finally {
      // Lo que alcanzó a salir se conserva aunque un lote falle o se cancele.
      if (acc.length) {
        setFrames(acc);
        setStats({ rounds, tokens, unconverged });
      }
      setBusy(false);
    }
  };

  const close = () => {
    aborter.current?.abort();
    onClose();
  };

  const doApply = () => {
    if (!frames) return;
    const r = applyAssistant(framesToAction(frames));
    if (!r.ok) return void toast.push("error", r.error ?? "No se pudieron aplicar los prompts.");
    toast.push("ok", `Prompts aplicados en ${frames.length} tomas`);
    setFrames(null);
    onClose();
  };

  const blocking = report ? report.results.filter((r) => report.blocking.some((b) => b.id === r.id)) : [];

  return (
    <Modal
      open={open}
      onClose={close}
      corners
      width={900}
      eyebrow="G2 · First frames"
      title="Prompts de first frames con Claude"
      footer={
        <>
          <Button variant="g" onClick={close}>
            {busy ? "Cancelar" : "Cerrar"}
          </Button>
          {frames && !busy ? (
            <>
              <Button variant="g" onClick={() => setFrames(null)}>
                Volver a pedir
              </Button>
              <Button variant="p" disabled={withMedia > 0 && !confirm} onClick={doApply}>
                Aplicar {frames.length} prompts
              </Button>
            </>
          ) : (
            <Button variant="p" loading={busy} disabled={busy || targets.length === 0} onClick={run}>
              Generar prompts ({targets.length})
            </Button>
          )}
        </>
      }
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 16, maxHeight: "68vh", overflowY: "auto", paddingRight: 4 }}>
        {!frames ? (
          <>
            <fieldset style={{ border: "none", padding: 0, display: "flex", gap: 16, flexWrap: "wrap" }}>
              <legend className="lbl">Qué tomas</legend>
              {(
                [
                  ["pendientes", "Las que no tienen prompt o están obsoletas"],
                  ["todas", `Todas (${project.takes.length})`],
                  ["seleccion", `La selección (${selected.length})`],
                ] as const
              ).map(([k, l]) => (
                <label key={k} style={{ display: "inline-flex", gap: 6, alignItems: "center", fontSize: 13 }}>
                  <input type="radio" name="scope" checked={scope === k} onChange={() => setScope(k)} /> {l}
                </label>
              ))}
            </fieldset>
            <TextArea label="Feedback a aplicar (opcional)" rows={2} value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="Ej.: en los primeros planos, más espacio libre arriba para el texto" />
            <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 13 }}>
              <input type="checkbox" checked={logoOn} onChange={(e) => setLogoOn(e.target.checked)} />
              Logo en el pecho ([logo:on]): solo si tenés el archivo del logo para adjuntar
            </label>
            <p className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
              // {targets.length} tomas en {chunkTakes(targets).length} {chunkTakes(targets).length === 1 ? "lote" : "lotes"} de hasta 12. Costo: solo tokens de LLM con {model}; las imágenes se generan después, con costo estimado y confirmación.
            </p>
            {progress && busy ? (
              <p className="st s-run" role="status">
                ◐ Lote {Math.min(progress.done + 1, progress.total)} de {progress.total}… Claude escribe y revisa los prompts
              </p>
            ) : null}
            {err ? (
              <div className="panel" style={{ padding: "10px 14px", borderColor: "rgba(224,184,74,.5)" }} role="alert">
                <Status kind="warn" label="No se pudieron generar los prompts" />
                <p style={{ fontSize: 13, marginTop: 6 }}>{err}</p>
              </div>
            ) : null}
          </>
        ) : (
          <>
            <div className="mono" style={{ fontSize: 12, display: "flex", gap: 16, flexWrap: "wrap" }}>
              <span>{frames.length} PROMPTS</span>
              <span>{stats.rounds} RONDAS EN TOTAL</span>
              <span>{stats.tokens.toLocaleString("es-AR")} TOKENS</span>
            </div>
            {err ? (
              <div className="panel" style={{ padding: "10px 14px", borderColor: "rgba(224,184,74,.5)" }} role="alert">
                <Status kind="warn" label="Quedaron lotes sin generar" />
                <p style={{ fontSize: 13, marginTop: 6 }}>{err}</p>
              </div>
            ) : null}
            {report && blocking.length === 0 ? (
              <Status kind="ok" label={`Pasan los controles automáticos (${report.errors} errores · ${report.warnings} avisos)`} />
            ) : (
              <div className="panel" style={{ padding: "10px 14px", borderColor: "rgba(224,184,74,.5)" }}>
                <Status kind="warn" label={`Hay controles sin cumplir${stats.unconverged ? ` (${stats.unconverged} ${stats.unconverged === 1 ? "lote no convergió" : "lotes no convergieron"})` : ""}`} />
                <ul style={{ margin: "8px 0 0 18px", fontSize: 13 }}>
                  {blocking.map((b) => (
                    <li key={b.id}>
                      {b.message} <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>{b.meta}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div style={{ border: "1px solid var(--line)", borderRadius: 8, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr className="mono" style={{ textAlign: "left", color: "var(--muted)", fontSize: 10 }}>
                    <th style={{ padding: "6px 10px", width: 90 }}>TOMA</th>
                    <th>PROMPT (EN)</th>
                    <th style={{ width: 120 }}>VS. ACTUAL</th>
                  </tr>
                </thead>
                <tbody>
                  {[...frames]
                    .sort((a, b) => a.take - b.take)
                    .map((f) => {
                      const cur = project.slots[String(f.take)]?.frame.prompt ?? "";
                      const same = cur.trim() === f.prompt.trim();
                      return (
                        <tr key={f.take} style={{ borderTop: "1px solid var(--line)", verticalAlign: "top" }}>
                          <td className="mono" style={{ padding: "6px 10px" }}>{shot(f.take)}</td>
                          <td style={{ padding: "6px 8px 6px 0" }}>
                            <details>
                              <summary style={{ cursor: "pointer" }}>{f.prompt.slice(0, 150)}{f.prompt.length > 150 ? "…" : ""}</summary>
                              <p style={{ marginTop: 6, color: "var(--muted)" }}>{f.prompt}</p>
                              {f.negative ? <p className="mono" style={{ marginTop: 6, fontSize: 11 }}>NEGATIVO · {f.negative}</p> : null}
                              {f.notes ? <p className="note" style={{ marginTop: 6, fontSize: 11 }}>// {f.notes}</p> : null}
                            </details>
                          </td>
                          <td>{!cur.trim() ? <Status kind="run" label="Nuevo" size={10} /> : same ? <Status kind="idle" label="Igual" size={10} /> : <Status kind="warn" label="Cambia" size={10} />}</td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>

            {withMedia > 0 ? (
              <label className="panel" style={{ padding: "10px 14px", display: "flex", gap: 10, alignItems: "center", fontSize: 13, borderColor: "rgba(224,184,74,.5)" }}>
                <input type="checkbox" checked={confirm} onChange={(e) => setConfirm(e.target.checked)} />
                <span>
                  <strong>{withMedia} {withMedia === 1 ? "toma ya tiene" : "tomas ya tienen"} un frame generado</strong> que queda obsoleto con el prompt nuevo (y su clip también). Regenerarlos tiene costo y se confirma aparte. Entiendo y quiero continuar.
                </span>
              </label>
            ) : null}
          </>
        )}
      </div>
    </Modal>
  );
}
