// Controla cada gráfica renderizada: cantidad de cuadros y canal alfa leído sin conversiones.
//   node verificar-graficas.mjs --proyecto proyecto.json
// Importante: no medir el alfa con filtros de conversión (limitan el rango y engañan): se lee el plano crudo.
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { argumentos, cargarProyecto, ffmpeg, medir, nn } from './comun.mjs';

const a = argumentos(), P = cargarProyecto(a.proyecto);
const mf = P.abs('05_ENTREGA/GRAFICAS_RENDER/render_manifest.json');
if (!fs.existsSync(mf)) { console.error('No hay render_manifest.json: corré primero render-prores.mjs'); process.exit(1); }
const man = JSON.parse(fs.readFileSync(mf, 'utf8'));
const dir = P.abs('05_ENTREGA/GRAFICAS_RENDER/INDIVIDUALES');
const problemas = []; let total = 0;
for (const c of man.clips) {
  if (!c.file) { problemas.push(`T${nn(c.take)}: sin archivo`); continue; }
  const f = `${dir}/${c.file}`, info = medir(f), pf = (info.texto.match(/yuva444p\d+le/) || [])[0];
  if (!pf) { problemas.push(`T${nn(c.take)}: sin canal alfa`); continue; }
  const dec = spawnSync(ffmpeg(), ['-v', 'error', '-i', f, '-map', '0:v', '-progress', 'pipe:1', '-f', 'null', '-'], { maxBuffer: 1 << 26 });
  const cuadros = +([...dec.stdout.toString().matchAll(/^frame=(\d+)/gm)].pop() || [0, 0])[1];
  total += cuadros;
  if (dec.status || dec.stderr.toString().trim()) problemas.push(`T${nn(c.take)}: error al decodificar`);
  if (cuadros !== c.count) problemas.push(`T${nn(c.take)}: ${cuadros} cuadros, esperados ${c.count}`);
  const bits = +pf.match(/p(\d+)le/)[1], max = (1 << bits) - 1, W = info.w, H = info.h;
  let pico = 0, minimo = max;
  for (const k of [Math.floor(cuadros * 0.5), Math.floor(cuadros * 0.75)]) {
    const r = spawnSync(ffmpeg(), ['-v', 'error', '-i', f, '-vf', `select='eq(n,${k})'`, '-frames:v', '1', '-pix_fmt', pf, '-f', 'rawvideo', '-'], { maxBuffer: 1 << 28 });
    const alfa = new Uint16Array(r.stdout.buffer, r.stdout.byteOffset + W * H * 6, W * H);
    for (const v of alfa) { if (v > pico) pico = v; if (v < minimo) minimo = v; }
  }
  const opaca = minimo >= max * 0.99;
  if (pico < max * 0.9) problemas.push(`T${nn(c.take)}: no llega a ser opaca (alfa máximo ${pico}/${max})`);
  console.log(`T${nn(c.take)} ${cuadros}/${c.count} cuadros · alfa ${minimo}–${pico} de ${max}${opaca ? ' (placa a pantalla completa)' : minimo > max * 0.02 ? '  <- fondo no transparente' : ''}`);
  if (!opaca && minimo > max * 0.02) problemas.push(`T${nn(c.take)}: el fondo no queda transparente`);
}
console.log(`archivos ${man.clips.length} · cuadros ${total} · problemas: ${problemas.length ? '\n  ' + problemas.join('\n  ') : 'ninguno'}`);
process.exit(problemas.length ? 2 : 0);
