"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FPS, formatTimecode, type Timeline, type TimelineClip, type TimelineTrack } from "@rt/schema";
import { Button, Chip, CornerMarks, IconButton, useToast } from "@rt/ui";
import { detectOverlaps, endFrame, findClip, linkedClips, moveClip, snapMoveDelta, trimClip } from "@rt/timeline";
import { MusicPickerModal } from "@/components/MusicPickerModal";
import { SyncModal } from "@/components/SyncModal";
import { TimelinePlayer } from "@/components/TimelinePlayer";
import { kitForClient } from "@/lib/gfx";
import { GateHeader, MetaItem } from "@/components/GateHeader";
import { buildEditXml, buildGfxXml, downloadText } from "@/lib/export";
import { fmtSec } from "@/lib/format";
import { useActiveClient, useStudio } from "@/store/studio";

type DragMode = "move" | "trim-start" | "trim-end";
interface Drag {
  id: string;
  mode: DragMode;
  startX: number;
  delta: number;
  /** Delta sin imán ni recorte: decide si se reordena la escena. */
  raw: number;
  guide: number | null;
}

/**
 * Solo el clip de video arrastra a sus vinculados (voz y gráfica de la toma).
 * Mover la voz o una gráfica cambia solo su timing respecto del video (spec §9.4: «desvincula temporalmente»).
 */
const groupMove = (tl: Timeline, id: string, linked: boolean): boolean => linked && findClip(tl, id)?.track.kind === "video";

const TRACK_H: Record<string, number> = { M: 30, V1: 52, A1: 48, A2: 40, G1: 44, G2: 44 };
const LABEL_W = 64;
const tcShort = (f: number) => formatTimecode(f).slice(3); // MM:SS:FF

function kindOf(t: TimelineTrack): "v" | "a" | "m" | "g" {
  if (t.kind === "video") return "v";
  if (t.kind === "gfx") return "g";
  return t.role === "music" ? "m" : "a";
}

const BASE: Record<string, React.CSSProperties> = {
  v: { background: "linear-gradient(90deg,#2b2a33,#201E27)", border: "1px solid #34313c" },
  a: { background: "repeating-linear-gradient(90deg,rgba(122,43,255,.55) 0 2px,rgba(122,43,255,.25) 2px 4px)", border: "1px solid rgba(165,123,255,.5)" },
  m: { background: "rgba(145,141,156,.16)", border: "1px solid rgba(145,141,156,.3)" },
  g: { background: "var(--client-soft)", border: "1px solid var(--client-line)" },
};

export function G5Timeline() {
  const project = useStudio((s) => s.ws.project);
  const tl = project.timeline;
  const moveStore = useStudio((s) => s.moveClip);
  const trimStore = useStudio((s) => s.trimClip);
  const splitStore = useStudio((s) => s.splitClip);
  const deleteStore = useStudio((s) => s.deleteClip);
  const nudgeStore = useStudio((s) => s.nudgeClip);
  const reorderStore = useStudio((s) => s.reorderTakes);
  const undo = useStudio((s) => s.undoTimeline);
  const redo = useStudio((s) => s.redoTimeline);
  const canUndo = useStudio((s) => s.tl.past.length > 0);
  const canRedo = useStudio((s) => s.tl.future.length > 0);
  const client = useActiveClient();
  const baseKit = useStudio((s) => s.ws.brandKit);
  const kit = useMemo(() => kitForClient(client, baseKit), [client, baseKit]);
  const toast = useToast();

  const [syncOpen, setSyncOpen] = useState(false);
  const [musicOpen, setMusicOpen] = useState(false);
  const [sel, setSel] = useState<string | null>("c_t03");
  const [head, setHead] = useState(13 * FPS + 8);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [zoom, setZoom] = useState(6);
  const [ripple, setRipple] = useState(true);
  const [snap, setSnap] = useState(true);
  const [linked, setLinked] = useState(true);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [scroll, setScroll] = useState({ left: 0, width: 1, view: 1 });
  const scroller = useRef<HTMLDivElement>(null);
  const headRef = useRef(head);
  headRef.current = head;

  const pps = 4 * Math.pow(1.35, zoom - 1); // píxeles por segundo
  const ppf = pps / FPS;
  const width = tl.durationFrames * ppf + 120;

  // Línea de tiempo en vivo durante un arrastre (operaciones puras); recién al soltar se confirma en el store.
  const view: Timeline = useMemo(() => {
    if (!drag || drag.delta === 0) return tl;
    if (drag.mode === "move") return moveClip(tl, drag.id, drag.delta, { moveLinked: groupMove(tl, drag.id, linked) });
    return trimClip(tl, drag.id, drag.mode === "trim-start" ? "start" : "end", drag.delta, { ripple });
  }, [tl, drag, linked, ripple]);

  const overlaps = useMemo(() => detectOverlaps(view), [view]);
  const selRef = sel ? findClip(view, sel) : null;
  const selLinked = useMemo(() => new Set(sel ? linkedClips(view, sel).map((l) => l.clip.id) : []), [view, sel]);

  // ---- reproducción
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    let f = headRef.current;
    const loop = (now: number) => {
      f += ((now - last) / 1000) * FPS;
      last = now;
      if (f >= tl.durationFrames) {
        setHead(tl.durationFrames);
        setPlaying(false);
        return;
      }
      setHead(Math.floor(f));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, tl.durationFrames]);

  // Mantiene el cabezal a la vista mientras reproduce.
  useEffect(() => {
    const el = scroller.current;
    if (!el || !playing) return;
    const x = LABEL_W + head * ppf;
    if (x > el.scrollLeft + el.clientWidth - 40 || x < el.scrollLeft + LABEL_W) el.scrollLeft = Math.max(0, x - 120);
  }, [head, playing, ppf]);

  const onScroll = useCallback(() => {
    const el = scroller.current;
    if (el) setScroll({ left: el.scrollLeft, width: el.scrollWidth, view: el.clientWidth });
  }, []);
  useEffect(onScroll, [onScroll, width]);

  // ---- guardado automático (texto)
  const [savedAt, setSavedAt] = useState(() => Date.now());
  const [, force] = useState(0);
  useEffect(() => setSavedAt(Date.now()), [tl.version]);
  useEffect(() => {
    const id = setInterval(() => force((n) => n + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const ago = Math.max(0, Math.round((Date.now() - savedAt) / 1000));

  // ---- acciones
  const splitAtHead = useCallback(() => {
    const target = sel && findClip(tl, sel) && head > findClip(tl, sel)!.clip.startFrame && head < endFrame(findClip(tl, sel)!.clip) ? sel : null;
    const id = target ?? tl.tracks.find((t) => t.kind === "video")?.clips.find((c) => head > c.startFrame && head < endFrame(c))?.id;
    if (id) splitStore(id, head);
    else toast.push("warn", "Poné el cabezal dentro de un clip para cortar.");
  }, [sel, tl, head, splitStore, toast]);

  const ws = useStudio((s) => s.ws);
  const exportXml = (kind: "edit" | "gfx") => {
    const r = kind === "edit" ? buildEditXml(ws) : buildGfxXml(ws);
    downloadText(r.file, r.xml);
    toast.push(r.warnings.length ? "warn" : "ok", r.warnings.length ? `${r.file} descargado. Ojo: ${r.warnings.join(" y ")}.` : `${r.file} descargado`);
  };

  const jump = (dir: -1 | 1) => {
    const starts = (tl.tracks.find((t) => t.kind === "video")?.clips ?? []).map((c) => c.startFrame).sort((a, b) => a - b);
    const next = dir > 0 ? starts.find((s) => s > head) : [...starts].reverse().find((s) => s < head);
    if (next !== undefined) setHead(next);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName)) return;
      const k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && k === "z") {
        e.preventDefault();
        e.shiftKey ? redo() : undo();
      } else if (e.code === "Space") {
        e.preventDefault();
        setPlaying((p) => !p);
      } else if (k === "s" && !e.ctrlKey && !e.metaKey) splitAtHead();
      else if (k === "m") setSnap((v) => !v);
      else if (e.key === "Delete" || e.key === "Backspace") {
        if (sel) {
          deleteStore(sel, ripple);
          setSel(null);
        }
      } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        const d = e.key === "ArrowLeft" ? -1 : 1;
        if (e.shiftKey) setHead((h) => Math.max(0, h + d * FPS));
        else if (sel) nudgeStore(sel, d);
        else setHead((h) => Math.max(0, h + d));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sel, ripple, splitAtHead, undo, redo, deleteStore, nudgeStore]);

  // ---- arrastre de clips
  const onClipDown = (e: React.PointerEvent<HTMLDivElement>, c: TimelineClip) => {
    if (e.button !== 0) return;
    setSel(c.id);
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const mode: DragMode = x < 6 ? "trim-start" : x > r.width - 6 ? "trim-end" : "move";
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag({ id: c.id, mode, startX: e.clientX, delta: 0, raw: 0, guide: null });
  };
  const onClipMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag) return;
    let delta = Math.round((e.clientX - drag.startX) / ppf);
    const raw = delta;
    let guide: number | null = null;
    if (drag.mode === "move" && snap) {
      const s = snapMoveDelta(tl, drag.id, delta, Math.max(2, Math.round(8 / ppf)), head);
      delta = s.delta;
      guide = s.guide;
    }
    setDrag({ ...drag, delta, raw, guide });
  };
  const onClipUp = () => {
    if (!drag) return;
    const { id, mode, delta, raw } = drag;
    setDrag(null);
    const ref = findClip(tl, id);
    // Arrastrar una toma de video pasando el centro de otra reordena las escenas (voz y gráfica viajan con ella).
    if (mode === "move" && ref?.track.kind === "video" && ref.clip.takeId !== undefined && Math.abs(raw) > 2) {
      const clips = ref.track.clips;
      const center = ref.clip.startFrame + ref.clip.durationFrames / 2 + raw;
      const others = clips.filter((c) => c.id !== id);
      const newIndex = others.filter((c) => c.startFrame + c.durationFrames / 2 < center).length;
      const curIndex = clips.findIndex((c) => c.id === id);
      if (newIndex !== curIndex) {
        const order = others.map((c) => c.takeId!);
        order.splice(newIndex, 0, ref.clip.takeId);
        reorderStore(order);
        toast.push("info", `Escena ${project.takes.find((t) => t.n === ref.clip.takeId)?.shotId} movida: la voz y la gráfica van con ella`, undo);
        return;
      }
    }
    if (delta === 0) return;
    if (mode === "move") moveStore(id, delta, groupMove(tl, id, linked));
    else trimStore(id, mode === "trim-start" ? "start" : "end", delta, ripple);
  };

  const seek = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setHead(Math.max(0, Math.min(tl.durationFrames, Math.round((e.clientX - r.left) / ppf))));
  };
  const rulerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    seek(e);
  };

  // ---- datos derivados
  const v1 = view.tracks.find((t) => t.kind === "video")!;

  const tickEvery = [1, 2, 5, 10, 15, 30, 60, 120].find((s) => s * pps >= 70) ?? 120;
  const ticks = Array.from({ length: Math.floor(tl.durationFrames / FPS / tickEvery) + 1 }, (_, i) => i * tickEvery);
  const markers = view.markers;

  const selClip = selRef?.clip;
  const voFor = selClip?.takeId !== undefined ? view.tracks.find((t) => t.role === "vo")?.clips.find((c) => c.takeId === selClip.takeId) : undefined;
  const vNote =
    selClip && voFor && selClip.takeId !== undefined && selRef?.track.kind === "video"
      ? endFrame(voFor) > endFrame(selClip)
        ? `// La voz de T${String(selClip.takeId).padStart(2, "0")} dura ${fmtSec(voFor.durationFrames / FPS)}: se pasa ${fmtSec((endFrame(voFor) - endFrame(selClip)) / FPS)} del corte`
        : `// La voz de T${String(selClip.takeId).padStart(2, "0")} dura ${fmtSec(voFor.durationFrames / FPS)}: sobra ${fmtSec((endFrame(selClip) - endFrame(voFor)) / FPS)} sobre el corte`
      : null;

  const clipStyle = (c: TimelineClip, t: TimelineTrack, k: "v" | "a" | "m" | "g"): React.CSSProperties => {
    let s: React.CSSProperties = {
      position: "absolute",
      top: 5,
      bottom: 5,
      left: c.startFrame * ppf,
      width: Math.max(4, c.durationFrames * ppf - 2),
      borderRadius: 6,
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      padding: "0 8px",
      boxSizing: "border-box",
      cursor: drag?.id === c.id ? "grabbing" : "grab",
      touchAction: "none",
      userSelect: "none",
      ...BASE[k],
    };
    void t;
    if (selLinked.has(c.id)) s = { ...s, boxShadow: "0 0 0 1px var(--ink) inset" };
    if (c.stale) s = { ...s, background: "repeating-linear-gradient(135deg,rgba(224,184,74,.25) 0 6px,rgba(224,184,74,.08) 6px 12px)", border: "1px solid var(--st-warn)" };
    if (c.missing) s = { ...s, background: "transparent", border: "1px dashed var(--faint)" };
    if (overlaps.has(c.id)) s = { ...s, border: "1px dashed var(--mag)" };
    if (c.id === sel) s = { ...s, border: "2px solid var(--client-line)", boxShadow: "0 0 18px -4px var(--client-glow)" };
    return s;
  };

  const stateTip = (c: TimelineClip) => [c.id === sel && "Seleccionado", selLinked.has(c.id) && "Vinculado a la selección", c.stale && "Obsoleto", c.missing && "Sin medio", overlaps.has(c.id) && "Solapado"].filter(Boolean).join(" · ");

  return (
    <>
      <GateHeader
        code="G5"
        title="Edit"
        meta={
          <>
            <MetaItem label="" value={`// Guardado automático · hace ${ago} s`} />
          </>
        }
        actions={
          <>
            <Button variant="g" title="Agrega una pista de la biblioteca del cliente a la música (A2) en el cabezal" onClick={() => setMusicOpen(true)}>
              Música del cliente
            </Button>
            <Button variant="g" title="Ubica la voz de cada toma dentro de un edit hecho a mano (correlación de audio)" onClick={() => setSyncOpen(true)}>
              Sincronizar con un edit
            </Button>
            <Button variant="g" title="Secuencia con solo las gráficas (ProRes 4444 con alfa): se copia y pega en la secuencia del edit" onClick={() => exportXml("gfx")}>
              XML de gráficas
            </Button>
            <Button variant="g" title="Premiere XML (xmeml v4): V1, voz, música y marcadores por toma" onClick={() => exportXml("edit")}>
              Exportar XML
            </Button>
          </>
        }
      />

      <SyncModal open={syncOpen} onClose={() => setSyncOpen(false)} />
      <MusicPickerModal open={musicOpen} onClose={() => setMusicOpen(false)} head={head} />
      <div style={{ display: "flex", flexWrap: "wrap", borderBottom: "1px solid var(--line)" }}>
        <div style={{ flex: "999 1 560px", minWidth: 0, padding: "16px 20px", display: "flex", justifyContent: "center", background: "#08080A" }}>
          <TimelinePlayer tl={view} project={project} kit={kit} head={head} playing={playing} muted={muted} />
        </div>
        <aside aria-label="Propiedades del clip" style={{ flex: "1 1 320px", maxWidth: "100%", borderLeft: "1px solid var(--line)", padding: "14px 18px", display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div className="eyebrow">Clip seleccionado</div>
            {selClip ? <Chip tone="client">{selClip.takeId !== undefined ? project.takes.find((t) => t.n === selClip.takeId)?.shotId : selClip.label}</Chip> : null}
          </div>
          {selClip ? (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: 8 }}>
                <label>
                  <span className="lbl">Entra</span>
                  <input className="field mono" readOnly value={tcShort(selClip.startFrame)} style={{ fontSize: 12, padding: "7px 8px" }} />
                </label>
                <label>
                  <span className="lbl">Sale</span>
                  <input className="field mono" readOnly value={tcShort(endFrame(selClip))} style={{ fontSize: 12, padding: "7px 8px" }} />
                </label>
                <label>
                  <span className="lbl">Dur.</span>
                  <input className="field mono" readOnly value={fmtSec(selClip.durationFrames / FPS, 2)} style={{ fontSize: 12, padding: "7px 8px" }} />
                </label>
              </div>
              <div>
                <span className="lbl">Vinculados (misma toma)</span>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {linkedClips(view, selClip.id).length === 0 ? <span className="note">// Sin vinculados</span> : null}
                  {linkedClips(view, selClip.id).map((l) => (
                    <Chip key={l.clip.id} tone={l.track.kind === "gfx" ? "client" : l.track.role === "vo" ? "run" : "ink"}>
                      {l.track.id} · {l.clip.label}
                    </Chip>
                  ))}
                </div>
              </div>
              <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, fontSize: 13 }}>
                Mover vinculados juntos
                <input type="checkbox" checked={linked} onChange={(e) => setLinked(e.target.checked)} style={{ width: 18, height: 18, accentColor: "var(--client)" }} />
              </label>
              {vNote ? <p className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>{vNote}</p> : null}
              <div style={{ display: "flex", gap: 8 }}>
                <Button variant="g" size="s" onClick={splitAtHead}>
                  Cortar en el cabezal
                </Button>
                <Button
                  variant="d"
                  size="s"
                  onClick={() => {
                    deleteStore(selClip.id, ripple);
                    setSel(null);
                  }}
                >
                  Eliminar
                </Button>
              </div>
            </>
          ) : (
            <p className="note">// Elegí un clip del timeline para ver sus propiedades</p>
          )}
        </aside>
      </div>

      <div role="toolbar" aria-label="Transporte y herramientas" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 10px", padding: "8px 16px", borderBottom: "1px solid var(--line)", background: "var(--panel)" }}>
        <IconButton icon={playing ? "pause" : "play"} label={`${playing ? "Pausar" : "Reproducir"} (Espacio)`} on onClick={() => setPlaying((p) => !p)} />
        <IconButton icon="prev" label="Toma anterior" onClick={() => jump(-1)} />
        <IconButton icon="next" label="Toma siguiente" onClick={() => jump(1)} />
        <span className="mono" style={{ fontSize: 13, padding: "0 6px", color: "var(--ink)" }} aria-live="off">
          {formatTimecode(head)}
        </span>
        <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
          {FPS} FPS · {formatTimecode(tl.durationFrames).slice(3)}
        </span>
        <span style={{ width: 1, height: 22, background: "var(--line)", margin: "0 6px" }} />
        <label className="mono" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 11, color: "var(--muted)" }}>ZOOM</span>
          <input type="range" min={1} max={10} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} aria-label="Zoom del timeline" style={{ width: 110, accentColor: "var(--client)" }} />
        </label>
        <button type="button" className="btn btn-s" aria-pressed={!muted} title="Voz y música del preview" onClick={() => setMuted((m) => !m)} style={!muted ? { background: "var(--client-soft)", color: "var(--client-text)", border: "1px solid var(--client-line)" } : { background: "transparent", color: "var(--muted)", border: "1px solid var(--line)" }}>
          {muted ? "Audio apagado" : "Audio"}
        </button>
        <span style={{ flex: "1 1 auto" }} />
        {(
          [
            ["Ripple", ripple, setRipple, "Corre lo que sigue al recortar o borrar", null],
            ["Imán", snap, setSnap, "Imán a bordes, marcadores y cabezal · M", "M"],
            ["Vincular", linked, setLinked, "Mover voz y gráfica junto con el clip", null],
          ] as const
        ).map(([l, on, set, title, key]) => (
          <button key={l} type="button" className="btn btn-s" aria-pressed={on} title={title} onClick={() => set(!on)} style={on ? { background: "var(--client-soft)", color: "var(--client-text)", border: "1px solid var(--client-line)" } : { background: "transparent", color: "var(--ink)", border: "1px solid var(--line)" }}>
            {l} {key ? <span className="mono" style={{ fontSize: 10, opacity: 0.8 }}>{key}</span> : null}
          </button>
        ))}
        <IconButton icon="scissors" label="Cortar en el cabezal (S)" size={15} onClick={splitAtHead} />
        <IconButton icon="undo" label="Deshacer (Ctrl+Z)" size={15} disabled={!canUndo} onClick={undo} style={{ opacity: canUndo ? 1 : 0.4 }} />
        <IconButton icon="redo" label="Rehacer (Ctrl+Shift+Z)" size={15} disabled={!canRedo} onClick={redo} style={{ opacity: canRedo ? 1 : 0.4 }} />
      </div>

      <section aria-label="Línea de tiempo" ref={scroller} onScroll={onScroll} style={{ overflowX: "auto", flex: "1 1 auto", position: "relative" }}>
        <div style={{ position: "relative", width: LABEL_W + width, minWidth: 980 }}>
          {/* regla */}
          <div style={{ display: "flex", height: 28, borderBottom: "1px solid var(--line)", background: "var(--panel)", position: "sticky", top: 0, zIndex: 3 }}>
            <div style={{ width: LABEL_W, flex: `0 0 ${LABEL_W}px`, borderRight: "1px solid var(--line)", position: "sticky", left: 0, background: "var(--panel)", zIndex: 4 }} />
            <div style={{ position: "relative", flex: "1 1 auto", cursor: "col-resize" }} onPointerDown={rulerDown} onPointerMove={(e) => e.buttons === 1 && seek(e)}>
              {ticks.map((s) => (
                <span key={s} className="mono" style={{ position: "absolute", top: 8, left: s * pps + 4, fontSize: 10, color: "var(--muted)", borderLeft: "1px solid var(--line)", paddingLeft: 4, lineHeight: 1, pointerEvents: "none" }}>
                  {String(Math.floor(s / 60)).padStart(2, "0")}:{String(s % 60).padStart(2, "0")}
                </span>
              ))}
            </div>
          </div>
          {/* pistas */}
          {["M", ...view.tracks.map((t) => t.id)].map((id) => {
            const track = view.tracks.find((t) => t.id === id);
            const h = TRACK_H[id] ?? 44;
            return (
              <div key={id} style={{ display: "flex", height: h, borderBottom: "1px solid var(--line)" }}>
                <div className="mono" style={{ width: LABEL_W, flex: `0 0 ${LABEL_W}px`, borderRight: "1px solid var(--line)", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--panel)", position: "sticky", left: 0, zIndex: 2 }}>
                  <span style={{ fontSize: 11, color: "var(--muted)", letterSpacing: ".08em" }}>{id}</span>
                </div>
                <div style={{ position: "relative", flex: "1 1 auto" }} onPointerDown={(e) => e.target === e.currentTarget && setSel(null)}>
                  {id === "M"
                    ? markers.map((m, i) => {
                        const end = markers[i + 1]?.frame ?? view.durationFrames;
                        return (
                          <div key={m.frame} title={m.name} style={{ position: "absolute", top: 0, bottom: 0, left: m.frame * ppf, width: Math.max(4, (end - m.frame) * ppf - 2), borderLeft: "2px solid var(--st-warn)", background: "linear-gradient(90deg,rgba(224,184,74,.14),transparent 60%)", paddingLeft: 6, display: "flex", alignItems: "center", overflow: "hidden" }}>
                            <span className="mono" style={{ fontSize: 10, letterSpacing: ".06em", color: "var(--st-warn)", whiteSpace: "nowrap", textTransform: "uppercase" }}>
                              ▾ {m.name}
                            </span>
                          </div>
                        );
                      })
                    : track?.clips.map((c) => {
                        const k = kindOf(track);
                        return (
                          <div
                            key={c.id}
                            role="button"
                            tabIndex={0}
                            aria-label={`${c.label}${stateTip(c) ? ` · ${stateTip(c)}` : ""}`}
                            aria-pressed={c.id === sel}
                            title={`${c.label}${stateTip(c) ? ` · ${stateTip(c)}` : ""}`}
                            style={clipStyle(c, track, k)}
                            onPointerDown={(e) => onClipDown(e, c)}
                            onPointerMove={onClipMove}
                            onPointerUp={onClipUp}
                            onPointerCancel={() => setDrag(null)}
                            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setSel(c.id)}
                          >
                            <span className="mono" style={{ fontSize: 10, letterSpacing: ".06em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", pointerEvents: "none", color: k === "g" ? "var(--client-text)" : k === "a" ? "#E6DBFF" : c.stale ? "var(--st-warn)" : c.missing ? "var(--muted)" : "var(--ink)" }}>
                              {c.label}
                              {c.stale ? " · OBSOLETO" : c.missing ? " · SIN MEDIO" : ""}
                            </span>
                          </div>
                        );
                      })}
                </div>
              </div>
            );
          })}
          {/* imán y cabezal */}
          {drag?.guide != null ? <span aria-hidden="true" style={{ position: "absolute", top: 28, bottom: 0, left: LABEL_W + drag.guide * ppf, borderLeft: "1px dashed var(--ink)", opacity: 0.5, pointerEvents: "none", zIndex: 5 }} /> : null}
          <span aria-hidden="true" style={{ position: "absolute", top: 0, bottom: 0, left: LABEL_W + head * ppf - 1, width: 2, background: "var(--client-line)", boxShadow: "0 0 12px var(--client-glow)", pointerEvents: "none", zIndex: 6 }} />
          <span aria-hidden="true" style={{ position: "absolute", top: 16, left: LABEL_W + head * ppf - 6, width: 12, height: 12, borderRadius: "3px 3px 6px 6px", background: "var(--client-line)", pointerEvents: "none", zIndex: 7 }} />
        </div>
      </section>

      <div style={{ borderTop: "1px solid var(--line)", padding: "10px 16px", display: "flex", gap: 14, alignItems: "center", background: "var(--panel)", flexWrap: "wrap" }}>
        <span className="mono" style={{ fontSize: 10, letterSpacing: ".12em", color: "var(--muted)" }}>PROYECTO</span>
        <div
          role="img"
          aria-label="Mini-mapa del proyecto"
          onPointerDown={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            const el = scroller.current;
            if (el) el.scrollLeft = ((e.clientX - r.left) / r.width) * el.scrollWidth - el.clientWidth / 2;
          }}
          style={{ flex: "1 1 240px", height: 20, borderRadius: 6, background: "var(--panel-3)", position: "relative", overflow: "hidden", cursor: "pointer" }}
        >
          {v1.clips.map((c) => (
            <span key={c.id} style={{ position: "absolute", top: 4, bottom: 4, left: `${(c.startFrame / Math.max(1, view.durationFrames)) * 100}%`, width: `${Math.max(0.3, (c.durationFrames / Math.max(1, view.durationFrames)) * 100 - 0.4)}%`, borderRadius: 2, background: c.stale ? "var(--st-warn)" : c.missing ? "transparent" : "#34313c", border: c.missing ? "1px dashed var(--faint)" : undefined }} />
          ))}
          <span style={{ position: "absolute", top: 0, bottom: 0, left: `${(scroll.left / scroll.width) * 100}%`, width: `${Math.min(100, (scroll.view / scroll.width) * 100)}%`, border: "1px solid var(--client-line)", borderRadius: 6, background: "var(--client-soft)" }} />
        </div>
        <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>// Espacio · S corta · Supr borra · M imán · ←/→ mueve 1 cuadro · Ctrl+Z deshace</span>
      </div>
    </>
  );
}
