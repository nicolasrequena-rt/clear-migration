// Importa el proyecto real «Plan de evacuación» del Shared Drive a datos de ejemplo del repo.
// Uso: node scripts/import-plan-evacuacion.mjs [raíz del Drive]
// Lee los prompts, el shot list y los archivos de medios (frames, clips, voces) y escribe:
//   packages/fixtures/src/plan-evacuacion.generated.json   (tomas con prompts y rutas de medios)
//   packages/prompts/src/skills.generated.ts               (los 7 skills del pipeline como prompts por defecto)
import fs from "node:fs";
import path from "node:path";

/** Separa por coma o punto y coma, pero no dentro de paréntesis: «Gabriela (solo manos, sostienen la tablet)» es un solo personaje. */
function splitOutsideParens(text) {
  const out = [];
  let depth = 0;
  let cur = "";
  for (const ch of text) {
    if (ch === "(") depth++;
    if (ch === ")") depth = Math.max(0, depth - 1);
    if ((ch === "," || ch === ";") && depth === 0) {
      out.push(cur);
      cur = "";
    } else cur += ch;
  }
  out.push(cur);
  return out.map((x) => x.trim()).filter(Boolean);
}

const ROOT = process.argv[2] ?? "H:/Shared drives/028_CLEAR_PETROLEUM";
const PROJECT = "RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION";
const P = `${ROOT}/${PROJECT}`;
const PROMPTS = `${P}/03_AI/04_PROMPTS`;
const out = path.resolve(import.meta.dirname, "..");

const read = (f) => fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n");
const frames = read(`${PROMPTS}/roger-that-clear-plan-de-evacuacion-v2-first-frames.md`);
const videos = read(`${PROMPTS}/roger-that-clear-plan-de-evacuacion-v2-video-prompts.md`);

/** Parte un documento en bloques `#### SCxx-nn · Toma N · …`. */
function blocks(md) {
  const parts = md.split(/\n(?=#### SC\d\d-\d\d · Toma \d+)/).slice(1);
  const scenes = {};
  for (const m of md.matchAll(/^### (SC\d\d) · (.+)$/gm)) scenes[m[1]] = m[2];
  return { parts, scenes };
}
const field = (b, label) => new RegExp(`\\*\\*${label}[^*]*\\*\\*\\s*([^\\n]*)`).exec(b)?.[1]?.trim() ?? "";
const fence = (b, label) => new RegExp(`\\*\\*${label}:\\*\\*\\s*\\n+\`\`\`\\n([\\s\\S]*?)\\n\`\`\``).exec(b)?.[1]?.trim() ?? "";
const unquote = (s) => s.replace(/^«/, "").replace(/»\.?$/, "").trim();

const takes = {};
const { parts: fp, scenes } = blocks(frames);
for (const b of fp) {
  const h = /^#### (SC\d\d)-(\d\d) · Toma (\d+) · (.+?) · (\d+) s/.exec(b);
  if (!h) continue;
  const n = Number(h[3]);
  takes[n] = {
    n,
    shotId: `${h[1]}-${h[2]}`,
    scene: h[1],
    sceneTitle: scenes[h[1]] ?? h[1],
    shotType: h[4],
    plannedSeconds: Number(h[5]),
    narration: unquote(field(b, "Locución")),
    characters: splitOutsideParens(field(b, "Personajes").replace(/^—.*$/, "")),
    place: field(b, "Lugar"),
    refs: [...field(b, "Referencias a adjuntar").matchAll(/`([^`]+)`/g)].map((m) => m[1]),
    framePrompt: fence(b, "Prompt"),
    negative: fence(b, "Negativo"),
    overlayText: field(b, "Texto sobre el video"),
    notes: field(b, "Notas"),
  };
}
const { parts: vp } = blocks(videos);
for (const b of vp) {
  const h = /^#### SC\d\d-\d\d · Toma (\d+) · (.+?) · generar/.exec(b);
  if (!h) continue;
  const t = takes[Number(h[1])];
  if (!t) continue;
  t.camera = field(b, "Cámara del shot list");
  t.videoPrompt = fence(b, "Prompt");
  t.videoAvoid = fence(b, "Avoid");
}

// Archivos de medios: se toma la versión más alta de cada toma.
const latest = (dir, re) => {
  const best = {};
  for (const f of fs.readdirSync(`${P}/${dir}`)) {
    const m = re.exec(f);
    if (!m) continue;
    const n = Number(m[1]);
    const v = Number(m[2]);
    if (!best[n] || v > best[n].v) best[n] = { v, file: `${PROJECT}/${dir}/${f}`, versions: (best[n]?.versions ?? 0) + 1 };
    else best[n].versions++;
  }
  return best;
};
const ff = latest("03_AI/00_IMAGENES/FIRST_FRAMES", /FIRST_FRAME_S(\d+)_V(\d+)\.png$/);
const ck = latest("03_AI/01_VIDEOS/KLING40_720p_8s", /CLIP_S(\d+)_KLING40_V(\d+)\.mp4$/);
const vo = latest("03_AI/02_VO/ELEVEN_V4", /VO_S(\d+)_ELEVENV4_V(\d+)\.mp3$/);
for (const t of Object.values(takes)) {
  t.frame = ff[t.n] ? { file: ff[t.n].file, version: ff[t.n].v, versions: ff[t.n].versions } : null;
  t.clip = ck[t.n] ? { file: ck[t.n].file, version: ck[t.n].v } : null;
  t.vo = vo[t.n] ? { file: vo[t.n].file, version: vo[t.n].v } : null;
}

const list = Object.values(takes).sort((a, b) => a.n - b.n);
fs.writeFileSync(`${out}/packages/fixtures/src/plan-evacuacion.generated.json`, JSON.stringify({ project: PROJECT, source: "01_INPUT/Plan de evacuacion ante emergencias.pdf", takes: list }));
console.log(`tomas: ${list.length} · con frame ${list.filter((t) => t.frame).length} · clip ${list.filter((t) => t.clip).length} · voz ${list.filter((t) => t.vo).length} · prompt de video ${list.filter((t) => t.videoPrompt).length}`);

// Skills del pipeline (prompts por defecto de cada paso).
const SK = "H:/Shared drives/028_CLEAR_PETROLEUM/03_WORKFLOW_AUTOMATION/roger-that-clear-petroleum/skills";
const skills = {};
for (const d of fs.readdirSync(SK)) {
  const f = `${SK}/${d}/SKILL.md`;
  if (!fs.existsSync(f)) continue;
  const raw = read(f);
  const m = /^---\nname: (.+)\ndescription: (.+)\n---\n([\s\S]*)$/.exec(raw);
  skills[d] = { name: m?.[1] ?? d, description: m?.[2] ?? "", body: (m?.[3] ?? raw).trim() };
}
fs.mkdirSync(`${out}/packages/prompts/src`, { recursive: true });
fs.writeFileSync(
  `${out}/packages/prompts/src/skills.generated.ts`,
  `// Generado por scripts/import-plan-evacuacion.mjs desde los 7 skills del pipeline Roger That × Clear Petroleum.\n// No editar a mano: se editan desde Ajustes (se guardan como overrides) o en los SKILL.md originales.\nexport interface SkillDef { name: string; description: string; body: string }\nexport const SKILLS: Record<string, SkillDef> = ${JSON.stringify(skills, null, 1)};\n`,
);
console.log(`skills: ${Object.keys(skills).join(", ")}`);
