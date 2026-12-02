"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ASSET_RULES, type ClientAsset, type ClientAssetKind, type ClientProfile } from "@rt/schema";
import { BG, Button, EmptyState, Field, Status, TextArea, btnClass, contrast, deriveClientTheme, useToast } from "@rt/ui";
import { Header } from "@/components/AppShell";
import { assetUrl, useClientProfile, type UploadFields } from "@/store/client-profile";
import { useStudio, type ClientRec } from "@/store/studio";

type Tab = "marca" | "personajes" | "locaciones" | "voz" | "musica";
const TABS: { key: Tab; label: string }[] = [
  { key: "marca", label: "Marca" },
  { key: "personajes", label: "Personajes" },
  { key: "locaciones", label: "Locaciones" },
  { key: "voz", label: "Voz" },
  { key: "musica", label: "Música" },
];

const HEX = /^#[0-9a-fA-F]{6}$/;
const mb = (n: number): string => (n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
const mmss = (s?: number): string => (s ? `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}` : "—");
const accept = (k: ClientAssetKind): string => ASSET_RULES[k].exts.join(",");

/**
 * Ajustes del cliente: lo que se carga una vez y se reutiliza en todos sus videos. Marca (colores, logo, manual), hojas de
 * personaje, plates de locación, la voz de ElevenLabs y las pistas de música. Los archivos quedan en el servidor; el manual de
 * marca no se envía a ningún modelo ni servicio.
 */
export function ClientSettings({ clientId }: { clientId: string }) {
  const hydrated = useStudio((s) => s.hydrated);
  const client = useStudio((s) => s.clients.find((c) => c.id === clientId));
  const select = useStudio((s) => s.selectClient);
  const entry = useClientProfile((s) => s.profiles[clientId]);
  const load = useClientProfile((s) => s.load);
  const [tab, setTab] = useState<Tab>("marca");

  useEffect(() => {
    if (client) {
      select(client.id);
      void load(client);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [client?.id]);

  if (!client) {
    return (
      <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
        <Header title="Ajustes del cliente" />
        <main style={{ padding: 28, maxWidth: 700, margin: "0 auto" }}>
          {hydrated ? <EmptyState icon="list" text="No encontramos ese cliente" action={<Link className={btnClass("p")} href="/">Elegir cliente</Link>} /> : <p className="note">// Cargando…</p>}
        </main>
      </div>
    );
  }

  const profile = entry?.profile;
  const count = (k: ClientAssetKind) => profile?.assets.filter((a) => a.kind === k).length ?? 0;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "var(--bg)" }}>
      <Header title="Ajustes del cliente" />
      <main style={{ padding: 28, maxWidth: 1100, width: "100%", margin: "0 auto", display: "flex", flexDirection: "column", gap: 18 }}>
        <div>
          <div className="eyebrow" style={{ color: "var(--client-text)" }}>
            <Link href={`/c/${client.id}`} style={{ color: "inherit", textDecoration: "none" }}>
              {client.name}
            </Link>{" "}
            · Ajustes del cliente
          </div>
          <h1 className="t-screen" style={{ marginTop: 6 }}>
            Marca, personajes, locaciones, voz y música
          </h1>
          <p className="note" style={{ marginTop: 6 }}>
            // Se carga una vez y se usa en el shot list, los first frames, los clips, la voz y el edit de todos los videos de {client.name}.
          </p>
        </div>

        <div role="tablist" aria-label="Secciones" style={{ display: "flex", gap: 4, flexWrap: "wrap", borderBottom: "1px solid var(--line)" }}>
          {TABS.map((t) => {
            const n = t.key === "personajes" ? new Set(profile?.assets.filter((a) => a.kind === "character").map((a) => a.name)).size : t.key === "locaciones" ? count("plate") : t.key === "musica" ? count("music") : null;
            return (
              <button
                key={t.key}
                role="tab"
                aria-selected={tab === t.key}
                className="btn btn-s"
                onClick={() => setTab(t.key)}
                style={{ background: "transparent", color: tab === t.key ? "var(--ink)" : "var(--muted)", border: "none", borderBottom: tab === t.key ? "2px solid var(--client)" : "2px solid transparent", borderRadius: 0 }}
              >
                {t.label}
                {n !== null ? (
                  <span className="mono" style={{ fontSize: 11, marginLeft: 6, color: "var(--muted)" }}>
                    {n}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {!entry || entry.status === "loading" ? <p className="st s-run" role="status">◐ Cargando el perfil…</p> : null}
        {entry?.status === "error" ? (
          <div className="panel" style={{ padding: "12px 16px", borderColor: "rgba(224,184,74,.5)" }} role="alert">
            <Status kind="warn" label="No se pudo cargar el perfil" />
            <p style={{ fontSize: 13, marginTop: 6 }}>{entry.error}</p>
            <Button variant="g" size="s" style={{ marginTop: 8 }} onClick={() => void load(client, true)}>
              Reintentar
            </Button>
          </div>
        ) : null}

        {profile ? (
          <>
            {tab === "marca" ? <Brand client={client} profile={profile} /> : null}
            {tab === "personajes" ? <Characters client={client} profile={profile} /> : null}
            {tab === "locaciones" ? <Plates client={client} profile={profile} /> : null}
            {tab === "voz" ? <Voice client={client} profile={profile} /> : null}
            {tab === "musica" ? <Music client={client} profile={profile} /> : null}
          </>
        ) : null}
      </main>
    </div>
  );
}

// ---------------------------------------------------------------- piezas comunes

function Panel({ title, note, children }: { title: string; note?: ReactNode; children: ReactNode }) {
  return (
    <section className="panel" style={{ padding: "18px 20px", display: "flex", flexDirection: "column", gap: 14 }} aria-label={title}>
      <div>
        <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 17 }}>{title}</h2>
        {note ? (
          <p className="note" style={{ fontSize: 12, marginTop: 4 }}>
            {note}
          </p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

/** Formulario de subida: archivo + los campos que pide cada tipo. Devuelve éxito para limpiar. */
function UploadForm({
  client,
  kind,
  fields,
  cta,
  defaults,
}: {
  client: ClientRec;
  kind: ClientAssetKind;
  fields: ("name" | "code" | "description" | "variant" | "role")[];
  cta: string;
  defaults?: Partial<UploadFields>;
}) {
  const upload = useClientProfile((s) => s.upload);
  const toast = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [v, setV] = useState<Partial<UploadFields>>({ variant: "A", role: "otro", ...defaults });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [key, setKey] = useState(0);
  const rule = ASSET_RULES[kind];

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    setBusy(true);
    setErr(null);
    const r = await upload(client, { kind, file, name: v.name, code: v.code, description: v.description, variant: fields.includes("variant") ? v.variant : undefined, role: fields.includes("role") ? v.role : undefined });
    setBusy(false);
    if (!r.ok) return void setErr(r.error ?? "No se pudo subir.");
    toast.push("ok", `${rule.label} subido`);
    setFile(null);
    setV({ variant: v.variant, role: "otro", ...defaults });
    setKey((k) => k + 1);
  };

  return (
    <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 10, borderTop: "1px solid var(--line)", paddingTop: 14 }}>
      <div className="eyebrow">{cta}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 10 }}>
        {fields.includes("code") ? <Field label="Código (P9, P23B)" value={v.code ?? ""} onChange={(e) => setV({ ...v, code: e.target.value.toUpperCase() })} maxLength={6} placeholder="P9" autoComplete="off" /> : null}
        {fields.includes("name") ? <Field label="Nombre" value={v.name ?? ""} onChange={(e) => setV({ ...v, name: e.target.value })} maxLength={120} autoComplete="off" /> : null}
        {fields.includes("variant") ? (
          <label>
            <span className="lbl">Hoja</span>
            <select className="field" value={v.variant} onChange={(e) => setV({ ...v, variant: e.target.value as "A" | "B" })}>
              <option value="A">A · cuerpo completo (turnaround)</option>
              <option value="B">B · rostro</option>
            </select>
          </label>
        ) : null}
        {fields.includes("role") ? (
          <label>
            <span className="lbl">Para qué sirve</span>
            <select className="field" value={v.role} onChange={(e) => setV({ ...v, role: e.target.value as UploadFields["role"] })}>
              <option value="intro">Intro</option>
              <option value="final">Final / cierre</option>
              <option value="loop">Loop de fondo</option>
              <option value="otro">Otro</option>
            </select>
          </label>
        ) : null}
      </div>
      {fields.includes("description") ? <TextArea label={kind === "character" ? "Ancla del personaje (descriptor literal para los prompts)" : "Prompt de la plate (opcional)"} rows={2} value={v.description ?? ""} onChange={(e) => setV({ ...v, description: e.target.value })} maxLength={4000} /> : null}
      <label>
        <span className="lbl">
          Archivo ({rule.exts.join(" ")} · hasta {rule.maxMB} MB)
        </span>
        <input key={key} className="field" type="file" accept={accept(kind)} onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
      </label>
      {err ? (
        <p className="st s-deny" role="alert" style={{ whiteSpace: "normal" }}>
          ■ {err}
        </p>
      ) : null}
      <div>
        <Button type="submit" variant="p" size="s" loading={busy} disabled={!file || busy || (fields.includes("code") && !v.code)}>
          Subir
        </Button>
      </div>
    </form>
  );
}

/** Campo de texto que se guarda al salir (blur) si cambió. */
function InlineEdit({ value, onSave, label, multiline, mono }: { value: string; onSave: (v: string) => Promise<boolean>; label: string; multiline?: boolean; mono?: boolean }) {
  const [v, setV] = useState(value);
  useEffect(() => setV(value), [value]);
  const commit = async () => {
    if (v.trim() === value.trim()) return;
    if (!(await onSave(v.trim()))) setV(value);
  };
  const common = { value: v, onChange: (e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) => setV(e.target.value), onBlur: commit, "aria-label": label, className: "field", style: { fontSize: 13, ...(mono ? { fontFamily: "var(--font-mono)" } : {}) } };
  return multiline ? <textarea rows={3} {...common} /> : <input {...common} />;
}

function useSaveAsset(client: ClientRec) {
  const update = useClientProfile((s) => s.updateAsset);
  const toast = useToast();
  return async (id: string, patch: Parameters<typeof update>[2]): Promise<boolean> => {
    const r = await update(client, id, patch);
    if (!r.ok) toast.push("error", r.error ?? "No se pudo guardar");
    return r.ok;
  };
}

function useRemove(client: ClientRec) {
  const remove = useClientProfile((s) => s.removeAsset);
  const toast = useToast();
  return async (a: ClientAsset) => {
    if (!window.confirm(`¿Quitar «${a.name}»?${a.file.source === "upload" ? " Se borra el archivo subido." : " El archivo original de la carpeta de medios no se toca."}`)) return;
    const r = await remove(client, a.id);
    toast.push(r.ok ? "info" : "error", r.ok ? "Archivo quitado" : (r.error ?? "No se pudo quitar"));
  };
}

// ---------------------------------------------------------------- Marca

function Brand({ client, profile }: { client: ClientRec; profile: ClientProfile }) {
  const save = useClientProfile((s) => s.saveSettings);
  const updateClient = useStudio((s) => s.updateClient);
  const remove = useRemove(client);
  const toast = useToast();
  const [primary, setPrimary] = useState(profile.brand.primary);
  const [secondary, setSecondary] = useState(profile.brand.secondary ?? "#003745");
  const [font, setFont] = useState(profile.brand.fontDisplay ?? "");
  const [busy, setBusy] = useState(false);
  const valid = HEX.test(primary) && HEX.test(secondary);
  const dirty = primary.toUpperCase() !== profile.brand.primary.toUpperCase() || secondary.toUpperCase() !== (profile.brand.secondary ?? "").toUpperCase() || font.trim() !== (profile.brand.fontDisplay ?? "");
  const theme = HEX.test(primary) ? deriveClientTheme(primary, HEX.test(secondary) ? { deep: secondary } : undefined) : null;
  const logo = profile.assets.find((a) => a.kind === "logo");
  const manual = profile.assets.find((a) => a.kind === "manual");

  const apply = async () => {
    if (!valid) return;
    setBusy(true);
    const r = await save(client, { brand: { primary, secondary, ...(font.trim() ? { fontDisplay: font.trim() } : {}) } });
    setBusy(false);
    if (!r.ok) return void toast.push("error", r.error ?? "No se pudo guardar");
    updateClient(client.id, { accent: primary, deep: secondary });
    toast.push("ok", "Colores guardados: la interfaz del cliente ya usa el color nuevo");
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(420px,1fr))", gap: 16, alignItems: "start" }}>
      <Panel title="Colores y tipografía" note="// El color principal es el acento de toda la interfaz de este cliente; el resto del tema se deriva de él.">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {(
            [
              ["Color principal", primary, setPrimary],
              ["Color profundo", secondary, setSecondary],
            ] as const
          ).map(([label, val, set]) => (
            <div key={label}>
              <span className="lbl">{label}</span>
              <div style={{ display: "flex", gap: 8 }}>
                <input type="color" aria-label={`${label} (selector)`} value={HEX.test(val) ? val : "#000000"} onChange={(e) => set(e.target.value.toUpperCase())} style={{ width: 44, height: 38, border: "1px solid var(--line)", borderRadius: 8, background: "transparent", padding: 2 }} />
                <input className="field mono" aria-label={label} value={val} onChange={(e) => set(e.target.value)} maxLength={7} spellCheck={false} style={{ fontSize: 13 }} />
              </div>
            </div>
          ))}
        </div>
        <Field label="Tipografía de títulos (gráficas)" value={font} onChange={(e) => setFont(e.target.value)} placeholder="Montserrat" maxLength={80} autoComplete="off" />
        {theme ? (
          <p className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
            // Contraste del acento sobre el fondo: {contrast(primary, BG).toFixed(1)}:1 · {contrast(primary, BG) >= 4.5 ? "texto legible" : "solo para detalles grandes: el texto usa una variante más clara"}
          </p>
        ) : (
          <p className="st s-deny">■ Los colores van como #RRGGBB</p>
        )}
        <div>
          <Button variant="p" loading={busy} disabled={!valid || !dirty || busy} onClick={apply}>
            Guardar colores
          </Button>
        </div>
      </Panel>

      <Panel title="Logo" note="// SVG (para las gráficas) o PNG. Uno solo: subir otro reemplaza al anterior.">
        {logo ? (
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 160, height: 90, background: "#fff", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid var(--line)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={assetUrl(client.id, logo.id, logo.file.mime === "image/svg+xml" ? undefined : 480)} alt={`Logo de ${client.name}`} style={{ maxWidth: "88%", maxHeight: "80%" }} />
            </div>
            <div>
              <p style={{ fontSize: 13 }}>{logo.file.originalName}</p>
              <p className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>{mb(logo.file.size)}</p>
              <Button variant="d" size="s" style={{ marginTop: 8 }} onClick={() => void remove(logo)}>
                Quitar
              </Button>
            </div>
          </div>
        ) : (
          <p className="note">// Todavía no hay logo cargado.</p>
        )}
        <UploadForm client={client} kind="logo" fields={[]} cta={logo ? "Reemplazar el logo" : "Subir el logo"} />
      </Panel>

      <Panel title="Manual de marca" note="// PDF. Queda en el servidor de la app: NO se envía a Claude, Magnific, ElevenLabs ni a ningún servicio externo. Lo que sí se usa son los colores, el logo y las anclas que cargues en estas pantallas.">
        {manual ? (
          <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
            <div>
              <p style={{ fontSize: 14, fontWeight: 600 }}>{manual.name}</p>
              <p className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                {manual.file.originalName} · {mb(manual.file.size)}
              </p>
            </div>
            <a className={btnClass("g", "s")} href={assetUrl(client.id, manual.id)} download={manual.file.originalName}>
              Descargar
            </a>
            <Button variant="d" size="s" onClick={() => void remove(manual)}>
              Quitar
            </Button>
          </div>
        ) : (
          <p className="note">// Todavía no hay manual cargado.</p>
        )}
        <UploadForm client={client} kind="manual" fields={["name"]} cta={manual ? "Reemplazar el manual" : "Subir el manual"} />
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------- Personajes

function Characters({ client, profile }: { client: ClientRec; profile: ClientProfile }) {
  const save = useSaveAsset(client);
  const remove = useRemove(client);
  const groups = useMemo(() => {
    const m = new Map<string, ClientAsset[]>();
    for (const a of profile.assets.filter((x) => x.kind === "character")) m.set(a.name, [...(m.get(a.name) ?? []), a]);
    return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0], "es"));
  }, [profile.assets]);

  return (
    <Panel title="Hojas de personaje" note="// Hoja A: cuerpo completo (turnaround). Hoja B: rostro, para primeros planos. La ancla es el descriptor literal que va en cada prompt: si la hoja y el texto discrepan, gana la hoja.">
      {groups.length === 0 ? <p className="note">// Todavía no hay personajes.</p> : null}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 14 }}>
        {groups.map(([name, sheets]) => {
          const lead = sheets.find((s) => s.description) ?? sheets[0]!;
          return (
            <article key={name} className="panel" style={{ padding: 12, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", gap: 8 }}>
                {sheets
                  .sort((a, b) => (a.variant ?? "A").localeCompare(b.variant ?? "A"))
                  .map((s) => (
                    <figure key={s.id} style={{ flex: "1 1 0", minWidth: 0 }}>
                      <div style={{ height: 230, borderRadius: 8, overflow: "hidden", background: "var(--panel-2)", border: "1px solid var(--line)" }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={assetUrl(client.id, s.id, 360)} alt={`${name}, hoja ${s.variant ?? "A"}`} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                      </div>
                      <figcaption style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
                        <span className="mono" style={{ fontSize: 10, color: "var(--muted)" }}>HOJA {s.variant ?? "A"}</span>
                        <button type="button" className="btn btn-s" style={{ padding: "0 6px", minHeight: 24, fontSize: 11 }} onClick={() => void remove(s)} aria-label={`Quitar la hoja ${s.variant ?? "A"} de ${name}`}>
                          Quitar
                        </button>
                      </figcaption>
                    </figure>
                  ))}
              </div>
              <InlineEdit label={`Nombre de ${name}`} value={name} onSave={async (v) => (v ? (await Promise.all(sheets.map((s) => save(s.id, { name: v })))).every(Boolean) : false)} />
              <InlineEdit label={`Ancla de ${name}`} multiline value={lead.description ?? ""} onSave={(v) => save(lead.id, { description: v || undefined })} />
              {!lead.description ? <p className="note" style={{ fontSize: 11 }}>// Sin ancla: el asistente no tiene el descriptor literal de este personaje.</p> : null}
            </article>
          );
        })}
      </div>
      <UploadForm client={client} kind="character" fields={["name", "variant", "description"]} cta="Agregar una hoja de personaje" />
    </Panel>
  );
}

// ---------------------------------------------------------------- Locaciones

function Plates({ client, profile }: { client: ClientRec; profile: ClientProfile }) {
  const save = useSaveAsset(client);
  const remove = useRemove(client);
  const plates = useMemo(() => profile.assets.filter((a) => a.kind === "plate").sort((a, b) => (a.code ?? "").localeCompare(b.code ?? "", "es", { numeric: true })), [profile.assets]);

  return (
    <Panel title="Plates de locación" note="// Una imagen por lugar (y por hora o variante): se adjunta a cada first frame para que el entorno sea idéntico de toma a toma. El shot list las reutiliza por su código.">
      {plates.length === 0 ? <p className="note">// Todavía no hay plates.</p> : null}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))", gap: 14 }}>
        {plates.map((p) => (
          <article key={p.id} className="panel" style={{ padding: 10, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ aspectRatio: "16/9", borderRadius: 8, overflow: "hidden", background: "var(--panel-2)", border: "1px solid var(--line)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={assetUrl(client.id, p.id, 420)} alt={`Plate ${p.code}: ${p.name}`} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "72px 1fr", gap: 6 }}>
              <InlineEdit mono label={`Código de ${p.name}`} value={p.code ?? ""} onSave={(v) => save(p.id, { code: v })} />
              <InlineEdit label={`Nombre de ${p.code}`} value={p.name} onSave={(v) => (v ? save(p.id, { name: v }) : Promise.resolve(false))} />
            </div>
            <InlineEdit multiline label={`Prompt de ${p.code}`} value={p.description ?? ""} onSave={(v) => save(p.id, { description: v || undefined })} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="mono" style={{ fontSize: 10, color: "var(--muted)" }}>{p.file.source === "media" ? "DE LA CARPETA DE MEDIOS" : "SUBIDA"}</span>
              <Button variant="d" size="s" onClick={() => void remove(p)}>
                Quitar
              </Button>
            </div>
          </article>
        ))}
      </div>
      <UploadForm client={client} kind="plate" fields={["code", "name", "description"]} cta="Agregar una plate" />
    </Panel>
  );
}

// ---------------------------------------------------------------- Voz

function Voice({ client, profile }: { client: ClientRec; profile: ClientProfile }) {
  const save = useClientProfile((s) => s.saveSettings);
  const toast = useToast();
  const [id, setId] = useState(profile.voice.id ?? "");
  const [name, setName] = useState(profile.voice.name ?? "");
  const [model, setModel] = useState(profile.voice.model);
  const [busy, setBusy] = useState(false);
  const dirty = id.trim() !== (profile.voice.id ?? "") || name.trim() !== (profile.voice.name ?? "") || model.trim() !== profile.voice.model;

  const apply = async () => {
    setBusy(true);
    const r = await save(client, { voice: { id: id.trim() || null, name: name.trim() || null, model: model.trim() || "eleven_v4" } });
    setBusy(false);
    toast.push(r.ok ? "ok" : "error", r.ok ? "Voz guardada" : (r.error ?? "No se pudo guardar"));
  };

  return (
    <Panel title="Voz de ElevenLabs" note="// La voz que narra todos los videos de este cliente (una voz clonada o de la biblioteca). El ID está en ElevenLabs → Voices → la voz → «ID». Una toma por vez, con el mismo modelo.">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 12 }}>
        <Field label="ID de la voz" value={id} onChange={(e) => setId(e.target.value)} placeholder="YjsM1DmhZqJjoj4T2qy2" maxLength={80} autoComplete="off" spellCheck={false} />
        <Field label="Nombre" value={name} onChange={(e) => setName(e.target.value)} placeholder="RT_CLIENTE_MALE" maxLength={120} autoComplete="off" />
        <Field label="Modelo" value={model} onChange={(e) => setModel(e.target.value)} maxLength={60} autoComplete="off" spellCheck={false} />
      </div>
      <p className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
        // Modelo por defecto: eleven_v4 [A CONFIRMAR el nombre en la API pública]. La clave de ElevenLabs va en el servidor (ELEVENLABS_API_KEY), nunca acá.
      </p>
      {profile.voice.id ? <Status kind="ok" label={`Configurada: ${profile.voice.name ?? profile.voice.id}`} /> : <Status kind="warn" label="Sin voz configurada: la voz en off no se puede generar" />}
      <div>
        <Button variant="p" loading={busy} disabled={!dirty || busy} onClick={apply}>
          Guardar voz
        </Button>
      </div>
    </Panel>
  );
}

// ---------------------------------------------------------------- Música

const ROLE: Record<string, string> = { intro: "Intro", final: "Final", loop: "Loop", otro: "Otro" };

function Music({ client, profile }: { client: ClientRec; profile: ClientProfile }) {
  const save = useSaveAsset(client);
  const remove = useRemove(client);
  const tracks = profile.assets.filter((a) => a.kind === "music");
  return (
    <Panel title="Pistas de música" note="// La biblioteca del cliente: de acá se eligen las pistas para el edit de cada video (G5) y para el ducking de la voz.">
      {tracks.length === 0 ? <p className="note">// Todavía no hay pistas.</p> : null}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {tracks.map((t) => (
          <article key={t.id} className="panel" style={{ padding: "10px 14px", display: "grid", gridTemplateColumns: "minmax(160px,1.2fr) 110px 70px minmax(220px,2fr) auto", gap: 12, alignItems: "center" }}>
            <InlineEdit label={`Nombre de la pista ${t.name}`} value={t.name} onSave={(v) => (v ? save(t.id, { name: v }) : Promise.resolve(false))} />
            <select className="field" aria-label={`Rol de ${t.name}`} value={t.role ?? "otro"} onChange={(e) => void save(t.id, { role: e.target.value as "intro" | "final" | "loop" | "otro" })} style={{ fontSize: 13 }}>
              {Object.entries(ROLE).map(([k, l]) => (
                <option key={k} value={k}>
                  {l}
                </option>
              ))}
            </select>
            <span className="mono" style={{ fontSize: 12 }} title="Duración">
              {mmss(t.durationSec)}
            </span>
            {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
            <audio controls preload="none" src={assetUrl(client.id, t.id)} aria-label={`Escuchar ${t.name}`} style={{ width: "100%", height: 36 }} />
            <Button variant="d" size="s" onClick={() => void remove(t)}>
              Quitar
            </Button>
          </article>
        ))}
      </div>
      <UploadForm client={client} kind="music" fields={["name", "role"]} cta="Agregar una pista" />
    </Panel>
  );
}
