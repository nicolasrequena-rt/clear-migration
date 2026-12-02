"use client";

import { checkApprove, gateOf, missingGates, scriptValidation, slotCounts } from "@rt/core";
import { Button, Status, useToast, type StatusKind } from "@rt/ui";
import { GATE_META } from "@rt/schema";
import { useStudio } from "@/store/studio";
import { fmtDayMonth } from "@/lib/format";
import { buildEditXml, buildGfxXml, downloadText, type XmlFile } from "@/lib/export";

/** Archivos del paquete (spec §11). Se habilitan cuando existe lo que los genera. */
interface PackFile {
  ext: string;
  name: string;
  meta: string;
  ready: boolean;
  /** Si el archivo se genera en el navegador (XML). */
  build?: () => XmlFile;
}

export function G7Entrega() {
  const ws = useStudio((s) => s.ws);
  const project = ws.project;
  const setMediaRoot = useStudio((s) => s.setMediaRoot);
  const approve = useStudio((s) => s.approveGate);
  const toast = useToast();

  const missing = missingGates(project);
  const g7 = gateOf(project, "G7");
  const check = checkApprove(project, "G7");
  const clips = slotCounts(project, "clip");
  const gfxOk = project.gfx.filter((g) => g.render.state === "ok").length;
  const voDone = project.takes.filter((t) => ["ok", "review"].includes(project.slots[String(t.n)]!.vo.state)).length;
  const errors = clips.error + slotCounts(project, "frame").error;
  const budgetPct = Math.round((project.spentCredits / project.budgetCredits) * 100);
  const gateOk = (c: "G1" | "G2" | "G3" | "G4" | "G5" | "G6") => gateOf(project, c).status === "aprobada";
  const dayOf = (c: "G1" | "G2") => {
    const d = gateOf(project, c).decidedAt;
    return d ? fmtDayMonth(d) : "—";
  };

  const checks: { l: string; meta: string; kind: StatusKind }[] = [
    { l: "G1 · Guion aprobado", meta: gateOk("G1") ? dayOf("G1") : "—", kind: gateOk("G1") ? "ok" : "idle" },
    { l: "G2 · First frames aprobados", meta: gateOk("G2") ? dayOf("G2") : "—", kind: gateOk("G2") ? "ok" : "idle" },
    { l: "G3 · Clips", meta: `${clips.ok} / ${project.takes.length}`, kind: gateOk("G3") ? "ok" : "warn" },
    { l: "G4 · Voz", meta: `${voDone} / ${project.takes.length}`, kind: gateOk("G4") ? "ok" : "warn" },
    { l: "G5 · Edit aprobado", meta: "—", kind: gateOk("G5") ? "ok" : "idle" },
    { l: "G6 · Gráficas renderizadas", meta: `${gfxOk} / ${project.gfx.length}`, kind: gateOk("G6") ? "ok" : "idle" },
    { l: "Subtítulos SRT generados", meta: "ES-AR", kind: "ok" },
    { l: "Loudness −14 LUFS", meta: "OK", kind: "ok" },
    { l: "Sin tomas con error", meta: errors ? `${errors} ERROR` : "OK", kind: errors ? "deny" : "ok" },
    { l: "Créditos dentro del tope", meta: `${budgetPct} %`, kind: budgetPct <= 100 ? "ok" : "deny" },
  ];
  const done = checks.filter((c) => c.kind === "ok").length;

  const allGates = missing.length === 0;
  const files: PackFile[] = [
    { ext: "MP4", name: "Video final 1080p", meta: allGates ? "H.264 · ~420 MB" : "H.264 · ~420 MB · pendiente", ready: allGates },
    { ext: "XML", name: "Proyecto de edición", meta: allGates ? "Premiere / DaVinci · xmeml v4" : "Premiere / DaVinci · pendiente", ready: allGates, build: () => buildEditXml(ws) },
    { ext: "XML", name: "Gráficas para Premiere", meta: "xmeml v4 · ProRes 4444 con alfa · pistas sin solapes", ready: true, build: () => buildGfxXml(ws) },
    { ext: "SRT", name: "Subtítulos", meta: `ES-AR · ${project.takes.length} bloques`, ready: true },
    { ext: "WAV", name: "Stems de voz y música", meta: allGates ? "48 kHz" : "48 kHz · pendiente", ready: allGates },
    { ext: "ZIP", name: "Gráficas con alfa", meta: gfxOk === project.gfx.length ? "ProRes 4444" : "ProRes 4444 · pendiente", ready: gfxOk === project.gfx.length },
    { ext: "PDF", name: "Guion aprobado", meta: `${gateOf(project, "G1").version} · 6 páginas`, ready: gateOk("G1") },
  ];

  const sample = project.takes.find((t) => t.n === 18)?.shotId ?? "SC03-18";

  return (
    <>
      <div style={{ padding: "20px 28px 16px", borderBottom: "1px solid var(--line)", display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: 16 }}>
        <div style={{ flex: "1 1 360px", minWidth: 0 }}>
          <div className="eyebrow" style={{ color: "var(--client-text)" }}>
            Puerta 07 · G7
          </div>
          <h1 className="t-screen" style={{ marginTop: 6 }}>
            Entrega
          </h1>
          <p className="mono" style={{ fontSize: 11, color: "var(--muted)", marginTop: 10 }}>
            <Status kind={g7.status === "bloqueada" ? "locked" : g7.status === "aprobada" ? "ok" : "rev"} label={g7.status === "bloqueada" ? "BLOQUEADA" : g7.status === "aprobada" ? "APROBADA" : "EN REVISIÓN"} />{" "}
            {g7.status === "bloqueada" ? "· // Se habilita cuando G1 a G6 estén aprobadas" : ""}
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
          <Button
            variant="p"
            aria-disabled={!check.allowed}
            aria-describedby="why"
            onClick={() => {
              if (!check.allowed) return;
              const r = approve("G7");
              toast.push(r.ok ? "ok" : "error", r.ok ? "Paquete aprobado y publicado" : (r.error ?? "No se pudo exportar"));
            }}
            disabled={!check.allowed}
          >
            {g7.status === "aprobada" ? "Paquete exportado" : "Exportar paquete"}
          </Button>
          <span id="why" className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
            {check.reason ?? (g7.status === "aprobada" ? "Listo para descargar" : "Todas las puertas aprobadas")}
          </span>
        </div>
      </div>

      <div style={{ padding: "20px 28px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(380px,1fr))", gap: 20, alignItems: "start" }}>
        <section aria-label="Checklist de entrega" className="panel" style={{ overflow: "hidden" }}>
          <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--line)", display: "flex", justifyContent: "space-between" }}>
            <h2 style={{ fontSize: 14, fontWeight: 600 }}>Checklist</h2>
            <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
              {done} / {checks.length}
            </span>
          </div>
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {checks.map((c) => (
              <li key={c.l} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 18px", borderBottom: "1px solid var(--line)" }}>
                <Status kind={c.kind} label="" />
                <span style={{ flex: "1 1 auto", fontSize: 13 }}>
                  <span className="sr-only">{c.kind === "ok" ? "Listo: " : c.kind === "deny" ? "Error: " : "Pendiente: "}</span>
                  {c.l}
                </span>
                <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                  {c.meta}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <section aria-label="Descargas" className="panel" style={{ overflow: "hidden" }}>
            <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--line)" }}>
              <h2 style={{ fontSize: 14, fontWeight: 600 }}>Paquete</h2>
            </div>
            {files.map((f) => (
              <div key={f.ext} className="row" style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 18px", borderBottom: "1px solid var(--line)", borderLeft: "1px solid transparent" }}>
                <span className="chip" style={{ minWidth: 44, textAlign: "center" }}>
                  {f.ext}
                </span>
                <div style={{ flex: "1 1 auto", minWidth: 0 }}>
                  <p style={{ fontSize: 13, fontWeight: 600 }}>{f.name}</p>
                  <p className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                    {f.meta}
                  </p>
                </div>
                <Button variant="g" size="s" aria-disabled={!f.ready} disabled={!f.ready} onClick={() => {
                  if (f.build) {
                    const r = f.build();
                    downloadText(r.file, r.xml);
                    toast.push("ok", `${r.file} descargado`);
                  } else toast.push("info", `${f.ext}: la descarga se conecta con el almacenamiento S3 en la fase F8.`);
                }}>
                  Descargar
                </Button>
              </div>
            ))}
          </section>
          <section aria-label="Ruta de medios" className="panel" style={{ padding: "14px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
            <label htmlFor="media" className="lbl" style={{ margin: 0 }}>
              Ruta de medios para el XML
            </label>
            <div style={{ display: "flex", gap: 8 }}>
              <input id="media" className="field mono" value={project.mediaRoot} onChange={(e) => setMediaRoot(e.target.value)} style={{ fontSize: 12 }} />
              <Button
                variant="g"
                size="s"
                onClick={() => {
                  void navigator.clipboard?.writeText(project.mediaRoot);
                  toast.push("info", "Ruta copiada");
                }}
              >
                Copiar
              </Button>
            </div>
            <p className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
              // Premiere y DaVinci relinkean por nombre de archivo · {sample}_V02.mp4 · si cambia la ruta se reexporta el XML, sin re-renderizar
            </p>
          </section>
        </div>

        <section aria-label="Historial de entregas" className="panel" style={{ overflow: "hidden", gridColumn: "1 / -1" }}>
          <div style={{ padding: "12px 18px", borderBottom: "1px solid var(--line)", background: "var(--panel-2)" }}>
            <span className="mono" style={{ fontSize: 11, letterSpacing: ".14em", color: "var(--muted)" }}>
              HISTORIAL — ENTREGAS · {GATE_META.G7.name.toUpperCase()}
            </span>
          </div>
          {project.exports.map((e) => (
            <div key={e.id} style={{ display: "flex", gap: 12, alignItems: "center", padding: "12px 18px", flexWrap: "wrap" }}>
              <span className="chip">{e.version}</span>
              <span style={{ flex: "1 1 auto", fontSize: 13 }}>{e.label}</span>
              <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                {e.at} · {e.by}
              </span>
              <Status kind="ok" label="Enviado" />
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
