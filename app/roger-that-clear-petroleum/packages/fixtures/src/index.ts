import type {
  ActivityEvent,
  AssetSlot,
  BrandKit,
  Client,
  Gate,
  GateCode,
  GfxItem,
  GfxPos,
  GfxScrim,
  GfxTemplateId,
  Project,
  ProjectComment,
  SlotState,
  Take,
  TakeSlots,
  VoSlot,
  Workspace,
} from "@rt/schema";
import { GATE_CODES, GATE_META, GFX_TEMPLATES } from "@rt/schema";
import { anchorTime, extractText, primaryAnchor } from "@rt/gfx-engine";
import { CLEAR_PETROLEUM_KIT } from "@rt/gfx-kits";
import { autoAssemble, VO_LEAD_FRAMES } from "@rt/timeline";
import { TAKE_SEEDS } from "./takes";

export { TAKE_SEEDS } from "./takes";
export * from "./plan-workspace";

export const PROJECT_SLUG = "cp-iso45001";

/** Fecha fija: los fixtures son deterministas (nada de `Date.now()`). */
const NOW = "2026-11-23T11:42:00-03:00";

const pad = (n: number) => String(n).padStart(2, "0");

// ---------------------------------------------------------------- marca

/** Brand kit de Clear Petroleum (paquete `gfx-kits`): colores, Montserrat y logos vectoriales. */
export const CLEAR_BRAND_KIT: BrandKit = CLEAR_PETROLEUM_KIT;

export const CLEAR_CLIENT: Client = {
  id: "clear-petroleum",
  name: "Clear Petroleum",
  short: "CP",
  brandKitId: "clear-petroleum",
  continuityRules: [
    { id: "cr1", text: "Tomas nocturnas: mameluco, no camperas.", scope: "todas" },
    { id: "cr2", text: "La moto lleva un jinete de contextura grande.", scope: "módulo Línea de fuego" },
  ],
};

// ---------------------------------------------------------------- tomas

const CAMERA: Record<string, string> = {
  "General 24mm": "Estática",
  "Seguimiento 35mm": "Seguimiento lento",
  "Plano medio 50mm": "Dolly in suave",
  "Primer plano 85mm": "Dolly in suave",
  "Detalle 50mm": "Estática",
  "Detalle 100mm": "Estática",
  "Inserto gráfico": "Estática",
};

const CHARACTERS: Record<number, string[]> = {
  2: ["Operario"],
  4: ["Supervisor"],
  18: ["Gabriela"],
  19: ["Gabriela", "Operario"],
};

/** Gráficas del proyecto de ejemplo: plantillas del motor, ancladas a una palabra de la locución de su toma. */
interface GfxSeed {
  id: string;
  takeN: number;
  template: GfxTemplateId;
  props: Record<string, unknown>;
  pos: GfxPos;
  scrim: GfxScrim;
  render: GfxItem["render"];
  code: string;
}

const OK = { state: "ok", progress: 100 } as const;
const STALE = { state: "stale", progress: 100 } as const;

const GFX_SEEDS: GfxSeed[] = [
  { id: "gi_01", takeN: 1, template: "clock", props: { time: ["03", "00"], label: "De la mañana", at: "03" }, pos: "c", scrim: "full", render: OK, code: "T01" },
  { id: "gi_03", takeN: 3, template: "list", props: { kicker: "Luz roja", rows: [{ t: "Una alarma", at: "luz" }, { t: "Cambia el turno", at: "cambia" }] }, pos: "bl", scrim: "auto", render: OK, code: "T03" },
  { id: "gi_05", takeN: 5, template: "key", props: { kicker: "Guardia", title: "Sala de control", sub: "Cada alarma tiene un responsable", at: "sala", subAt: "alarma" }, pos: "bl", scrim: "auto", render: STALE, code: "T05" },
  { id: "gi_08", takeN: 8, template: "compare", props: { bad: "Mapa de papel", ok: "Mapa vivo", atBad: "mapa", atOk: "vivo" }, pos: "cl", scrim: "auto", render: OK, code: "T08" },
  { id: "gi_09", takeN: 9, template: "badges", props: { kicker: "La norma", cards: [{ k: "Norma ISO", v: "45001", at: "iso" }] }, pos: "bl", scrim: "auto", render: OK, code: "T09" },
  {
    id: "gi_18",
    takeN: 18,
    template: "list",
    props: { kicker: "Marco legal", rows: [{ t: "Ley 19.587", at: "ley" }, { t: "Decreto 351/79", at: "decreto" }, { t: "ISO 45001", at: "iso" }] },
    pos: "bl",
    scrim: "auto",
    render: STALE,
    code: "T18",
  },
  { id: "gi_21", takeN: 21, template: "list", props: { kicker: "Derechos", rows: [{ t: "Conocer los riesgos", at: "conocer" }, { t: "Pedir ayuda", at: "pedir" }] }, pos: "bl", scrim: "auto", render: OK, code: "T21" },
  { id: "gi_23", takeN: 23, template: "stat_ring", props: { kind: "ring", value: 11, label: "Contingencias", at: "contingencias" }, pos: "cr", scrim: "r", render: STALE, code: "T23" },
  { id: "gi_25", takeN: 25, template: "tags", props: { kicker: "Roles", tags: [{ t: "Alarma", at: "alarma" }, { t: "Energía", at: "energ" }, { t: "Guía", at: "gu[ií]a" }] }, pos: "bl", scrim: "auto", render: { state: "run", progress: 60 }, code: "T25" },
  { id: "gi_29", takeN: 29, template: "statement", props: { lines: [{ t: "La planta no vuelve sola", c: "w", at: "planta" }, { t: "Se revisa todo", c: "r", at: "revisa" }] }, pos: "bl", scrim: "auto", render: OK, code: "T29" },
  { id: "gi_31", takeN: 31, template: "key", props: { tone: "red", kicker: "Reportar", title: "Casi accidente", sub: "Es darle a todos la chance de aprender", at: "casi", subAt: "aprender" }, pos: "bl", scrim: "auto", render: OK, code: "T31" },
  { id: "gi_34", takeN: 34, template: "key", props: { kicker: "Ante la duda", title: "Avisá", sub: "Ningún aviso a tiempo es una molestia", at: "avis", subAt: "ning[uú]n" }, pos: "bl", scrim: "auto", render: OK, code: "T34" },
];

export const GFX_CODES: Record<string, string> = Object.fromEntries(GFX_SEEDS.map((g) => [g.id, g.code]));

/** Estados de los first frames (G2) y clips (G3): reproducen el estado del proyecto de ejemplo. */
const FRAME_OVERRIDES: Record<number, SlotState> = { 18: "stale", 23: "stale", 26: "stale", 24: "error", 20: "running", 27: "running", 21: "review", 22: "review" };
const CLIP_OVERRIDES: Record<number, SlotState> = { 4: "stale", 35: "stale", 36: "stale", 6: "idle", 9: "error", 18: "error", 10: "review", 11: "review" };
for (let n = 14; n <= 31; n++) if (n !== 18) CLIP_OVERRIDES[n] = "running";

const VOICE_OVERRIDE: Record<number, { durationSec: number; transcript?: string; state?: SlotState }> = {
  12: { durationSec: 4.4, state: "review" },
  18: { durationSec: 6.2 },
  23: { durationSec: 3.9, transcript: "El plan cubre diez contingencias, cada una con su responsable y su protocolo.", state: "review" },
  30: { durationSec: 6.3, state: "review" },
};

function makeSlots(take: Take, n: number): TakeSlots {
  const framePrompt =
    n === 18
      ? "Primer plano 85mm de supervisor (P5) frente al tablero de planta, luz fría de madrugada, casco blanco, fondo FO1 desenfocado. Sin texto ni logos."
      : `${take.shotType} · ${take.title}. Planta de proceso en Chubut, luz fría de madrugada, ${take.plate} como fondo. Sin texto ni logos.`;
  const fState: SlotState = FRAME_OVERRIDES[n] ?? "ok";
  const cState: SlotState = CLIP_OVERRIDES[n] ?? "ok";
  const frame: AssetSlot = {
    state: fState,
    version: n === 18 ? 3 : 1,
    progress: fState === "running" ? 42 : 100,
    prompt: framePrompt,
    model: "Nano Banana 2.1",
    history:
      n === 18
        ? [
            { version: 1, state: "archivada" },
            { version: 2, state: "rechazada" },
            { version: 3, state: "actual" },
          ]
        : [{ version: 1, state: "actual" }],
  };
  const clip: AssetSlot = {
    state: cState,
    version: n === 18 ? 2 : 1,
    progress: cState === "running" ? 42 : cState === "idle" ? 0 : 100,
    prompt: `${take.camera}. ${take.title}. Movimiento lento y deliberado, una sola acción.`,
    model: "Kling 4.0",
    history: n === 18 ? [{ version: 1, state: "rechazada" }, { version: 2, state: "actual" }] : [{ version: 1, state: "actual" }],
  };
  const o = VOICE_OVERRIDE[n];
  const dur = o?.durationSec ?? Math.round(take.seconds * 0.985 * 10) / 10;
  const vo: VoSlot = {
    state: o?.state ?? "ok",
    version: 1,
    progress: 100,
    prompt: "",
    model: "eleven_v4",
    history: [{ version: 1, state: "actual" }],
    durationSec: dur,
    transcript: o?.transcript ?? take.narration,
    text: take.narration,
    voice: "Narrador · rioplatense · V2",
    speed: 0.92,
    stability: 65,
  };
  return { frame, clip, vo };
}

function makeTakes(): Take[] {
  return TAKE_SEEDS.map((s) => {
    const gfx = GFX_SEEDS.find((g) => g.takeN === s.n);
    const take: Take = {
      n: s.n,
      shotId: `SC${pad(s.scene)}-${pad(s.n)}`,
      module: s.module,
      title: s.title,
      seconds: s.seconds,
      shotType: s.shot ?? "General 24mm",
      camera: CAMERA[s.shot ?? ""] ?? "Estática",
      narration: s.narration,
      plate: `P${(s.n % 8) + 1}`,
      characters: CHARACTERS[s.n] ?? [],
      onScreenText: gfx ? [{ type: gfx.template, text: extractText(gfx.template, gfx.props).title || extractText(gfx.template, gfx.props).items[0] || gfx.code, trigger: primaryAnchor(gfx.template, gfx.props) }] : [],
      refs: [`plate:P${(s.n % 8) + 1}`],
      continuity: [],
      review: s.n === 23 ? "deny" : s.n === 24 || s.n === 30 ? "idle" : "ok",
      note: null,
      editingBy: s.n === 18 ? "Romina G." : null,
    };
    // SC04-26: inserto gráfico sin plantilla asignada (alerta de G1).
    if (s.n === 26) take.onScreenText = [{ type: "", text: "Magnitud del riesgo" }];
    return take;
  });
}

// ---------------------------------------------------------------- puertas

function makeGates(): Gate[] {
  const base = (code: GateCode, status: Gate["status"], extra: Partial<Gate> = {}): Gate => ({
    code,
    mode: GATE_META[code].defaultMode,
    status,
    reviewer: null,
    version: "V03",
    decidedAt: null,
    comment: null,
    justification: null,
    history: [],
    ...extra,
  });
  return GATE_CODES.map((c) => {
    switch (c) {
      case "G1":
        return base(c, "aprobada", {
          reviewer: "Romina G.",
          decidedAt: "2026-11-14T16:20:00-03:00",
          justification: "El dato de contingencias lo corrige el revisor del cliente en la próxima versión.",
          history: [{ at: "2026-11-14T16:20:00-03:00", by: "Romina G.", action: "aprobar_con_alertas", comment: "El dato de contingencias lo corrige el revisor del cliente en la próxima versión." }],
        });
      case "G2":
        return base(c, "aprobada", {
          reviewer: "Romina G.",
          decidedAt: NOW,
          history: [{ at: NOW, by: "Romina G.", action: "aprobar", comment: null }],
        });
      case "G3":
        return base(c, "en_revision", { reviewer: "Romina G.", version: "V02" });
      case "G4":
        return base(c, "en_revision", { reviewer: "Romina G.", version: "V02" });
      case "G5":
        return base(c, "pendiente", { version: "V01" });
      case "G6":
        return base(c, "pendiente", { version: "V01" });
      case "G7":
        return base(c, "bloqueada", { mode: "bloqueada", version: "V01" });
    }
  });
}

// ---------------------------------------------------------------- actividad y comentarios

const COMMENTS: ProjectComment[] = [
  {
    id: "cm1",
    takeCode: "SC03-18",
    gate: "G1",
    author: "Romina G.",
    initials: "RG",
    body: "El revisor pidió nombrar el decreto completo. ¿Lo sumamos a la gráfica en vez de la voz?",
    at: "2026-11-23T08:30:00-03:00",
    resolved: false,
    unread: true,
    fromClient: false,
  },
  {
    id: "cm2",
    takeCode: "SC04-23",
    gate: "G1",
    author: "Revisor del cliente",
    initials: "CP",
    body: "Son 11 contingencias, no 10. Corregir en la toma y en la gráfica.",
    at: "2026-11-22T17:05:00-03:00",
    resolved: false,
    unread: true,
    fromClient: true,
  },
];

const ACTIVITY: ActivityEvent[] = [
  { id: "ev1", initials: "RG", who: "Romina G. · Productora", what: "Aprobó G2 · First frames (64/64)", kind: "ok", label: "Aprobada", when: "11:42" },
  { id: "ev2", initials: "AI", who: "Generador de clips", what: "SC03-14 a SC03-31 · Kling 4.0 · 17 clips", kind: "run", label: "Generando 42 %", when: "AHORA" },
  { id: "ev3", initials: "MP", who: "Martín P. · Editor", what: "Rechazó SC01-09: la mano del operario se deforma", kind: "deny", label: "Rechazada", when: "10:58" },
  { id: "ev4", initials: "AI", who: "Voz · ElevenLabs", what: "Regeneró SC02-12 más pausada", kind: "warn", label: "Por revisar", when: "10:31" },
  { id: "ev5", initials: "CP", who: "Revisor de Clear Petroleum", what: "Aprobó el guion desde el link de revisión", kind: "ok", label: "Aprobada", when: "AYER" },
  { id: "ev6", initials: "NI", who: "Nico · Producción", what: "Subió manual_sst_v4.pdf y creó el proyecto", kind: "idle", label: "Creado", when: "LUN" },
];

/** Cuándo entra y cuánto dura una gráfica dentro de su toma (anclada a la palabra gatillo, con el colchón de la voz). */
function gfxSpan(g: GfxSeed, take: Take, voSeconds: number): { startSec: number; seconds: number } {
  const at = primaryAnchor(g.template, g.props);
  const start = anchorTime({ text: take.narration, duration: voSeconds, lead: VO_LEAD_FRAMES / 24 }, at);
  const startSec = Math.min(Math.max(0, start - 0.1), Math.max(0, take.seconds - 1));
  return { startSec, seconds: Math.max(1, Math.min(take.seconds - startSec, 4.4)) };
}

// ---------------------------------------------------------------- armado

export function createSeedWorkspace(): Workspace {
  const takes = makeTakes();
  const slots: Record<string, TakeSlots> = {};
  for (const t of takes) slots[String(t.n)] = makeSlots(t, t.n);

  const timeline = autoAssemble({
    takes: takes.map((t) => {
      const s = slots[String(t.n)];
      return {
        n: t.n,
        shotId: t.shotId,
        module: t.module,
        seconds: t.seconds,
        voSeconds: s.vo.durationSec,
        missing: s.clip.state === "idle" || s.clip.state === "error",
        stale: s.clip.state === "stale",
      };
    }),
    gfx: GFX_SEEDS.map((g) => {
      const take = takes.find((t) => t.n === g.takeN)!;
      const sp = gfxSpan(g, take, slots[String(g.takeN)]!.vo.durationSec);
      return { id: g.id, takeN: g.takeN, label: GFX_TEMPLATES[g.template].short, offsetSec: sp.startSec, durationSec: sp.seconds };
    }),
    music: [
      { id: "m_intro", label: "MÚSICA INTRO", startSec: 0, durationSec: 24, gainDb: -14 },
      { id: "m_final", label: "MÚSICA MÓDULOS", startSec: 30, durationSec: 492, gainDb: -18 },
    ],
  });

  const gfx: GfxItem[] = GFX_SEEDS.map((g) => {
    const take = takes.find((t) => t.n === g.takeN)!;
    const at = primaryAnchor(g.template, g.props) ?? "";
    const idx = Math.max(0, take.narration.split(/\s+/).findIndex((w) => (at ? new RegExp(at, "i").test(w) : false)));
    return {
      id: g.id,
      takeId: g.takeN,
      template: g.template,
      props: g.props,
      timing: {
        mode: "voice-anchored",
        anchor: { takeId: g.takeN, word: at, wordIndex: idx },
        offsetMs: -100,
        end: { mode: "phrase-end", holdMs: 250 },
        override: { startFrame: null, endFrame: null },
      },
      style: { scrim: g.scrim, position: g.pos },
      version: g.render.state === "stale" ? 3 : 1,
      render: g.render,
    };
  });

  const project: Project = {
    id: "prj_cp_iso45001",
    clientId: CLEAR_CLIENT.id,
    title: "Seguridad en planta · ISO 45001",
    slug: PROJECT_SLUG,
    code: "CP-ISO45001",
    status: "G3",
    source: { name: "manual_sst_v4.pdf", pages: 48 },
    settings: {
      fps: 24,
      size: { w: 1920, h: 1080 },
      maxDurationSec: 600,
      targetDurationSec: { min: 480, max: 600 },
      declaredSeconds: 522,
      minShotSeconds: 3,
      // El diseño trabaja con clips de 8 s y 64 tomas en 8:42 (≈ 8,2 s por toma): no entra en el 3–6 s de la spec §7.9.
      // Queda configurable por proyecto. **[A CONFIRMAR]** con Nico cuál es la regla.
      maxShotSeconds: 10,
      maxWords: 18,
      maxWps: 2.8,
      minWps: 1.2,
      maxSameShotInRow: 2,
    },
    budgetCredits: 80000,
    spentCredits: 27700,
    costByStage: { Guion: 1200, "First frames": 9800, Clips: 12400, Voz: 4300, Gráficas: 0 },
    gates: makeGates(),
    takes,
    slots,
    facts: [{ id: "contingencias", takeN: 23, label: "Contingencias", mustMatch: "\\b(11|once)\\b", expected: "11", page: 14 }],
    timeline,
    gfx,
    comments: COMMENTS,
    activity: ACTIVITY,
    exports: [{ id: "ex1", version: "V02", label: "Corte preliminar para revisión interna · MP4 1080p", at: "14/11", by: "ROMINA G.", state: "enviado" }],
    mediaRoot: "/Volumes/RT_Media/CP/ISO45001/v03/",
  };

  return { client: CLEAR_CLIENT, brandKit: CLEAR_BRAND_KIT, project };
}
export * from "./clear-profile";
