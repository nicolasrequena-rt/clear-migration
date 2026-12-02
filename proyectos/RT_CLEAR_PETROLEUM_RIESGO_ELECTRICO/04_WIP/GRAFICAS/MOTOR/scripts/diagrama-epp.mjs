// Diagrama de EPP sobre el plano de cuerpo entero (toma 51B): íconos con línea a cada elemento.
//   node callouts.mjs salida.mov
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { pathToFileURL, fileURLToPath } from 'node:url';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const salida = process.argv[2];
const N = 132;
if (fs.existsSync(salida)) throw new Error('la salida ya existe');

const ICONO = {
  casco: '<path d="M18 66c0-22 14-38 32-38s32 16 32 38"/><path d="M42 29v-6h16v6"/><path d="M50 30v20"/><path d="M10 68h80v8H10z"/>',
  ojos: '<path d="M14 40h30v16c0 6-5 10-11 10h-8c-6 0-11-4-11-10z"/><path d="M56 40h30v16c0 6-5 10-11 10h-8c-6 0-11-4-11-10z"/><path d="M44 46q6-6 12 0"/><path d="M14 44L6 36M86 44l8-8"/>',
  oidos: '<path d="M22 56V46c0-17 12-28 28-28s28 11 28 28v10"/><rect x="13" y="52" width="19" height="30" rx="8"/><rect x="68" y="52" width="19" height="30" rx="8"/>',
  ropa: '<path d="M37 14l13 9 13-9 19 11-6 21-9-4v44H33V42l-9 4-6-21z"/><path d="M50 23v63M33 62h34"/>',
  guantes: '<path d="M33 86V70L19 50c-3-5 3-10 8-6l8 9V24c0-7 9-7 9 0v22V18c0-7 10-7 10 0v28V23c0-7 9-7 9 0v26V34c0-6 9-6 9 0v30c0 8-4 12-7 16v6z"/><path d="M33 74h32"/>',
  calzado: '<path d="M30 16h26v34c8 8 28 8 30 22v6H22V62c6-6 8-14 8-22z"/><path d="M22 78v8h64v-8"/><path d="M44 28h12M44 40h12"/>',
};
// cx, cy: centro del ícono; pts: recorrido de la línea hasta el elemento; en: cuadro de entrada
const L = [
  { k: 'casco', t: ['CASCO'], cx: 540, cy: 130, pts: [[912, 92]], en: 6 },
  { k: 'ojos', t: ['PROTECCIÓN', 'OCULAR'], cx: 540, cy: 380, pts: [[800, 150], [926, 150]], en: 12 },
  { k: 'guantes', t: ['GUANTES', 'DIELÉCTRICOS'], cx: 540, cy: 720, pts: [[812, 596]], en: 26 },
  { k: 'oidos', t: ['PROTECCIÓN', 'AUDITIVA'], cx: 1380, cy: 230, pts: [[1038, 172]], en: 43, rojo: true },
  { k: 'ropa', t: ['ROPA DE', 'TRABAJO'], cx: 1380, cy: 560, pts: [[1075, 590]], en: 73, rojo: true },
  { k: 'calzado', t: ['CALZADO', 'DE SEGURIDAD'], cx: 1380, cy: 870, pts: [[1082, 1030]], en: 18 },
];
const R = 76;
const grupos = L.map((e, i) => {
  const [p0] = e.pts;
  const ang = Math.atan2(p0[1] - e.cy, p0[0] - e.cx), ini = [e.cx + Math.cos(ang) * (R + 6), e.cy + Math.sin(ang) * (R + 6)];
  const d = 'M' + [ini, ...e.pts].map((p) => p.map((v) => v.toFixed(1)).join(' ')).join(' L');
  const fin = e.pts.at(-1), izq = e.cx < 960, tx = e.cx + (izq ? -(R + 26) : R + 26);
  const y0 = e.cy + 14 - (e.t.length - 1) * 23;
  const texto = e.t.map((s, j) => `<text x="${tx}" y="${y0 + j * 47}" text-anchor="${izq ? 'end' : 'start'}">${s}</text>`).join('');
  return `<g id="g${i}">
<path class="ln" id="l${i}" d="${d}" pathLength="1"/>
<circle class="pt" id="p${i}" cx="${fin[0]}" cy="${fin[1]}" r="9" fill="${e.rojo ? '#D41920' : '#ffffff'}"/>
<g id="c${i}"><circle cx="0" cy="0" r="${R}" fill="${e.rojo ? '#D41920' : '#00485a'}" stroke="#ffffff" stroke-width="5"/>
<g transform="translate(-50 -50)" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">${ICONO[e.k]}</g></g>
<g id="t${i}" class="tx">${texto}</g>
</g>`;
}).join('\n');
const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@800&display=swap" rel="stylesheet">
<style>html,body{margin:0;background:transparent;overflow:hidden}svg{display:block}
.ln{fill:none;stroke:#fff;stroke-width:3.5;stroke-dasharray:1 1;stroke-linecap:round}
.tx text{font:800 38px Montserrat,sans-serif;letter-spacing:.04em;fill:#fff;paint-order:stroke;stroke:rgba(0,20,28,.55);stroke-width:7px;stroke-linejoin:round}</style></head><body>
<svg width="1920" height="1080" viewBox="0 0 1920 1080">${grupos}</svg>
<script>
const L=${JSON.stringify(L.map((e) => ({ cx: e.cx, cy: e.cy, en: e.en })))}, N=${N};
const c=(v)=>Math.min(1,Math.max(0,v)), out=(t)=>1-Math.pow(1-t,3), back=(t)=>1+2.7*Math.pow(t-1,3)+1.7*Math.pow(t-1,2);
const $=(i)=>document.getElementById(i);
window.__T={set(f){
  const sale=c((N-1-f)/5);
  L.forEach((e,i)=>{
    const a=c((f-e.en)/9), b=c((f-e.en-4)/9), d=c((f-e.en-11)/4), tx=c((f-e.en-5)/9);
    $('g'+i).setAttribute('opacity', (f<e.en?0:1)*sale);
    $('c'+i).setAttribute('transform','translate('+e.cx+' '+e.cy+') scale('+Math.max(0.001,back(a))+')');
    $('l'+i).style.strokeDashoffset=1-out(b); $('l'+i).style.opacity=b>0?1:0;
    $('p'+i).setAttribute('opacity',d);
    const dx=(e.cx<960?1:-1)*(1-out(tx))*30;
    $('t'+i).setAttribute('opacity',tx); $('t'+i).setAttribute('transform','translate('+dx+' 0)');
  });
  return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(1))));
}};
</script></body></html>`;
const dir = path.dirname(fileURLToPath(import.meta.url));
fs.writeFileSync(path.join(dir, 'callouts.html'), html);
const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'rt-edge-'));
const proc = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ['--headless=new', '--remote-debugging-port=9399', `--user-data-dir=${perfil}`, '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--window-size=1920,1080', 'about:blank'], { stdio: 'ignore' });
let t; for (let i = 0; i < 60 && !t; i++) { await sleep(500); try { t = (await (await fetch('http://127.0.0.1:9399/json/list')).json()).find((x) => x.type === 'page'); } catch {} }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => { ws.onopen = r; });
let id = 0; const esp = new Map();
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && esp.has(m.id)) { esp.get(m.id)(m); esp.delete(m.id); } };
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; esp.set(i, (m) => (m.error ? rej(new Error(m.error.message)) : res(m.result))); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (x) => { const r = await send('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception.description); return r.result.value; };
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
await send('Page.navigate', { url: pathToFileURL(path.join(dir, 'callouts.html')).href });
for (let i = 0; ; i++) { await sleep(300); if (await ev('typeof window.__T') === 'object') break; if (i > 60) throw new Error('no cargó'); }
const fuente = await ev("document.fonts.load('800 38px Montserrat').then(()=>document.fonts.ready).then(()=>document.fonts.check('800 38px Montserrat') && [...document.fonts].some(f=>f.family.includes('Montserrat') && f.status==='loaded'))");
if (!fuente) throw new Error('Montserrat no cargó');
const enc = spawn('C:/Users/PC/Documents/ShareX/Tools/ffmpeg.exe', ['-v', 'error', '-f', 'image2pipe', '-framerate', '24', '-c:v', 'png', '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuva444p10le', '-c:v', 'prores_ks', '-profile:v', '4444', '-vendor', 'apl0', '-qscale:v', '6', '-alpha_bits', '16', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-r', '24', salida], { stdio: ['pipe', 'inherit', 'inherit'] });
for (let f = 0; f < N; f++) {
  await ev(`__T.set(${f})`);
  const r = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1920, height: 1080, scale: 1 }, fromSurface: true });
  if (!enc.stdin.write(Buffer.from(r.data, 'base64'))) await new Promise((ok) => enc.stdin.once('drain', ok));
}
enc.stdin.end();
const cod = await new Promise((ok) => enc.on('close', ok));
ws.close(); proc.kill(); await sleep(800); try { fs.rmSync(perfil, { recursive: true, force: true }); } catch {}
if (cod) throw new Error('falló la codificación');
console.log('ok', salida);
process.exit(0);
