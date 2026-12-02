// Utilidades compartidas por los scripts de las skills de Clear V2 (sin dependencias, sin Python).
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import vm from 'node:vm';
import { spawnSync, execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

export const nn = n => String(n).padStart(2, '0');
export const posix = p => p.replace(/\\/g, '/');

export function argumentos(argv = process.argv.slice(2)) {
  const o = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) { const k = argv[i].slice(2), v = argv[i + 1]; if (v === undefined || v.startsWith('--')) o[k] = true; else { o[k] = v; i++; } }
    else o._.push(argv[i]);
  }
  return o;
}

let ffCache;
export function ffmpeg() {
  if (ffCache) return ffCache;
  const cand = [process.env.FFMPEG_PATH, 'ffmpeg'];
  const py = path.join(os.homedir(), 'AppData/Local/Programs/Python');
  if (fs.existsSync(py)) for (const v of fs.readdirSync(py)) {
    const d = path.join(py, v, 'Lib/site-packages/imageio_ffmpeg/binaries');
    if (fs.existsSync(d)) for (const f of fs.readdirSync(d)) if (/^ffmpeg.*\.exe$/.test(f)) cand.push(path.join(d, f));
  }
  for (const c of cand) if (c && !spawnSync(c, ['-version'], { stdio: 'ignore' }).error) return (ffCache = c);
  throw new Error('No encontré ffmpeg. Definí la variable FFMPEG_PATH con la ruta al ejecutable.');
}
export function ff(args, opts = {}) { return execFileSync(ffmpeg(), ['-v', 'error', '-y', ...args], { maxBuffer: 1 << 28, ...opts }); }

/** Duración, tamaño y cuadros por segundo de un archivo de video o audio. */
export function medir(file) {
  const t = spawnSync(ffmpeg(), ['-hide_banner', '-i', file]).stderr.toString();
  const d = t.match(/Duration: (\d+):(\d+):([\d.]+)/);
  if (!d) throw new Error('No pude leer ' + file);
  const v = t.match(/Video:[^\n]*?[ ,](\d{3,5})x(\d{3,5})/);
  return { seg: +d[1] * 3600 + +d[2] * 60 + +d[3], w: v ? +v[1] : 0, h: v ? +v[2] : 0, alfa: /yuva|rgba|bgra|argb/.test(t), texto: t };
}

export function edge() {
  const c = [process.env.EDGE_PATH, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(p => p && fs.existsSync(p));
  if (!c) throw new Error('No encontré Edge ni Chrome. Definí la variable EDGE_PATH.');
  return c;
}

export function libreGB(dir = os.homedir()) { const s = fs.statfsSync(path.parse(dir).root); return s.bavail * s.bsize / 1e9; }

/** Lee proyecto.json. Agrega abs(ruta de medios), out(ruta de salida) y rel(ruta). */
export function cargarProyecto(file) {
  if (!file || file === true) throw new Error('Falta --proyecto <proyecto.json>');
  const P = JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\ufeff/, ''));
  for (const k of ['prefijo', 'raiz']) if (!P[k]) throw new Error(`proyecto.json: falta "${k}"`);
  P.fps ||= 24; P.ancho ||= 1920; P.alto ||= 1080; P.titulo ||= P.prefijo;
  P.raiz = posix(path.resolve(P.raiz));
  P.salida = P.salida ? posix(path.resolve(P.salida)) : P.raiz;
  P.llenar = (s, extra = {}) => s.replace(/\{(\w+)\}/g, (m, k) => (k === 'prefijo' ? P.prefijo : k in extra ? extra[k] : m));
  /** Ruta de un medio: primero en la salida (si ahí se generó) y si no en la raíz del proyecto. */
  P.abs = r => { if (path.isAbsolute(r)) return posix(r); const s = posix(path.join(P.salida, r)); return fs.existsSync(s) ? s : posix(path.join(P.raiz, r)); };
  /** Ruta donde escribir. Crea la carpeta. */
  P.out = r => { const f = path.isAbsolute(r) ? r : path.join(P.salida, r); fs.mkdirSync(path.dirname(f), { recursive: true }); return posix(f); };
  return P;
}

export function leerJSON(file) { return JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\ufeff/, '')); }

export function leerEdit(P, alterno) {
  const f = typeof alterno === 'string' ? alterno : P.abs(P.edit || '04_WIP/EDITS/edit.json');
  if (!fs.existsSync(f)) throw new Error('No existe el edit: ' + f + ' (corré armar-edit.mjs)');
  const E = leerJSON(f); E.numeros = Object.keys(E.shots).map(Number).sort((a, b) => a - b); return E;
}

/** Datos de gráficas: archivo JS que define MODS (grupos) y G (momentos por toma). */
export function leerDatosGraficas(file) {
  const ctx = {}; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(file, 'utf8') + '\n;this.__G=typeof G!=="undefined"?G:null;this.__M=typeof MODS!=="undefined"?MODS:null;this.__A=typeof AJUSTE!=="undefined"?AJUSTE:null;', ctx, { filename: file });
  if (!ctx.__G) throw new Error(file + ' no define "const G = {...}"');
  const G = ctx.__G, tomas = Object.keys(G).map(Number).sort((a, b) => a - b);
  if (ctx.__A) Object.defineProperty(G, 'ajuste', { value: ctx.__A });
  return { G, MODS: ctx.__M || [['Gráficas', tomas]], tomas };
}

/** Cuadro de inicio y duración de cada gráfica: termina con la toma (o la voz) sin pisar a la siguiente. */
export function calcularMomentos(E, G, fps = 24) {
  const S = E.shots, N = Math.max(...Object.keys(S).map(Number));
  const tomas = Object.keys(G).map(Number).sort((a, b) => a - b), M = {};
  tomas.forEach((n, i) => {
    if (!S[n]) throw new Error('hay una gráfica para la toma ' + n + ' que no está en el edit');
    const ult = G[n].until || n, sig = tomas[i + 1];
    let fin = Math.max(S[ult].s + S[ult].len, G[n].until ? 0 : S[n].vs + S[n].vl + 6);
    if (G[n].until) fin = Math.max(fin, S[ult].vs + S[ult].vl);
    if (sig) fin = Math.min(fin, S[sig].s);
    if (ult === N) fin = E.total;
    const cola = Math.round((G.ajuste?.cola || 0) * fps);
    if (cola && ult !== N) fin = Math.min(fin + cola, sig ? S[sig].s : E.total);
    M[n] = { s: S[n].s, count: fin - S[n].s };
  });
  return M;
}

export const slug = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);

/** Gráficas renderizadas: { toma: ruta } */
export function graficasRenderizadas(P) {
  const dir = P.abs('05_ENTREGA/GRAFICAS_RENDER/INDIVIDUALES'), r = {};
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) { const m = f.startsWith(P.prefijo + '_GFX_T') && f.endsWith('.mov') && f.match(/_GFX_T(\d+)_/); if (m) r[+m[1]] = posix(path.join(dir, f)); }
  return r;
}

/** URL para usar un medio desde una página HTML guardada en dirHtml. */
export function urlDesde(dirHtml, archivo) {
  if (path.parse(path.resolve(dirHtml)).root.toLowerCase() !== path.parse(path.resolve(archivo)).root.toLowerCase()) return pathToFileURL(archivo).href;
  return posix(path.relative(dirHtml, archivo)).split('/').map(s => s === '..' ? s : encodeURIComponent(s)).join('/');
}

export const tc = (f, fps = 24) => [Math.floor(f / fps / 3600), Math.floor(f / fps / 60) % 60, Math.floor(f / fps) % 60, f % fps].map(nn).join(':');
