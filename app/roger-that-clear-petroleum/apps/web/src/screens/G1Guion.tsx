"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { scriptValidation } from "@rt/core";
import { formatMinSec, type Take } from "@rt/schema";
import { Button, Icon, IconButton, Status, type StatusKind } from "@rt/ui";
import { issuesForTake, estimateVoSeconds, fmtNum, type ValidationResult } from "@rt/validators";
import { GateHeader, MetaItem } from "@/components/GateHeader";
import { ScriptGenModal } from "@/components/ScriptGenModal";
import { ShareReviewModal, useSyncReview } from "@/components/ShareReviewModal";
import { useStudio } from "@/store/studio";

type RowKind = "ok" | "warn" | "deny" | "idle" | "edit";
const ROW: Record<RowKind, { kind: StatusKind; label: string }> = {
  ok: { kind: "ok", label: "Aprobada" },
  warn: { kind: "warn", label: "Por revisar" },
  deny: { kind: "deny", label: "Rechazada" },
  idle: { kind: "idle", label: "Pendiente" },
  edit: { kind: "rev", label: "Editando" },
};

export function G1Guion() {
  const project = useStudio((s) => s.ws.project);
  const editNarration = useStudio((s) => s.editNarration);
  const addComment = useStudio((s) => s.addComment);
  const resolveComment = useStudio((s) => s.resolveComment);
  const { results, counts } = useMemo(() => scriptValidation(project), [project]);
  const [tab, setTab] = useState<"tabla" | "corrida">("tabla");
  const [genOpen, setGenOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const syncReview = useSyncReview();
  const reviewToken = project.review?.token;
  // Al abrir G1 se traen en silencio las respuestas del cliente, si ya se compartió el guion.
  useEffect(() => {
    if (reviewToken) void syncReview();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reviewToken]);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<number>(18);
  const [editing, setEditing] = useState<number | null>(null);
  const [draft, setDraft] = useState("");
  const [note, setNote] = useState("");
  const tableRef = useRef<HTMLDivElement>(null);

  const total = project.takes.reduce((a, t) => a + t.seconds, 0);
  const rows = project.takes.filter((t) => {
    const s = q.trim().toLowerCase();
    return !s || t.shotId.toLowerCase().includes(s) || t.narration.toLowerCase().includes(s) || t.title.toLowerCase().includes(s);
  });
  const comments = project.comments.filter((c) => c.gate === "G1");
  const unread = comments.filter((c) => c.unread && !c.resolved).length;

  const rowKind = (t: Take): RowKind => {
    const issues = issuesForTake(results, t.n);
    if (t.editingBy) return "edit";
    if (issues.some((i) => i.severity === "error") || t.review === "deny") return "deny";
    if (issues.length) return "warn";
    return t.review === "idle" ? "idle" : "ok";
  };

  const startEdit = (t: Take) => {
    setSel(t.n);
    setDraft(t.narration);
    setEditing(t.n);
  };
  const commitEdit = () => {
    if (editing !== null && draft.trim()) editNarration(editing, draft.trim());
    setEditing(null);
  };

  const onKeyNav = (e: React.KeyboardEvent) => {
    if (editing !== null) return;
    const i = rows.findIndex((r) => r.n === sel);
    if (e.key === "ArrowDown" && i < rows.length - 1) {
      e.preventDefault();
      setSel(rows[i + 1]!.n);
    }
    if (e.key === "ArrowUp" && i > 0) {
      e.preventDefault();
      setSel(rows[i - 1]!.n);
    }
    if (e.key === "Enter") {
      const t = rows[i];
      if (t) startEdit(t);
    }
  };

  const issueLine = (t: Take): { text: string; color: string } | null => {
    if (t.editingBy) return { text: `◆ Editando · ${t.editingBy}`, color: "var(--client-text)" };
    const issues = issuesForTake(results, t.n);
    const top = issues[0];
    if (!top) return null;
    const fact = project.facts.find((f) => f.takeN === t.n && top.id === `fact-${f.id}`);
    const text = fact
      ? `■ Dato en conflicto con el PDF (p. ${fact.page}: ${fact.expected} ${fact.label.toLowerCase()})`
      : top.id === "vo-estimate"
        ? `◐ La VO estimada (${fmtNum(estimateVoSeconds(t.narration))} s) supera la toma`
        : top.id === "osd-template"
          ? "◐ Falta plantilla de gráfica asignada"
          : `${top.severity === "error" ? "■" : "◐"} ${top.message}`;
    return { text, color: top.severity === "error" ? "var(--st-deny)" : "var(--st-warn)" };
  };

  return (
    <>
      <ScriptGenModal open={genOpen} onClose={() => setGenOpen(false)} />
      <ShareReviewModal open={shareOpen} onClose={() => setShareOpen(false)} />
      <GateHeader
        code="G1"
        actions={
          <>
          <Button variant="g" title="Link firmado, sin cuenta, para que el cliente revise y apruebe el contenido técnico" onClick={() => setShareOpen(true)}>
            Compartir con el cliente{project.review?.approvedAt ? " ✓" : ""}
          </Button>
          <Button variant={project.takes.length === 0 ? "p" : "g"} title="Claude arma el guion desde el PDF del cliente y los validadores lo revisan" onClick={() => setGenOpen(true)}>
            <Icon name="sparkles" size={14} />
            Generar guion con Claude
          </Button>
          </>
        }
        meta={
          <>
            <MetaItem label="CHECKS" value="" />
            <Status kind="ok" label={`${counts.ok} ok`} />
            <Status kind="warn" label={`${counts.warn} ${counts.warn === 1 ? "aviso" : "avisos"}`} />
            <Status kind="deny" label={`${counts.error} ${counts.error === 1 ? "error" : "errores"}`} />
          </>
        }
      />
      <div style={{ display: "flex", flexWrap: "wrap", flex: "1 1 auto", alignItems: "stretch" }}>
        <section aria-label="Guion" style={{ flex: "999 1 620px", minWidth: 0, padding: "16px 20px 24px 28px", display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            <div role="tablist" aria-label="Vista" style={{ display: "inline-flex", border: "1px solid var(--line)", borderRadius: 12, padding: 3, gap: 2 }}>
              {(
                [
                  ["tabla", "Tabla de tomas"],
                  ["corrida", "Vista corrida"],
                ] as const
              ).map(([k, l]) => (
                <button
                  key={k}
                  role="tab"
                  aria-selected={tab === k}
                  className="btn btn-s"
                  onClick={() => setTab(k)}
                  style={tab === k ? { background: "var(--panel-3)", color: "var(--ink)", border: "1px solid var(--line)" } : { background: "transparent", color: "var(--muted)", border: "1px solid transparent" }}
                >
                  {l}
                </button>
              ))}
            </div>
            <label style={{ flex: "1 1 220px", maxWidth: 340, position: "relative" }}>
              <span className="sr-only">Buscar toma</span>
              <input className="field" placeholder="Buscar por código o texto…" value={q} onChange={(e) => setQ(e.target.value)} style={{ fontSize: 13 }} />
            </label>
            <span style={{ flex: "1 1 auto" }} />
            <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
              {project.takes.length} TOMAS · {formatMinSec(total).replace(/^0/, "")}
            </span>
          </div>

          {tab === "tabla" ? (
            <div style={{ border: "1px solid var(--line)", borderRadius: 16, overflow: "hidden", background: "var(--panel)" }}>
              <div ref={tableRef} style={{ overflowX: "auto", maxHeight: "calc(100vh - 330px)", overflowY: "auto" }} tabIndex={0} onKeyDown={onKeyNav} aria-label="Tabla de tomas: flechas cambian de toma, Enter edita">
                <table className="tbl" style={{ minWidth: 760 }}>
                  <thead style={{ position: "sticky", top: 0, background: "var(--panel-2)", zIndex: 1 }}>
                    <tr>
                      <th scope="col">Toma</th>
                      <th scope="col">Escena · texto en off</th>
                      <th scope="col">Plano</th>
                      <th scope="col" style={{ textAlign: "right" }}>
                        Dur.
                      </th>
                      <th scope="col">Estado</th>
                      <th scope="col">
                        <span className="sr-only">Acciones</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((t) => {
                      const k = rowKind(t);
                      const line = issueLine(t);
                      const isEdit = editing === t.n;
                      return (
                        <tr key={t.n} className={`row ${sel === t.n ? "row-sel" : ""}`} onClick={() => setSel(t.n)} aria-selected={sel === t.n} style={k === "edit" ? { background: "var(--client-soft)" } : undefined}>
                          <td>
                            <span className="chip">{t.shotId}</span>
                          </td>
                          <td style={{ minWidth: 260 }} onDoubleClick={() => startEdit(t)}>
                            <p style={{ fontWeight: 600, fontSize: 13 }}>{t.title}</p>
                            {isEdit ? (
                              <textarea
                                autoFocus
                                className="field"
                                rows={2}
                                value={draft}
                                onChange={(e) => setDraft(e.target.value)}
                                onBlur={commitEdit}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter" && !e.shiftKey) {
                                    e.preventDefault();
                                    commitEdit();
                                  }
                                  if (e.key === "Escape") setEditing(null);
                                }}
                                aria-label={`Texto en off de ${t.shotId}`}
                                style={{ marginTop: 4, fontSize: 13 }}
                              />
                            ) : (
                              <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 3 }}>«{t.narration}»</p>
                            )}
                            {line ? (
                              <p className="mono" style={{ fontSize: 11, color: line.color, marginTop: 6 }}>
                                {line.text}
                              </p>
                            ) : null}
                          </td>
                          <td style={{ fontSize: 13, color: "var(--muted)", whiteSpace: "nowrap" }}>{t.shotType}</td>
                          <td className="mono" style={{ fontSize: 12, textAlign: "right" }}>
                            {t.seconds} s
                          </td>
                          <td>
                            <Status kind={ROW[k].kind} label={ROW[k].label} />
                          </td>
                          <td style={{ textAlign: "right", whiteSpace: "nowrap", padding: "8px 14px" }}>
                            <IconButton icon="comment" label={`Comentar toma ${t.shotId}`} size={15} style={{ width: 32, height: 32 }} onClick={() => setNote(`@${t.shotId} `)} />{" "}
                            <IconButton icon="more" label={`Más acciones para ${t.shotId}`} size={15} style={{ width: 32, height: 32 }} onClick={() => startEdit(t)} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                {rows.length === 0 ? <p className="note" style={{ padding: 20 }}>// Ninguna toma coincide con «{q}»</p> : null}
              </div>
              <p className="mono" style={{ fontSize: 11, color: "var(--muted)", padding: "12px 14px", borderTop: "1px solid var(--line)" }}>
                // Mostrando {rows.length} de {project.takes.length} · Enter o doble clic edita el texto · ↑↓ cambia de toma
              </p>
            </div>
          ) : (
            <div className="panel" style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 6 }}>
              {project.takes.map((t, i) => (
                <div key={t.n}>
                  {i === 0 || project.takes[i - 1]!.module !== t.module ? (
                    <h3 className="t-section" style={{ margin: "18px 0 8px", fontSize: 16 }}>
                      {t.module}
                    </h3>
                  ) : null}
                  <p style={{ fontSize: 14, lineHeight: 1.6 }}>
                    <span className="chip" style={{ marginRight: 8 }}>
                      {t.shotId}
                    </span>
                    {t.narration}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        <aside aria-label="Validadores y comentarios" style={{ flex: "1 1 320px", maxWidth: "100%", borderLeft: "1px solid var(--line)", background: "var(--bg)", display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "16px 18px", borderBottom: "1px solid var(--line)" }}>
            <div className="eyebrow">Validadores</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 12 }}>
              {results.map((v: ValidationResult) => (
                <div key={v.id} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <span className={`st ${v.severity === "error" ? "s-deny" : v.severity === "warn" ? "s-warn" : "s-ok"}`} style={{ width: 14, paddingTop: 2 }} aria-hidden="true">
                    {v.severity === "error" ? "■" : v.severity === "warn" ? "◐" : "●"}
                  </span>
                  <div style={{ flex: "1 1 auto", minWidth: 0 }}>
                    <p style={{ fontSize: 13 }}>
                      <span className="sr-only">{v.severity === "error" ? "Error: " : v.severity === "warn" ? "Aviso: " : "Correcto: "}</span>
                      {v.message}
                    </p>
                    {v.meta ? (
                      <p className="mono" style={{ fontSize: 11, color: "var(--muted)", marginTop: 2, textTransform: "uppercase" }}>
                        {v.meta}
                      </p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ padding: "16px 18px", display: "flex", flexDirection: "column", gap: 12, flex: "1 1 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div className="eyebrow">Comentarios</div>
              {unread > 0 ? (
                <span className="mono" style={{ fontSize: 11, color: "var(--client-text)" }}>
                  {unread} SIN LEER
                </span>
              ) : null}
            </div>
            {comments.length === 0 ? <p className="note">// Sin comentarios todavía</p> : null}
            {comments.map((c) => (
              <div key={c.id} className="panel" style={{ padding: "12px 14px", opacity: c.resolved ? 0.55 : 1, ...(c.unread && !c.resolved ? { borderColor: "var(--client-line)", background: "var(--client-soft)" } : {}) }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span style={{ width: 24, height: 24, borderRadius: 8, background: "var(--panel-3)", fontSize: 10, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>{c.initials}</span>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{c.author}</span>
                  {c.takeCode ? (
                    <button className="chip" style={{ marginLeft: "auto", cursor: "pointer" }} onClick={() => setSel(project.takes.find((t) => t.shotId === c.takeCode)?.n ?? sel)}>
                      {c.takeCode}
                    </button>
                  ) : null}
                </div>
                <p style={{ fontSize: 13, marginTop: 8 }}>{c.body}</p>
                {!c.resolved ? (
                  <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                    <Button variant="g" size="s" onClick={() => setNote(`@${c.author.split(" ")[0]} `)}>
                      Responder
                    </Button>
                    <Button variant="g" size="s" onClick={() => resolveComment(c.id)}>
                      Resolver
                    </Button>
                  </div>
                ) : (
                  <p className="mono" style={{ fontSize: 10, color: "var(--muted)", marginTop: 8 }}>
                    <Icon name="check" size={10} /> RESUELTO
                  </p>
                )}
              </div>
            ))}
            <form
              style={{ marginTop: "auto" }}
              onSubmit={(e) => {
                e.preventDefault();
                if (!note.trim()) return;
                const code = project.takes.find((t) => t.n === sel)?.shotId ?? null;
                addComment({ takeCode: code, gate: "G1", body: note.trim() });
                setNote("");
              }}
            >
              <label style={{ display: "block" }}>
                <span className="lbl">Nuevo comentario · {project.takes.find((t) => t.n === sel)?.shotId}</span>
                <textarea
                  className="field"
                  rows={3}
                  placeholder="Escribí y mencioná con @…"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) e.currentTarget.form?.requestSubmit();
                  }}
                  style={{ resize: "vertical" }}
                />
              </label>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                <span className="note" style={{ fontSize: 11 }}>
                  // Ctrl+Enter envía
                </span>
                <Button type="submit" variant="g" size="s" disabled={!note.trim()}>
                  Comentar
                </Button>
              </div>
            </form>
          </div>
        </aside>
      </div>
    </>
  );
}
