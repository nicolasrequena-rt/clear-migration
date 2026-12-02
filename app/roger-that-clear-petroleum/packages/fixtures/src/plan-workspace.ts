import { anchorTime, primaryAnchor } from "@rt/gfx-engine";
import { CLEAR_PETROLEUM_KIT, PLAN, buildPlanEvacuacion } from "@rt/gfx-kits";
import type { ActivityEvent, Gate, GateCode, GfxItem, GfxTemplateId, Plate, Project, ProjectComment, Take, TakeSlots, Workspace } from "@rt/schema";
import { GATE_CODES, GATE_META, GFX_TEMPLATES } from "@rt/schema";
import { VO_LEAD_FRAMES, autoAssemble } from "@rt/timeline";
import data from "./plan-evacuacion.generated.json";

/**
 * Proyecto REAL «Plan de evacuación ante emergencias» (Clear Petroleum), importado del Shared Drive con
 * `scripts/import-plan-evacuacion.mjs`: 63 tomas con su prompt de first frame, prompt de video, locución, el frame, el clip
 * Kling y la voz de ElevenLabs reales (rutas relativas a la carpeta de medios; se sirven por /api/media),
 * más los momentos de gráficas del motor.
 */

export const PLAN_SLUG = "cp-plan-evacuacion";
/** Carpeta de medios por defecto: el Shared Drive. Se cambia con `RT_MEDIA_ROOT` en el servidor. */
export const DEFAULT_MEDIA_ROOT = "H:/Shared drives/028_CLEAR_PETROLEUM";

const NOW = "2026-11-23T11:42:00-03:00";
const pad2 = (n: number) => String(n).padStart(2, "0");

interface Raw {
  n: number;
  shotId: string;
  scene: string;
  sceneTitle: string;
  shotType: string;
  plannedSeconds: number;
  narration: string;
  characters: string[];
  place: string;
  refs: string[];
  framePrompt: string;
  negative: string;
  overlayText: string;
  notes: string;
  camera?: string;
  videoPrompt?: string;
  videoAvoid?: string;
  frame: { file: string; version: number; versions: number } | null;
  clip: { file: string; version: number } | null;
  vo: { file: string; version: number } | null;
}
const RAW = (data as unknown as { takes: Raw[] }).takes;

/** «Plano medio · 50mm · Dolly in lento» → «Plano medio · 50mm». */
const shotOf = (r: Raw) => (r.camera ? r.camera.split(" · ").slice(0, 2).join(" · ") : r.shotType);
const placeName = (p: string) => p.replace(/^P\d+\w*\s+/, "").replace(/,.*$/, "");

function gates(): Gate[] {
  const base = (code: GateCode, status: Gate["status"], extra: Partial<Gate> = {}): Gate => ({
    code,
    mode: GATE_META[code].defaultMode,
    status,
    reviewer: null,
    version: "V01",
    decidedAt: null,
    comment: null,
    justification: null,
    history: [],
    ...extra,
  });
  const ok = (code: GateCode, version = "V01") => base(code, "aprobada", { reviewer: "Nico", decidedAt: NOW, version, history: [{ at: NOW, by: "Nico", action: "aprobar", comment: null }] });
  return GATE_CODES.map((c) => {
    switch (c) {
      case "G5":
        return ok(c, "V03");
      case "G6":
        return base(c, "en_revision", { reviewer: "Nico" });
      case "G7":
        return base(c, "bloqueada", { mode: "bloqueada" });
      default:
        return ok(c);
    }
  });
}

export function createPlanEvacuacionWorkspace(): Workspace {
  const plan = buildPlanEvacuacion();
  const durOf = (n: number) => PLAN.DUR[n - 1] ?? 3;
  const sceneNames = new Map(RAW.map((r) => [r.scene, r.sceneTitle]));

  const takes: Take[] = RAW.map((r) => {
    const seconds = Math.max(r.plannedSeconds, Math.min(12, Math.ceil(durOf(r.n) + 0.9)));
    return {
      n: r.n,
      shotId: r.shotId,
      module: sceneNames.get(r.scene) ?? r.scene,
      title: placeName(r.place) || r.sceneTitle,
      seconds,
      shotType: shotOf(r),
      camera: r.camera?.split(" · ").slice(2).join(" · ") || "Estática",
      narration: r.narration,
      plate: /^(P\d+\w*)/.exec(r.place)?.[1] ?? "—",
      characters: r.characters,
      onScreenText: r.overlayText && !/^—/.test(r.overlayText) ? [{ type: "texto", text: r.overlayText.replace(/[«»]/g, "") }] : [],
      refs: r.refs,
      continuity: [],
      review: "ok",
      note: r.notes || null,
      editingBy: null,
    };
  });

  const slots: Record<string, TakeSlots> = {};
  for (const r of RAW) {
    const dur = durOf(r.n);
    slots[String(r.n)] = {
      frame: {
        state: "ok",
        version: r.frame?.version ?? 1,
        progress: 100,
        prompt: r.framePrompt,
        negative: r.negative,
        model: "Nano Banana 2.1",
        media: r.frame?.file,
        history: Array.from({ length: r.frame?.versions ?? 1 }, (_, i) => ({ version: i + 1, state: i === (r.frame?.versions ?? 1) - 1 ? ("actual" as const) : ("archivada" as const) })),
      },
      clip: {
        state: "ok",
        version: r.clip?.version ?? 1,
        progress: 100,
        prompt: r.videoPrompt ?? "",
        negative: r.videoAvoid,
        model: "Kling 4.0",
        media: r.clip?.file,
        history: [{ version: 1, state: "actual" }],
      },
      vo: {
        state: "ok",
        version: r.vo?.version ?? 1,
        progress: 100,
        prompt: "",
        model: "eleven_v4",
        media: r.vo?.file,
        history: [{ version: 1, state: "actual" }],
        durationSec: dur,
        transcript: r.narration,
        text: r.narration,
        voice: "RT_CLEAR_PETROLEUM_MALE",
        speed: 1,
        stability: 65,
      },
    };
  }

  // Gráficas: los momentos del motor (los de las tomas 1–63; la tarjeta de cierre T64 queda fuera: no hay toma 64).
  const gfx: GfxItem[] = [];
  const seeds: { id: string; takeN: number; template: GfxTemplateId; label: string }[] = [];
  for (const t of plan.takes) {
    if (t.n > 63) continue;
    const mainCount = t.items.filter((i) => i.template !== "tracker_chips").length;
    t.items.forEach((it, k) => {
      const take = takes.find((x) => x.n === t.n)!;
      const props = it.props;
      const at = primaryAnchor(it.template, props) ?? "";
      const idx = Math.max(0, take.narration.split(/\s+/).findIndex((w) => (at ? safeTest(at, w) : false)));
      const id = `gi_${pad2(t.n)}${mainCount > 1 || it.template === "tracker_chips" ? `_${k + 1}` : ""}`;
      gfx.push({
        id,
        takeId: t.n,
        template: it.template as GfxTemplateId,
        props,
        timing: {
          mode: "voice-anchored",
          anchor: { takeId: t.n, word: at, wordIndex: idx },
          offsetMs: -100,
          end: { mode: "phrase-end", holdMs: 250 },
          override: { startFrame: null, endFrame: null },
        },
        style: { scrim: (k === 0 && t.scrim ? t.scrim : "auto") as GfxItem["style"]["scrim"], position: it.pos },
        version: 1,
        render: { state: "ok", progress: 100 },
      });
      if (it.template !== "tracker_chips") seeds.push({ id, takeN: t.n, template: it.template as GfxTemplateId, label: GFX_TEMPLATES[it.template as GfxTemplateId].short });
    });
  }

  const span = (g: (typeof seeds)[number]) => {
    const take = takes.find((x) => x.n === g.takeN)!;
    const item = gfx.find((x) => x.id === g.id)!;
    const start = anchorTime({ text: take.narration, duration: durOf(take.n), lead: VO_LEAD_FRAMES / 24 }, primaryAnchor(item.template, item.props as Record<string, unknown>));
    const s = Math.min(Math.max(0, start - 0.1), Math.max(0, take.seconds - 1));
    return { offsetSec: s, durationSec: Math.max(1, Math.min(take.seconds - s, 4.4)) };
  };

  const timeline = autoAssemble({
    takes: takes.map((t) => ({ n: t.n, shotId: t.shotId, module: t.module, seconds: t.seconds, voSeconds: durOf(t.n) })),
    gfx: seeds.map((g) => ({ id: g.id, takeN: g.takeN, label: g.label, ...span(g) })),
    music: [
      { id: "m_intro", label: "MÚSICA INTRO TENSA", startSec: 0, durationSec: 40, gainDb: -14, media: `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION/03_AI/03_MUSICA/RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_MUSICA_INTRO_TENSA_ELEVENMUSIC_V01.mp3` },
      { id: "m_final", label: "A NEW BEGINNING (LARGA)", startSec: 40, durationSec: Math.max(60, takes.reduce((a, t) => a + t.seconds, 0) - 40), gainDb: -18, media: `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION/03_AI/03_MUSICA/RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_MUSICA_FINAL_A_NEW_BEGINNING_LARGA_ELEVENMUSIC_V01.mp3` },
    ],
  });

  const total = takes.reduce((a, t) => a + t.seconds, 0);
  const comments: ProjectComment[] = [
    { id: "pc1", takeCode: "SC01-18", gate: "G6", author: "Revisor del cliente", initials: "CP", body: "Confirmar que el decreto se nombra completo en la gráfica.", at: "2026-11-22T17:05:00-03:00", resolved: false, unread: true, fromClient: true },
  ];
  const activity: ActivityEvent[] = [
    { id: "pe1", initials: "NI", who: "Nico · Producción", what: "Aprobó G5 · Edit V03", kind: "ok", label: "Aprobada", when: "HOY" },
    { id: "pe2", initials: "AI", who: "Render de gráficas", what: "55 gráficas · ProRes 4444 con alfa", kind: "ok", label: "Listo", when: "AYER" },
    { id: "pe3", initials: "NI", who: "Nico · Producción", what: "Subió Plan de evacuacion ante emergencias.pdf y creó el proyecto", kind: "idle", label: "Creado", when: "LUN" },
  ];

  // Inventario de plates: una por lugar (id «P9»), con su imagen real; las que dicen «(nueva)» o «(variante …)» salieron de otra plate.
  const plateMap = new Map<string, Plate>();
  for (const r of RAW) {
    const id = /^(P\d+\w*)/.exec(r.place)?.[1];
    if (!id || plateMap.has(id)) continue;
    plateMap.set(id, {
      id,
      name: r.place.replace(/^P\d+\w*\s+/, "").replace(/\s*\(.*\)\s*$/, "") || id,
      action: /variante/i.test(r.place) ? "variante" : /\(nueva\)/i.test(r.place) ? "nueva" : "reutilizar",
      prompt: "",
      media: `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION/03_AI/00_IMAGENES/Locaciones/${id}.png`,
      approved: true,
    });
  }

  const project: Project = {
    id: "prj_cp_plan_evacuacion",
    clientId: "clear-petroleum",
    title: "Plan de evacuación ante emergencias",
    slug: PLAN_SLUG,
    code: "CP-EVAC",
    status: "G6",
    source: { name: "Plan de evacuacion ante emergencias.pdf", pages: 0 },
    settings: {
      fps: 24,
      size: { w: 1920, h: 1080 },
      maxDurationSec: 480,
      targetDurationSec: { min: 240, max: 480 },
      declaredSeconds: total,
      minShotSeconds: 3,
      maxShotSeconds: 12,
      maxWords: 18,
      maxWps: 2.8,
      minWps: 1.2,
      maxSameShotInRow: 2,
    },
    // Costos de la tabla del spec §8.2 (frames 5.720 · clips 103.360); el resto es estimado. [A CONFIRMAR]
    budgetCredits: 200000,
    spentCredits: 5720 + 103360 + 6800,
    costByStage: { Guion: 0, "First frames": 5720, Clips: 103360, Voz: 6800, Gráficas: 0 },
    gates: gates(),
    takes,
    slots,
    facts: [],
    timeline,
    gfx,
    comments,
    activity,
    exports: [{ id: "ex1", version: "V01", label: "Video final con gráficas · MP4 1080p", at: "20/11", by: "NICO", state: "enviado" }],
    mediaRoot: `${DEFAULT_MEDIA_ROOT}/RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION`,
    plates: [...plateMap.values()],
  };

  return {
    client: { id: "clear-petroleum", name: "Clear Petroleum", short: "CP", brandKitId: "clear-petroleum", continuityRules: [{ id: "cr1", text: "Tomas nocturnas: mameluco, no camperas.", scope: "todas" }] },
    brandKit: CLEAR_PETROLEUM_KIT,
    project,
  };
}

function safeTest(pattern: string, word: string): boolean {
  try {
    return new RegExp(pattern, "i").test(word);
  } catch {
    return false;
  }
}

