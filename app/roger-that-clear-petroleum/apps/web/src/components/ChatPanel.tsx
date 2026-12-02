"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { GATE_META, type GateCode } from "@rt/schema";
import { Button, Icon, IconButton, Status, useToast } from "@rt/ui";
import { CostModal } from "@/components/CostModal";
import { fileToBase64, sourceFor } from "@/lib/source";
import { fmtCredits } from "@/lib/format";
import { useChat, type ChatItem, type ProposalView } from "@/store/chat";
import { useSettings } from "@/store/settings";
import { useStudio } from "@/store/studio";

const SUGGESTIONS: Record<GateCode, string[]> = {
  G1: ["Armá el guion a partir del PDF adjunto", "Revisá que ninguna locución pase de 18 palabras", "Reescribí la toma 3 más corta y directa"],
  G2: ["Pasá todos los frames a luz cálida de amanecer", "Revisá los prompts de las tomas con manos a la vista", "Regenerá los frames obsoletos en lote"],
  G3: ["Hacé más lento el movimiento de cámara en todos los clips", "Agregá «no text, no logos» a los prompts de video", "Regenerá los clips que quedaron obsoletos"],
  G4: ["Regenerá más pausadas las voces que se pasan de la toma", "Revisá la pronunciación de siglas (ETS, RCP, DEA)", "¿Qué voces no coinciden con el guion?"],
  G5: ["¿Qué tomas conviene alargar en el timeline?", "Explicame los avisos del edit", "¿Hay voces más largas que su toma?"],
  G6: ["Revisá que los textos de las gráficas coincidan con el guion", "Acortá los títulos que pasan de 28 caracteres", "¿Qué gráficas están desactualizadas?"],
  G7: ["¿Qué falta para poder entregar?", "Revisá el checklist de entrega", "¿Estamos dentro del tope de créditos?"],
};

/** Asistente de chat de la puerta: lee el proyecto, propone cambios en los prompts y pide regenerar en lote. Las personas aprueban. */
export function ChatPanel({ gate }: { gate: GateCode }) {
  const ws = useStudio((s) => s.ws);
  const slug = ws.project.slug;
  const key = `${slug}:${gate}`;
  const thread = useChat((s) => s.threads[key]);
  const send = useChat((s) => s.send);
  const setProposal = useChat((s) => s.setProposal);
  const clear = useChat((s) => s.clear);
  const apply = useStudio((s) => s.applyAssistant);
  const regenerate = useStudio((s) => s.regenerate);
  const estimate = useStudio((s) => s.estimate);
  const overrides = useSettings((s) => s.overrides);
  const model = useSettings((s) => s.model);
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [attach, setAttach] = useState<File | null>(null);
  const [costFor, setCostFor] = useState<{ item: string; p: ProposalView } | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const project = ws.project;

  const source = sourceFor(slug);
  const items = thread?.items ?? [];
  const busy = thread?.busy ?? false;

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [items.length, busy, open]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open && !costFor) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, costFor]);

  const submit = async (value = text) => {
    const t = value.trim();
    if (!t || busy) return;
    const file = attach ?? (project.takes.length === 0 && (thread?.history.length ?? 0) === 0 ? source : undefined);
    let pdf: { name: string; base64: string } | undefined;
    if (file) {
      if (!/\.pdf$/i.test(file.name)) {
        toast.push("warn", "El asistente lee PDF. Convertí el PPT a PDF y adjuntalo de nuevo.");
        return;
      }
      pdf = { name: file.name, base64: await fileToBase64(file) };
    }
    setText("");
    setAttach(null);
    void send(key, { gate, text: t, model, overrides, project, clientName: ws.client.name, rules: ws.client.continuityRules.map((r) => r.text), pdf });
  };

  const applyProposal = (item: ChatItem, p: ProposalView) => {
    if (p.action.type === "regenerate") {
      setCostFor({ item: item.id, p });
      return;
    }
    const r = apply(p.action);
    setProposal(key, item.id, p.id, r.ok ? { status: "applied", note: `${r.changed.length} ${r.changed.length === 1 ? "toma" : "tomas"}` } : { status: "error", note: r.error });
    toast.push(r.ok ? "ok" : "error", r.ok ? "Cambios aplicados" : (r.error ?? "No se pudo aplicar"));
  };

  const regen = useMemo(() => {
    if (!costFor || costFor.p.action.type !== "regenerate") return null;
    const a = costFor.p.action;
    const ids: (number | string)[] = a.kind === "gfx" ? project.gfx.filter((g) => a.takes.includes(g.takeId) && g.template !== "tracker_chips").map((g) => g.id) : a.takes.filter((n) => project.takes.some((t) => t.n === n));
    return { kind: a.kind, ids };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [costFor, project.takes, project.gfx]);

  const est = regen && regen.ids.length ? estimate(regen.kind, regen.ids) : null;

  const pendingApplicable = items.flatMap((i) => (i.proposals ?? []).filter((p) => p.status === "pending" && p.action.type !== "regenerate").map((p) => ({ i, p })));

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="chat-panel"
        className="btn btn-p"
        style={{ position: "fixed", right: 20, bottom: 20, zIndex: 35, borderRadius: 999, minHeight: 48, padding: "0 20px", boxShadow: "0 12px 40px -8px var(--client-glow)" }}
      >
        <Icon name="sparkles" size={16} />
        Asistente · {gate}
      </button>

      {open ? (
        <aside id="chat-panel" role="complementary" aria-label={`Asistente de ${gate}`} style={{ position: "fixed", right: 0, top: 56, bottom: 0, width: "min(440px,100vw)", zIndex: 34, background: "var(--panel)", borderLeft: "1px solid var(--line)", display: "flex", flexDirection: "column", boxShadow: "0 0 80px -20px rgba(0,0,0,.8)" }}>
          <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--line)", display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ color: "var(--client-text)" }}>
              <Icon name="sparkles" size={18} />
            </span>
            <div style={{ flex: "1 1 auto", minWidth: 0 }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 16 }}>Asistente · {GATE_META[gate].name}</div>
              <div className="mono" style={{ fontSize: 10, color: "var(--muted)", marginTop: 2 }}>
                {model.toUpperCase()} · LEE, PROPONE Y VOS APLICÁS
              </div>
            </div>
            {items.length ? (
              <Button variant="t" size="s" onClick={() => clear(key)}>
                Limpiar
              </Button>
            ) : null}
            <IconButton icon="x" label="Cerrar el asistente" onClick={() => setOpen(false)} />
          </div>

          <div style={{ flex: "1 1 auto", overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 14 }} aria-live="polite">
            {thread?.setupError ? (
              <div className="panel" style={{ padding: "12px 14px", borderColor: "rgba(224,184,74,.5)" }}>
                <p className="st s-warn">◐ Falta configurar la clave</p>
                <p style={{ fontSize: 13, marginTop: 6 }}>{thread.setupError}</p>
              </div>
            ) : null}
            {items.length === 0 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <p style={{ fontSize: 14 }}>
                  Contame qué querés cambiar en <strong>{GATE_META[gate].name}</strong>. Puedo leer las tomas, reescribir prompts de a muchos y pedir regenerar en lote (vos ves el costo antes de gastar).
                </p>
                {project.takes.length === 0 ? <p className="note">// El proyecto todavía no tiene tomas: pedime que arme el guion{source ? ` con ${source.name}` : ""}.</p> : null}
                <div className="eyebrow" style={{ marginTop: 6 }}>
                  Probá con
                </div>
                {SUGGESTIONS[gate].map((s) => (
                  <button key={s} type="button" className="btn btn-g btn-s" style={{ justifyContent: "flex-start", whiteSpace: "normal", textAlign: "left", height: "auto", padding: "8px 12px", lineHeight: 1.35 }} onClick={() => void submit(s)}>
                    {s}
                  </button>
                ))}
              </div>
            ) : null}

            {items.map((it) => (
              <div key={it.id} style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: it.role === "user" ? "flex-end" : "flex-start" }}>
                {it.text ? (
                  <div
                    style={{
                      maxWidth: "92%",
                      padding: "10px 12px",
                      borderRadius: 12,
                      fontSize: 13.5,
                      lineHeight: 1.5,
                      whiteSpace: "pre-wrap",
                      ...(it.role === "user" ? { background: "var(--client-soft)", border: "1px solid var(--client-line)" } : it.role === "error" ? { background: "transparent", border: "1px solid rgba(255,18,198,.45)", color: "var(--mag)" } : { background: "var(--panel-2)", border: "1px solid var(--line)" }),
                    }}
                  >
                    {it.attachment ? (
                      <span className="chip" style={{ marginBottom: 6, display: "inline-block" }}>
                        <Icon name="paperclip" size={10} /> {it.attachment}
                      </span>
                    ) : null}
                    {it.attachment ? <br /> : null}
                    {it.role === "error" ? `■ ${it.text}` : it.text}
                  </div>
                ) : null}
                {(it.proposals ?? []).map((p) => (
                  <div key={p.id} className="panel" style={{ width: "100%", padding: "12px 14px", borderColor: p.status === "pending" ? "var(--client-line)" : "var(--line)", opacity: p.status === "dismissed" ? 0.55 : 1 }}>
                    <div style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "space-between" }}>
                      <span className="eyebrow">Propuesta</span>
                      <Status kind={p.status === "applied" ? "ok" : p.status === "error" ? "deny" : p.status === "dismissed" ? "idle" : "rev"} label={p.status === "applied" ? `Aplicada${p.note ? ` · ${p.note}` : ""}` : p.status === "error" ? "Error" : p.status === "dismissed" ? "Descartada" : "Para revisar"} size={10} />
                    </div>
                    <p style={{ fontWeight: 600, fontSize: 13.5, marginTop: 6 }}>{p.summary.title}</p>
                    <ul style={{ margin: "8px 0 0", paddingLeft: 16, fontSize: 12, color: "var(--muted)", display: "flex", flexDirection: "column", gap: 3 }}>
                      {p.summary.lines.map((l, i) => (
                        <li key={i} style={{ overflowWrap: "anywhere" }}>
                          {l}
                        </li>
                      ))}
                    </ul>
                    {p.status === "error" && p.note ? <p className="mono" style={{ fontSize: 11, color: "var(--st-deny)", marginTop: 8 }}>■ {p.note}</p> : null}
                    {p.status === "pending" ? (
                      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                        <Button variant="p" size="s" onClick={() => applyProposal(it, p)}>
                          {p.action.type === "regenerate" ? "Ver costo y regenerar" : "Aplicar"}
                        </Button>
                        <Button variant="g" size="s" onClick={() => setProposal(key, it.id, p.id, { status: "dismissed" })}>
                          Descartar
                        </Button>
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            ))}

            {pendingApplicable.length > 1 ? (
              <Button
                variant="g"
                size="s"
                style={{ alignSelf: "flex-start" }}
                onClick={() => {
                  for (const { i, p } of pendingApplicable) applyProposal(i, p);
                }}
              >
                Aplicar las {pendingApplicable.length} propuestas
              </Button>
            ) : null}

            {busy ? (
              <p className="st s-run" role="status">
                ⟳ Pensando…
              </p>
            ) : null}
            <div ref={endRef} />
          </div>

          <form
            style={{ borderTop: "1px solid var(--line)", padding: 12, display: "flex", flexDirection: "column", gap: 8 }}
            onSubmit={(e) => {
              e.preventDefault();
              void submit();
            }}
          >
            {gate === "G1" ? (
              <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                <label className="btn btn-g btn-s" style={{ cursor: "pointer" }}>
                  <Icon name="paperclip" size={13} />
                  {attach ? attach.name : "Adjuntar PDF"}
                  <input type="file" accept="application/pdf,.pdf,.ppt,.pptx" className="sr-only" onChange={(e) => setAttach(e.target.files?.[0] ?? null)} />
                </label>
                {!attach && source && project.takes.length === 0 ? <span className="note" style={{ fontSize: 11 }}>// Se adjunta {source.name}</span> : null}
              </div>
            ) : null}
            <textarea
              ref={inputRef}
              className="field"
              rows={3}
              placeholder={`Pedile algo al asistente de ${gate}…`}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void submit();
                }
              }}
              style={{ resize: "none" }}
              aria-label="Mensaje para el asistente"
            />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <span className="note" style={{ fontSize: 11 }}>
                // Enter envía · Shift+Enter salto de línea{thread && thread.usage.output > 0 ? ` · ${(thread.usage.input + thread.usage.output).toLocaleString("es-AR")} tokens` : ""}
              </span>
              <Button type="submit" variant="p" size="s" disabled={!text.trim() || busy} loading={busy}>
                <Icon name="send" size={13} />
                Enviar
              </Button>
            </div>
          </form>
        </aside>
      ) : null}

      {est && regen && costFor ? (
        <CostModal
          open
          onClose={() => setCostFor(null)}
          onConfirm={() => {
            const r = regenerate(regen.kind, regen.ids);
            setProposal(key, costFor.item, costFor.p.id, r.ok ? { status: "applied", note: `${regen.ids.length} en lote · ${fmtCredits(est.total)} cr` } : { status: "error", note: r.error });
            toast.push(r.ok ? "info" : "error", r.ok ? `Regenerando ${regen.ids.length} en lote` : (r.error ?? "No se pudo lanzar"));
            setCostFor(null);
          }}
          title={`Regenerar ${regen.ids.length} ${regen.ids.length === 1 ? "elemento" : "elementos"} en lote`}
          estimate={est}
          budgetTotal={project.budgetCredits}
        />
      ) : null}
    </>
  );
}
