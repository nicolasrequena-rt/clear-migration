// Renderiza las gráficas a ProRes 4444 con alfa (Edge sin ventana + ffmpeg).
//   node render-prores.mjs --proyecto proyecto.json [--tomas 3,5] [--paralelo 3] [--forzar] [--completo]
// --completo agrega un .mov del largo del edit con todas las gráficas en su lugar.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { argumentos, cargarProyecto, ffmpeg, ff, edge, libreGB, slug, nn, posix } from './comun.mjs';

const a = argumentos(), P = cargarProyecto(a.proyecto);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const preview = P.abs('04_WIP/GRAFICAS/GRAFICAS_PREVIEW.html');
if (!fs.existsSync(preview)) throw new Error('Falta ' + preview + ' (corré construir-preview.mjs)');
const base = P.out('05_ENTREGA/GRAFICAS_RENDER/INDIVIDUALES/x').slice(0, -1);
const pre = `${P.prefijo}_GFX_T`;
const MB_CUADRO = 0.5; // tamaño típico medido a 1080p
const PRORES = ['-c:v', 'prores_ks', '-profile:v', '4444', '-vendor', 'apl0', '-qscale:v', '6', '-alpha_bits', '16', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709'];
const existente = n => fs.readdirSync(base).find(f => f.startsWith(pre + nn(n) + '_') && f.endsWith('.mov'));

async function abrir(puerto) {
  const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'rt-edge-'));
  const proc = spawn(edge(), ['--headless=new', `--remote-debugging-port=${puerto}`, `--user-data-dir=${perfil}`, '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--disable-extensions', '--disk-cache-size=1', `--window-size=${P.ancho},${P.alto}`, 'about:blank'], { stdio: 'ignore' });
  const cerrar = async () => { proc.kill(); await sleep(800); try { fs.rmSync(perfil, { recursive: true, force: true }); } catch {} };
  try {
    let target; for (let i = 0; i < 60 && !target; i++) { await sleep(500); try { target = (await (await fetch(`http://127.0.0.1:${puerto}/json/list`)).json()).find(t => t.type === 'page'); } catch {} }
    if (!target) throw new Error('el navegador no respondió');
    const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
    let id = 0; const espera = new Map();
    ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && espera.has(m.id)) { espera.get(m.id)(m); espera.delete(m.id); } };
    const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; espera.set(i, m => m.error ? rej(new Error(m.error.message)) : res(m.result)); ws.send(JSON.stringify({ id: i, method, params })); });
    const ev = async x => { const r = await send('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception.description); return r.result.value; };
    await send('Page.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: P.ancho, height: P.alto, deviceScaleFactor: 1, mobile: false });
    await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
    await send('Page.navigate', { url: pathToFileURL(preview).href + '?render=1' });
    for (let i = 0; ; i++) { await sleep(400); if (await ev('typeof window.__R') === 'object') break; if (i > 80) throw new Error('la página de render no cargó'); }
    await ev(`Promise.all([400,500,600,700,800,900].map(w=>document.fonts.load(w+' 40px Montserrat'))).then(()=>document.fonts.ready).then(()=>1)`);
    if (!await ev(`document.fonts.check('800 40px Montserrat')`)) throw new Error('no cargó la tipografía Montserrat (¿sin internet?)');
    return { send, ev, cerrar: async () => { ws.close(); await cerrar(); } };
  } catch (e) { await cerrar(); throw e; }
}

function codificador(file) {
  const p = spawn(ffmpeg(), ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(P.fps), '-c:v', 'png', '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuva444p10le', ...PRORES, '-r', String(P.fps), file], { stdio: ['pipe', 'ignore', 'pipe'] });
  let err = ''; p.stderr.on('data', d => { err += d; });
  const fin = new Promise(r => p.on('close', code => r({ code, err })));
  return { async write(b) { if (!p.stdin.write(b)) await new Promise(r => p.stdin.once('drain', r)); }, end() { p.stdin.end(); return fin; } };
}

async function renderizar(nav, tomas) {
  for (const n of tomas) {
    if (libreGB('E:/') < 1.2) throw new Error(`queda poco espacio en el disco del usuario: ${libreGB('E:/').toFixed(2)} GB`);
    const count = await nav.ev(`__R.count(${n})`), etiqueta = await nav.ev(`__R.label(${n})`);
    const viejo = existente(n); if (viejo) fs.unlinkSync(base + viejo);
    const nombre = `${pre}${nn(n)}_${slug(etiqueta)}_PRORES4444.mov`, enc = codificador(base + nombre);
    for (let f = 0; f < count; f++) {
      await nav.ev(`__R.set(${n},${f})`);
      const r = await nav.send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: P.ancho, height: P.alto, scale: 1 }, fromSurface: true });
      await enc.write(Buffer.from(r.data, 'base64'));
    }
    const res = await enc.end(); if (res.code) throw new Error(res.err);
    console.log(`T${nn(n)} ${count} cuadros ${(fs.statSync(base + nombre).size / 1e6).toFixed(0)} MB`);
  }
}

if (a.worker) {
  const nav = await abrir(+a.puerto);
  try { await renderizar(nav, String(a.tomas).split(',').map(Number)); } finally { await nav.cerrar(); }
} else {
  const nav = await abrir(9340);
  let info;
  try { info = await nav.ev('({total:__R.total, clips:__R.takes.map(n=>({take:n,start:__R.start(n),count:__R.count(n)}))})'); } finally { await nav.cerrar(); }
  const pedidas = a.tomas ? String(a.tomas).split(',').map(Number) : info.clips.map(c => c.take);
  const hechas = n => { const f = existente(n); return f && !a.forzar && !a.tomas; };
  const lista = info.clips.filter(c => pedidas.includes(c.take) && !hechas(c.take)).sort((x, y) => y.count - x.count);
  const enCompleto = a.completo ? info.clips.reduce((x, c) => x + c.count, 0) : 0;
  const necesita = ((lista.reduce((x, c) => x + c.count, 0) + enCompleto) * MB_CUADRO + (a.completo ? info.total * 0.03 : 0)) / 1000;
  console.log(`a renderizar: ${lista.length} gráficas, ~${necesita.toFixed(1)} GB · libre ${libreGB('E:/').toFixed(1)} GB`);
  if (necesita > libreGB('E:/') - 1.2) throw new Error('no alcanza el espacio libre (el Drive cachea en el disco local). Liberá espacio, renderizá por tandas con --tomas o quitá --completo.');
  if (lista.length) {
    const n = Math.max(1, Math.min(+(a.paralelo || 3), lista.length)), grupos = Array.from({ length: n }, () => ({ total: 0, tomas: [] }));
    for (const c of lista) { const g = grupos.reduce((m, x) => x.total < m.total ? x : m); g.total += c.count; g.tomas.push(c.take); }
    const codigos = await Promise.all(grupos.map((g, i) => new Promise(r => spawn(process.execPath, [fileURLToPath(import.meta.url), '--proyecto', a.proyecto, '--worker', '--puerto', String(9341 + i), '--tomas', g.tomas.join(',')], { stdio: 'inherit' }).on('close', r))));
    if (codigos.some(Boolean)) throw new Error('falló al menos un proceso de render');
  }
  const clips = info.clips.map(c => ({ ...c, file: existente(c.take) || null }));
  fs.writeFileSync(base + '../render_manifest.json', JSON.stringify({ fps: P.fps, seqFrames: info.total, clips }, null, 1));
  const falta = clips.filter(c => !c.file);
  console.log(`gráficas listas ${clips.length - falta.length}/${clips.length}${falta.length ? ' · faltan T' + falta.map(c => c.take).join(', T') : ''}`);
  if (a.completo) {
    if (falta.length) throw new Error('para el .mov completo tienen que estar todas');
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'rt-full-')), partes = []; let t = 0;
    // los huecos transparentes se codifican una sola vez (240, 24 y 1 cuadro) y se repiten
    const vacios = {};
    const vacio = k => vacios[k] || (ff(['-f', 'lavfi', '-i', `color=c=black@0.0:s=${P.ancho}x${P.alto}:r=${P.fps},format=yuva444p10le`, '-frames:v', String(k), ...PRORES, vacios[k] = posix(path.join(tmp, `vacio${k}.mov`))]), vacios[k]);
    const hueco = cuadros => { for (const k of [240, 24, 1]) while (cuadros >= k) { partes.push(vacio(k)); cuadros -= k; } };
    clips.sort((x, y) => x.start - y.start).forEach(c => { if (c.start > t) hueco(c.start - t); partes.push(base + c.file); t = c.start + c.count; });
    if (info.total > t) hueco(info.total - t);
    const lst = path.join(tmp, 'lista.txt'); fs.writeFileSync(lst, partes.map(f => `file '${f.replace(/'/g, "'\\''")}'`).join('\n'));
    const full = P.out(`05_ENTREGA/GRAFICAS_RENDER/${P.prefijo}_GRAFICAS_COMPLETO_ALPHA_PRORES4444_V01.mov`);
    ff(['-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', full]);
    fs.rmSync(tmp, { recursive: true, force: true });
    console.log(`completo: ${full} (${(fs.statSync(full).size / 1e9).toFixed(2)} GB)`);
  }
}
