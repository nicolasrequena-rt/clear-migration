import { describe, expect, it } from "vitest";
import { Workspace } from "@rt/schema";
import { createSeedWorkspace } from "@rt/fixtures";
import {
  GateError,
  activeGates,
  approveGate,
  approvedCount,
  checkApprove,
  deriveProjectStatus,
  gateOf,
  missingGates,
  rejectGate,
  reopenGate,
  scriptValidation,
  slotCounts,
  summaryAlerts,
  voiceCounts,
} from "./index";

const at = "2026-11-23T12:00:00-03:00";
const fresh = () => createSeedWorkspace().project;

describe("proyecto de ejemplo", () => {
  it("cumple el esquema Zod", () => {
    expect(() => Workspace.parse(createSeedWorkspace())).not.toThrow();
  });

  it("64 tomas, 8:42 (522 s) y el tope de 80.000 créditos", () => {
    const p = fresh();
    expect(p.takes).toHaveLength(64);
    expect(p.takes.reduce((a, t) => a + t.seconds, 0)).toBe(522);
    expect(p.budgetCredits).toBe(80000);
    expect(p.spentCredits).toBe(27700);
    expect(Object.values(p.costByStage).reduce((a, b) => a + b, 0)).toBe(27700);
  });

  it("estado de puertas: G1 y G2 aprobadas, G3 y G4 en revisión, G5 y G6 pendientes, G7 bloqueada", () => {
    const p = fresh();
    expect(p.gates.map((g) => g.status)).toEqual(["aprobada", "aprobada", "en_revision", "en_revision", "pendiente", "pendiente", "bloqueada"]);
    expect(approvedCount(p)).toBe(2);
    expect(activeGates(p)).toEqual(["G3", "G4"]);
    expect(missingGates(p)).toEqual(["G3", "G4", "G5", "G6"]); // «Faltan 4 puertas»
  });

  it("los validadores reproducen las alertas del diseño: dato vs PDF, voz más larga, gráfica sin plantilla", () => {
    const { results, counts } = scriptValidation(fresh());
    const open = results.filter((r) => r.severity !== "ok");
    expect(open.map((r) => r.id).sort()).toEqual(["fact-contingencias", "osd-template", "vo-estimate"]);
    expect(results.find((r) => r.id === "fact-contingencias")!.meta).toBe("SC04-23 · CONTINGENCIAS");
    expect(results.find((r) => r.id === "vo-estimate")!.meta).toBe("SC02-12 · +0,4 S");
    expect(results.find((r) => r.id === "total-duration")!.meta).toBe("08:42");
    expect(counts).toEqual({ ok: 61, warn: 2, error: 1 });
  });

  it("estados de first frames y clips", () => {
    const p = fresh();
    expect(slotCounts(p, "frame")).toEqual({ all: 64, review: 2, stale: 3, error: 1, ok: 56, running: 2 });
    const clips = slotCounts(p, "clip");
    expect(clips.running).toBe(17);
    expect(clips.error).toBe(2);
    expect(clips.stale).toBe(3);
  });

  it("voz: 2 desfasadas y 1 que no coincide con el guion (como el header de G4)", () => {
    expect(voiceCounts(fresh())).toEqual({ ok: 61, warn: 2, deny: 1 });
  });

  it("alertas del Resumen ordenadas por severidad", () => {
    const a = summaryAlerts(fresh());
    expect(a[0].kind).toBe("deny");
    expect(a.some((x) => x.id === "vo-12")).toBe(true);
    expect(a.some((x) => x.id === "comments-g1")).toBe(true);
    expect(a.findIndex((x) => x.kind === "info")).toBeGreaterThan(a.findIndex((x) => x.kind === "warn"));
  });
});

describe("máquina de puertas", () => {
  it("G7 está bloqueada hasta que G1–G6 estén aprobadas", () => {
    const p = fresh();
    const c = checkApprove(p, "G7");
    expect(c.allowed).toBe(false);
    expect(c.reason).toBe("Faltan 4 puertas");
    expect(() => approveGate(p, "G7", { by: "Nico", at })).toThrow(GateError);
  });

  it("aprobar con alertas abiertas exige justificación y la guarda en el historial", () => {
    const p = reopenGate(fresh(), "G1", { by: "Nico", at });
    expect(gateOf(p, "G1").status).toBe("en_revision");
    expect(() => approveGate(p, "G1", { by: "Nico", at, issues: { warn: 2, error: 1 } })).toThrowError(/justificación/);
    expect(() => approveGate(p, "G1", { by: "Nico", at, issues: { warn: 2, error: 1 }, justification: "   " })).toThrow(GateError);
    const ok = approveGate(p, "G1", { by: "Nico", at, issues: { warn: 2, error: 1 }, justification: "Lo corrige el cliente" });
    const g = gateOf(ok, "G1");
    expect(g.status).toBe("aprobada");
    expect(g.justification).toBe("Lo corrige el cliente");
    expect(g.history.at(-1)!.action).toBe("aprobar_con_alertas");
    // sin alertas no hace falta
    const clean = approveGate(p, "G1", { by: "Nico", at, issues: { warn: 0, error: 0 } });
    expect(gateOf(clean, "G1").history.at(-1)!.action).toBe("aprobar");
  });

  it("no se salta una puerta obligatoria anterior", () => {
    const p = fresh();
    expect(checkApprove(p, "G6").allowed).toBe(false); // G5 está pendiente
    expect(() => approveGate(p, "G6", { by: "Nico", at })).toThrow(GateError);
    expect(checkApprove(p, "G5").allowed).toBe(true); // G3/G4 no son obligatorias
  });

  it("al aprobar G3–G6, G7 se habilita; rechazar una la vuelve a bloquear", () => {
    let p = fresh();
    for (const c of ["G3", "G4", "G5", "G6"] as const) p = approveGate(p, c, { by: "Nico", at });
    expect(gateOf(p, "G7").status).toBe("en_revision");
    expect(missingGates(p)).toEqual([]);
    expect(checkApprove(p, "G7").allowed).toBe(true);
    const rejected = rejectGate(p, "G5", { by: "Martín P.", at, comment: "Falta ajustar el corte de T04" });
    expect(gateOf(rejected, "G5").status).toBe("rechazada");
    expect(gateOf(rejected, "G5").comment).toBe("Falta ajustar el corte de T04");
    expect(gateOf(rejected, "G7").status).toBe("bloqueada");
  });

  it("rechazar pide comentario", () => {
    expect(() => rejectGate(fresh(), "G3", { by: "Nico", at, comment: "  " })).toThrowError(/comentario/);
  });

  it("estado del proyecto = primera puerta sin aprobar", () => {
    expect(deriveProjectStatus(fresh())).toBe("G3");
    let p = fresh();
    for (const c of ["G3", "G4", "G5", "G6", "G7"] as const) p = approveGate(p, c, { by: "Nico", at });
    expect(deriveProjectStatus(p)).toBe("delivered");
  });

  it("no muta el proyecto original", () => {
    const p = fresh();
    const before = JSON.stringify(p.gates);
    approveGate(p, "G5", { by: "Nico", at });
    expect(JSON.stringify(p.gates)).toBe(before);
  });
});
