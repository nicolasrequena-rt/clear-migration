// Mide cada toma de voz: duración, silencio inicial y final, ritmo y volumen. Escribe vo.json.
//   node medir-vo.mjs --proyecto proyecto.json
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { argumentos, cargarProyecto, leerJSON, ffmpeg, nn } from './comun.mjs';

export function medirVoz(P, { salida = true } = {}) {
  const tomas = leerJSON(P.abs(P.tomas || '04_WIP/EDITS/tomas.json'));
  const filas = [], faltan = [];
  for (const s of tomas) {
    const f = P.abs(P.llenar(P.vo.patron, { nn: nn(s.n) }));
    if (!fs.existsSync(f)) { faltan.push(s.n); continue; }
    const err = spawnSync(ffmpeg(), ['-hide_banner', '-i', f, '-af', 'silencedetect=noise=-45dB:d=0.15,volumedetect', '-f', 'null', '-']).stderr.toString();
    const d = err.match(/Duration: (\d+):(\d+):([\d.]+)/), dur = +d[1] * 3600 + +d[2] * 60 + +d[3];
    const ini = [...err.matchAll(/silence_start: (-?[\d.]+)/g)].map(m => +m[1]), fin = [...err.matchAll(/silence_end: ([\d.]+)/g)].map(m => +m[1]);
    const lead = ini.length && ini[0] <= 0.05 ? fin[0] : 0;
    const uf = fin.at(-1), ui = ini.at(-1);
    const tail = ui !== undefined && (uf === undefined || ui > uf || dur - uf < 0.06) ? dur - ui : 0;
    const palabras = s.texto.trim() ? s.texto.trim().split(/\s+/).length : 0;
    filas.push({ n: s.n, seg: s.seg, dur, lead, tail, voz: dur - lead - tail, max: +(err.match(/max_volume: (-?[\d.]+)/) || [])[1], media: +(err.match(/mean_volume: (-?[\d.]+)/) || [])[1], palabras });
  }
  if (salida) fs.writeFileSync(P.out('04_WIP/EDITS/vo.json'), JSON.stringify(filas, null, 1));
  return { filas, faltan };
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())) {
  const a = argumentos(), P = cargarProyecto(a.proyecto);
  const { filas, faltan } = medirVoz(P);
  for (const r of filas) {
    const avisos = [r.voz > r.seg && `más larga que la toma (+${(r.voz - r.seg).toFixed(1)} s)`, r.palabras / r.voz > 3.2 && 'apurada', r.palabras / r.voz < 1.4 && 'muy lenta', r.max > -0.5 && 'satura'].filter(Boolean);
    console.log(`T${nn(r.n)}  audio ${r.dur.toFixed(2)} s  voz ${r.voz.toFixed(2)} s  ${(r.palabras / r.voz).toFixed(2)} pal/s  pico ${r.max} dB ${avisos.join(', ')}`);
  }
  console.log(`archivos ${filas.length} · faltan ${faltan.join(', ') || 'ninguno'} · total de audio ${filas.reduce((x, r) => x + r.dur, 0).toFixed(1)} s`);
}
