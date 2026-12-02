import type { Timeline, TimelineClip, TimelineTrack } from "@rt/schema";
import { assignGreedyTracks } from "@rt/timeline";
import { clipName, FOLDERS, gfxIndividualName, musicName, voiceName, type NamingOptions } from "./naming";

/**
 * Exportador Premiere XML (xmeml v4, FCP7): función pura sobre el JSON del timeline (spec §11, §11.1).
 * Mismos tiempos en cuadros enteros del JSON; nada se redondea acá. Sin `Date.now()` ni azar: misma entrada, mismo XML.
 */

// ---------------------------------------------------------------- tipos

export interface FileInfo {
  /** Nombre del archivo. */
  name: string;
  /** Ruta relativa dentro del paquete (se une con `mediaRoot` para escribir el `pathurl`). */
  rel: string;
  /** Duración del medio original, en cuadros. */
  frames: number;
  /** Video: tamaño. */
  width?: number;
  height?: number;
  /** Audio. */
  audio?: { sampleRate: number; channels: number };
}

export type MediaResolver = (clip: TimelineClip, track: TimelineTrack) => FileInfo;

export interface XmlMarker {
  frame: number;
  name: string;
  comment?: string;
}

export interface SequenceOptions {
  /** Nombre de la secuencia en Premiere. */
  name: string;
  id?: string;
  width: number;
  height: number;
  fps?: number;
  /** Carpeta local donde se descomprime el paquete: los `pathurl` se escriben con esta ruta (spec §11.1, «Relink»). */
  mediaRoot: string;
  /** Muestreo de la secuencia (Hz). */
  sampleRate?: number;
}

export interface EditXmlInput {
  timeline: Timeline;
  sequence: SequenceOptions;
  media: MediaResolver;
  /** Nombre visible del clip en la secuencia. */
  clipLabel?: (clip: TimelineClip, track: TimelineTrack) => string;
  markers?: XmlMarker[];
}

export interface GfxXmlInput extends Omit<EditXmlInput, "clipLabel"> {
  /** «T18 Respaldo legal» */
  clipLabel?: (clip: TimelineClip) => string;
}

// ---------------------------------------------------------------- utilidades

export const esc = (s: string | number): string =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/**
 * `H:\Shared drives\x` + `CLIPS/a b.mp4` → `file://localhost/H%3a/Shared%20drives/x/CLIPS/a%20b.mp4`
 * (con el `:` de la unidad codificado, como lo escribe Premiere). Acepta rutas de Windows y POSIX.
 */
export function fileUrl(mediaRoot: string, rel: string): string {
  const full = `${mediaRoot.replace(/\\/g, "/").replace(/\/+$/, "")}/${rel.replace(/^\/+/, "")}`;
  const drive = /^([A-Za-z]):\/(.*)$/.exec(full);
  const path = drive ? drive[2]! : full.replace(/^\/+/, "");
  const segs = path.split("/").filter(Boolean).map(encodeURIComponent).join("/");
  return drive ? `file://localhost/${drive[1]}%3a/${segs}` : `file://localhost/${segs}`;
}

/** dB → ganancia lineal (el valor del efecto «Audio Levels»). */
export const dbToLinear = (db: number): number => Math.pow(10, db / 20);

const rate = (fps: number) => `<rate><timebase>${fps}</timebase><ntsc>FALSE</ntsc></rate>`;
const videoSample = (fps: number, w: number, h: number) =>
  `<samplecharacteristics>${rate(fps)}<width>${w}</width><height>${h}</height><anamorphic>FALSE</anamorphic><pixelaspectratio>square</pixelaspectratio><fielddominance>none</fielddominance></samplecharacteristics>`;

class FileRegistry {
  private seen = new Set<string>();
  constructor(
    private readonly fps: number,
    private readonly root: string,
    private readonly seq: { width: number; height: number },
  ) {}

  /** La primera vez que aparece un archivo se define completo; después se referencia solo por id (clips cortados). */
  xml(id: string, f: FileInfo, kind: "video" | "audio"): string {
    if (this.seen.has(id)) return `<file id="${esc(id)}"/>`;
    this.seen.add(id);
    const media =
      kind === "video"
        ? `<video>${videoSample(this.fps, f.width ?? this.seq.width, f.height ?? this.seq.height)}</video>`
        : `<audio><samplecharacteristics><depth>16</depth><samplerate>${f.audio?.sampleRate ?? 48000}</samplerate></samplecharacteristics><channelcount>${f.audio?.channels ?? 1}</channelcount></audio>`;
    return `<file id="${esc(id)}"><name>${esc(f.name)}</name><pathurl>${esc(fileUrl(this.root, f.rel))}</pathurl>${rate(this.fps)}<duration>${f.frames}</duration><media>${media}</media></file>`;
  }
}

interface ItemCtx {
  fps: number;
  files: FileRegistry;
  media: MediaResolver;
}

function videoItem(c: TimelineClip, t: TimelineTrack, name: string, alpha: boolean, x: ItemCtx, enabled = true): string {
  const f = x.media(c, t);
  const fid = `file-${c.assetId ?? c.id}`;
  const src = Math.max(f.frames, c.inFrame + c.durationFrames);
  return (
    `<clipitem id="${esc(c.id)}"><name>${esc(name)}</name><enabled>${enabled ? "TRUE" : "FALSE"}</enabled><duration>${src}</duration>${rate(x.fps)}` +
    `<start>${c.startFrame}</start><end>${c.startFrame + c.durationFrames}</end><in>${c.inFrame}</in><out>${c.inFrame + c.durationFrames}</out>` +
    (alpha ? "<alphatype>straight</alphatype><pixelaspectratio>square</pixelaspectratio><anamorphic>FALSE</anamorphic>" : "") +
    `${x.files.xml(fid, { ...f, frames: src }, "video")}<sourcetrack><mediatype>video</mediatype><trackindex>1</trackindex></sourcetrack></clipitem>`
  );
}

function audioItem(c: TimelineClip, t: TimelineTrack, name: string, x: ItemCtx): string {
  const f = x.media(c, t);
  const fid = `file-${c.assetId ?? c.id}`;
  const src = Math.max(f.frames, c.inFrame + c.durationFrames);
  // Volumen del clip (música a −14 dB, etc.): efecto «Audio Levels» con ganancia lineal.
  const gain =
    c.gainDb !== undefined && c.gainDb !== 0
      ? `<filter><effect><name>Audio Levels</name><effectid>audiolevels</effectid><effectcategory>audiolevels</effectcategory><effecttype>audiolevels</effecttype><mediatype>audio</mediatype><parameter><parameterid>level</parameterid><name>Level</name><valuemin>0</valuemin><valuemax>3.98109</valuemax><value>${+dbToLinear(c.gainDb).toFixed(5)}</value></parameter></effect></filter>`
      : "";
  return (
    `<clipitem id="${esc(c.id)}"><name>${esc(name)}</name><enabled>TRUE</enabled><duration>${src}</duration>${rate(x.fps)}` +
    `<start>${c.startFrame}</start><end>${c.startFrame + c.durationFrames}</end><in>${c.inFrame}</in><out>${c.inFrame + c.durationFrames}</out>` +
    `${x.files.xml(fid, { ...f, frames: src }, "audio")}${gain}<sourcetrack><mediatype>audio</mediatype><trackindex>1</trackindex></sourcetrack></clipitem>`
  );
}

const trackXml = (items: string[]) => `<track>${items.join("")}<enabled>TRUE</enabled><locked>FALSE</locked></track>`;
const markerXml = (m: XmlMarker) => `<marker><name>${esc(m.name)}</name><comment>${esc(m.comment ?? "")}</comment><in>${m.frame}</in><out>-1</out></marker>`;

function sequenceXml(o: SequenceOptions, duration: number, videoTracks: string[], audioTracks: string[], markers: XmlMarker[]): string {
  const fps = o.fps ?? 24;
  const audio = `<audio><numOutputChannels>2</numOutputChannels><format><samplecharacteristics><depth>16</depth><samplerate>${o.sampleRate ?? 48000}</samplerate></samplecharacteristics></format>${audioTracks.join("")}</audio>`;
  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE xmeml>\n` +
    `<xmeml version="4"><sequence id="${esc(o.id ?? "seq-1")}"><name>${esc(o.name)}</name><duration>${duration}</duration>${rate(fps)}<in>-1</in><out>-1</out>` +
    `<media><video><format>${videoSample(fps, o.width, o.height)}</format>${videoTracks.join("")}</video>${audio}</media>` +
    `${[...markers].sort((a, b) => a.frame - b.frame).map(markerXml).join("")}</sequence></xmeml>\n`
  );
}

// ---------------------------------------------------------------- exportadores

/** Premiere XML · EDIT: V1 (clips), A1 (voz), A2 (música) y marcadores de toma/módulo (spec §11). */
export function exportEditXml(i: EditXmlInput): string {
  const fps = i.sequence.fps ?? 24;
  const files = new FileRegistry(fps, i.sequence.mediaRoot, i.sequence);
  const x: ItemCtx = { fps, files, media: i.media };
  const label = i.clipLabel ?? ((c) => c.label);
  const video = i.timeline.tracks.filter((t) => t.kind === "video");
  const audio = i.timeline.tracks.filter((t) => t.kind === "audio");
  const sorted = (t: TimelineTrack) => [...t.clips].sort((a, b) => a.startFrame - b.startFrame || a.id.localeCompare(b.id));
  const vTracks = video.map((t) => trackXml(sorted(t).map((c) => videoItem(c, t, label(c, t), false, x))));
  const aTracks = audio.map((t) => trackXml(sorted(t).map((c) => audioItem(c, t, label(c, t), x))));
  const end = Math.max(i.timeline.durationFrames, ...[...video, ...audio].flatMap((t) => t.clips.map((c) => c.startFrame + c.durationFrames)));
  const markers = i.markers ?? i.timeline.markers.map((m) => ({ frame: m.frame, name: m.name }));
  return sequenceXml(i.sequence, end, vTracks, aTracks, markers);
}

/**
 * Premiere XML · GRÁFICAS: una secuencia solo con las gráficas (`alphatype straight` para ProRes con alfa), un marcador por clip.
 * Asignación *greedy* de pistas: cada clip va a la primera pista cuyo último clip ya terminó ⇒ cero solapes por pista (spec §11.1).
 * Se copia y pega en la secuencia del edit.
 */
export function exportGfxXml(i: GfxXmlInput): string {
  const fps = i.sequence.fps ?? 24;
  const files = new FileRegistry(fps, i.sequence.mediaRoot, i.sequence);
  const x: ItemCtx = { fps, files, media: i.media };
  const gfxTracks = i.timeline.tracks.filter((t) => t.kind === "gfx");
  const all = gfxTracks.flatMap((t) => t.clips.map((c) => ({ c, t }))).sort((a, b) => a.c.startFrame - b.c.startFrame || a.c.id.localeCompare(b.c.id));
  const lane = assignGreedyTracks(all.map(({ c }) => ({ start: c.startFrame, end: c.startFrame + c.durationFrames })));
  const lanes: string[][] = [];
  const markers: XmlMarker[] = [];
  const name = i.clipLabel ?? ((c) => c.label);
  all.forEach(({ c, t }, k) => {
    (lanes[lane[k]!] ??= []).push(videoItem(c, t, name(c), true, x));
    markers.push({ frame: c.startFrame, name: name(c).split(" ")[0]!, comment: name(c).split(" ").slice(1).join(" ") });
  });
  const end = Math.max(i.timeline.durationFrames, ...all.map(({ c }) => c.startFrame + c.durationFrames));
  return sequenceXml(i.sequence, end, lanes.map((l) => trackXml(l)), [], i.markers ?? markers);
}

// ---------------------------------------------------------------- medios por convención

export interface ConventionOptions {
  naming: NamingOptions;
  size: { w: number; h: number };
  /** Duración de los clips de video generados (Kling 4.0 = 8 s). */
  clipFrames?: number;
  /** Nombre del archivo individual de la gráfica (el label del motor: «RESPALDO-LEGAL»). */
  gfxLabel?: (clip: TimelineClip) => string;
  clipModel?: string;
}

/**
 * Resuelve el archivo de cada clip con los nombres de entrega del spec (Apéndice C) y las carpetas del ZIP.
 * Cuando el asset real exista, el resolver sale de la tabla `asset`; esto es lo que se usa mientras tanto.
 */
export function conventionMedia(o: ConventionOptions): MediaResolver {
  return (c, t) => {
    const take = c.takeId ?? 0;
    if (t.kind === "video") return { name: clipName(o.naming, take, o.clipModel ?? "KLING40"), rel: `${FOLDERS.clips}/${clipName(o.naming, take, o.clipModel ?? "KLING40")}`, frames: o.clipFrames ?? 192, width: o.size.w, height: o.size.h };
    if (t.kind === "gfx") {
      const f = gfxIndividualName(o.naming, take, o.gfxLabel?.(c) ?? c.label);
      return { name: f, rel: `${FOLDERS.gfx}/${f}`, frames: c.inFrame + c.durationFrames, width: o.size.w, height: o.size.h };
    }
    if (t.role === "music") {
      const f = musicName(o.naming, c.label);
      return { name: f, rel: `${FOLDERS.music}/${f}`, frames: c.inFrame + c.durationFrames, audio: { sampleRate: 44100, channels: 2 } };
    }
    const f = voiceName(o.naming, take);
    return { name: f, rel: `${FOLDERS.voice}/${f}`, frames: c.inFrame + c.durationFrames, audio: { sampleRate: 44100, channels: 1 } };
  };
}

/** Un marcador por toma (nombre `T01`, comentario = locución) a partir de los clips de video, más los módulos. */
export function takeMarkers(timeline: Timeline, narration: (take: number) => string | undefined, label = (n: number) => `T${String(n).padStart(2, "0")}`): XmlMarker[] {
  const v1 = timeline.tracks.find((t) => t.kind === "video");
  const takes = (v1?.clips ?? []).filter((c) => c.takeId !== undefined).map((c) => ({ frame: c.startFrame, name: label(c.takeId!), comment: narration(c.takeId!) }));
  const modules = timeline.markers.map((m) => ({ frame: m.frame, name: m.name, comment: "Módulo" }));
  return [...modules, ...takes];
}
