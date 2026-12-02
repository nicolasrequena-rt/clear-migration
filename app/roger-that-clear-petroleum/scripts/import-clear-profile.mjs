// Arma el perfil inicial de Clear Petroleum a partir de la carpeta real del Drive (no copia archivos: los enlaza).
// Uso: node scripts/import-clear-profile.mjs   (FFMPEG_PATH opcional, para medir la duración de la música)
// Salida: packages/fixtures/src/clear-profile.generated.json
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.env.RT_MEDIA_ROOT ?? "H:/Shared drives/028_CLEAR_PETROLEUM";
const PLAN = "RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION";
const SKILL = "H:/Shared drives/028_CLEAR_PETROLEUM/03_WORKFLOW_AUTOMATION/roger-that-clear-petroleum/skills/clear-04-shot-list-a-first-frames/SKILL.md";
const OUT = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..", "packages", "fixtures", "src", "clear-profile.generated.json");

const MIME = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".mp3": "audio/mpeg", ".wav": "audio/wav", ".pdf": "application/pdf" };
const id = (rel) => crypto.createHash("sha1").update(rel).digest("hex").slice(0, 12);
const NOW = "2026-11-24T00:00:00.000Z";

function asset(kind, rel, extra) {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) return null;
  const ext = path.extname(rel).toLowerCase();
  return { id: id(rel), kind, ...extra, file: { source: "media", path: rel, mime: MIME[ext], size: fs.statSync(abs).size, originalName: path.basename(rel) }, addedAt: NOW };
}

function duration(abs) {
  const bin = process.env.FFMPEG_PATH;
  if (!bin) return undefined;
  const r = spawnSync(bin, ["-hide_banner", "-i", abs], { encoding: "utf8" });
  const m = /Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/.exec(r.stderr ?? "");
  return m ? Math.round((Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3])) * 100) / 100 : undefined;
}

// Anclas de personaje: «- **Nombre:** «descriptor»» del skill de first frames (la hoja aprobada manda si discrepan).
const anchors = {};
if (fs.existsSync(SKILL)) {
  for (const line of fs.readFileSync(SKILL, "utf8").split("\n")) {
    const m = /^- \*\*([^*:]+):\*\*\s*«(.+?)»/.exec(line);
    if (m && m[2].length > 40) anchors[m[1].trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()] = m[2];
  }
}

const assets = [];
const push = (a) => a && assets.push(a);

push(asset("manual", "01_CLIENT_INPUT/01_Material ClearPetroleum/03_Manual de Marca/MARCA_CLEARPETROLEUM.pdf", { name: "Manual de marca Clear Petroleum" }));

// Hojas de personaje (hoja A, turnaround).
for (const f of fs.readdirSync(path.join(ROOT, "02_CHARACTER_SHEETS")).sort()) {
  if (!/\.(png|jpe?g|webp)$/i.test(f)) continue;
  const base = f.replace(/\.[^.]+$/, "");
  const name = base.replace(/_/g, " ");
  const key = base.split("_")[0].normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const display = name.replace(/^Anibal/, "Aníbal").replace(/^Tomas/, "Tomás").replace(/^Jose/, "José");
  push(asset("character", `02_CHARACTER_SHEETS/${f}`, { name: display, variant: "A", ...(anchors[key] ? { description: anchors[key] } : {}) }));
}

// Plates: las imágenes de Locaciones del proyecto real; el nombre sale del shot list.
const plan = JSON.parse(fs.readFileSync(path.join(path.dirname(OUT), "plan-evacuacion.generated.json"), "utf8"));
const names = new Map();
for (const t of plan.takes ?? plan) {
  const m = /^(P\d+[A-Za-z]*)\s+(.*)$/.exec(t.place ?? "");
  if (m && !names.has(m[1])) names.set(m[1], m[2].replace(/\s*\(.*\)\s*$/, ""));
}
const locDir = `${PLAN}/03_AI/00_IMAGENES/Locaciones`;
for (const f of fs.readdirSync(path.join(ROOT, locDir)).sort()) {
  const m = /^(P\d{1,3}[A-Za-z]{0,2})\.png$/.exec(f);
  if (!m) continue; // A1, P5_noche, etc.: no tienen código de plate válido
  push(asset("plate", `${locDir}/${f}`, { code: m[1].toUpperCase(), name: names.get(m[1]) ?? `Plate ${m[1]}` }));
}

// Música del proyecto real.
const musicDir = `${PLAN}/03_AI/03_MUSICA`;
for (const [file, name, role] of [
  ["RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_MUSICA_INTRO_TENSA_ELEVENMUSIC_V01.mp3", "Intro tensa", "intro"],
  ["RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_MUSICA_FINAL_A_NEW_BEGINNING_LARGA_ELEVENMUSIC_V01.mp3", "A New Beginning (larga)", "final"],
]) {
  const rel = `${musicDir}/${file}`;
  const d = fs.existsSync(path.join(ROOT, rel)) ? duration(path.join(ROOT, rel)) : undefined;
  push(asset("music", rel, { name, role, ...(d ? { durationSec: d } : {}) }));
}

const out = {
  brand: { primary: "#D41920", secondary: "#003745", fontDisplay: "Montserrat" },
  // Voz clonada del proyecto (spec §7.6). No es un secreto.
  voice: { id: "YjsM1DmhZqJjoj4T2qy2", name: "RT_CLEAR_PETROLEUM_MALE", model: "eleven_v4" },
  assets,
};
fs.writeFileSync(OUT, JSON.stringify(out));
const count = (k) => assets.filter((a) => a.kind === k).length;
console.log(`manual ${count("manual")} · personajes ${count("character")} (${Object.keys(anchors).length} anclas) · plates ${count("plate")} · música ${count("music")}`);
