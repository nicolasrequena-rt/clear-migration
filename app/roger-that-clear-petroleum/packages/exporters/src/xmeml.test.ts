// @vitest-environment jsdom
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { buildPlanEvacuacion } from "@rt/gfx-kits";
import type { Timeline, TimelineClip } from "@rt/schema";
import { autoAssemble } from "@rt/timeline";
import { conventionMedia, dbToLinear, esc, exportEditXml, exportGfxXml, fileUrl, takeMarkers, type FileInfo } from "./xmeml";
import { clipName, gfxIndividualName, slugName } from "./naming";

const ref = (f: string) => fs.readFileSync(path.resolve(__dirname, "../reference", f), "utf8");
const EDIT_REF = "RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_EDIT_V03_VO_SUAVE.xml";
const GFX_REF = "RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_GRAFICAS_PREMIERE_V01.xml";
const parse = (xml: string) => new DOMParser().parseFromString(xml, "text/xml");
const text = (el: Element, sel: string) => el.querySelector(`:scope > ${sel}`)?.textContent ?? "";
const num = (el: Element, sel: string) => Number(text(el, sel));

interface Parsed {
  id: string;
  name: string;
  start: number;
  end: number;
  in: number;
  out: number;
  duration: number;
  file: string;
  pathurl: string;
}

function readTracks(doc: Document, kind: "video" | "audio"): Parsed[][] {
  return [...doc.querySelectorAll(`xmeml > sequence > media > ${kind} > track`)].map((t) =>
    [...t.querySelectorAll(":scope > clipitem")].map((c) => ({
      id: c.getAttribute("id")!,
      name: text(c, "name"),
      start: num(c, "start"),
      end: num(c, "end"),
      in: num(c, "in"),
      out: num(c, "out"),
      duration: num(c, "duration"),
      file: text(c, "file > name"),
      pathurl: text(c, "file > pathurl"),
    })),
  );
}

describe("utilidades", () => {
  it("fileUrl: como Premiere, con el ':' de la unidad codificado y los espacios en %20", () => {
    expect(fileUrl("H:\\Shared drives\\028_CLEAR", "CLIPS/a b.mp4")).toBe("file://localhost/H%3a/Shared%20drives/028_CLEAR/CLIPS/a%20b.mp4");
    expect(fileUrl("/Volumes/RT_Media/CP/", "VO/x.mp3")).toBe("file://localhost/Volumes/RT_Media/CP/VO/x.mp3");
    expect(fileUrl("C:/media/ñandú/", "x.mov")).toBe("file://localhost/C%3a/media/%C3%B1and%C3%BA/x.mov");
  });

  it("escapa XML y convierte dB a ganancia lineal", () => {
    expect(esc(`Ley & "Decreto" <351>`)).toBe("Ley &amp; &quot;Decreto&quot; &lt;351&gt;");
    expect(dbToLinear(0)).toBe(1);
    expect(dbToLinear(-14)).toBeCloseTo(0.19953, 4);
    expect(dbToLinear(-6)).toBeCloseTo(0.50119, 4);
  });

  it("nombres de entrega", () => {
    expect(slugName("Ley · Decreto · ISO")).toBe("LEY-DECRETO-ISO");
    const n = { client: "CLEAR_PETROLEUM", project: "PLAN_DE_EVACUACION" };
    expect(clipName(n, 1)).toBe("RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_CLIP_S01_KLING40_V01.mp4");
    expect(gfxIndividualName(n, 18, "Respaldo legal")).toBe("RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_GFX_T18_RESPALDO-LEGAL_PRORES4444.mov");
  });
});

describe("Premiere XML · EDIT (round-trip contra el edit V03 real)", () => {
  const original = ref(EDIT_REF);
  const odoc = parse(original);
  const oVideo = readTracks(odoc, "video")[0]!; // V1: clips Kling
  const oVo = readTracks(odoc, "audio")[0]!; // A1: voz
  const root = "H:/Shared drives/028_CLEAR_PETROLEUM/RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION";

  // Timeline reconstruido a partir del XML original.
  const clip = (p: Parsed, track: string): TimelineClip => ({
    id: p.id,
    takeId: Number(/(\d+)$/.exec(p.id)![1]),
    assetId: p.id,
    label: p.name,
    startFrame: p.start,
    durationFrames: p.out - p.in,
    inFrame: p.in,
    linkGroup: `g_${track}`,
  });
  const timeline: Timeline = {
    version: 1,
    fps: 24,
    size: { w: 1280, h: 720 },
    durationFrames: Number(odoc.querySelector("xmeml > sequence > duration")!.textContent),
    tracks: [
      { id: "V1", kind: "video", clips: oVideo.map((p) => clip(p, "v")) },
      { id: "A1", kind: "audio", role: "vo", clips: oVo.map((p) => clip(p, "a")) },
    ],
    markers: [],
  };
  const byId = new Map([...oVideo, ...oVo].map((p) => [p.id, p]));
  const media = (c: TimelineClip): FileInfo => {
    const p = byId.get(c.id)!;
    const dec = decodeURIComponent(p.pathurl.replace("file://localhost/", "")).replace("H:/", "H:/");
    const rel = dec.slice(root.length + 1);
    const isVo = c.id.startsWith("vo-");
    return { name: p.file, rel, frames: p.duration, width: 1280, height: 720, audio: isVo ? { sampleRate: 44100, channels: 1 } : undefined };
  };
  const xml = exportEditXml({
    timeline,
    sequence: { name: "RT_CLEAR_PLAN_DE_EVACUACION_EDIT_V03_VO_SUAVE", width: 1280, height: 720, mediaRoot: root },
    media,
    clipLabel: (c) => byId.get(c.id)!.name,
    markers: [...odoc.querySelectorAll("xmeml > sequence > marker")].map((m) => ({ frame: num(m, "in"), name: text(m, "name"), comment: text(m, "comment") })),
  });
  const doc = parse(xml);

  it("es XML bien formado y xmeml v4", () => {
    expect(doc.querySelector("parsererror")).toBeNull();
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE xmeml>\n<xmeml version="4">')).toBe(true);
    expect(doc.querySelector("sequence > rate > timebase")!.textContent).toBe("24");
    expect(doc.querySelector("sequence > rate > ntsc")!.textContent).toBe("FALSE");
    expect(doc.querySelector("sequence > duration")!.textContent).toBe("8414");
  });

  it("V1 y A1: mismos clips, tiempos en cuadros, nombres y rutas que el original", () => {
    const v = readTracks(doc, "video")[0]!;
    const a = readTracks(doc, "audio")[0]!;
    expect(v).toHaveLength(63);
    expect(a).toHaveLength(63);
    expect(v).toEqual(oVideo);
    expect(a).toEqual(oVo);
  });

  it("los pathurl se regeneran idénticos a partir de `mediaRoot` + ruta relativa (relink)", () => {
    const v = readTracks(doc, "video")[0]!;
    expect(v.every((c, i) => c.pathurl === oVideo[i]!.pathurl)).toBe(true);
    // Si cambia la carpeta de destino, solo cambian las rutas: los tiempos no.
    const other = exportEditXml({ timeline, sequence: { name: "x", width: 1280, height: 720, mediaRoot: "/Volumes/RT_Media/CP/v03" }, media });
    const od = readTracks(parse(other), "video")[0]!;
    expect(od[0]!.pathurl.startsWith("file://localhost/Volumes/RT_Media/CP/v03/")).toBe(true);
    expect(od.map((c) => [c.start, c.end, c.in, c.out])).toEqual(oVideo.map((c) => [c.start, c.end, c.in, c.out]));
  });

  it("byte-equivalente al original (sin la pista V2 deshabilitada con los clips Omni, que la app no genera)", () => {
    const omni = [...original.matchAll(/<track>[\s\S]*?<\/track>/g)][1]![0];
    expect(omni).toContain("<enabled>FALSE</enabled>");
    const expected = original.replace(omni, "");
    const at = [...xml].findIndex((ch, i) => ch !== expected[i]);
    expect(at === -1 && xml.length === expected.length ? "igual" : `difiere en ${at}: …${xml.slice(at - 60, at + 60)}… vs …${expected.slice(at - 60, at + 60)}…`).toBe("igual");
  });

  it("es determinista: mismo timeline, mismo XML byte a byte", () => {
    const again = exportEditXml({ timeline, sequence: { name: "RT_CLEAR_PLAN_DE_EVACUACION_EDIT_V03_VO_SUAVE", width: 1280, height: 720, mediaRoot: root }, media, clipLabel: (c) => byId.get(c.id)!.name, markers: [...odoc.querySelectorAll("xmeml > sequence > marker")].map((m) => ({ frame: num(m, "in"), name: text(m, "name"), comment: text(m, "comment") })) });
    expect(again).toBe(xml);
  });
});

describe("Premiere XML · EDIT desde un timeline de la app", () => {
  const naming = { client: "CLEAR_PETROLEUM", project: "SEGURIDAD_EN_PLANTA_ISO_45001" };
  const tl = autoAssemble({
    takes: [
      { n: 1, shotId: "SC01-01", module: "Apertura", seconds: 6, voSeconds: 5.4 },
      { n: 2, shotId: "SC01-02", module: "Apertura", seconds: 5, voSeconds: 4.5 },
    ],
    music: [{ id: "m_intro", label: "MÚSICA INTRO", startSec: 0, durationSec: 10, gainDb: -14 }],
    gfx: [{ id: "gi_1", takeN: 1, label: "KEY", offsetSec: 1, durationSec: 3 }],
  });
  const media = conventionMedia({ naming, size: { w: 1920, h: 1080 } });
  const xml = exportEditXml({
    timeline: tl,
    sequence: { name: "EDIT", width: 1920, height: 1080, mediaRoot: "/Volumes/RT/CP" },
    media,
    markers: takeMarkers(tl, (n) => (n === 1 ? "Son las tres." : "Otra toma.")),
  });
  const doc = parse(xml);

  it("V1 + A1 (voz) + A2 (música) y sin las gráficas", () => {
    expect(doc.querySelector("parsererror")).toBeNull();
    expect(readTracks(doc, "video")).toHaveLength(1);
    expect(readTracks(doc, "audio").map((t) => t.length)).toEqual([2, 1]);
    expect(xml).not.toContain("GFX_T");
  });

  it("nombres de entrega y carpetas del paquete", () => {
    const v = readTracks(doc, "video")[0]![0]!;
    expect(v.file).toBe("RT_CLEAR_PETROLEUM_SEGURIDAD_EN_PLANTA_ISO_45001_CLIP_S01_KLING40_V01.mp4");
    expect(v.pathurl).toBe("file://localhost/Volumes/RT/CP/CLIPS/RT_CLEAR_PETROLEUM_SEGURIDAD_EN_PLANTA_ISO_45001_CLIP_S01_KLING40_V01.mp4");
    expect(readTracks(doc, "audio")[0]![0]!.pathurl).toContain("/VO/");
  });

  it("la música baja −14 dB con un efecto «Audio Levels» (ganancia lineal 0,19953)", () => {
    expect(xml).toContain("<effectid>audiolevels</effectid>");
    expect(xml).toContain("<value>0.19953</value>");
    expect(xml.match(/<filter>/g)).toHaveLength(1); // solo el clip con ganancia
  });

  it("un marcador por toma (con la locución) y por módulo", () => {
    const ms = [...doc.querySelectorAll("sequence > marker")].map((m) => [text(m, "name"), text(m, "comment"), num(m, "in")]);
    expect(ms).toContainEqual(["T01", "Son las tres.", 0]);
    expect(ms).toContainEqual(["T02", "Otra toma.", 144]);
    expect(ms).toContainEqual(["Apertura", "Módulo", 0]);
  });

  it("si un archivo se usa en dos clips (clip cortado), se define una vez y después se referencia por id", () => {
    const split = { ...tl, tracks: tl.tracks.map((t) => (t.id === "V1" ? { ...t, clips: [t.clips[0]!, { ...t.clips[0]!, id: "c_t01_b", startFrame: 300, inFrame: 50 }, t.clips[1]!] } : t)) };
    const x = exportEditXml({ timeline: split, sequence: { name: "EDIT", width: 1920, height: 1080, mediaRoot: "/m" }, media });
    expect(x.match(/<file id="file-a_clip_1">/g)).toHaveLength(1);
    expect(x.match(/<file id="file-a_clip_1"\/>/g)).toHaveLength(1);
    expect(parse(x).querySelector("parsererror")).toBeNull();
  });
});

describe("Premiere XML · GRÁFICAS (contra el XML real del Plan de evacuación)", () => {
  const original = parse(ref(GFX_REF));
  const oTracks = readTracks(original, "video");
  const plan = buildPlanEvacuacion();
  const SEQ_FRAMES = 9121;

  const naming = { client: "CLEAR_PETROLEUM", project: "PLAN_DE_EVACUACION" };
  const clips: TimelineClip[] = plan.takes.map((t) => {
    const start = Math.floor(t.w0 * 24);
    const end = Math.min(Math.ceil(t.wend * 24), SEQ_FRAMES);
    return { id: `gfx-${t.n}`, takeId: t.n, assetId: `gfx-${t.n}`, gfxItemId: `gi_${t.n}`, label: `T${String(t.n).padStart(2, "0")} T${t.n}`, startFrame: start, durationFrames: end - start, inFrame: 0 };
  });
  const timeline: Timeline = { version: 1, fps: 24, size: { w: 1920, h: 1080 }, durationFrames: SEQ_FRAMES, tracks: [{ id: "G1", kind: "gfx", clips }], markers: [] };
  const xml = exportGfxXml({
    timeline,
    sequence: { id: "seq-gfx", name: "RT_CLEAR_PLAN_DE_EVACUACION_GRAFICAS_V01", width: 1920, height: 1080, mediaRoot: "H:/x" },
    media: conventionMedia({ naming, size: { w: 1920, h: 1080 }, gfxLabel: (c) => `T${c.takeId}` }),
  });
  const doc = parse(xml);
  const mine = readTracks(doc, "video");

  it("XML bien formado, 56 clips, duración 9.121 cuadros (6:20) y sin audio", () => {
    expect(doc.querySelector("parsererror")).toBeNull();
    expect(mine.flat()).toHaveLength(56);
    expect(doc.querySelector("sequence > duration")!.textContent).toBe("9121");
    expect(readTracks(doc, "audio")).toHaveLength(0);
    expect(doc.querySelectorAll("sequence > marker")).toHaveLength(56); // un marcador por clip
    expect(xml).toContain("<alphatype>straight</alphatype>");
  });

  it("asignación greedy: cero solapes por pista y la misma cantidad de pistas que el original (2)", () => {
    expect(oTracks).toHaveLength(2);
    expect(mine).toHaveLength(2);
    for (const track of mine) {
      const sorted = [...track].sort((a, b) => a.start - b.start);
      sorted.slice(1).forEach((c, i) => expect(c.start).toBeGreaterThanOrEqual(sorted[i]!.end));
    }
  });

  it("los tiempos coinciden con el original: mismas gráficas y diferencias de cuadros mínimas", () => {
    const o = new Map(oTracks.flat().map((c) => [c.id, c]));
    const m = new Map(mine.flat().map((c) => [c.id, c]));
    expect([...m.keys()].sort()).toEqual([...o.keys()].sort());
    let exactStart = 0;
    let exactEnd = 0;
    for (const [id, a] of o) {
      const b = m.get(id)!;
      expect(Math.abs(b.start - a.start), `${id} inicio`).toBeLessThanOrEqual(2);
      expect(Math.abs(b.end - a.end), `${id} fin`).toBeLessThanOrEqual(3);
      if (b.start === a.start) exactStart++;
      if (b.end === a.end) exactEnd++;
      expect(b.in).toBe(0);
      expect(b.duration).toBe(b.out);
    }
    expect(exactStart).toBeGreaterThanOrEqual(40); // 40/56 exactos; el resto difiere en 1 cuadro (el original salió de otra versión de los tiempos de voz)
    expect(exactEnd).toBeGreaterThanOrEqual(52);
  });

  it("byte-equivalente al original cuando se le dan los mismos tiempos (formato y asignación greedy de pistas)", () => {
    const root = "H:/Shared drives/028_CLEAR_PETROLEUM/RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION/05_ENTREGA/GRAFICAS_RENDER";
    const flat = oTracks.flat();
    const byId = new Map(flat.map((c) => [c.id, c]));
    const tl: Timeline = {
      version: 1,
      fps: 24,
      size: { w: 1920, h: 1080 },
      durationFrames: 9121,
      tracks: [{ id: "G1", kind: "gfx", clips: flat.map((c) => ({ id: c.id, assetId: c.id, label: c.name, startFrame: c.start, durationFrames: c.out - c.in, inFrame: c.in })) }],
      markers: [],
    };
    const out = exportGfxXml({
      timeline: tl,
      sequence: { id: "seq-gfx", name: "RT_CLEAR_PLAN_DE_EVACUACION_GRAFICAS_V01", width: 1920, height: 1080, mediaRoot: root },
      media: (c) => ({ name: byId.get(c.id)!.file, rel: decodeURIComponent(byId.get(c.id)!.pathurl.replace("file://localhost/", "")).slice(root.length + 1), frames: byId.get(c.id)!.duration }),
      markers: [...original.querySelectorAll("xmeml > sequence > marker")].map((m) => ({ frame: num(m, "in"), name: text(m, "name"), comment: text(m, "comment") })),
    });
    const expected = ref(GFX_REF);
    const at = [...out].findIndex((ch, i) => ch !== expected[i]);
    expect(at === -1 && out.length === expected.length ? "igual" : `difiere en ${at}: …${out.slice(at - 60, at + 60)}… vs …${expected.slice(at - 60, at + 60)}…`).toBe("igual");
  });

  it("T64 (cierre) termina justo al final de la secuencia", () => {
    expect(mine.flat().find((c) => c.id === "gfx-64")!.end).toBe(9121);
  });
});
