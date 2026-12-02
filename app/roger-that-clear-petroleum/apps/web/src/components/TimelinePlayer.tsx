"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { FPS, type BrandKit, type Project, type Timeline, type TimelineClip, type TimelineTrack } from "@rt/schema";
import { endFrame } from "@rt/timeline";
import { GfxStage } from "@/components/GfxStage";
import { gfxShiftSec, momentSpec, voiceFor } from "@/lib/gfx";
import { mediaSrc, mediaUrl } from "@/lib/media-path";
import { clipVolume, isActive, planSync, sourceTime } from "@/lib/playback";

/** Cuánto antes de que entre se empieza a cargar el clip siguiente (cuadros): ~3 s a 24 fps. */
const PRELOAD_FRAMES = 72;
/** Idem para el audio: ~2 s. */
const AUDIO_PRELOAD_FRAMES = 48;

interface Props {
  tl: Timeline;
  project: Project;
  kit: BrandKit;
  /** Cuadro del cabezal. */
  head: number;
  playing: boolean;
  muted: boolean;
}

/** Archivo de un clip: el video y la voz salen del slot de su toma; la música trae el suyo. */
function mediaOf(c: TimelineClip, t: TimelineTrack, project: Project): string | undefined {
  const slots = c.takeId !== undefined ? project.slots[String(c.takeId)] : undefined;
  if (t.kind === "video") return slots?.clip.media;
  if (t.kind === "audio" && t.role === "vo") return slots?.vo.media;
  return c.media;
}

/**
 * Preview del timeline en tiempo real: el clip de video de cada toma (en silencio, como los de Kling) sobre su first
 * frame, la voz y la música con su ganancia y fundidos, y las gráficas con el mismo motor `render(t)` del render final.
 * El reloj es el cabezal de G5; acá solo se mantienen sincronizados los elementos de medios (se corrige un desfasaje
 * mayor a 0,25 s) y se precarga lo que viene.
 */
export function TimelinePlayer({ tl, project, kit, head, playing, muted }: Props) {
  const videos = useRef(new Map<string, HTMLVideoElement>());
  const audios = useRef(new Map<string, HTMLAudioElement>());
  const [blocked, setBlocked] = useState(false);

  const v1 = tl.tracks.find((t) => t.kind === "video");
  const underHead = v1?.clips.find((c) => isActive(c, head));
  const takeNow = underHead ? project.takes.find((t) => t.n === underHead.takeId) : undefined;
  const slotNow = takeNow ? project.slots[String(takeNow.n)] : undefined;

  // Clips de video montados: el actual y los que entran en los próximos segundos (precarga).
  const vclips = useMemo(
    () => (v1?.clips ?? []).filter((c) => head >= c.startFrame - PRELOAD_FRAMES && head < endFrame(c)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [v1, Math.floor(head / 6)],
  );
  const vkey = vclips.map((c) => c.id).join("|");

  // ---- video
  useEffect(() => {
    if (!v1) return;
    for (const c of vclips) {
      const el = videos.current.get(c.id);
      if (!el) continue;
      const active = isActive(c, head);
      const a = planSync(el, active ? sourceTime(c, head) : c.inFrame / FPS, active, playing);
      if (a.seekTo !== null) el.currentTime = a.seekTo;
      if (a.pause) el.pause();
      if (a.play) void el.play().catch(() => setBlocked(true));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [head, playing, vkey]);

  // ---- audio (voz y música)
  useEffect(() => {
    const live = new Set<string>();
    for (const t of tl.tracks) {
      if (t.kind !== "audio") continue;
      for (const c of t.clips) {
        const rel = mediaOf(c, t, project);
        const url = mediaSrc(rel);
        if (!url) continue;
        const near = head >= c.startFrame - AUDIO_PRELOAD_FRAMES && head < endFrame(c);
        if (!near) continue;
        live.add(c.id);
        let el = audios.current.get(c.id);
        if (!el) {
          el = new Audio();
          el.preload = "auto";
          el.src = url;
          audios.current.set(c.id, el);
        }
        el.muted = muted;
        el.volume = clipVolume(c, head);
        const active = isActive(c, head);
        const a = planSync(el, sourceTime(c, head), active, playing);
        if (a.seekTo !== null) el.currentTime = a.seekTo;
        if (a.pause) el.pause();
        if (a.play) void el.play().catch(() => setBlocked(true));
      }
    }
    // Los clips que quedaron lejos del cabezal (o se borraron) se sueltan para no acumular descargas.
    for (const [id, el] of audios.current) {
      if (live.has(id)) continue;
      el.pause();
      el.removeAttribute("src");
      el.load();
      audios.current.delete(id);
    }
  }, [head, playing, muted, tl, project]);

  useEffect(() => {
    const a = audios.current;
    const v = videos.current;
    return () => {
      for (const el of a.values()) {
        el.pause();
        el.removeAttribute("src");
        el.load();
      }
      a.clear();
      for (const el of v.values()) el.pause();
    };
  }, []);

  useEffect(() => {
    if (playing) setBlocked(false);
  }, [playing]);

  // ---- gráficas: donde están sus clips en el timeline
  const gfxActive = tl.tracks
    .filter((t) => t.kind === "gfx")
    .flatMap((t) => t.clips)
    .filter((c) => isActive(c, head) && underHead && c.takeId === underHead.takeId)
    .map((c) => ({ clip: c, item: project.gfx.find((g) => g.id === c.gfxItemId) }))
    .filter((x): x is { clip: TimelineClip; item: NonNullable<typeof x.item> } => !!x.item);
  const shift = takeNow && slotNow && underHead && gfxActive[0] ? gfxShiftSec(takeNow, slotNow.vo, gfxActive[0].item, (gfxActive[0].clip.startFrame - underHead.startFrame) / FPS) : 0;
  const hasClip = !!slotNow?.clip.media;

  return (
    <div style={{ position: "relative", width: "100%", maxWidth: 620, aspectRatio: "16/9", borderRadius: 10, overflow: "hidden", background: "radial-gradient(120% 90% at 30% 35%,#3a2f35,#111015 70%)", border: "1px solid var(--line)" }}>
      <span className="mono" style={{ position: "absolute", left: 12, top: 10, zIndex: 3, fontSize: 10, letterSpacing: ".1em", color: "rgba(244,242,245,.7)", textShadow: "0 1px 6px rgba(0,0,0,.8)" }}>
        {takeNow ? `${takeNow.shotId} · CLIP V0${slotNow?.clip.version ?? 1}${hasClip ? "" : " · SOLO FRAME"}` : "SIN CLIP EN EL CABEZAL"}
      </span>

      {/* First frame: se ve mientras llega el video y si la toma no tiene clip. */}
      {slotNow?.frame.media ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={mediaUrl(slotNow.frame.media, 960)!} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      ) : null}

      {v1
        ? vclips.map((c) => {
            const url = mediaSrc(project.slots[String(c.takeId)]?.clip.media);
            if (!url) return null;
            const active = isActive(c, head);
            return (
              <video
                key={c.id}
                ref={(el) => {
                  if (el) videos.current.set(c.id, el);
                  else videos.current.delete(c.id);
                }}
                src={url}
                muted
                playsInline
                preload="auto"
                aria-hidden="true"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", background: "transparent", opacity: active ? 1 : 0, pointerEvents: "none" }}
              />
            );
          })
        : null}

      {takeNow && underHead && slotNow ? (
        <GfxStage
          kit={kit}
          transparent
          spec={momentSpec(gfxActive.map((x) => x.item))}
          voice={voiceFor(takeNow, slotNow.vo)}
          length={takeNow.seconds}
          t={(head - underHead.startFrame + underHead.inFrame) / FPS - shift}
          style={{ position: "absolute", inset: 0, borderRadius: 0, background: "transparent", zIndex: 2 }}
          label={`Gráficas sobre ${takeNow.shotId}`}
        />
      ) : null}

      <div aria-hidden="true" style={{ position: "absolute", inset: "5%", border: "1px dashed rgba(255,255,255,.18)", borderRadius: 4, zIndex: 3, pointerEvents: "none" }} />
      {blocked ? (
        <span className="mono" role="status" style={{ position: "absolute", left: 12, bottom: 10, zIndex: 3, fontSize: 10, color: "var(--st-warn)" }}>
          ◐ El navegador bloqueó el audio: tocá Reproducir de nuevo
        </span>
      ) : null}
    </div>
  );
}
