// Une todas las tomas en un mp3 (medio segundo entre tomas) para escucharlas de corrido.
//   node unir-vo.mjs --proyecto proyecto.json
import fs from 'node:fs';
import { argumentos, cargarProyecto, leerJSON, ff, medir, nn } from './comun.mjs';

const a = argumentos(), P = cargarProyecto(a.proyecto);
const tomas = leerJSON(P.abs(P.tomas || '04_WIP/EDITS/tomas.json'));
const files = tomas.map(s => P.abs(P.llenar(P.vo.patron, { nn: nn(s.n) }))).filter(f => fs.existsSync(f));
if (!files.length) throw new Error('No hay archivos de voz');
const out = P.out(`03_AI/02_VO/${P.prefijo}_VO_COMPLETA_ESCUCHA_V01.mp3`);
const f = files.map((_, i) => `[${i}:a]aresample=44100,aformat=channel_layouts=mono,apad=pad_dur=0.5[a${i}]`).join(';') + ';' + files.map((_, i) => `[a${i}]`).join('') + `concat=n=${files.length}:v=0:a=1[o]`;
ff([...files.flatMap(x => ['-i', x]), '-filter_complex', f, '-map', '[o]', '-b:a', '160k', out]);
console.log(`${files.length}/${tomas.length} tomas · ${medir(out).seg.toFixed(1)} s · ${out}`);
