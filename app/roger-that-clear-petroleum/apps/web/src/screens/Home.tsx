"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon, btnClass, deriveClientTheme } from "@rt/ui";
import { Header } from "@/components/AppShell";
import { NewClientModal } from "@/components/Modals";
import { useStudio } from "@/store/studio";

/** Pantalla de inicio: elegís con qué cliente vas a trabajar. Toda la app toma el color del cliente elegido. */
export function Home() {
  const clients = useStudio((s) => s.clients);
  const workspaces = useStudio((s) => s.workspaces);
  const select = useStudio((s) => s.selectClient);
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const go = (id: string) => {
    select(id);
    router.push(`/c/${id}`);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "var(--bg)" }}>
      <Header title="Todos los clientes" />
      <main style={{ padding: "48px 28px", maxWidth: 1100, width: "100%", margin: "0 auto", display: "flex", flexDirection: "column", gap: 28 }}>
        <div>
          <div className="eyebrow" style={{ color: "var(--client-text)" }}>
            Roger Studio
          </div>
          <h1 className="t-screen" style={{ marginTop: 8, fontSize: 34 }}>
            ¿Con qué cliente vas a trabajar?
          </h1>
          <p className="note" style={{ marginTop: 12 }}>
            // Cada cliente tiene su marca, sus proyectos y su color en toda la app
          </p>
        </div>

        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 16 }} aria-label="Clientes">
          {clients.map((c) => {
            const theme = deriveClientTheme(c.accent, { deep: c.deep });
            const projects = Object.values(workspaces).filter((w) => w.project.clientId === c.id);
            const takes = projects.reduce((a, w) => a + w.project.takes.length, 0);
            return (
              <li key={c.id}>
                <button
                  type="button"
                  className="panel row"
                  onClick={() => go(c.id)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    cursor: "pointer",
                    padding: 20,
                    color: "var(--ink)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                    position: "relative",
                    overflow: "hidden",
                    // El hover y el foco de cada tarjeta usan el color de ese cliente.
                    ["--client-line" as string]: theme.line,
                    ["--client-glow" as string]: theme.glow,
                  }}
                >
                  <span aria-hidden="true" style={{ position: "absolute", right: -60, top: -80, width: 200, height: 160, borderRadius: "50%", background: `radial-gradient(closest-side,${theme.glow},transparent)`, opacity: 0.35 }} />
                  <span style={{ display: "flex", alignItems: "center", gap: 14, position: "relative" }}>
                    <span className="mono" style={{ width: 52, height: 52, borderRadius: 999, background: theme.deep, border: `2px solid ${theme.line}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 500, color: "#F4F2F5", flex: "0 0 52px" }}>
                      {c.short}
                    </span>
                    <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 20, letterSpacing: "-.01em" }}>{c.name}</span>
                  </span>
                  <span className="mono" style={{ fontSize: 11, color: "var(--muted)", position: "relative", display: "flex", gap: 16, flexWrap: "wrap" }}>
                    <span>
                      {projects.length} {projects.length === 1 ? "PROYECTO" : "PROYECTOS"}
                    </span>
                    <span>{takes} TOMAS</span>
                    <span style={{ color: theme.text }}>{c.accent}</span>
                  </span>
                </button>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              onClick={() => setOpen(true)}
              style={{ width: "100%", height: "100%", minHeight: 124, cursor: "pointer", padding: 20, color: "var(--muted)", background: "transparent", border: "1px dashed var(--faint)", borderRadius: 16, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, fontSize: 14, fontWeight: 600 }}
            >
              <Icon name="plus" size={22} />
              Nuevo cliente
            </button>
          </li>
        </ul>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Link className={btnClass("g", "s")} href="/settings">
            Ajustes · skills y prompts por paso
          </Link>
          <Link className={btnClass("g", "s")} href="/gfx">
            Galería de gráficas · Plan de evacuación
          </Link>
          <Link className={btnClass("g", "s")} href="/m">
            Ver versión móvil
          </Link>
        </div>
      </main>
      <NewClientModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
