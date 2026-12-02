// Reubica las tomas según un edit que el usuario ya montó: busca cada voz dentro del audio del mp4 exportado
// (correlación de envolventes) y escribe edit-sync.json. Gráficas y XML pueden usarlo con --edit.
//   node sincronizar-con-edit.mjs --proyecto proyecto.json --video "04_WIP/EDITS/<export>.mp4"
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { argumentos, cargarProyecto, leerEdit, ffmpeg, medir, nn } from './comun.mjs';

const a = argumentos(), P = cargarProyecto(a.proyecto), E = leerEdit(P, a.edit), FPS = E.fps;
if (!a.video) throw new Error('Falta --video <edit exportado>');
const video = P.abs(a.video), SR = 8000, HOP = 80, WIN = 160;
const envolvente = f => {
  const b = execFileSync(ffmpeg(), ['-v', 'error', '-i', f, '-vn', '-ac', '1', '-ar', String(SR), '-f', 's16le', '-'], { maxBuffer: 1 << 29 });
  const x = new Int16Array(b.buffer, b.byteOffset, Math.floor(b.length / 2)), n = Math.max(0, Math.floor((x.length - WIN) / HOP)), e = new Float64Array(n);
  for (let i = 0; i < n; i++) { let s = 0; for (let j = 0, o = i * HOP; j < WIN; j++) { const v = x[o + j] / 32768; s += v * v; } e[i] = Math.sqrt(s / WIN); }
  return e;
};
const Ed = envolvente(video), N = Ed.length;
const s1 = new Float64Array(N + 1), s2 = new Float64Array(N + 1);
for (let i = 0; i < N; i++) { s1[i + 1] = s1[i] + Ed[i]; s2[i + 1] = s2[i] + Ed[i] * Ed[i]; }
const res = []; let piso = 0;
for (const n of E.numeros) {
  const V = envolvente(P.abs(P.llenar(P.vo.patron, { nn: nn(n) }))), M = V.length;
  const media = V.reduce((x, y) => x + y, 0) / M, Vc = V.map(v => v - media), nv = Math.sqrt(Vc.reduce((x, y) => x + y * y, 0));
  let mejor = -2, pos = -1;
  // las tomas van en orden: se busca desde donde terminó la anterior (con margen)
  for (let L = Math.max(0, piso - 100); L < N - M; L++) {
    let dot = 0; for (let i = 0; i < M; i++) dot += Vc[i] * Ed[L + i];
    const m1 = s1[L + M] - s1[L], den = nv * Math.sqrt(Math.max(1e-12, s2[L + M] - s2[L] - m1 * m1 / M));
    const r = dot / den; if (r > mejor) { mejor = r; pos = L; }
  }
  const ok = mejor >= 0.6;
  if (ok) piso = pos + M;
  res.push({ n, ok, ncc: mejor, seg: pos / 100 });
  process.stdout.write(ok ? '.' : '?');
}
console.log();
const totalVideo = Math.round(medir(video).seg * FPS);
const S = {};
res.forEach((r, i) => {
  const o = E.shots[r.n];
  const vs = r.ok ? Math.round(r.seg * FPS) + o.vi : null;
  S[r.n] = { ...o, vs };
});
// las no encontradas conservan la distancia que tenían respecto de la anterior
let delta = 0;
for (const n of E.numeros) { if (S[n].vs === null) S[n].vs = E.shots[n].vs + delta; else delta = S[n].vs - E.shots[n].vs; }
const entrada = Math.round((P.tiempos?.entrada ?? 0.5) * FPS);
let previo = -1;
for (const n of E.numeros) { S[n].s = previo < 0 ? 0 : Math.max(previo + 1, S[n].vs - entrada); previo = S[n].s; }
E.numeros.forEach((n, i) => { const sig = E.numeros[i + 1]; S[n].len = (sig ? S[sig].s : totalVideo) - S[n].s; });
const out = P.out('04_WIP/EDITS/edit-sync.json');
fs.writeFileSync(out, JSON.stringify({ ...E, numeros: undefined, total: totalVideo, shots: S, referencia: video }));
const dudosas = res.filter(r => !r.ok);
console.log(`voces ubicadas ${res.length - dudosas.length}/${res.length} · confianza media ${(res.filter(r => r.ok).reduce((x, r) => x + r.ncc, 0) / Math.max(1, res.length - dudosas.length) * 100).toFixed(1)} %`);
console.log('revisar a mano:', dudosas.map(r => `T${r.n} (${(r.ncc * 100).toFixed(0)} %)`).join(', ') || 'ninguna');
console.log('escrito', out);
