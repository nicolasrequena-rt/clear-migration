"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { approvedCount, remainingCredits } from "@rt/core";
import { GATE_CODES, GATE_META, type GateCode, type GateStatus } from "@rt/schema";
import { Icon, STATUS, type StatusKind } from "@rt/ui";
import { fmtCredits } from "@/lib/format";
import { ChatPanel } from "@/components/ChatPanel";
import { useActiveClient, useStudio } from "@/store/studio";

export const GATE_STATUS_KIND: Record<GateStatus, StatusKind> = {
  aprobada: "ok",
  en_revision: "rev",
  pendiente: "idle",
  rechazada: "deny",
  bloqueada: "locked",
};

export type ShellActive = "RES" | GateCode;

interface Props {
  slug: string;
  active: ShellActive;
  children: ReactNode;
}

/** Marco compartido de las pantallas de escritorio: header de 56 px, sidebar de 248 px y área de trabajo. */
export function AppShell({ slug, active, children }: Props) {
  const project = useStudio((s) => s.ws.project);
  const base = `/p/${slug}`;

  return (
    <div style={{ background: "var(--bg)", color: "var(--ink)", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header title={project.title} remaining={remainingCredits(project)} total={project.budgetCredits} />
      <div style={{ display: "flex", flexWrap: "wrap", flex: "1 1 auto", alignItems: "stretch" }}>
        <nav aria-label="Etapas del proyecto" style={{ flex: "1 1 248px", maxWidth: "100%", borderRight: "1px solid var(--line)", padding: "16px 12px", display: "flex", flexDirection: "column", gap: 2, background: "var(--bg)" }}>
          <Link className="nav-a" href={base} aria-current={active === "RES" ? "page" : undefined}>
            <span className="mono" style={{ fontSize: 11, color: "var(--muted)", width: 20 }}>
              00
            </span>
            <span style={{ fontWeight: 600, fontSize: 13 }}>Resumen</span>
          </Link>
          <div className="eyebrow" style={{ padding: "18px 10px 8px" }}>
            Puertas
          </div>
          {GATE_CODES.map((code) => {
            const gate = project.gates.find((g) => g.code === code)!;
            const kind = GATE_STATUS_KIND[gate.status];
            const def = STATUS[kind];
            const locked = gate.status === "bloqueada";
            return (
              <Link key={code} className="nav-a" href={`${base}/${GATE_META[code].segment}`} aria-current={active === code ? "step" : undefined} style={locked ? { opacity: 0.7 } : undefined}>
                <span className="mono" style={{ fontSize: 11, color: "var(--muted)", width: 20 }}>
                  {GATE_META[code].n}
                </span>
                <span style={{ flex: "1 1 auto", minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }}>
                  <span style={{ fontWeight: 600, fontSize: 13 }}>
                    {code} · {GATE_META[code].name}
                  </span>
                  <span className="st" style={{ fontSize: 10, color: def.color }}>
                    <span aria-hidden="true">{def.mark}</span> {def.label}
                  </span>
                </span>
                {locked ? <Icon name="lock" size={14} style={{ color: "var(--muted)" }} /> : null}
              </Link>
            );
          })}
          <div className="eyebrow" style={{ padding: "18px 10px 8px" }}>
            Herramientas
          </div>
          <Link href={`/c/${project.clientId}/settings`} className="nav-a" style={{ fontSize: 13, fontWeight: 500 }} title="Marca, personajes, locaciones, voz y música del cliente">
            Ajustes del cliente
          </Link>
          {["Biblioteca", "Costos"].map((l) => (
            <span key={l} className="nav-a" aria-disabled="true" title="Próximamente" style={{ fontSize: 13, fontWeight: 500, color: "var(--muted)", cursor: "not-allowed" }}>
              {l}
            </span>
          ))}
          <span style={{ flex: "1 1 auto", minHeight: 24 }} />
          <p className="mono" style={{ fontSize: 11, color: "var(--muted)", padding: 10 }}>
            // {approvedCount(project)} de 7 puertas aprobadas
          </p>
        </nav>
        <main style={{ flex: "999 1 560px", minWidth: 0, display: "flex", flexDirection: "column" }}>{children}</main>
        {active !== "RES" ? <ChatPanel gate={active} /> : null}
      </div>
    </div>
  );
}

/** Cabecera de la app: logo → inicio (clientes), proyecto → lista de proyectos del cliente, chip del cliente y ajustes. */
export function Header({ title, remaining, total }: { title: string; remaining?: number; total?: number }) {
  const client = useActiveClient();
  return (
    <header
      style={{
        height: 56,
        flex: "0 0 56px",
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "0 16px",
        borderBottom: "1px solid var(--line)",
        background: "rgba(11,11,13,.72)",
        backdropFilter: "blur(12px)",
        overflowX: "auto",
        position: "sticky",
        top: 0,
        zIndex: 20,
      }}
    >
      <Link href="/" aria-label="Roger Studio: inicio, elegir cliente" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "var(--ink)" }}>
        {/* Los SVG oficiales de Roger That todavía no llegaron: espacio punteado (decisión del diseño). */}
        <span role="img" aria-label="Logo Roger That (falta el SVG oficial)" className="mono" style={{ width: 44, height: 32, border: "1px dashed var(--faint)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: "var(--muted)", letterSpacing: ".1em" }}>
          LOGO
        </span>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 16, letterSpacing: "-.01em", whiteSpace: "nowrap" }}>Roger Studio</span>
      </Link>
      <span aria-hidden="true" style={{ width: 1, height: 24, background: "var(--line)", flex: "0 0 1px" }} />
      <Link href={`/c/${client.id}`} className="btn btn-g btn-s" style={{ fontWeight: 500 }} title="Proyectos del cliente">
        {title}
        <Icon name="chevron-down" size={14} />
      </Link>
      <Link href="/" title="Cambiar de cliente" aria-label={`Cliente: ${client.name}. Cambiar de cliente`} style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "3px 12px 3px 3px", border: "1px solid var(--line)", borderRadius: 999, whiteSpace: "nowrap", color: "var(--ink)", textDecoration: "none" }}>
        <span className="mono" style={{ width: 26, height: 26, borderRadius: 999, background: "var(--client-deep)", border: "1px solid var(--client-line)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 500, color: "#F4F2F5" }}>
          {client.short}
        </span>
        <span style={{ fontSize: 13, fontWeight: 500 }}>{client.name}</span>
      </Link>
      <span style={{ flex: "1 1 auto" }} />
      {remaining !== undefined && total !== undefined ? (
        <span className="mono" style={{ fontSize: 11, letterSpacing: ".1em", color: "var(--muted)", whiteSpace: "nowrap" }}>
          CRÉDITOS <span style={{ color: "var(--ink)", fontWeight: 500 }}>{fmtCredits(remaining)}</span> / {fmtCredits(total)}
        </span>
      ) : null}
      <Link href="/settings" className="ib" aria-label="Ajustes: skills y prompts por paso" title="Ajustes">
        <Icon name="settings" />
      </Link>
      <button className="ib" aria-label="Notificaciones" type="button">
        <Icon name="bell" />
      </button>
      <span role="img" aria-label="Tu cuenta: Nico" style={{ width: 32, height: 32, borderRadius: 11, background: "var(--panel-3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, flex: "0 0 32px" }}>
        NI
      </span>
    </header>
  );
}

/** Cabecera de pantalla de puerta: eyebrow, título, botones de decisión y línea de estado mono. */
export function ScreenHeader({ children }: { children: ReactNode }) {
  return <div style={{ padding: "20px 28px 16px", borderBottom: "1px solid var(--line)", display: "flex", flexDirection: "column", gap: 14 }}>{children}</div>;
}
