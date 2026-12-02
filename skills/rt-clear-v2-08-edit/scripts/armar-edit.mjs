// Calcula el edit (en cuadros) con aire en la voz, crea las imágenes provisorias de las tomas sin video
// y ajusta el largo de la música. Escribe edit.json.
//   node armar-edit.mjs --proyecto proyecto.json
import fs from 'node:fs';
import path from 'node:path';
import { argumentos, cargarProyecto, leerJSON, ff, medir, nn, posix } from './comun.mjs';
import { medirVoz } from './medir-vo.mjs';

const a = argumentos(), P = cargarProyecto(a.proyecto), FPS = P.fps, fr = s => Math.round(s * FPS);
const T = { entrada: 0.5, cola: 0.6, aire: 1.0, respiroModulo: 1.0, final: 3.0, ...(P.tiempos || {}) };
const tomas = leerJSON(P.abs(P.tomas || '04_WIP/EDITS/tomas.json')).sort((x, y) => x.n - y.n);
const N = tomas.at(-1).n;
const voz = medirVoz(P);
if (voz.faltan.length) throw new Error('faltan archivos de voz en las tomas ' + voz.faltan.join(', '));
const modulos = new Set(P.modulos || tomas.filter((t, i) => i > 0 && t.modulo !== tomas[i - 1].modulo).map(t => t.n));
const relativa = f => { for (const base of [P.salida, P.raiz]) if (f.startsWith(base + '/')) return f.slice(base.length + 1); return f; };

// ---- clips elegidos: tabla «Clips finales» + excepciones del proyecto
const clips = {};
const C = P.clips || {};
if (C.tabla) {
  const md = fs.readFileSync(P.abs(C.tabla), 'utf8'), i = md.indexOf('## Clips finales');
  if (i < 0) throw new Error('El documento ' + C.tabla + ' no tiene la sección «## Clips finales»');
  for (const m of md.slice(i).matchAll(/^\| (\d+) \| `([^`]+\.(?:mp4|mov))` \|([^|]*)\|/gm)) {
    const r = m[3].match(/([\d.,]+)\s*a\s*([\d.,]+)\s*s/);
    clips[+m[1]] = { archivo: (C.carpeta || '') + m[2], rango: r ? [parseFloat(r[1].replace(',', '.')), parseFloat(r[2].replace(',', '.'))] : [0, 9999] };
  }
}
for (const [n, f] of Object.entries(C.archivos || {})) clips[+n] = { rango: [0, 9999], ...(clips[+n] || {}), archivo: f };
for (const [n, r] of Object.entries(C.rangos || {})) if (clips[+n]) clips[+n].rango = r;

// ---- línea de tiempo
const S = {}; let t = 0, finVoz = -fr(T.aire); const sigue = [], cortos = [];
for (const s of tomas) {
  const n = s.n, d = voz.filas.find(x => x.n === n);
  const vi = fr(Math.max(0, d.lead - 0.04)), vo = Math.min(Math.floor(d.dur * FPS), fr(d.dur - Math.max(0, d.tail - 0.1))), vl = vo - vi;
  const mod = modulos.has(n);
  const vs = Math.max(t + fr(T.entrada) + (mod ? fr(T.respiroModulo) : 0), finVoz + fr(T.aire) + (mod ? fr(T.respiroModulo) : 0));
  let clip = null, util = 1e9;
  if (clips[n]) {
    const abs = P.abs(clips[n].archivo);
    if (!fs.existsSync(abs)) throw new Error('no existe el clip de la toma ' + n + ': ' + abs);
    const info = medir(abs), [d0, d1] = clips[n].rango;
    util = Math.floor((Math.min(d1, info.seg) - d0) * FPS) - 1;
    clip = { file: relativa(abs), in: fr(d0), total: Math.floor(info.seg * FPS), w: info.w, h: info.h };
  }
  let len = Math.max(fr(s.seg), vs + vl + fr(T.cola) - t);
  if (n === N) len = Math.max(len, vs + vl + fr(T.final) - t);
  const pedido = len;
  len = Math.min(Math.max(len, vs - t + fr(1.5)), util);
  if (pedido - len >= fr(0.25)) cortos.push(`T${n} (-${((pedido - len) / FPS).toFixed(1)} s)`);
  S[n] = { s: t, len, vs, vi, vl, vfile: Math.floor(d.dur * FPS), sec: s.seg, text: s.texto, clip };
  finVoz = vs + vl;
  if (finVoz > t + len && n < N) sigue.push(`T${n} (+${((finVoz - t - len) / FPS).toFixed(1)} s)`);
  t += len;
}
const total = Math.max(t, finVoz + fr(T.final));

// ---- imagen fija con acercamiento lento para las tomas sin video
const prov = [];
for (const s of tomas) {
  const n = s.n; if (S[n].clip) continue;
  if (!P.provisorias) throw new Error('la toma ' + n + ' no tiene video y proyecto.json no define "provisorias"');
  let v = P.provisorias.version?.[n];
  const patron = x => P.abs(P.llenar(P.provisorias.patron, { nn: nn(n), v: x }));
  if (!v) for (let k = 20; k >= 1; k--) if (fs.existsSync(patron('V' + nn(k)))) { v = 'V' + nn(k); break; }
  const img = patron(v || 'V01');
  if (!fs.existsSync(img)) throw new Error('sin video ni imagen para la toma ' + n + ': ' + img);
  const frames = S[n].len + FPS, f = P.out(`02_PREMIERE_AFTER/PLACEHOLDERS/${P.prefijo}_PROVISORIO_S${nn(n)}_SIN_VIDEO.mp4`);
  const W = P.ancho, H = P.alto;
  ff(['-i', img, '-vf', `scale=${W * 2}:${H * 2}:force_original_aspect_ratio=increase,crop=${W * 2}:${H * 2},zoompan=z='1+0.05*on/${frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${frames}:s=${W}x${H}:fps=${FPS},format=yuv420p`, '-frames:v', String(frames), '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', f]);
  S[n].clip = { file: relativa(f), in: 0, total: frames, w: W, h: H, provisional: true };
  prov.push(n);
}

// ---- música del largo del edit
let musica = null, infoMus = 'sin música configurada';
if (P.musica?.archivo) {
  const src = P.abs(P.llenar(P.musica.archivo)), L = total / FPS, XF = 2;
  const mlen = medir(src).seg, out = P.out(`03_AI/03_MUSICA/${P.prefijo}_MUSICA_EDIT_V01.wav`);
  const salida = ['-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', out];
  if (L > mlen) {
    const hasta = P.musica.repetirDesde ?? Math.round(mlen * 0.55), desde = hasta - (L - (mlen - XF));
    if (desde < 5) throw new Error(`la música dura ${mlen.toFixed(0)} s y el edit ${L.toFixed(0)} s: no alcanza con repetir un tramo; probá un "repetirDesde" más alto o generá más música`);
    ff(['-i', src, '-i', src, '-filter_complex', `[0:a]atrim=0:${hasta},asetpts=PTS-STARTPTS[x];[1:a]atrim=start=${desde.toFixed(3)},asetpts=PTS-STARTPTS[y];[x][y]acrossfade=d=${XF}:c1=tri:c2=tri,apad,atrim=0:${L.toFixed(3)},afade=t=out:st=${(L - 2.5).toFixed(3)}:d=2.5[o]`, '-map', '[o]', ...salida]);
    infoMus = `repite de ${desde.toFixed(1)} a ${hasta} s (empalme cerca de ${Math.floor(hasta / 60)}:${nn(Math.floor(hasta % 60))}; escucharlo)`;
  } else {
    ff(['-i', src, '-af', `atrim=0:${L.toFixed(3)},afade=t=out:st=${Math.max(0, L - 3).toFixed(3)}:d=3`, ...salida]);
    infoMus = 'recortada con fundido final';
  }
  musica = relativa(posix(path.resolve(out)));
}

const destino = P.out(P.edit || '04_WIP/EDITS/edit.json');
fs.writeFileSync(destino, JSON.stringify({ fps: FPS, ancho: P.ancho, alto: P.alto, total, shots: S, music: musica }));
const aires = tomas.slice(1).map((s, i) => (S[s.n].vs - (S[tomas[i].n].vs + S[tomas[i].n].vl)) / FPS);
const mmss = s => `${Math.floor(s / 60)}:${nn(Math.round(s % 60))}`;
console.log(`edit ${mmss(total / FPS)} (${total} cuadros) · guion ${mmss(tomas.reduce((x, s) => x + s.seg, 0))}`);
console.log(`aire entre voces: mínimo ${Math.min(...aires).toFixed(2)} s, promedio ${(aires.reduce((x, y) => x + y, 0) / aires.length).toFixed(2)} s`);
console.log('arranques de módulo:', [...modulos].join(', ') || 'ninguno');
console.log('voz que pasa al plano siguiente:', sigue.join(', ') || 'ninguna');
console.log('planos acortados porque el clip no alcanza:', cortos.join(', ') || 'ninguno');
console.log('tomas con imagen provisoria:', prov.join(', ') || 'ninguna');
console.log('música:', infoMus);
console.log('escrito', destino);
