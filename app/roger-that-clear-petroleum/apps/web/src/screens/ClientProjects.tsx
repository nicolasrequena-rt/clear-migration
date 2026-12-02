"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { activeGates, approvedCount, totalSeconds } from "@rt/core";
import { GATE_META, formatMinSec } from "@rt/schema";
import { Button, EmptyState, Modal, Status, btnClass, useToast } from "@rt/ui";
import { Header } from "@/components/AppShell";
import { NewProjectModal } from "@/components/Modals";
import { fmtCredits } from "@/lib/format";
import { useStudio } from "@/store/studio";

/** Proyectos de un cliente: estado, costo y próxima acción. Acá se crea un proyecto nuevo. */
export function ClientProjects({ clientId }: { clientId: string }) {
  const hydrated = useStudio((s) => s.hydrated);
  const client = useStudio((s) => s.clients.find((c) => c.id === clientId));
  const workspaces = useStudio((s) => s.workspaces);
  const select = useStudio((s) => s.selectClient);
  const open = useStudio((s) => s.openProject);
  const del = useStudio((s) => s.deleteProject);
  const router = useRouter();
  const toast = useToast();
  const [creating, setCreating] = useState(false);
  const [confirm, setConfirm] = useState<string | null>(null);

  useEffect(() => {
    if (client) select(client.id);
  }, [client, select]);

  if (!client) {
    return (
      <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", flexDirection: "column" }}>
        <Header title="Proyectos" />
        <main style={{ padding: 28, maxWidth: 700, margin: "0 auto" }}>
          {hydrated ? <EmptyState icon="list" text="No encontramos ese cliente" note="// Puede que se haya creado en otro navegador" action={<Link className={btnClass("p")} href="/">Elegir cliente</Link>} /> : <p className="note">// Cargando…</p>}
        </main>
      </div>
    );
  }

  const projects = Object.values(workspaces).filter((w) => w.project.clientId === client.id);
  const target = confirm ? workspaces[confirm]?.project : null;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "var(--bg)" }}>
      <Header title="Proyectos" />
      <main style={{ padding: "28px", maxWidth: 1100, width: "100%", margin: "0 auto", display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: 16 }}>
          <div style={{ flex: "1 1 320px" }}>
            <div className="eyebrow" style={{ color: "var(--client-text)" }}>
              <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>
                Clientes
              </Link>{" "}
              · {client.name}
            </div>
            <h1 className="t-screen" style={{ marginTop: 6 }}>
              Proyectos
            </h1>
          </div>
          <Link className={btnClass("g")} href={`/c/${client.id}/settings`}>
            Ajustes del cliente
          </Link>
          <Button variant="p" onClick={() => setCreating(true)}>
            Nuevo proyecto
          </Button>
        </div>

        {projects.length === 0 ? (
          <section className="panel" aria-label="Sin proyectos">
            <EmptyState icon="list" text={`Todavía no hay proyectos de ${client.name}`} note="// Subí el PDF o PPT del cliente y el asistente arma el guion" action={<Button variant="p" onClick={() => setCreating(true)}>Crear el primer proyecto</Button>} />
          </section>
        ) : (
          <section className="panel" style={{ overflow: "hidden" }} aria-label="Lista de proyectos">
            <div style={{ overflowX: "auto" }}>
              <table className="tbl" style={{ minWidth: 760 }}>
                <thead>
                  <tr>
                    <th scope="col">Proyecto</th>
                    <th scope="col" style={{ textAlign: "right" }}>
                      Tomas
                    </th>
                    <th scope="col">Puertas</th>
                    <th scope="col" style={{ textAlign: "right" }}>
                      Créditos
                    </th>
                    <th scope="col">
                      <span className="sr-only">Acciones</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map(({ project: p }) => {
                    const next = activeGates(p)[0] ?? (p.gates.find((g) => g.status !== "aprobada")?.code ?? null);
                    const builtin = p.slug === "cp-plan-evacuacion" || p.slug === "cp-iso45001";
                    return (
                      <tr key={p.slug} className="row">
                        <td>
                          <Link href={`/p/${p.slug}`} onClick={() => open(p.slug)} style={{ fontWeight: 600, color: "var(--ink)", textDecoration: "none" }}>
                            {p.title}
                          </Link>
                          <p className="mono" style={{ fontSize: 11, color: "var(--muted)", marginTop: 3 }}>
                            {p.code} · {formatMinSec(totalSeconds(p.takes))}
                            {p.slug === "cp-iso45001" ? " · DEMO DEL DISEÑO" : p.slug === "cp-plan-evacuacion" ? " · PROYECTO REAL DE EJEMPLO" : ""}
                          </p>
                        </td>
                        <td className="mono" style={{ textAlign: "right", fontSize: 12 }}>
                          {p.takes.length}
                        </td>
                        <td>
                          <Status kind={next ? "rev" : "ok"} label={next ? `${next} · ${GATE_META[next].name}` : "Entregado"} />
                          <p className="mono" style={{ fontSize: 10, color: "var(--muted)", marginTop: 3 }}>
                            {approvedCount(p)} / 7 APROBADAS
                          </p>
                        </td>
                        <td className="mono" style={{ textAlign: "right", fontSize: 12 }}>
                          {fmtCredits(p.spentCredits)} <span style={{ color: "var(--muted)" }}>/ {fmtCredits(p.budgetCredits)}</span>
                        </td>
                        <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                          <Link className={btnClass("g", "s")} href={next ? `/p/${p.slug}/${GATE_META[next].segment}` : `/p/${p.slug}`} onClick={() => open(p.slug)}>
                            {next ? `Revisar ${next}` : "Abrir"}
                          </Link>{" "}
                          {!builtin ? (
                            <Button variant="t" size="s" aria-label={`Eliminar ${p.title}`} onClick={() => setConfirm(p.slug)}>
                              Eliminar
                            </Button>
                          ) : null}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Link className={btnClass("g", "s")} href="/">
            ← Cambiar de cliente
          </Link>
          {client.id === "clear-petroleum" ? (
            <Link className={btnClass("g", "s")} href="/gfx">
              Galería de gráficas · Plan de evacuación
            </Link>
          ) : null}
        </div>
      </main>

      <NewProjectModal open={creating} onClose={() => setCreating(false)} clientId={client.id} />
      <Modal
        open={!!target}
        onClose={() => setConfirm(null)}
        corners
        eyebrow={<span style={{ color: "var(--mag)" }}>Eliminar proyecto</span>}
        title={`¿Eliminar «${target?.title}»?`}
        footer={
          <>
            <Button variant="g" onClick={() => setConfirm(null)}>
              Cancelar
            </Button>
            <Button
              variant="d"
              onClick={() => {
                if (confirm) del(confirm);
                setConfirm(null);
                toast.push("warn", "Proyecto eliminado de este navegador");
                router.refresh();
              }}
            >
              Eliminar
            </Button>
          </>
        }
      >
        <p style={{ color: "var(--muted)", marginTop: 8 }}>Se borran las tomas, los prompts y los comentarios guardados en este navegador. No se puede deshacer.</p>
      </Modal>
    </div>
  );
}
