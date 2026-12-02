"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { slotsOf } from "@rt/core";
import { GFX_TEMPLATES, GFX_TEMPLATE_IDS, type GfxField, type GfxItem, type GfxTemplateId } from "@rt/schema";
import { convertProps, defaultProps, extractText, primaryAnchor, withPrimaryAnchor } from "@rt/gfx-engine";
import { Button, Icon, IconButton, Status, useToast, type StatusKind } from "@rt/ui";
import { checkGfxMinOnScreen, checkGfxSimultaneous, checkTitleFits, words, type GfxSpan } from "@rt/validators";
import { CostModal } from "@/components/CostModal";
import { EmptyProject } from "@/components/EmptyProject";
import { GateHeader, MetaItem } from "@/components/GateHeader";
import { GfxStage } from "@/components/GfxStage";
import { fmtCredits, fmtSec } from "@/lib/format";
import { estimateTiming, gfxCode, kitForClient, matchedWordIndex, momentSpec, patternForWord, voiceFor } from "@/lib/gfx";
import { useActiveClient, useStudio } from "@/store/studio";

const RENDER: Record<GfxItem["render"]["state"], { kind: StatusKind; label: (p: number) => string }> = {
  ok: { kind: "ok", label: () => "Listo" },
  stale: { kind: "warn", label: () => "Desactualizada" },
  run: { kind: "run", label: (p) => `Renderizando ${p} %` },
  idle: { kind: "idle", label: () => "Pendiente" },
};

type Props = Record<string, unknown>;
const rowsOf = (props: Props, key: string): unknown[] => (Array.isArray(props[key]) ? (props[key] as unknown[]) : []);

export function G6Graficas() {
  const empty = useStudio((s) => s.ws.project.gfx.filter((g) => g.template !== "tracker_chips").length === 0);
  return empty ? <EmptyProject gate="G6" text="Todavía no hay gráficas" note="// Las gráficas salen del guion aprobado: cada elemento entra con una palabra de la locución" /> : <G6Inner />;
}

function G6Inner() {
  const project = useStudio((s) => s.ws.project);
  const baseKit = useStudio((s) => s.ws.brandKit);
  const client = useActiveClient();
  const update = useStudio((s) => s.updateGfx);
  const estimate = useStudio((s) => s.estimate);
  const regenerate = useStudio((s) => s.regenerate);
  const kit = useMemo(() => kitForClient(client, baseKit), [client, baseKit]);
  const toast = useToast();
  const [selId, setSelId] = useState("gi_18");
  const [modal, setModal] = useState<"one" | "all" | null>(null);
  const [t, setT] = useState(2.2);
  const [playing, setPlaying] = useState(false);
  const raf = useRef(0);

  const listed = project.gfx.filter((g) => g.template !== "tracker_chips");
  const item = listed.find((g) => g.id === selId) ?? listed[0]!;
  const take = project.takes.find((x) => x.n === item.takeId)!;
  const vo = slotsOf(project, take.n).vo;
  const def = GFX_TEMPLATES[item.template];
  const props = item.props as Props;
  const voice = voiceFor(take, vo);
  const timing = estimateTiming(take, vo, item);
  const vw = words(take.narration);
  const at = primaryAnchor(item.template, props);
  const trigIdx = matchedWordIndex(take.narration, at);
  const takeItems = project.gfx.filter((g) => g.takeId === take.n);
  const spec = useMemo(() => momentSpec(takeItems), [takeItems]);

  const primaryField = def.fields.find((f) => f.kind === "text" && f.key === def.primary) as Extract<GfxField, { kind: "text" }> | undefined;
  const title = primaryField ? String(props[primaryField.key] ?? "") : extractText(item.template, props).title;
  const maxTitle = primaryField?.max ?? 28;
  const over = title.length > maxTitle;

  const pendingIds = project.gfx.filter((g) => g.render.state === "stale" || g.render.state === "run").map((g) => g.id);
  const toRender = project.gfx.filter((g) => g.render.state === "stale").map((g) => g.id);
  const estAll = estimate("gfx", toRender);
  const estOne = estimate("gfx", [item.id]);

  const spans: GfxSpan[] = useMemo(
    () =>
      project.timeline.tracks
        .filter((tr) => tr.kind === "gfx")
        .flatMap((tr) => tr.clips)
        .map((c) => ({ id: c.id, code: gfxCode(project.gfx, project.gfx.find((g) => g.id === c.gfxItemId)) ?? c.label, startFrame: c.startFrame, endFrame: c.startFrame + c.durationFrames })),
    [project.timeline],
  );
  const vMin = checkGfxMinOnScreen(spans, kit);
  const vSim = checkGfxSimultaneous(spans, kit);
  const vFit = checkTitleFits(title, maxTitle);

  // Reproducción del momento: el mismo `render(t)` avanza con el reloj y se detiene al final de la toma.
  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      let end = false;
      setT((cur) => {
        const n = cur + dt;
        if (n >= take.seconds) {
          end = true;
          return take.seconds;
        }
        return n;
      });
      if (end) setPlaying(false);
      else raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf.current);
  }, [playing, take.seconds]);

  const select = (id: string) => {
    setSelId(id);
    setPlaying(false);
    const g = project.gfx.find((x) => x.id === id)!;
    const tk = project.takes.find((x) => x.n === g.takeId)!;
    // Arranca un poco después de que la gráfica entra, para que se vea el contenido.
    setT(Math.min(tk.seconds, estimateTiming(tk, slotsOf(project, tk.n).vo, g).startSec + 1.4));
  };

  const patchProps = (next: Props) => update(item.id, { props: next });
  const setField = (key: string, value: unknown) => patchProps({ ...props, [key]: value });
  const changeTemplate = (tpl: GfxTemplateId) => update(item.id, { template: tpl, props: convertProps(item.template, tpl, props) });
  const pickWord = (i: number) => {
    const w = vw[i]!;
    const pat = patternForWord(w);
    update(item.id, { props: withPrimaryAnchor(item.template, props, pat), timing: { ...item.timing, anchor: { ...item.timing.anchor, word: pat, wordIndex: i } } });
  };

  const launch = (ids: string[]) => {
    const r = regenerate("gfx", ids);
    setModal(null);
    toast.push(r.ok ? "info" : "error", r.ok ? `Renderizando ${ids.length} ${ids.length === 1 ? "gráfica" : "gráficas"}` : (r.error ?? "No se pudo lanzar el render"));
  };

  const changes = pendingIds.length;

  return (
    <>
      <GateHeader
        code="G6"
        meta={
          <>
            <MetaItem label="BRAND KIT" value={kit.name} />
            <MetaItem label="" value={`${changes} ${changes === 1 ? "CAMBIO" : "CAMBIOS"} · ~${Math.max(10, Math.round(estAll.etaSeconds / 10) * 10)} S · ${fmtCredits(estAll.total)} CR`} />
          </>
        }
        actions={
          <Button variant="g" disabled={toRender.length === 0} onClick={() => setModal("all")}>
            Re-renderizar cambios
          </Button>
        }
      />
      <div style={{ display: "flex", flexWrap: "wrap", flex: "1 1 auto", alignItems: "stretch" }}>
        <nav aria-label="Lista de gráficas" style={{ flex: "1 1 260px", maxWidth: "100%", borderRight: "1px solid var(--line)", padding: "12px 10px", display: "flex", flexDirection: "column", gap: 4 }}>
          <div className="eyebrow" style={{ padding: "4px 8px 8px" }}>
            {listed.length} gráficas
          </div>
          {listed.map((g) => {
            const r = RENDER[g.render.state];
            const ex = extractText(g.template, g.props as Props);
            const gt = g.template === "stat_ring" ? `${String((g.props as Props).value ?? "")} ${ex.title}`.trim() : ex.title || ex.items[0] || g.template;
            return (
              <button key={g.id} type="button" className="nav-a" aria-current={g.id === item.id ? "page" : undefined} onClick={() => select(g.id)} style={{ width: "100%", background: "transparent", color: "var(--ink)", cursor: "pointer", textAlign: "left" }}>
                <Status kind={r.kind} label="" />
                <span style={{ flex: "1 1 auto", minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }}>
                  <span className="ellipsis" style={{ fontSize: 13, fontWeight: 600 }}>
                    {gt}
                  </span>
                  <span className="mono" style={{ fontSize: 10, color: "var(--muted)" }}>
                    {gfxCode(project.gfx, g)} · {GFX_TEMPLATES[g.template].short} · {r.label(g.render.progress).toUpperCase()}
                  </span>
                </span>
              </button>
            );
          })}
        </nav>

        <section aria-label="Visor" style={{ flex: "999 1 480px", minWidth: 0, padding: "16px 20px", display: "flex", flexDirection: "column", gap: 12, background: "#08080A" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className="eyebrow">Visor · marca del cliente · motor gfx-engine</span>
            <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>ZONA SEGURA 90 %</span>
          </div>
          <div style={{ position: "relative" }}>
            <GfxStage kit={kit} spec={spec} voice={voice} length={take.seconds} t={t} label={`Vista previa de ${gfxCode(project.gfx, item)}`} style={{ border: "1px solid var(--line)" }} />
            <div aria-hidden="true" style={{ position: "absolute", inset: "5%", border: "1px dashed rgba(255,255,255,.2)", borderRadius: 4, pointerEvents: "none" }} />
            {over ? (
              <span className="st" style={{ position: "absolute", left: "6%", top: "7%", padding: "4px 8px", borderRadius: 6, background: "rgba(11,11,13,.85)", color: "var(--st-warn)" }}>
                ◐ El título desborda la zona segura
              </span>
            ) : null}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <IconButton
              icon={playing ? "pause" : "play"}
              label={playing ? "Pausar gráfica" : "Reproducir gráfica"}
              on={playing}
              onClick={() => {
                if (!playing && t >= take.seconds - 0.05) setT(0);
                setPlaying((p) => !p);
              }}
            />
            <span className="mono" style={{ fontSize: 12, minWidth: 54 }}>{fmtSec(t, 2)}</span>
            <div style={{ flex: "1 1 auto", position: "relative", height: 24 }}>
              <span aria-hidden="true" style={{ position: "absolute", inset: "0", borderRadius: 6, background: "var(--panel)" }} />
              <span aria-hidden="true" style={{ position: "absolute", left: `${(timing.startSec / take.seconds) * 100}%`, width: `${Math.max(1, Math.min(100 - (timing.startSec / take.seconds) * 100, (timing.seconds / take.seconds) * 100))}%`, top: 6, bottom: 6, borderRadius: 4, background: "var(--client-soft)", border: "1px solid var(--client-line)" }} />
              <input type="range" aria-label="Instante de la toma" min={0} max={Math.round(take.seconds * 100)} value={Math.round(t * 100)} onChange={(e) => (setPlaying(false), setT(Number(e.target.value) / 100))} style={{ position: "absolute", inset: 0, width: "100%", opacity: 0.01, cursor: "ew-resize" }} />
              <span aria-hidden="true" style={{ position: "absolute", left: `${(t / take.seconds) * 100}%`, top: -2, bottom: -2, width: 2, background: "var(--client-line)", pointerEvents: "none" }} />
            </div>
            <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>{fmtSec(timing.seconds).toUpperCase()} EN PANTALLA</span>
          </div>
          <div className="panel" style={{ padding: "12px 14px" }}>
            <span className="lbl">Palabra gatillo · voz {take.shotId}</span>
            <p className="mono" style={{ fontSize: 13, display: "flex", flexWrap: "wrap", gap: 4 }}>
              {vw.map((w, i) => {
                const on = i === trigIdx;
                return (
                  <button key={i} type="button" aria-pressed={on} onClick={() => pickWord(i)} style={{ fontFamily: "var(--font-mono)", fontSize: 13, padding: "4px 8px", borderRadius: 6, cursor: "pointer", minHeight: 32, ...(on ? { background: "var(--client)", color: "var(--client-ink)", border: "1px solid var(--client-line)" } : { background: "transparent", color: "var(--ink)", border: "1px solid var(--line)" }) }}>
                    {w}
                  </button>
                );
              })}
            </p>
            <p className="note" style={{ fontSize: 11, marginTop: 8 }}>// Tiempos estimados por posición de caracteres (±0,3 s) hasta tener los timestamps por palabra del STT</p>
          </div>
        </section>

        <aside aria-label="Editor de la gráfica" style={{ flex: "1 1 340px", maxWidth: "100%", borderLeft: "1px solid var(--line)", padding: "14px 18px", display: "flex", flexDirection: "column", gap: 14 }}>
          <label style={{ display: "block" }}>
            <span className="lbl">Plantilla</span>
            <select className="field" value={item.template} onChange={(e) => changeTemplate(e.target.value as GfxTemplateId)}>
              {GFX_TEMPLATE_IDS.filter((id) => id !== "tracker_chips").map((id) => (
                <option key={id} value={id}>
                  {GFX_TEMPLATES[id].label}
                </option>
              ))}
            </select>
          </label>

          {def.fields.map((f) =>
            f.kind === "text" ? (
              <div key={f.key}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <label className="lbl" htmlFor={`f-${f.key}`}>
                    {f.label}
                  </label>
                  {f.max ? (
                    <span className="mono" style={{ fontSize: 11, color: String(props[f.key] ?? "").length > f.max ? "var(--st-warn)" : "var(--muted)" }}>
                      {String(props[f.key] ?? "").length} / {f.max}
                    </span>
                  ) : null}
                </div>
                <input
                  id={`f-${f.key}`}
                  className={`field ${f.max && String(props[f.key] ?? "").length > f.max ? "field-err" : ""}`}
                  type={item.template === "stat_ring" && f.key === "value" ? "number" : "text"}
                  value={String(props[f.key] ?? "")}
                  onChange={(e) => setField(f.key, item.template === "stat_ring" && f.key === "value" ? Number(e.target.value) : e.target.value)}
                />
              </div>
            ) : (
              <ListEditor key={f.key} field={f} rows={rowsOf(props, f.key)} onChange={(rows) => setField(f.key, rows)} />
            ),
          )}

          <Extras item={item} props={props} setField={setField} />

          <div style={{ borderTop: "1px solid var(--line)", paddingTop: 14, display: "flex", flexDirection: "column", gap: 10 }}>
            <span className="lbl" style={{ margin: 0 }}>
              Timing
            </span>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 8 }}>
              <label>
                <span className="lbl">Entra con</span>
                <input className="field mono" readOnly value={trigIdx >= 0 ? `«${vw[trigIdx]!.replace(/[.,]/g, "")}»` : "con la voz"} style={{ fontSize: 12 }} />
              </label>
              <label>
                <span className="lbl">Offset (ms)</span>
                <input className="field mono" type="number" step={50} value={item.timing.offsetMs} onChange={(e) => update(item.id, { timing: { ...item.timing, offsetMs: Number(e.target.value) } })} style={{ fontSize: 12 }} />
              </label>
              <label>
                <span className="lbl">Sale</span>
                <select className="field" value={item.timing.end.mode} onChange={(e) => update(item.id, { timing: { ...item.timing, end: { ...item.timing.end, mode: e.target.value as "phrase-end" | "fixed" } } })} style={{ fontSize: 13 }}>
                  <option value="phrase-end">Fin de frase</option>
                  <option value="fixed">Duración fija</option>
                </select>
              </label>
              <label>
                <span className="lbl">Duración</span>
                <input className="field mono" readOnly value={fmtSec(timing.seconds)} style={{ fontSize: 12 }} />
              </label>
            </div>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <Status kind={vMin.ok ? "ok" : "warn"} label={vMin.ok ? `≥ ${kit.rules.minOnScreenSec.toString().replace(".", ",")} s en pantalla` : "Menos del mínimo en pantalla"} />
              <Status kind={vSim.ok ? "ok" : "warn"} label={vSim.message} />
              <Status kind={vFit.ok ? "ok" : "warn"} label={vFit.ok ? "Entra en zona segura" : "Desborda zona segura"} />
            </div>
          </div>
          <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 6 }}>
            <Button variant="p" disabled={item.render.state === "run" || item.render.state === "ok"} onClick={() => setModal("one")}>
              Aplicar a render
            </Button>
            <p className="mono" style={{ fontSize: 11, color: "var(--muted)", textAlign: "center" }}>
              // Render de esta gráfica: ~{estOne.etaSeconds} s · {fmtCredits(estOne.total)} cr {estOne.hasEstimated ? "[A CONFIRMAR]" : ""}
            </p>
            <p className="mono" style={{ fontSize: 11, color: "var(--muted)", textAlign: "center" }}>
              // Mismo motor en el preview y en el render final
            </p>
          </div>
        </aside>
      </div>

      <CostModal open={modal === "one"} onClose={() => setModal(null)} onConfirm={() => launch([item.id])} title="Renderizar 1 gráfica" estimate={estOne} budgetTotal={project.budgetCredits} note="ProRes 4444 con alfa · se re-renderiza solo el tramo afectado" />
      <CostModal
        open={modal === "all"}
        onClose={() => setModal(null)}
        onConfirm={() => launch(toRender)}
        title={`Renderizar ${toRender.length} ${toRender.length === 1 ? "gráfica" : "gráficas"}`}
        estimate={estAll}
        budgetTotal={project.budgetCredits}
        note="ProRes 4444 con alfa · se re-renderizan solo los tramos afectados"
      />
    </>
  );
}

/** Lista ordenable de ítems; cada ítem tiene uno o más textos (`itemKeys`) o es una cadena. */
function ListEditor({ field, rows, onChange }: { field: Extract<GfxField, { kind: "list" }>; rows: unknown[]; onChange: (rows: unknown[]) => void }) {
  const keys = field.itemKeys;
  const min = field.min ?? 1;
  const max = field.max ?? 99;
  const fixed = min === max;
  const read = (r: unknown, k?: string) => (k ? String((r as Record<string, unknown>)?.[k] ?? "") : String(r ?? ""));
  const write = (r: unknown, k: string | undefined, v: string) => (k ? { ...(r as Record<string, unknown>), [k]: v } : v);
  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= rows.length) return;
    const n = [...rows];
    [n[i], n[j]] = [n[j]!, n[i]!];
    onChange(n);
  };
  const blank = (): unknown => (keys ? Object.fromEntries(keys.map((k) => [k.key, ""])) : "");
  return (
    <div>
      <span className="lbl">{field.label}</span>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {rows.map((r, i) => (
          <div key={i} style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <span aria-hidden="true" style={{ color: "var(--muted)", width: 16, display: "flex", justifyContent: "center" }}>
              <Icon name="grip" size={12} />
            </span>
            <div style={{ display: "flex", gap: 6, flex: "1 1 auto", minWidth: 0 }}>
              {(keys ?? [{ key: undefined as string | undefined, label: "Texto" }]).map((k) => (
                <input key={k.key ?? "s"} className="field" aria-label={`${field.label} ${i + 1}${keys && keys.length > 1 ? ` · ${k.label}` : ""}`} placeholder={keys && keys.length > 1 ? k.label : undefined} value={read(r, k.key)} style={{ fontSize: 13, minWidth: 0 }} onChange={(e) => onChange(rows.map((x, n) => (n === i ? write(x, k.key, e.target.value) : x)))} />
              ))}
            </div>
            {!fixed ? (
              <>
                <button className="ib" type="button" aria-label={`Subir ítem ${i + 1}`} disabled={i === 0} onClick={() => move(i, -1)} style={{ width: 28, height: 36, opacity: i === 0 ? 0.4 : 1 }}>
                  ↑
                </button>
                <button className="ib" type="button" aria-label={`Bajar ítem ${i + 1}`} disabled={i === rows.length - 1} onClick={() => move(i, 1)} style={{ width: 28, height: 36, opacity: i === rows.length - 1 ? 0.4 : 1 }}>
                  ↓
                </button>
                <button className="ib" type="button" aria-label={`Quitar ítem ${i + 1}`} disabled={rows.length <= min} onClick={() => onChange(rows.filter((_, n) => n !== i))} style={{ width: 28, height: 36, opacity: rows.length <= min ? 0.4 : 1 }}>
                  <Icon name="x" size={12} />
                </button>
              </>
            ) : null}
          </div>
        ))}
        {!fixed ? (
          <Button variant="g" size="s" style={{ alignSelf: "flex-start" }} disabled={rows.length >= max} onClick={() => onChange([...rows, blank()])}>
            + Agregar ítem
          </Button>
        ) : null}
      </div>
    </div>
  );
}

/** Opciones propias de cada plantilla que no son texto (estilo, hora, magnitud…). */
function Extras({ item, props, setField }: { item: GfxItem; props: Props; setField: (k: string, v: unknown) => void }) {
  if (item.template === "key")
    return (
      <label style={{ display: "block" }}>
        <span className="lbl">Color del panel</span>
        <select className="field" value={String(props.tone ?? "teal")} onChange={(e) => setField("tone", e.target.value)}>
          <option value="teal">Color profundo de la marca</option>
          <option value="red">Acento de la marca</option>
        </select>
      </label>
    );
  if (item.template === "stat_ring")
    return (
      <label style={{ display: "block" }}>
        <span className="lbl">Estilo de la cifra</span>
        <select className="field" value={String(props.kind ?? "ring")} onChange={(e) => setField("kind", e.target.value)}>
          <option value="ring">Anillo de porcentaje</option>
          <option value="dots">Puntos (cantidad)</option>
        </select>
      </label>
    );
  if (item.template === "clock") {
    const time = (Array.isArray(props.time) ? props.time : ["00", "00"]) as string[];
    return (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {(["Hora", "Minutos"] as const).map((l, i) => (
          <label key={l}>
            <span className="lbl">{l}</span>
            <input className="field mono" maxLength={2} value={time[i] ?? ""} onChange={(e) => setField("time", i === 0 ? [e.target.value, time[1] ?? "00"] : [time[0] ?? "00", e.target.value])} />
          </label>
        ))}
      </div>
    );
  }
  if (item.template === "meter")
    return (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <label>
          <span className="lbl">Modo</span>
          <select className="field" value={String(props.mode ?? "build")} onChange={(e) => setField("mode", e.target.value)}>
            <option value="build">Arma las tres barras</option>
            <option value="on">Resalta una</option>
          </select>
        </label>
        <label>
          <span className="lbl">Barra activa</span>
          <select className="field" disabled={props.mode !== "on"} value={Number(props.active ?? 0)} onChange={(e) => setField("active", Number(e.target.value))}>
            <option value={0}>Baja</option>
            <option value={1}>Media</option>
            <option value={2}>Alta</option>
          </select>
        </label>
      </div>
    );
  return null;
}
