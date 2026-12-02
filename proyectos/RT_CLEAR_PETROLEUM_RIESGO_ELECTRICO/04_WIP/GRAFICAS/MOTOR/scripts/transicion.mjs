// Transición de marca: barrido diagonal rojo y petróleo con el logo. 28 cuadros; el corte va en el cuadro 14.
//   node transicion.mjs salida.mov
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { pathToFileURL, fileURLToPath } from 'node:url';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const salida = process.argv[2];
if (fs.existsSync(salida)) throw new Error('la salida ya existe');
const logos = fs.readFileSync('H:/Shared drives/028_CLEAR_PETROLEUM/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO/04_WIP/GRAFICAS/MOTOR/assets/motor/logos.svg.html', 'utf8');
const html = `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:transparent;overflow:hidden}svg.s{display:block}</style></head><body>${logos}
<svg class="s" width="1920" height="1080" viewBox="0 0 1920 1080">
<defs><radialGradient id="pet" cx="960" cy="450" r="1250" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#0b4b5c"/><stop offset=".55" stop-color="#003745"/><stop offset="1" stop-color="#00222c"/></radialGradient></defs>
<polygon id="rojo" fill="#D41920"/><polygon id="petro" fill="url(#pet)"/>
<g id="marca" opacity="0"><use href="#logow" x="-300" y="-107" width="600" height="213"/></g>
</svg>
<script>
document.querySelectorAll('#logow path').forEach(p=>p.setAttribute('fill','#ffffff'));
const S=320, c=(v)=>Math.min(1,Math.max(0,v)), io=(t)=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2, L=(a,b,t)=>a+(b-a)*t;
const pol=(a,b)=>[[a+S,0],[b+S,0],[b,1080],[a,1080]].map(p=>p.join(',')).join(' ');
window.__T={set(f){
  const front=L(-S-190,2080,io(c(f/12))), back=L(-S-60,2100,io(c((f-16)/11)));
  petro.setAttribute('points',pol(back,Math.max(back,front)));
  rojo.setAttribute('points',pol(back-120,Math.max(back-120,front+130)));
  const o=c((f-7)/5)*c((20-f)/4), s=.86+.14*io(c((f-7)/9));
  marca.setAttribute('opacity',o); marca.setAttribute('transform','translate('+(960+(f-14)*3)+' 540) scale('+s+')');
  return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(1))));
}};
</script></body></html>`;
const dir = path.dirname(fileURLToPath(import.meta.url));
fs.writeFileSync(path.join(dir, 'transicion.html'), html);
const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'rt-edge-'));
const proc = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ['--headless=new', '--remote-debugging-port=9398', `--user-data-dir=${perfil}`, '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--window-size=1920,1080', 'about:blank'], { stdio: 'ignore' });
let t; for (let i = 0; i < 60 && !t; i++) { await sleep(500); try { t = (await (await fetch('http://127.0.0.1:9398/json/list')).json()).find((x) => x.type === 'page'); } catch {} }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => { ws.onopen = r; });
let id = 0; const esp = new Map();
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && esp.has(m.id)) { esp.get(m.id)(m); esp.delete(m.id); } };
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; esp.set(i, (m) => (m.error ? rej(new Error(m.error.message)) : res(m.result))); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (x) => { const r = await send('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception.description); return r.result.value; };
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
await send('Page.navigate', { url: pathToFileURL(path.join(dir, 'transicion.html')).href });
for (let i = 0; ; i++) { await sleep(300); if (await ev('typeof window.__T') === 'object') break; if (i > 60) throw new Error('no cargó'); }
const enc = spawn('C:/Users/PC/Documents/ShareX/Tools/ffmpeg.exe', ['-v', 'error', '-f', 'image2pipe', '-framerate', '24', '-c:v', 'png', '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuva444p10le', '-c:v', 'prores_ks', '-profile:v', '4444', '-vendor', 'apl0', '-qscale:v', '6', '-alpha_bits', '16', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-r', '24', salida], { stdio: ['pipe', 'inherit', 'inherit'] });
for (let f = 0; f < 28; f++) {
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
