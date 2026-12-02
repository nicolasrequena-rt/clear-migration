"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Field, Modal, contrast, BG, deriveClientTheme } from "@rt/ui";
import { rememberSource } from "@/lib/source";
import { useStudio } from "@/store/studio";

const HEX = /^#[0-9a-fA-F]{6}$/;

/** Nuevo cliente: nombre + color de acento del brand kit. El resto del tema se deriva de ese color (PDF, «Tema por cliente»). */
export function NewClientModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const createClient = useStudio((s) => s.createClient);
  const router = useRouter();
  const [name, setName] = useState("");
  const [accent, setAccent] = useState("#0A8F5B");
  const valid = name.trim().length >= 2 && HEX.test(accent);
  const theme = HEX.test(accent) ? deriveClientTheme(accent) : null;

  const submit = () => {
    if (!valid) return;
    const id = createClient({ name, accent });
    setName("");
    onClose();
    router.push(`/c/${id}`);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      corners
      eyebrow="Nuevo cliente"
      title="¿Cómo se llama el cliente?"
      footer={
        <>
          <Button variant="g" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="p" disabled={!valid} onClick={submit}>
            Crear cliente
          </Button>
        </>
      }
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 16 }}
      >
        <Field label="Nombre" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ej.: Pampa Energía" maxLength={40} autoComplete="off" />
        <div>
          <span className="lbl">Color de acento del brand kit</span>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <input type="color" aria-label="Elegir color" value={HEX.test(accent) ? accent : "#000000"} onChange={(e) => setAccent(e.target.value.toUpperCase())} style={{ width: 44, height: 40, border: "1px solid var(--line)", borderRadius: 10, background: "transparent", padding: 2, cursor: "pointer" }} />
            <input className="field mono" aria-label="Color en hexadecimal" value={accent} onChange={(e) => setAccent(e.target.value.toUpperCase())} maxLength={7} style={{ maxWidth: 130 }} />
          </div>
          {theme ? (
            <p className="mono" style={{ fontSize: 11, color: "var(--muted)", marginTop: 10, lineHeight: 1.7 }}>
              // Acento {theme.client} · contraste {contrast(theme.client, BG).toFixed(1)}:1
              <br />
              // Texto con acento {theme.text} · línea y foco {theme.line} · tinta {theme.ink === "#FFFFFF" ? "blanca" : "oscura"}
            </p>
          ) : (
            <p className="mono" style={{ fontSize: 11, color: "var(--st-warn)", marginTop: 8 }}>
              ◐ Usá un color de 6 dígitos, como #0A8F5B
            </p>
          )}
        </div>
      </form>
    </Modal>
  );
}

const DURATIONS = [
  { label: "Hasta 3 min", sec: 180 },
  { label: "Hasta 5 min", sec: 300 },
  { label: "Hasta 8 min", sec: 480 },
  { label: "Hasta 10 min", sec: 600 },
];

/** Nuevo proyecto: título, material de origen (PDF/PPT) y topes. Se crea vacío: el guion se genera en G1 con el asistente. */
export function NewProjectModal({ open, onClose, clientId }: { open: boolean; onClose: () => void; clientId: string }) {
  const createProject = useStudio((s) => s.createProject);
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [dur, setDur] = useState(300);
  const [budget, setBudget] = useState(80000);
  const valid = title.trim().length >= 3 && budget > 0;

  const submit = () => {
    if (!valid) return;
    const slug = createProject({ clientId, title, sourceName: file?.name ?? "", maxDurationSec: dur, budgetCredits: budget });
    if (file) rememberSource(slug, file);
    setTitle("");
    setFile(null);
    onClose();
    router.push(`/p/${slug}/g1`);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      corners
      width={560}
      eyebrow="Nuevo proyecto"
      title="Un video nuevo"
      footer={
        <>
          <Button variant="g" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="p" disabled={!valid} onClick={submit}>
            Crear proyecto
          </Button>
        </>
      }
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 16 }}
      >
        <Field label="Título del video" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ej.: Trabajo en altura" maxLength={80} autoComplete="off" />
        <div>
          <label className="lbl" htmlFor="np-file">
            PDF o PPT del cliente (opcional)
          </label>
          <input id="np-file" className="field" type="file" accept=".pdf,.ppt,.pptx,application/pdf" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
          <p className="note" style={{ fontSize: 11, marginTop: 6 }}>
            // El asistente de G1 lo usa para armar el guion. El archivo no sale de tu navegador hasta que lo adjuntes al chat.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <label>
            <span className="lbl">Duración máxima</span>
            <select className="field" value={dur} onChange={(e) => setDur(Number(e.target.value))}>
              {DURATIONS.map((d) => (
                <option key={d.sec} value={d.sec}>
                  {d.label}
                </option>
              ))}
            </select>
          </label>
          <Field label="Tope de créditos" type="number" min={1000} step={1000} value={budget} onChange={(e) => setBudget(Number(e.target.value))} />
        </div>
      </form>
    </Modal>
  );
}
