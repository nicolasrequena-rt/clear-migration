// Congela una zona del fondo siguiendo el acercamiento de cámara: estima escala y desplazamiento de cada cuadro
// con un parche fijo (plantilla) y pega ahí los píxeles del primer cuadro.   node sigue.mjs spec.json salida.mp4
import fs from 'node:fs';
import { spawn } from 'node:child_process';
const FF = 'C:/Users/PC/Documents/ShareX/Tools/ffmpeg.exe';
const W = 1280, H = 720, N = W * H, F = N * 3;
const [a, b] = process.argv.slice(2);
const spec = JSON.parse(fs.readFileSync(a, 'utf8'));
if (fs.existsSync(b)) throw new Error('la salida ya existe');
async function* cuadros(clip) {
  const p = spawn(FF, ['-v', 'error', '-i', clip, '-f', 'rawvideo', '-pix_fmt', 'yuv444p', '-'], { stdio: ['ignore', 'pipe', 'inherit'] });
  let buf = Buffer.alloc(F), lleno = 0;
  for await (const t of p.stdout) {
    let o = 0;
    while (o < t.length) {
      const n = Math.min(F - lleno, t.length - o);
      t.copy(buf, lleno, o, o + n); lleno += n; o += n;
      if (lleno === F) { yield buf; buf = Buffer.alloc(F); lleno = 0; }
    }
  }
}
const todos = [];
for await (const f of cuadros(spec.clip)) todos.push(f);
const ref = todos[0];
const bil = (f, base, x, y) => {
  const x0 = Math.max(0, Math.min(W - 2, Math.floor(x))), y0 = Math.max(0, Math.min(H - 2, Math.floor(y)));
  const u = Math.min(1, Math.max(0, x - x0)), v = Math.min(1, Math.max(0, y - y0)), i = base + y0 * W + x0;
  return f[i] * (1 - u) * (1 - v) + f[i + 1] * u * (1 - v) + f[i + W] * (1 - u) * v + f[i + W + 1] * u * v;
};
// puntos de la plantilla: los de más contraste dentro de las cajas
const pts = [];
for (const [x0, y0, x1, y1] of spec.plantilla) for (let y = y0; y < y1; y += 2) for (let x = x0; x < x1; x += 2) {
  const i = y * W + x, g = Math.abs(ref[i + 1] - ref[i - 1]) + Math.abs(ref[i + W] - ref[i - W]);
  if (g > 14) pts.push([x, y, ref[i], g]);
}
pts.sort((p, q) => q[3] - p[3]); pts.length = Math.min(pts.length, 2500);
const costo = (f, s, tx, ty) => {
  const d = new Float32Array(pts.length); let m = 0;
  for (let k = 0; k < pts.length; k++) { d[k] = bil(f, 0, s * pts[k][0] + tx, s * pts[k][1] + ty) - pts[k][2]; m += d[k]; }
  m /= pts.length; let c = 0;
  for (let k = 0; k < pts.length; k++) c += Math.min(30, Math.abs(d[k] - m)); // robusto ante tapados
  return c / pts.length;
};
const [cx, cy] = [pts.reduce((x, p) => x + p[0], 0) / pts.length, pts.reduce((x, p) => x + p[1], 0) / pts.length];
let s = 1, ux = cx, uy = cy; // el centro de la plantilla en el cuadro actual
const est = [];
for (const [n, f] of todos.entries()) {
  const val = (S, X, Y) => costo(f, S, X - S * cx, Y - S * cy);
  let mejor = val(s, ux, uy), paso = [0.006, 3, 3];
  while (paso[1] > 0.1) {
    let cambio = false;
    for (const [ds, dx, dy] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) {
      const S = s + ds * paso[0], X = ux + dx * paso[1], Y = uy + dy * paso[2], c = val(S, X, Y);
      if (c < mejor - 1e-4) { mejor = c; s = S; ux = X; uy = Y; cambio = true; break; }
    }
    if (!cambio) paso = paso.map((p) => p / 2);
  }
  est.push([s, ux, uy, mejor]);
}
// suavizado: el movimiento de cámara es continuo
const suave = est.map((_, n) => [0, 1, 2].map((j) => { let t = 0, w = 0; for (let k = -4; k <= 4; k++) { const m = Math.min(est.length - 1, Math.max(0, n + k)), p = 5 - Math.abs(k); t += est[m][j] * p; w += p; } return t / w; }));
suave[0] = [1, cx, cy];
console.log('plantilla', pts.length, 'puntos · escala final', suave.at(-1)[0].toFixed(3), '· desplazamiento', (suave.at(-1)[1] - cx).toFixed(1), (suave.at(-1)[2] - cy).toFixed(1), '· error', est[0][3].toFixed(1), '→', est.at(-1)[3].toFixed(1));
// máscara en coordenadas del primer cuadro
const pintar = (m, pol, v) => {
  for (let y = 0; y < H; y++) {
    const xs = [];
    for (let i = 0; i < pol.length; i++) { const [x1, y1] = pol[i], [x2, y2] = pol[(i + 1) % pol.length]; if ((y1 <= y && y2 > y) || (y2 <= y && y1 > y)) xs.push(x1 + (x2 - x1) * (y - y1) / (y2 - y1)); }
    xs.sort((p, q) => p - q);
    for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.max(0, Math.ceil(xs[k])); x < Math.min(W, xs[k + 1]); x++) m[y * W + x] = v;
  }
};
const difuminar = (m, r) => {
  const t = new Float32Array(N);
  for (let y = 0; y < H; y++) { let s2 = 0; for (let k = -r; k <= r; k++) s2 += m[y * W + Math.max(0, k)]; for (let x = 0; x < W; x++) { t[y * W + x] = s2 / (2 * r + 1); s2 += m[y * W + Math.min(W - 1, x + r + 1)] - m[y * W + Math.max(0, x - r)]; } }
  for (let x = 0; x < W; x++) { let s2 = 0; for (let k = -r; k <= r; k++) s2 += t[Math.max(0, k) * W + x]; for (let y = 0; y < H; y++) { m[y * W + x] = s2 / (2 * r + 1); s2 += t[Math.min(H - 1, y + r + 1) * W + x] - t[Math.max(0, y - r) * W + x]; } }
};
const mr = new Float32Array(N);
for (const p of spec.incluir) pintar(mr, p, 1);
// la persona del primer cuadro nunca se copia como fondo
for (const p of spec.excluirRef || []) pintar(mr, p, 0);
difuminar(mr, spec.borde ?? 5);
const enc = spawn(FF, ['-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'yuv444p', '-s', `${W}x${H}`, '-r', '24', '-i', '-', '-i', spec.clip,
  '-map', '0:v', '-map', '1:a?', '-c:v', 'libx264', '-crf', '14', '-preset', 'slow', '-pix_fmt', 'yuv420p',
  '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'copy', b], { stdio: ['pipe', 'inherit', 'inherit'] });
const bmask = (x, y) => bil(mr, 0, Math.min(W - 2, Math.max(0, x)), Math.min(H - 2, Math.max(0, y)));
for (const [n, f] of todos.entries()) {
  const [S, X, Y] = suave[n], tx = X - S * cx, ty = Y - S * cy;
  const m = new Float32Array(N);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const v = bmask((x - tx) / S, (y - ty) / S); if (v > 0.003) m[y * W + x] = v; }
  const k = spec.excluirT;
  if (k) {
    const seg = n / 24; let i = 0; while (i + 1 < k.length && k[i + 1].t <= seg) i++;
    const A = k[i], B = k[Math.min(i + 1, k.length - 1)], u = B.t > A.t ? Math.min(1, Math.max(0, (seg - A.t) / (B.t - A.t))) : 0;
    const ex = new Float32Array(N); pintar(ex, A.p.map(([x, y], j) => [x + (B.p[j][0] - x) * u, y + (B.p[j][1] - y) * u]), 1); difuminar(ex, 2);
    for (let i2 = 0; i2 < N; i2++) m[i2] *= 1 - ex[i2];
  }
  // igualar la luz con el anillo del borde
  const dif = [0, 0, 0]; let c = 0;
  for (let i = 0; i < N; i += 5) if (m[i] > 0.02 && m[i] < 0.35) {
    const x = ((i % W) - tx) / S, y = (((i / W) | 0) - ty) / S, d0 = f[i] - bil(ref, 0, x, y);
    if (Math.abs(d0) > 14) continue;
    dif[0] += d0; dif[1] += f[N + i] - bil(ref, N, x, y); dif[2] += f[2 * N + i] - bil(ref, 2 * N, x, y); c++;
  }
  const aj = c > 50 ? dif.map((d) => d / c) : [0, 0, 0];
  const out = Buffer.from(f);
  if (n) for (let i = 0; i < N; i++) {
    const w = m[i]; if (w <= 0.003) continue;
    const x = ((i % W) - tx) / S, y = (((i / W) | 0) - ty) / S;
    for (let p = 0; p < 3; p++) { const j = p * N + i, v = Math.min(255, Math.max(0, bil(ref, p * N, x, y) + aj[p])); out[j] = Math.round(f[j] * (1 - w) + v * w); }
  }
  if (!enc.stdin.write(out)) await new Promise((ok) => enc.stdin.once('drain', ok));
}
enc.stdin.end();
if (await new Promise((ok) => enc.on('close', ok))) throw new Error('falló la codificación');
console.log('listo', todos.length, 'cuadros');
