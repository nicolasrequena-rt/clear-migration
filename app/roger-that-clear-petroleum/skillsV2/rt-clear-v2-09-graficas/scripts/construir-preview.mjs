// Arma GRAFICAS_PREVIEW.html (vista previa sincronizada y fuente del render) con el motor aprobado.
//   node construir-preview.mjs --proyecto proyecto.json [--edit edit-sync.json] [--sin-medios]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { argumentos, cargarProyecto, leerEdit, leerJSON, leerDatosGraficas, calcularMomentos, urlDesde, ff, nn, posix } from './comun.mjs';

const a = argumentos(), P = cargarProyecto(a.proyecto);
const motor = path.join(path.dirname(fileURLToPath(import.meta.url)), '../assets/motor');
const E = leerEdit(P, a.edit);
const tomas = leerJSON(P.abs(P.tomas || '04_WIP/EDITS/tomas.json'));
const datos = P.abs(P.graficas?.datos || '04_WIP/GRAFICAS/graficas-datos.js');
const { G, tomas: momentos } = leerDatosGraficas(datos);
E.moments = calcularMomentos(E, G, E.fps); delete E.numeros;

// cada disparador «at» tiene que aparecer en la voz de su toma; si no, la gráfica entra al principio
const textos = Object.fromEntries(tomas.map(t => [t.n, t.texto])), sinPalabra = [];
for (const n of momentos) {
  const ver = (at, que) => {
    if (!at) return; const [k, re] = Array.isArray(at) ? at : [n, at];
    if (!(textos[k] || '').match(new RegExp(re.source, 'i'))) sinPalabra.push(`T${n} ${que}: /${re.source}/ no está en la voz de la toma ${k}`);
  };
  for (const it of G[n].items) {
    ['at', 'subAt', 'atBad', 'atOk'].forEach(k => !Array.isArray(it[k]) || typeof it[k][0] === 'number' ? ver(it[k], k) : it[k].forEach(x => ver(x, k)));
    for (const lista of [it.rows, it.cards, it.lines, it.tags]) for (const x of lista || []) ver(x.at, x.t || x.v || '');
  }
}

const out = P.out('04_WIP/GRAFICAS/GRAFICAS_PREVIEW.html'), dir = path.dirname(out);
const hay = r => r && fs.existsSync(P.abs(r));
const medios = !a['sin-medios'];
const SHOTS = tomas.map(s => { const v = P.llenar(P.vo.patron, { nn: nn(s.n) }); return { n: s.n, sec: s.seg, text: s.texto, audio: medios && hay(v) ? urlDesde(dir, P.abs(v)) : '' }; });
const CLIPS = {}, POSTERS = {}, faltan = [], provisorias = [];
for (const [n, s] of Object.entries(E.shots)) {
  if (s.clip?.provisional) provisorias.push(+n);
  if (!medios) continue;
  const archivo = E.referencia || s.clip?.file, desde = (E.referencia ? s.s : s.clip?.in || 0) / E.fps;
  if (!hay(archivo)) { faltan.push(+n); continue; }
  CLIPS[n] = { src: urlDesde(dir, P.abs(archivo)), start: desde, end: desde + s.len / E.fps };
  const jpg = path.join(dir, 'frames', `S${nn(+n)}.jpg`);
  if (!fs.existsSync(jpg) || a.cuadros) {
    fs.mkdirSync(path.dirname(jpg), { recursive: true });
    ff(['-ss', (desde + s.len / E.fps * 0.7).toFixed(3), '-i', P.abs(archivo), '-vf', 'scale=960:540:force_original_aspect_ratio=increase,crop=960:540', '-frames:v', '1', '-q:v', '4', jpg]);
  }
  if (fs.existsSync(jpg)) POSTERS[n] = `frames/S${nn(+n)}.jpg`;
}
const MUSIC = medios && hay(E.music) ? urlDesde(dir, P.abs(E.music)) : '';
const CFG = { titulo: P.titulo, pie: P.graficas?.pie || 'Salud Ocupacional', musicaDb: P.musica?.nivelDb ?? -15, provisorias };
const lee = f => fs.readFileSync(path.join(motor, f), 'utf8');
const json = v => JSON.stringify(v).replace(/</g, '\\u003c');
const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Clear Petroleum · ${P.titulo.replace(/</g, '')} · Gráficas</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>${lee('estilos.css')}${medios ? '' : '\n.stage{background:linear-gradient(180deg,#8fb0c4 0%,#c9b79a 55%,#6f6558 100%)}'}</style>
</head>
<body>
${lee('logos.svg.html')}<div id="root"></div>
<script>
const SHOTS=${json(SHOTS)};
const EDIT=${json(E)};
const CLIPS=${json(CLIPS)};
const POSTERS=${json(POSTERS)};
const MUSIC=${json(MUSIC)};
const CFG=${json(CFG)};
const STAGES=[];
${fs.readFileSync(datos, 'utf8')}
${lee('motor.js')}
${lee('app.js')}
</script>
</body>
</html>
`;
new Function(html.slice(html.indexOf('<script>') + 8, html.lastIndexOf('</script>')));
fs.writeFileSync(out, html);
console.log(`vista previa: ${posix(out)}`);
console.log(`gráficas ${momentos.length} · cuadros ${momentos.reduce((x, n) => x + E.moments[n].count, 0)} · tomas con video ${Object.keys(CLIPS).length}${faltan.length ? ' · sin medios: ' + faltan.join(', ') : ''}`);
const cortas = momentos.filter(n => E.moments[n].count < E.fps * 2);
if (cortas.length) console.log('gráficas de menos de 2 s (revisar):', cortas.join(', '));
console.log('disparadores que no coinciden:', sinPalabra.length ? '\n  ' + sinPalabra.join('\n  ') : 'ninguno');
