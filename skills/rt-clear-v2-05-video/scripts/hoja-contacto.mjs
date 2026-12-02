// Hoja de contacto para revisar piezas de un vistazo.
//   Imágenes:  node hoja-contacto.mjs <carpeta> --salida hoja.jpg [--filtro S0] [--columnas 4]
//   Videos:    cada fila es un clip con 4 cuadros (inicio, 1/3, 2/3, final); sirve para el control de calidad
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { argumentos, ff, medir, posix } from './comun.mjs';

const a = argumentos(), dir = a._[0];
if (!dir || !a.salida) { console.error('Uso: node hoja-contacto.mjs <carpeta> --salida <hoja.jpg> [--filtro texto] [--columnas 4]'); process.exit(1); }
const files = fs.readdirSync(dir).filter(f => /\.(png|jpe?g|webp|mp4|mov)$/i.test(f) && (!a.filtro || f.includes(a.filtro)))
  .sort((x, y) => x.localeCompare(y, undefined, { numeric: true }));
if (!files.length) { console.error('No hay archivos que mostrar'); process.exit(1); }
const videos = files.filter(f => /\.(mp4|mov)$/i.test(f)), imagenes = files.filter(f => !/\.(mp4|mov)$/i.test(f));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hoja-'));
const celdas = []; const W = 384, H = 216;
const escala = `scale=${W}:${H}:force_original_aspect_ratio=decrease,pad=${W}:${H}:(ow-iw)/2:(oh-ih)/2:color=black`;
const orden = [];
if (videos.length) {
  for (const f of videos) {
    const full = path.join(dir, f), { seg } = medir(full);
    [0, 0.33, 0.66, 0.97].forEach(p => { const o = path.join(tmp, `${String(celdas.length).padStart(4, '0')}.png`); ff(['-ss', (seg * p).toFixed(3), '-i', full, '-vf', escala, '-frames:v', '1', o]); celdas.push(o); });
    orden.push(f);
  }
} else {
  for (const f of imagenes) { const o = path.join(tmp, `${String(celdas.length).padStart(4, '0')}.png`); ff(['-i', path.join(dir, f), '-vf', escala, '-frames:v', '1', o]); celdas.push(o); orden.push(f); }
}
const cols = videos.length ? 4 : +(a.columnas || 4), porHoja = cols * (videos.length ? 8 : 6);
const salidas = [];
for (let h = 0; h * porHoja < celdas.length; h++) {
  const lote = celdas.slice(h * porHoja, (h + 1) * porHoja);
  const sub = path.join(tmp, 'h' + h); fs.mkdirSync(sub);
  lote.forEach((c, i) => fs.copyFileSync(c, path.join(sub, `${String(i).padStart(4, '0')}.png`)));
  const out = celdas.length > porHoja ? a.salida.replace(/(\.\w+)$/, `_${h + 1}$1`) : a.salida;
  ff(['-framerate', '1', '-i', posix(path.join(sub, '%04d.png')), '-vf', `tile=${cols}x${Math.ceil(lote.length / cols)}:padding=4:color=white`, '-frames:v', '1', '-q:v', '3', out]);
  salidas.push(out);
}
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`${orden.length} archivos -> ${salidas.join(', ')}`);
console.log(`Orden (${videos.length ? 'una fila por clip' : 'de izquierda a derecha'}):`);
orden.forEach((f, i) => console.log(`  ${i + 1}. ${f}`));
