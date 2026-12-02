"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  AssistantError,
  GateError,
  applyAction,
  applyShotList as coreApplyShotList,
  approveGate as coreApprove,
  emptyProjectData,
  type AssistantAction,
  type ShotList,
  type ClientLibrary,
  deriveProjectStatus,
  gateIssues,
  rejectGate as coreReject,
  reopenGate as coreReopen,
  slotsOf,
} from "@rt/core";
import { PLAN_SLUG, createPlanEvacuacionWorkspace, createSeedWorkspace } from "@rt/fixtures";
import {
  estimateBatch,
  idempotencyKey,
  RATES,
  type BatchEstimate,
  type BatchItem,
  type RateId,
} from "@rt/providers";
import type {
  ActivityEvent,
  AssetSlot,
  GateCode,
  GfxItem,
  Project,
  ProjectComment,
  ProjectReview,
  ReviewApproval,
  ReviewComment,
  SlotState,
  Take,
  TakeReview,
  Timeline,
  VoSlot,
  Workspace,
} from "@rt/schema";
import { framesToSeconds, secondsToFrames } from "@rt/schema";
import {
  addMusicClip,
  applyVoiceSync,
  canRedo,
  canUndo,
  commit,
  createHistory,
  deleteClip,
  moveClip,
  nudgeClip,
  redo as redoH,
  reorderTakes,
  splitClip,
  trimClip,
  undo as undoH,
  type History,
  type TrimEdge,
  type MusicInput,
  type VoicePlacement,
} from "@rt/timeline";
import { stripTags, wordCount, literalVO } from "@rt/validators";

export type SlotKind = "frame" | "clip" | "vo";
export type RegenKind = SlotKind | "gfx";

const ACTOR = { name: "Nico", role: "Producción", initials: "NI" } as const;
export { ACTOR };

const nowIso = (): string => new Date().toISOString();

/** Huella del seed: si cambian los fixtures, el estado guardado en el navegador se descarta solo. */
function seedFingerprint(ws: Workspace): string {
  const s = JSON.stringify(ws);
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return String(h);
}

/** Cliente del selector de la pantalla de inicio. El acento sale del brand kit; el tema deriva de él (regla del PDF). */
export interface ClientRec {
  id: string;
  name: string;
  short: string;
  /** Color de acento del brand kit. */
  accent: string;
  /** Color profundo (avatar del chip). */
  deep?: string;
  /** Viene con la app (no se puede borrar). */
  builtin?: boolean;
}

export const CLEAR_CLIENT_REC: ClientRec = { id: "clear-petroleum", name: "Clear Petroleum", short: "CP", accent: "#D41920", deep: "#003745", builtin: true };

/** Proyectos de ejemplo que vienen con la app: el real (Plan de evacuación) y la demo del diseño. */
const SEEDS: Record<string, () => Workspace> = {
  [PLAN_SLUG]: createPlanEvacuacionWorkspace,
  "cp-iso45001": createSeedWorkspace,
};
const SEED_WS: Record<string, Workspace> = Object.fromEntries(Object.entries(SEEDS).map(([k, make]) => [k, make()]));
const SEED_VERSIONS: Record<string, string> = Object.fromEntries(Object.entries(SEED_WS).map(([k, w]) => [k, seedFingerprint(w)]));
const SEED_VERSION = JSON.stringify(SEED_VERSIONS);
const SEED = SEED_WS[PLAN_SLUG]!;

export const slugify = (s: string): string =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "proyecto";

const DEFAULT_MEDIA_ROOT = "H:/Shared drives/028_CLEAR_PETROLEUM";

export interface ActionResult {
  ok: boolean;
  error?: string;
}

interface StudioState {
  hydrated: boolean;
  /** Clientes disponibles y el que se está usando (define el tema de toda la app). */
  clients: ClientRec[];
  activeClientId: string;
  /** Todos los proyectos por slug. `ws` es el que está abierto (se mantiene sincronizado). */
  workspaces: Record<string, Workspace>;
  activeSlug: string;
  ws: Workspace;
  /** Pila de deshacer del timeline (no se persiste). */
  tl: { past: Timeline[]; future: Timeline[] };
  /**
   * Trabajos lanzados por el usuario: «tipo:id» → clave de idempotencia.
   * Mientras exista, un doble clic no paga dos veces; además avanzan más rápido que los del seed.
   */
  jobs: Record<string, string>;

  // sistema
  createClient: (c: { name: string; accent: string }) => string;
  /** Cambia el color de acento y el color profundo de un cliente (Ajustes del cliente): el tema de toda la app lo sigue. */
  updateClient: (id: string, patch: { accent?: string; deep?: string }) => void;
  selectClient: (id: string) => void;
  openProject: (slug: string) => boolean;
  createProject: (p: { clientId: string; title: string; sourceName: string; maxDurationSec: number; budgetCredits: number }) => string;
  deleteProject: (slug: string) => void;
  /** Aplica una propuesta del asistente de chat (no regenera: eso pasa por el modal de costo). */
  applyAssistant: (a: AssistantAction) => { ok: boolean; changed: number[]; error?: string };
  /** Aplica el shot list (plano, cámara, plate, personajes, texto sobre video) sin tocar la locución; lo que cambia deja obsoleto el frame y el clip de esa toma. */
  applyShotList: (list: ShotList, library?: Pick<ClientLibrary, "plates">) => { ok: boolean; changed: number[] };
  /** Aprueba o desaprueba una plate (se aprueban junto con G2). */
  setPlateApproved: (id: string, approved: boolean) => void;
  reset: () => void;

  // puertas
  approveGate: (code: GateCode, justification?: string) => ActionResult;
  rejectGate: (code: GateCode, comment: string) => ActionResult;
  reopenGate: (code: GateCode) => ActionResult;

  // G1
  editNarration: (n: number, text: string) => void;
  setTakeReview: (n: number, review: TakeReview) => void;
  addComment: (c: { takeCode: string | null; gate: GateCode; body: string }) => void;
  resolveComment: (id: string) => void;
  /** Revisión del cliente (link firmado, sin cuenta). */
  setReviewLink: (review: ProjectReview) => void;
  mergeReview: (r: { comments: ReviewComment[]; approval: ReviewApproval | null }) => void;
  markCommentsRead: (gate: GateCode) => void;

  // G2 / G3 / G4 / G6: costos y generación
  estimate: (kind: RegenKind, ids: (number | string)[]) => BatchEstimate;
  regenerate: (kind: RegenKind, ids: (number | string)[]) => ActionResult;
  approveSlots: (kind: SlotKind, ns: number[]) => void;
  setVoParams: (n: number, patch: Partial<Pick<VoSlot, "voice" | "speed" | "stability" | "text">>) => void;

  // G5 · timeline
  moveClip: (id: string, delta: number, moveLinked: boolean) => void;
  trimClip: (id: string, edge: TrimEdge, delta: number, ripple: boolean) => void;
  splitClip: (id: string, atFrame: number) => void;
  deleteClip: (id: string, ripple: boolean) => void;
  nudgeClip: (id: string, frames: number) => void;
  /** Mueve la voz de cada toma al cuadro que detectó la sincronización con un edit (entra en el historial de deshacer). */
  syncVoicesToEdit: (placements: VoicePlacement[], includeReview: boolean) => void;
  /** Agrega una pista de música (de la biblioteca del cliente) a A2 en el cuadro dado; entra en el historial de deshacer. */
  addMusic: (m: MusicInput) => void;
  reorderTakes: (order: number[]) => void;
  undoTimeline: () => void;
  redoTimeline: () => void;

  // G6
  updateGfx: (id: string, patch: Partial<Pick<GfxItem, "template" | "props" | "timing" | "style">>) => void;

  // G7
  setMediaRoot: (v: string) => void;

  /** Avanza los trabajos en curso (lo llama el JobRunner). */
  tick: () => void;
}

// ---------------------------------------------------------------- helpers puros

const mapProject = (ws: Workspace, fn: (p: Project) => Project): Workspace => ({ ...ws, project: fn(ws.project) });

let eventSeq = 0;
function pushEvent(p: Project, e: Omit<ActivityEvent, "id" | "when"> & { when?: string }): Project {
  const ev: ActivityEvent = { id: `ev_u${++eventSeq}_${Date.now()}`, when: e.when ?? "AHORA", ...e };
  return { ...p, activity: [ev, ...p.activity].slice(0, 12) };
}

function charge(p: Project, stage: string, credits: number): Project {
  return {
    ...p,
    spentCredits: p.spentCredits + credits,
    costByStage: { ...p.costByStage, [stage]: (p.costByStage[stage] ?? 0) + credits },
  };
}

function setSlot<K extends SlotKind>(p: Project, n: number, kind: K, fn: (s: K extends "vo" ? VoSlot : AssetSlot) => K extends "vo" ? VoSlot : AssetSlot): Project {
  const cur = p.slots[String(n)];
  if (!cur) return p;
  return { ...p, slots: { ...p.slots, [String(n)]: { ...cur, [kind]: fn(cur[kind] as never) } } };
}

const STAGE_OF: Record<RegenKind, string> = { frame: "First frames", clip: "Clips", vo: "Voz", gfx: "Gráficas" };
const RATE_OF: Record<RegenKind, RateId> = { frame: "image.nano-banana-2-1", clip: "video.kling-40", vo: "tts.elevenlabs-v4", gfx: "gfx.render" };

function takeCode(p: Project, n: number): string {
  return p.takes.find((t) => t.n === n)?.shotId ?? `T${n}`;
}

/** Marca como obsoleto lo que depende de algo que cambió (spec §5.1: «assets dependientes quedan stale»). */
function markStale(p: Project, n: number, kinds: SlotKind[]): Project {
  let next = p;
  for (const k of kinds) {
    next = setSlot(next, n, k, (s) => (s.state === "ok" || s.state === "review" ? ({ ...s, state: "stale" as SlotState } as never) : s));
  }
  const clipStale = kinds.includes("clip");
  if (clipStale) {
    next = {
      ...next,
      timeline: {
        ...next.timeline,
        tracks: next.timeline.tracks.map((t) => (t.kind === "video" ? { ...t, clips: t.clips.map((c) => (c.takeId === n ? { ...c, stale: true } : c)) } : t)),
      },
    };
  }
  return next;
}

function withHistory(state: StudioState, fn: (tl: Timeline) => Timeline): Partial<StudioState> | StudioState {
  const cur = state.ws.project.timeline;
  const next = fn(cur);
  if (next === cur) return state;
  return {
    tl: { past: [...state.tl.past, cur], future: [] },
    ws: mapProject(state.ws, (p) => ({ ...p, timeline: next })),
  };
}

// ---------------------------------------------------------------- store

export const useStudio = create<StudioState>()(
  persist(
    (set, get) => ({
      hydrated: false,
      clients: [CLEAR_CLIENT_REC],
      activeClientId: "clear-petroleum",
      workspaces: SEED_WS,
      activeSlug: PLAN_SLUG,
      ws: SEED,
      tl: { past: [], future: [] },
      jobs: {},

      createClient: ({ name, accent }) => {
        const base = slugify(name);
        const taken = new Set(get().clients.map((c) => c.id));
        let id = base;
        for (let i = 2; taken.has(id); i++) id = `${base}-${i}`;
        const short = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("") || "C";
        set((s) => ({ clients: [...s.clients, { id, name: name.trim(), short, accent: accent.toUpperCase() }], activeClientId: id }));
        return id;
      },
      updateClient: (id, patch) => set((s) => ({ clients: s.clients.map((c) => (c.id === id ? { ...c, ...(patch.accent ? { accent: patch.accent.toUpperCase() } : {}), ...(patch.deep ? { deep: patch.deep.toUpperCase() } : {}) } : c)) })),
      selectClient: (id) => set((s) => (s.clients.some((c) => c.id === id) ? { activeClientId: id } : s)),
      openProject: (slug) => {
        const s = get();
        const w = s.workspaces[slug];
        if (!w) return false;
        if (s.activeSlug !== slug) set({ ws: w, activeSlug: slug, activeClientId: w.project.clientId, tl: { past: [], future: [] }, jobs: {} });
        return true;
      },
      createProject: ({ clientId, title, sourceName, maxDurationSec, budgetCredits }) => {
        const s = get();
        const client = s.clients.find((c) => c.id === clientId) ?? s.clients[0]!;
        const base = slugify(`${client.short}-${title}`);
        let slug = base;
        for (let i = 2; s.workspaces[slug]; i++) slug = `${base}-${i}`;
        const project = emptyProjectData({
          id: `prj_${slug}`,
          slug,
          clientId: client.id,
          title: title.trim(),
          code: slug.toUpperCase().slice(0, 14),
          sourceName,
          budgetCredits,
          maxDurationSec,
          mediaRoot: `${DEFAULT_MEDIA_ROOT}/${slug}`,
        });
        const sibling = Object.values(s.workspaces).find((w) => w.client.id === client.id);
        const w: Workspace = {
          client: sibling?.client ?? { id: client.id, name: client.name, short: client.short, brandKitId: client.id, continuityRules: [] },
          brandKit: sibling?.brandKit ?? SEED.brandKit,
          project: pushEvent(project, { initials: ACTOR.initials, who: `${ACTOR.name} · ${ACTOR.role}`, what: `Creó el proyecto${sourceName ? ` con ${sourceName}` : ""}`, kind: "idle", label: "Creado" }),
        };
        set({ workspaces: { ...s.workspaces, [slug]: w }, ws: w, activeSlug: slug, activeClientId: client.id, tl: { past: [], future: [] }, jobs: {} });
        return slug;
      },
      deleteProject: (slug) =>
        set((s) => {
          if (SEEDS[slug]) return s; // los ejemplos no se borran
          const { [slug]: gone, ...rest } = s.workspaces;
          void gone;
          const next = s.activeSlug === slug ? (Object.values(rest)[0] ?? SEED) : s.ws;
          return { workspaces: rest, ws: next, activeSlug: next.project.slug };
        }),
      applyAssistant: (a) => {
        const s = get();
        try {
          const r = applyAction(s.ws.project, a);
          const p = pushEvent(r.project, { initials: "AI", who: "Asistente", what: `Aplicó cambios en ${r.changed.length} ${r.changed.length === 1 ? "toma" : "tomas"}`, kind: "warn", label: "Por revisar" });
          set({ ws: { ...s.ws, project: p } });
          return { ok: true, changed: r.changed };
        } catch (e) {
          return { ok: false, changed: [], error: e instanceof AssistantError ? e.message : "No se pudo aplicar el cambio." };
        }
      },
      applyShotList: (list, library) => {
        const s = get();
        const r = coreApplyShotList(s.ws.project, list, library);
        let p = r.project;
        for (const c of r.changes) p = markStale(p, c.take, ["frame", "clip"]);
        p = pushEvent(p, { initials: "AI", who: "Asistente", what: `Aplicó el shot list: ${r.changes.length} ${r.changes.length === 1 ? "toma cambió" : "tomas cambiaron"} y ${list.plates.length} plates`, kind: "warn", label: "Por revisar" });
        set({ ws: { ...s.ws, project: p } });
        return { ok: true, changed: r.changes.map((c) => c.take) };
      },
      setPlateApproved: (id, approved) => set((s) => ({ ws: mapProject(s.ws, (p) => ({ ...p, plates: (p.plates ?? []).map((x) => (x.id === id ? { ...x, approved } : x)) })) })),
      reset: () => {
        const slug = get().activeSlug;
        const make = SEEDS[slug];
        if (make) set((s) => ({ ws: make(), workspaces: { ...s.workspaces, [slug]: make() }, tl: { past: [], future: [] }, jobs: {} }));
      },

      // ---- puertas
      approveGate: (code, justification) => {
        const { ws } = get();
        try {
          let p = coreApprove(ws.project, code, { by: ACTOR.name, at: nowIso(), justification, issues: gateIssues(ws.project, code) });
          p = pushEvent(p, { initials: ACTOR.initials, who: `${ACTOR.name} · ${ACTOR.role}`, what: `Aprobó ${code}`, kind: "ok", label: "Aprobada" });
          p = { ...p, status: deriveProjectStatus(p) };
          set({ ws: { ...ws, project: p } });
          return { ok: true };
        } catch (e) {
          return { ok: false, error: e instanceof GateError ? e.message : "No se pudo aprobar la puerta." };
        }
      },
      rejectGate: (code, comment) => {
        const { ws } = get();
        try {
          let p = coreReject(ws.project, code, { by: ACTOR.name, at: nowIso(), comment });
          p = pushEvent(p, { initials: ACTOR.initials, who: `${ACTOR.name} · ${ACTOR.role}`, what: `Rechazó ${code}: ${comment}`, kind: "deny", label: "Rechazada" });
          p = { ...p, status: deriveProjectStatus(p) };
          set({ ws: { ...ws, project: p } });
          return { ok: true };
        } catch (e) {
          return { ok: false, error: e instanceof GateError ? e.message : "No se pudo rechazar la puerta." };
        }
      },
      reopenGate: (code) => {
        const { ws } = get();
        let p = coreReopen(ws.project, code, { by: ACTOR.name, at: nowIso() });
        p = pushEvent(p, { initials: ACTOR.initials, who: `${ACTOR.name} · ${ACTOR.role}`, what: `Reabrió ${code}`, kind: "warn", label: "Reabierta" });
        p = { ...p, status: deriveProjectStatus(p) };
        set({ ws: { ...ws, project: p } });
        return { ok: true };
      },

      // ---- G1
      editNarration: (n, text) =>
        set((s) => {
          const take = s.ws.project.takes.find((t) => t.n === n);
          if (!take || take.narration === text) return s;
          let p: Project = { ...s.ws.project, takes: s.ws.project.takes.map((t) => (t.n === n ? { ...t, narration: text } : t)) };
          // El guion cambió: lo generado a partir de esa toma queda obsoleto.
          p = markStale(p, n, ["frame", "clip", "vo"]);
          return { ws: { ...s.ws, project: p } };
        }),
      setTakeReview: (n, review) =>
        set((s) => ({ ws: mapProject(s.ws, (p) => ({ ...p, takes: p.takes.map((t) => (t.n === n ? { ...t, review } : t)) })) })),
      addComment: ({ takeCode: code, gate, body }) =>
        set((s) => {
          const c: ProjectComment = {
            id: `cm_${Date.now()}`,
            takeCode: code,
            gate,
            author: `${ACTOR.name}`,
            initials: ACTOR.initials,
            body,
            at: nowIso(),
            resolved: false,
            unread: false,
            fromClient: false,
          };
          return { ws: mapProject(s.ws, (p) => ({ ...p, comments: [c, ...p.comments] })) };
        }),
      /** Link de revisión del cliente: se guarda en el proyecto al crearlo. */
      setReviewLink: (review) =>
        set((s) => ({
          ws: mapProject(s.ws, (p) =>
            pushEvent({ ...p, review }, { initials: ACTOR.initials, who: `${ACTOR.name} · ${ACTOR.role}`, what: "Creó el link de revisión del cliente (14 días)", kind: "idle", label: "Compartido" }),
          ),
        })),
      /** Trae lo que respondió el cliente: comentarios nuevos (sin duplicar) y la aprobación del contenido técnico. */
      mergeReview: (r) =>
        set((s) => {
          const p0 = s.ws.project;
          const known = new Set(p0.comments.map((c) => c.id));
          const fresh: ProjectComment[] = r.comments
            .filter((c) => !known.has(c.id))
            .map((c) => ({ id: c.id, takeCode: c.shotId, gate: "G1", author: c.author, initials: c.author.split(/s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase() || "CL", body: c.body, at: c.at, resolved: false, unread: true, fromClient: true }));
          const newlyApproved = !!r.approval && !p0.review?.approvedAt;
          if (fresh.length === 0 && !newlyApproved) return s;
          let p: Project = { ...p0, comments: [...fresh.reverse(), ...p0.comments] };
          if (p.review && r.approval) p = { ...p, review: { ...p.review, approvedAt: r.approval.at, approvedBy: r.approval.name } };
          if (fresh.length > 0) p = pushEvent(p, { initials: "CP", who: "Revisor del cliente", what: `Dejó ${fresh.length} ${fresh.length === 1 ? "comentario" : "comentarios"} en el guion`, kind: "warn", label: "Por revisar" });
          if (newlyApproved) p = pushEvent(p, { initials: "CP", who: r.approval!.name, what: "Aprobó el contenido técnico del guion desde el link de revisión", kind: "ok", label: "Aprobada" });
          return { ws: { ...s.ws, project: p } };
        }),
      resolveComment: (id) => set((s) => ({ ws: mapProject(s.ws, (p) => ({ ...p, comments: p.comments.map((c) => (c.id === id ? { ...c, resolved: true, unread: false } : c)) })) })),
      markCommentsRead: (gate) =>
        set((s) => ({ ws: mapProject(s.ws, (p) => ({ ...p, comments: p.comments.map((c) => (c.gate === gate ? { ...c, unread: false } : c)) })) })),

      // ---- generación con costo previo
      estimate: (kind, ids) => {
        const p = get().ws.project;
        const codes = ids.map((i) => (typeof i === "number" ? takeCode(p, i) : (p.gfx.find((g) => g.id === i)?.id ?? String(i))));
        const items: BatchItem[] = [{ rate: RATE_OF[kind], takeCodes: codes, qty: ids.length }];
        return estimateBatch(items, p.budgetCredits - p.spentCredits);
      },
      regenerate: (kind, ids) => {
        const s = get();
        const p0 = s.ws.project;
        const est = s.estimate(kind, ids);
        if (!est.withinBudget) return { ok: false, error: "El lote supera el presupuesto restante del proyecto." };
        // Idempotencia: no se paga dos veces el mismo pedido mientras está en curso.
        const keys = ids.map((id) => {
          if (kind === "gfx") {
            const g = p0.gfx.find((x) => x.id === id);
            return idempotencyKey(p0.id, String(id), "gfx", { v: g?.version, props: g?.props });
          }
          const slot = slotsOf(p0, id as number)[kind];
          return idempotencyKey(p0.id, id, kind, { prompt: kind === "vo" ? (slot as VoSlot).text : slot.prompt, version: slot.version });
        });
        const active = new Set(Object.values(s.jobs));
        const fresh = ids.filter((_, i) => !active.has(keys[i]!));
        if (fresh.length === 0) return { ok: false, error: "Ese pedido ya está en curso." };
        const freshEst = s.estimate(kind, fresh);
        const jobs = { ...s.jobs };
        let p = p0;
        ids.forEach((id, i) => {
          if (!fresh.includes(id)) return;
          jobs[`${kind}:${id}`] = keys[i]!;
          if (kind === "gfx") {
            p = { ...p, gfx: p.gfx.map((g) => (g.id === id ? { ...g, render: { state: "run", progress: 0 } } : g)) };
          } else {
            const n = id as number;
            p = setSlot(p, n, kind, (sl) => ({
              ...sl,
              state: "running" as SlotState,
              progress: 0,
              version: sl.version + 1,
              history: [...sl.history.map((h) => (h.state === "actual" ? { ...h, state: "archivada" as const } : h)), { version: sl.version + 1, state: "actual" as const }],
            }) as never);
            // Si cambia el frame, el clip que salió de él queda obsoleto.
            if (kind === "frame") p = markStale(p, n, ["clip"]);
          }
        });
        p = charge(p, STAGE_OF[kind], freshEst.total);
        const label = kind === "gfx" ? `${fresh.length} ${fresh.length === 1 ? "gráfica" : "gráficas"}` : fresh.map((n) => takeCode(p, n as number)).slice(0, 3).join(" · ");
        p = pushEvent(p, {
          initials: "AI",
          who: kind === "vo" ? "Voz · ElevenLabs" : kind === "clip" ? "Generador de clips" : kind === "gfx" ? "Render de gráficas" : "Generador de frames",
          what: `${label} · ${RATES[RATE_OF[kind]].label.split(" · ")[1] ?? ""}`.trim(),
          kind: "run",
          label: "Generando",
        });
        set({ ws: { ...s.ws, project: p }, jobs });
        return { ok: true };
      },
      approveSlots: (kind, ns) =>
        set((s) => {
          let p = s.ws.project;
          for (const n of ns) p = setSlot(p, n, kind, (sl) => (sl.state === "review" || sl.state === "stale" ? ({ ...sl, state: "ok" as SlotState } as never) : sl));
          if (kind === "clip") {
            p = {
              ...p,
              timeline: {
                ...p.timeline,
                tracks: p.timeline.tracks.map((t) => (t.kind === "video" ? { ...t, clips: t.clips.map((c) => (ns.includes(c.takeId ?? -1) ? { ...c, stale: false, missing: false } : c)) } : t)),
              },
            };
          }
          return { ws: { ...s.ws, project: p } };
        }),
      setVoParams: (n, patch) =>
        set((s) => ({ ws: mapProject(s.ws, (p) => setSlot(p, n, "vo", (v) => ({ ...v, ...patch }))) })),

      // ---- timeline
      moveClip: (id, delta, moveLinked) => set((s) => withHistory(s, (tl) => moveClip(tl, id, delta, { moveLinked })) as StudioState),
      trimClip: (id, edge, delta, ripple) => set((s) => withHistory(s, (tl) => trimClip(tl, id, edge, delta, { ripple })) as StudioState),
      splitClip: (id, atFrame) => set((s) => withHistory(s, (tl) => splitClip(tl, id, atFrame)) as StudioState),
      deleteClip: (id, ripple) => set((s) => withHistory(s, (tl) => deleteClip(tl, id, { ripple })) as StudioState),
      nudgeClip: (id, frames) => set((s) => withHistory(s, (tl) => nudgeClip(tl, id, frames)) as StudioState),
      addMusic: (m) => set((s) => withHistory(s, (tl) => addMusicClip(tl, m)) as StudioState),
      syncVoicesToEdit: (placements, includeReview) => set((s) => withHistory(s, (tl) => applyVoiceSync(tl, placements, { includeReview })) as StudioState),
      reorderTakes: (order) => set((s) => withHistory(s, (tl) => reorderTakes(tl, order)) as StudioState),
      undoTimeline: () =>
        set((s) => {
          const h: History<Timeline> = { past: s.tl.past, present: s.ws.project.timeline, future: s.tl.future };
          if (!canUndo(h)) return s;
          const n = undoH(h);
          return { tl: { past: n.past, future: n.future }, ws: mapProject(s.ws, (p) => ({ ...p, timeline: n.present })) };
        }),
      redoTimeline: () =>
        set((s) => {
          const h: History<Timeline> = { past: s.tl.past, present: s.ws.project.timeline, future: s.tl.future };
          if (!canRedo(h)) return s;
          const n = redoH(h);
          return { tl: { past: n.past, future: n.future }, ws: mapProject(s.ws, (p) => ({ ...p, timeline: n.present })) };
        }),

      // ---- G6
      updateGfx: (id, patch) =>
        set((s) => ({
          ws: mapProject(s.ws, (p) => ({
            ...p,
            gfx: p.gfx.map((g) =>
              g.id === id
                ? { ...g, ...patch, version: g.version + 1, render: g.render.state === "run" ? g.render : { state: "stale" as const, progress: 100 } }
                : g,
            ),
          })),
        })),

      setMediaRoot: (v) => set((s) => ({ ws: mapProject(s.ws, (p) => ({ ...p, mediaRoot: v })) })),

      // ---- reloj de trabajos
      tick: () => {
        const s = get();
        let p = s.ws.project;
        let changed = false;
        const jobs = { ...s.jobs };
        const done: string[] = [];
        for (const t of p.takes) {
          for (const kind of ["frame", "clip", "vo"] as const) {
            const sl = slotsOf(p, t.n)[kind];
            if (sl.state !== "running") continue;
            changed = true;
            const step = jobs[`${kind}:${t.n}`] ? 25 : 2;
            const progress = Math.min(100, sl.progress + step);
            if (progress < 100) {
              p = setSlot(p, t.n, kind, (x) => ({ ...x, progress }) as never);
              continue;
            }
            // Terminó: queda «por revisar»; la voz regenerada entra más pausada y el guion manda sobre la transcripción.
            p = setSlot(p, t.n, kind, (x) => {
              const base = { ...x, state: "review" as SlotState, progress: 100 };
              if (kind !== "vo") return base as never;
              const v = x as VoSlot;
              const spoken = literalVO(t.narration, v.text) ? t.narration : stripTags(v.text);
              const dur = Math.round(Math.min(v.durationSec, t.seconds * 0.98) * 10) / 10;
              return { ...base, transcript: spoken, text: v.text, durationSec: v.durationSec > t.seconds ? dur : v.durationSec } as never;
            });
            if (kind === "vo") {
              const frames = secondsToFrames(slotsOf(p, t.n).vo.durationSec);
              p = {
                ...p,
                timeline: {
                  ...p.timeline,
                  tracks: p.timeline.tracks.map((tr) =>
                    tr.role === "vo" ? { ...tr, clips: tr.clips.map((c) => (c.takeId === t.n ? { ...c, durationFrames: Math.max(1, frames) } : c)) } : tr,
                  ),
                },
              };
            }
            done.push(`${kind}:${t.n}`);
            delete jobs[`${kind}:${t.n}`];
          }
        }
        for (const g of p.gfx) {
          if (g.render.state !== "run") continue;
          changed = true;
          const step = jobs[`gfx:${g.id}`] ? 25 : 2;
          const progress = Math.min(100, g.render.progress + step);
          p = { ...p, gfx: p.gfx.map((x) => (x.id === g.id ? { ...x, render: progress >= 100 ? { state: "ok" as const, progress: 100 } : { state: "run" as const, progress } } : x)) };
          if (progress >= 100) {
            done.push(`gfx:${g.id}`);
            delete jobs[`gfx:${g.id}`];
          }
        }
        if (!changed) return;
        if (done.length > 0) {
          const first = done[0]!;
          const [k, id] = first.split(":");
          p = pushEvent(p, {
            initials: "AI",
            who: k === "vo" ? "Voz · ElevenLabs" : k === "clip" ? "Generador de clips" : k === "gfx" ? "Render de gráficas" : "Generador de frames",
            what: done.length > 1 ? `${done.length} trabajos terminados` : k === "gfx" ? `Gráfica ${id} lista` : `${takeCode(p, Number(id))} terminado`,
            kind: "warn",
            label: k === "gfx" ? "Lista" : "Por revisar",
          });
        }
        set({ ws: { ...s.ws, project: p }, jobs });
      },
    }),
    {
      name: "rt-studio-v2",
      version: 2,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (s) => ({ clients: s.clients, activeClientId: s.activeClientId, workspaces: s.workspaces, activeSlug: s.activeSlug, seeds: SEED_VERSIONS }),
      // Los ejemplos se descartan si cambiaron los fixtures; lo que creó el usuario (clientes y proyectos) se conserva siempre.
      merge: (persisted, current) => {
        const p = persisted as { clients?: ClientRec[]; activeClientId?: string; workspaces?: Record<string, Workspace>; activeSlug?: string; seeds?: Record<string, string> } | undefined;
        if (!p?.workspaces) return current;
        const workspaces: Record<string, Workspace> = { ...current.workspaces };
        for (const [slug, w] of Object.entries(p.workspaces)) if (!SEEDS[slug] || p.seeds?.[slug] === SEED_VERSIONS[slug]) workspaces[slug] = w;
        const clients = [CLEAR_CLIENT_REC, ...(p.clients ?? []).filter((c) => c.id !== CLEAR_CLIENT_REC.id)];
        const activeSlug = workspaces[p.activeSlug ?? ""] ? p.activeSlug! : current.activeSlug;
        return {
          ...current,
          clients,
          activeClientId: clients.some((c) => c.id === p.activeClientId) ? p.activeClientId! : current.activeClientId,
          workspaces,
          activeSlug,
          ws: workspaces[activeSlug]!,
        };
      },
    },
  ),
);

// Mantiene `workspaces` al día con el proyecto abierto (`ws`): las pantallas solo escriben `ws`.
useStudio.subscribe((st, prev) => {
  if (st.ws !== prev.ws && st.workspaces[st.ws.project.slug] !== st.ws) useStudio.setState({ workspaces: { ...st.workspaces, [st.ws.project.slug]: st.ws } });
});

/** Atajos de selección. */
export const useProject = (): Project => useStudio((s) => s.ws.project);
export const useActiveClient = (): ClientRec => useStudio((s) => s.clients.find((c) => c.id === s.activeClientId) ?? s.clients[0]!);
export const selectTake = (p: Project, n: number): Take | undefined => p.takes.find((t) => t.n === n);

export { framesToSeconds, wordCount, createHistory, commit };
