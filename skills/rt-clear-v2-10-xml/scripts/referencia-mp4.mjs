// MP4 de referencia (720p) con los mismos datos del XML: video, gráficas con alfa, voz y música.
// Compone toma por toma para no abrir todas las gráficas a la vez (consume demasiada memoria).
//   node referencia-mp4.mjs --proyecto proyecto.json [--version V01] [--edit edit-sync.json] [--tomas 8,9,10]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { argumentos, cargarProyecto, leerEdit, leerDatosGraficas, calcularMomentos, graficasRenderizadas, ffmpeg, ff, nn, posix } from './comun.mjs';

const a = argumentos(), P = cargarProyecto(a.proyecto), E = leerEdit(P, a.edit), FPS = E.fps;
const sec = f => (f / FPS).toFixed(5), parcial = a.tomas ? String(a.tomas).split(',').map(Number) : null;
const N = parcial || E.numeros;
const datos = P.abs(P.graficas?.datos || '04_WIP/GRAFICAS/graficas-datos.js');
const M = fs.existsSync(datos) ? calcularMomentos(E, leerDatosGraficas(datos).G, FPS) : {};
const R = graficasRenderizadas(P);
const tmp = posix(fs.mkdtempSync(path.join(os.tmpdir(), 'rt-ref-')));
const lista = [], tramos = []; let acum = 0;
for (const n of N) {
  const s = E.shots[n], c = s.clip, i = E.numeros.indexOf(n), sig = E.numeros[i + 1];
  const len = (sig ? E.shots[sig].s : E.total) - s.s, seg = `${tmp}/s${nn(n)}.mp4`;
  const args = ['-ss', sec(c.in), '-i', P.abs(c.file)];
  const fc = [`[0:v]scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,fps=${FPS},tpad=stop_mode=clone:stop_duration=${Math.ceil(len / FPS) + 1},setpts=PTS-STARTPTS,format=yuv444p[b0]`];
  let ult = 'b0', k = 0;
  for (const t of Object.keys(M).map(Number)) {
    const m = M[t]; if (!R[t] || m.s >= s.s + len || m.s + m.count <= s.s) continue;
    const salto = Math.max(0, s.s - m.s), demora = Math.max(0, m.s - s.s); k++;
    if (salto) args.push('-ss', sec(salto - 0.5));
    args.push('-threads', '2', '-i', R[t]);
    fc.push(`[${k}:v]setpts=PTS-STARTPTS+${demora}/${FPS}/TB,scale=1280:720,format=yuva444p[g${k}]`);
    fc.push(`[${ult}][g${k}]overlay=eof_action=pass:format=yuv444[b${k}]`); ult = 'b' + k;
  }
  fc.push(`[${ult}]format=yuv420p[v]`);
  ff([...args, '-filter_complex', fc.join(';'), '-map', '[v]', '-an', '-frames:v', String(len), '-c:v', 'libx264', '-preset', 'fast', '-crf', '21', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-video_track_timescale', '12288', seg]);
  lista.push(`file '${seg}'`); tramos.push({ n, desde: s.s, hasta: s.s + len, en: acum }); acum += len;
}
fs.writeFileSync(`${tmp}/lista.txt`, lista.join('\n'));
const args = [], fc = []; let j = 0;
for (const t of tramos) {
  const s = E.shots[t.n];
  args.push('-i', P.abs(P.llenar(P.vo.patron, { nn: nn(t.n) })));
  fc.push(`[${j}:a]atrim=${sec(s.vi)}:${sec(s.vi + s.vl)},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,adelay=${Math.round((t.en + s.vs - t.desde) / FPS * 1000)}:all=1[a${j}]`); j++;
}
let mezcla = Array.from({ length: j }, (_, i) => `[a${i}]`).join(''), entradas = j;
if (E.music) {
  args.push(...(parcial ? ['-ss', sec(tramos[0].desde)] : []), '-i', P.abs(E.music));
  fc.push(`[${j}:a]volume=${P.musica?.nivelDb ?? -15}dB,aresample=48000[mu]`); mezcla += '[mu]'; entradas++;
}
fc.push(`${mezcla}amix=inputs=${entradas}:normalize=0:duration=longest,apad,atrim=0:${sec(acum)}[a]`);
fs.writeFileSync(`${tmp}/filtro.txt`, fc.join(';'));
ff([...args, '-filter_complex_script', `${tmp}/filtro.txt`, '-map', '[a]', '-c:a', 'pcm_s16le', `${tmp}/mix.wav`]);
const pico = (spawnSync(ffmpeg(), ['-hide_banner', '-i', `${tmp}/mix.wav`, '-af', 'volumedetect', '-f', 'null', '-']).stderr.toString().match(/max_volume: [^\r\n]+/) || [''])[0];
const out = P.out(`05_ENTREGA/${P.prefijo}_EDIT_${typeof a.version === 'string' ? a.version : 'V01'}_REFERENCIA${parcial ? '_PARCIAL' : ''}.mp4`);
ff(['-f', 'concat', '-safe', '0', '-i', `${tmp}/lista.txt`, '-i', `${tmp}/mix.wav`, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out]);
const prueba = spawnSync(ffmpeg(), ['-v', 'error', '-i', out, '-map', '0:v', '-c', 'copy', '-progress', 'pipe:1', '-f', 'null', '-']).stdout.toString();
const cuadros = +([...prueba.matchAll(/^frame=(\d+)/gm)].pop() || [0, 0])[1];
ff(['-i', out, '-vf', `fps=${Math.min(1, 48 / (acum / FPS)).toFixed(4)},scale=320:180,tile=6x8`, '-frames:v', '1', '-q:v', '3', out.replace(/\.mp4$/, '_HOJA.jpg')]);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`referencia ${out} (${(fs.statSync(out).size / 1e6).toFixed(0)} MB)`);
console.log(`cuadros ${cuadros} (esperados ${acum}) · mezcla ${pico}`);
console.log(`hoja para revisar: ${out.replace(/\.mp4$/, '_HOJA.jpg')}`);
