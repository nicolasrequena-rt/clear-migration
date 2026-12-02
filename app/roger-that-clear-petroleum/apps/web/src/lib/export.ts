import { conventionMedia, editXmlName, exportEditXml, exportGfxXml, gfxXmlName, slugKey, takeMarkers, type NamingOptions } from "@rt/exporters";
import { extractText } from "@rt/gfx-engine";
import { gateOf } from "@rt/core";
import type { Workspace } from "@rt/schema";

const pad2 = (n: number) => String(n).padStart(2, "0");

export interface XmlFile {
  file: string;
  xml: string;
  /** Avisos para mostrar antes de descargar (clips obsoletos o sin medio). */
  warnings: string[];
}

export function namingOf(ws: Workspace): NamingOptions {
  return { client: slugKey(ws.client.name), project: slugKey(ws.project.title), version: gateOf(ws.project, "G5").version };
}

function warningsOf(ws: Workspace): string[] {
  const v1 = ws.project.timeline.tracks.find((t) => t.kind === "video");
  const stale = v1?.clips.filter((c) => c.stale).length ?? 0;
  const missing = v1?.clips.filter((c) => c.missing).length ?? 0;
  const out: string[] = [];
  if (stale) out.push(`${stale} ${stale === 1 ? "clip obsoleto" : "clips obsoletos"}`);
  if (missing) out.push(`${missing} ${missing === 1 ? "clip sin medio" : "clips sin medio"}`);
  return out;
}

/** Texto corto de una gráfica para el nombre del archivo y del clip («Respaldo legal»). */
function gfxLabelOf(ws: Workspace, gfxItemId: string | undefined): string {
  const g = ws.project.gfx.find((x) => x.id === gfxItemId);
  if (!g) return "GRAFICA";
  const ex = extractText(g.template, g.props as Record<string, unknown>);
  return ex.title || ex.items[0] || g.template;
}

const seq = (ws: Workspace, suffix: string) => ({
  name: `RT_${slugKey(ws.client.name)}_${slugKey(ws.project.title)}_${suffix}`,
  width: ws.project.settings.size.w,
  height: ws.project.settings.size.h,
  mediaRoot: ws.project.mediaRoot,
});

/** Premiere XML · EDIT: V1, A1 (voz), A2 (música) y un marcador por toma con su locución. */
export function buildEditXml(ws: Workspace): XmlFile {
  const p = ws.project;
  const naming = namingOf(ws);
  const narration = new Map(p.takes.map((t) => [t.n, t.narration]));
  const xml = exportEditXml({
    timeline: p.timeline,
    sequence: seq(ws, `EDIT_${naming.version}`),
    media: conventionMedia({ naming, size: p.settings.size }),
    clipLabel: (c) => c.label,
    markers: takeMarkers(p.timeline, (n) => narration.get(n), (n) => `T${pad2(n)}`),
  });
  return { file: editXmlName(naming, "VO"), xml, warnings: warningsOf(ws) };
}

/** Premiere XML · GRÁFICAS: secuencia solo con las gráficas (ProRes 4444 con alfa), pistas greedy sin solapes. */
export function buildGfxXml(ws: Workspace): XmlFile {
  const p = ws.project;
  const naming = namingOf(ws);
  const byClip = new Map(p.timeline.tracks.flatMap((t) => t.clips.map((c) => [c.id, c] as const)));
  const label = (id: string) => gfxLabelOf(ws, byClip.get(id)?.gfxItemId);
  const xml = exportGfxXml({
    timeline: p.timeline,
    sequence: { ...seq(ws, `GRAFICAS_${naming.version}`), id: "seq-gfx" },
    media: conventionMedia({ naming, size: p.settings.size, gfxLabel: (c) => label(c.id) }),
    clipLabel: (c) => `T${pad2(c.takeId ?? 0)} ${label(c.id)}`,
  });
  return { file: gfxXmlName(naming), xml, warnings: [] };
}

/** Descarga un texto como archivo (el navegador lo guarda; el servidor lo sirve desde el ZIP en la fase F8). */
export function downloadText(file: string, text: string, mime = "application/xml"): void {
  const url = URL.createObjectURL(new Blob([text], { type: `${mime};charset=utf-8` }));
  const a = document.createElement("a");
  a.href = url;
  a.download = file;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
