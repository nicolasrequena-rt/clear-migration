"use client";

import Link from "next/link";
import { useState } from "react";
import { PROMPT_ENTRIES, promptBody, type PromptEntry } from "@rt/prompts";
import { GATE_META } from "@rt/schema";
import { Button, Chip, Status, btnClass, useToast } from "@rt/ui";
import { Header } from "@/components/AppShell";
import { DEFAULT_MODEL, useSettings } from "@/store/settings";
import { useStudio } from "@/store/studio";

const groups = (): { label: string; entries: PromptEntry[] }[] => {
  const base = PROMPT_ENTRIES.filter((e) => e.id === "asistente-base");
  const rest = PROMPT_ENTRIES.filter((e) => e.id !== "asistente-base");
  const byGate = new Map<string, PromptEntry[]>();
  for (const e of rest) byGate.set(e.gate, [...(byGate.get(e.gate) ?? []), e]);
  return [{ label: "Asistente", entries: base }, ...[...byGate.entries()].map(([g, entries]) => ({ label: `${g} · ${GATE_META[g as keyof typeof GATE_META].name}`, entries }))];
};

/**
 * Ajustes: skills y system prompts de cada paso. Lo que editás se guarda como *override* en este navegador y viaja como system
 * prompt al asistente de esa puerta; el original (los 7 skills de Roger That × Clear Petroleum) nunca se pisa y se puede restaurar.
 */
export function Settings() {
  const overrides = useSettings((s) => s.overrides);
  const model = useSettings((s) => s.model);
  const setOverride = useSettings((s) => s.setOverride);
  const resetOverride = useSettings((s) => s.resetOverride);
  const resetAll = useSettings((s) => s.resetAll);
  const setModel = useSettings((s) => s.setModel);
  const activeSlug = useStudio((s) => s.activeSlug);
  const toast = useToast();
  const [sel, setSel] = useState(PROMPT_ENTRIES[1]!.id);
  const entry = PROMPT_ENTRIES.find((e) => e.id === sel)!;
  const body = promptBody(sel, overrides);
  const modified = overrides[sel] !== undefined && overrides[sel] !== entry.defaultBody;
  const changedCount = Object.entries(overrides).filter(([id, v]) => v !== PROMPT_ENTRIES.find((e) => e.id === id)?.defaultBody).length;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "var(--bg)" }}>
      <Header title="Ajustes" />
      <div style={{ display: "flex", flexWrap: "wrap", flex: "1 1 auto", alignItems: "stretch" }}>
        <nav aria-label="Prompts por paso" style={{ flex: "1 1 300px", maxWidth: 360, borderRight: "1px solid var(--line)", padding: "16px 12px", overflowY: "auto", maxHeight: "calc(100vh - 56px)" }}>
          <div className="eyebrow" style={{ padding: "4px 10px 8px" }}>
            Skills y system prompts
          </div>
          {groups().map((g) => (
            <div key={g.label}>
              <div className="eyebrow" style={{ padding: "14px 10px 6px", color: "var(--faint)" }}>
                {g.label}
              </div>
              {g.entries.map((e) => {
                const isMod = overrides[e.id] !== undefined && overrides[e.id] !== e.defaultBody;
                return (
                  <button key={e.id} type="button" className="nav-a" aria-current={e.id === sel ? "page" : undefined} onClick={() => setSel(e.id)} style={{ width: "100%", background: "transparent", color: "var(--ink)", cursor: "pointer", textAlign: "left" }}>
                    <span style={{ flex: "1 1 auto", minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }}>
                      <span style={{ fontSize: 13, fontWeight: 600 }}>{e.title}</span>
                      <span className="mono" style={{ fontSize: 10, color: "var(--muted)" }}>
                        {e.step.toUpperCase()}
                      </span>
                    </span>
                    {isMod ? <Status kind="warn" label="" mark="◐" /> : null}
                  </button>
                );
              })}
            </div>
          ))}
          <div className="eyebrow" style={{ padding: "18px 10px 6px", color: "var(--faint)" }}>
            Asistente de chat
          </div>
          <div style={{ padding: "0 10px", display: "flex", flexDirection: "column", gap: 10 }}>
            <label>
              <span className="lbl">Modelo</span>
              <input className="field mono" value={model} onChange={(e) => setModel(e.target.value)} onBlur={(e) => setModel(e.target.value)} style={{ fontSize: 12 }} aria-describedby="model-help" />
            </label>
            <p id="model-help" className="note" style={{ fontSize: 11 }}>
              // Por defecto {DEFAULT_MODEL}. La clave va en <span style={{ color: "var(--ink)" }}>ANTHROPIC_API_KEY</span> (apps/web/.env.local), solo en el servidor.
            </p>
          </div>
        </nav>

        <main style={{ flex: "999 1 560px", minWidth: 0, padding: "20px 28px", display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: 16 }}>
            <div style={{ flex: "1 1 320px", minWidth: 0 }}>
              <div className="eyebrow" style={{ color: "var(--client-text)" }}>
                {entry.step} · {entry.gate}
              </div>
              <h1 className="t-screen" style={{ marginTop: 6, fontSize: 26 }}>
                {entry.title}
              </h1>
              <p style={{ color: "var(--muted)", fontSize: 13, marginTop: 8, maxWidth: 760 }}>{entry.description}</p>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <Button variant="g" disabled={!modified} onClick={() => (resetOverride(sel), toast.push("info", "Restauré el original"))}>
                Restaurar el original
              </Button>
            </div>
          </div>

          <div className="mono" style={{ display: "flex", gap: 18, flexWrap: "wrap", fontSize: 11, color: "var(--muted)" }}>
            {modified ? <Status kind="warn" label="Editado por vos" /> : <Status kind="ok" label="Original" />}
            <span>{body.length.toLocaleString("es-AR")} CARACTERES</span>
            <span>≈ {Math.round(body.length / 4).toLocaleString("es-AR")} TOKENS</span>
            <span>
              SE USA EN <Chip>{entry.gate}</Chip>
            </span>
          </div>

          <textarea
            className="field mono"
            aria-label={`Texto de «${entry.title}»`}
            value={body}
            onChange={(e) => setOverride(sel, e.target.value)}
            spellCheck={false}
            style={{ flex: "1 1 auto", minHeight: "55vh", fontSize: 12.5, lineHeight: 1.6, resize: "vertical", tabSize: 2 }}
          />

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            <p className="note" style={{ flex: "1 1 320px", fontSize: 11 }}>
              // Los cambios se guardan solos y se aplican la próxima vez que le hables al asistente de {entry.gate}. Se guardan en este navegador (el original queda intacto).
            </p>
            <Link className={btnClass("g", "s")} href={`/p/${activeSlug}/${GATE_META[entry.gate].segment}`}>
              Probar en {entry.gate}
            </Link>
            <Button
              variant="t"
              size="s"
              disabled={changedCount === 0}
              onClick={() => {
                resetAll();
                toast.push("info", "Restauré todos los prompts originales");
              }}
            >
              Restaurar todos ({changedCount})
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
}
