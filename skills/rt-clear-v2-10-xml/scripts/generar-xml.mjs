// XML FCP7 (xmeml v4) para Premiere: V1 videos, V2 gráficas con alfa, A1 voz, A2+A3 música, marcadores.
//   node generar-xml.mjs --proyecto proyecto.json [--version V02] [--edit edit-sync.json] [--solo-graficas] [--sin-escala]
import fs from 'node:fs';
import path from 'node:path';
import { argumentos, cargarProyecto, leerEdit, leerJSON, leerDatosGraficas, calcularMomentos, graficasRenderizadas, medir, nn, tc } from './comun.mjs';

const a = argumentos(), P = cargarProyecto(a.proyecto), E = leerEdit(P, a.edit), solo = !!a['solo-graficas'];
const FPS = E.fps, W = P.ancho, H = P.alto, N = E.numeros;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const url = abs => 'file://localhost/' + abs.split('/').map((s, i) => i === 0 ? s.replace(':', '%3a') : encodeURIComponent(s)).join('/');
const RATE = `<rate><timebase>${FPS}</timebase><ntsc>FALSE</ntsc></rate>`;
const VFMT = (w, h) => `<samplecharacteristics>${RATE}<width>${w}</width><height>${h}</height><anamorphic>FALSE</anamorphic><pixelaspectratio>square</pixelaspectratio><fielddominance>none</fielddominance></samplecharacteristics>`;
const usados = [], avisos = [];
const archivo = (id, abs, dur, media) => { usados.push(abs); return `<file id="${id}"><name>${esc(path.basename(abs))}</name><pathurl>${url(abs)}</pathurl>${RATE}<duration>${dur}</duration><media>${media}</media></file>`; };
const clip = ({ id, name, dur, s, e, i, o, f, type, track = 1, extra = '', attr = '' }) => `<clipitem id="${id}"${attr}><name>${esc(name)}</name><enabled>TRUE</enabled><duration>${dur}</duration>${RATE}<start>${s}</start><end>${e}</end><in>${i}</in><out>${o}</out>${f}<sourcetrack><mediatype>${type}</mediatype><trackindex>${track}</trackindex></sourcetrack>${extra}</clipitem>`;
const filtro = (id, nombre, cat, media, pid, pname, max, val) => `<filter><effect><name>${nombre}</name><effectid>${id}</effectid><effectcategory>${cat}</effectcategory><effecttype>${cat}</effecttype><mediatype>${media}</mediatype><parameter><parameterid>${pid}</parameterid><name>${pname}</name><valuemin>0</valuemin><valuemax>${max}</valuemax><value>${val}</value></parameter></effect></filter>`;
const textos = Object.fromEntries(leerJSON(P.abs(P.tomas || '04_WIP/EDITS/tomas.json')).map(t => [t.n, t.texto]));

// ---- gráficas
const datosFile = P.abs(P.graficas?.datos || '04_WIP/GRAFICAS/graficas-datos.js');
let graficas = [];
const render = graficasRenderizadas(P);
if (fs.existsSync(datosFile)) {
  const { G } = leerDatosGraficas(datosFile), M = calcularMomentos(E, G, FPS);
  for (const n of Object.keys(M).map(Number).sort((x, y) => x - y)) {
    if (!render[n]) { avisos.push(`sin render la gráfica de la toma ${n}`); continue; }
    const info = medir(render[n]), cuadros = Math.round(info.seg * FPS);
    if (!info.alfa) throw new Error(`la gráfica T${n} no tiene canal alfa`);
    if (cuadros !== M[n].count) throw new Error(`la gráfica T${n} tiene ${cuadros} cuadros y el edit pide ${M[n].count}: volvé a renderizarla (--tomas ${n})`);
    graficas.push({ n, ...M[n], file: render[n], label: G[n].label });
  }
}
if (solo && !graficas.length) throw new Error('no hay gráficas renderizadas');
const pistasG = [];
for (const g of graficas) { let t = pistasG.find(p => p.at(-1).s + p.at(-1).count <= g.s); if (!t) pistasG.push(t = []); t.push(g); }
const xmlG = pistasG.map(p => p.map(g => clip({ id: 'g-' + nn(g.n), name: `T${nn(g.n)} ${g.label}`, dur: g.count, s: g.s, e: g.s + g.count, i: 0, o: g.count, type: 'video', f: archivo('file-g-' + nn(g.n), g.file, g.count, `<video>${VFMT(1920, 1080)}</video>`), extra: '<alphatype>straight</alphatype>' })).join(''));

// ---- video, voz, música
const v1 = [], vo = [], marcas = []; let musica = '', escalados = 0;
if (!solo) for (const n of N) {
  const s = E.shots[n], c = s.clip, abs = P.abs(c.file);
  const escala = c.w === W && c.h === H ? 0 : Math.ceil(Math.max(W / c.w, H / c.h) * 1000) / 10;
  let len = s.len;
  if (c.in + len > c.total) { len = c.total - c.in; avisos.push(`T${n}: el clip es ${((s.len - len) / FPS).toFixed(1)} s más corto que el plano (queda un hueco)`); }
  const f = !a['sin-escala'] && escala ? (escalados++, filtro('basic', 'Basic Motion', 'motion', 'video', 'scale', 'Scale', 1000, escala)) : '';
  v1.push(clip({ id: 'v-' + nn(n), name: 'S' + nn(n) + (c.provisional ? ' (provisorio, sin video)' : ''), dur: c.total, s: s.s, e: s.s + len, i: c.in, o: c.in + len, type: 'video', f: archivo('file-v-' + nn(n), abs, c.total, `<video>${VFMT(c.w, c.h)}</video>`), extra: f }));
  const voz = P.abs(P.llenar(P.vo.patron, { nn: nn(n) }));
  vo.push(clip({ id: 'vo-' + nn(n), name: 'VO S' + nn(n), dur: s.vfile, s: s.vs, e: s.vs + s.vl, i: s.vi, o: s.vi + s.vl, type: 'audio', f: archivo('file-vo-' + nn(n), voz, s.vfile, '<audio><samplecharacteristics><depth>16</depth><samplerate>44100</samplerate></samplecharacteristics><channelcount>1</channelcount></audio>') }));
}
for (const n of N) marcas.push(`<marker><name>T${nn(n)}</name><comment>${esc(textos[n] || '')}</comment><in>${E.shots[n].s}</in><out>-1</out></marker>`);
if (!solo && E.music) {
  const abs = P.abs(E.music), db = P.musica?.nivelDb ?? -15, nivel = Math.pow(10, db / 20).toFixed(4);
  const links = [1, 2].map(i => `<link><linkclipref>mus-${i}</linkclipref><mediatype>audio</mediatype><trackindex>${i + 1}</trackindex><clipindex>1</clipindex></link>`).join('');
  const def = archivo('file-mus', abs, E.total, '<audio><samplecharacteristics><depth>16</depth><samplerate>48000</samplerate></samplecharacteristics><channelcount>2</channelcount></audio>');
  musica = [1, 2].map(i => `<track currentExplodedTrackIndex="${i - 1}" totalExplodedTrackCount="2" premiereTrackType="Stereo">${clip({ id: 'mus-' + i, name: `Música (${db} dB)`, dur: E.total, s: 0, e: E.total, i: 0, o: E.total, type: 'audio', track: i, attr: ' premiereChannelType="stereo"', f: i === 1 ? def : '<file id="file-mus"/>', extra: filtro('audiolevels', 'Audio Levels', 'audiolevels', 'audio', 'level', 'Level', 3.98109, nivel) + links })}<outputchannelindex>${i}</outputchannelindex></track>`).join('');
}

// ---- controles
for (const [nombre, lista] of [['V1', v1], ['voz', vo], ...xmlG.map((_, i) => ['gráficas ' + (i + 1), pistasG[i].map(g => `<start>${g.s}</start><end>${g.s + g.count}</end>`)])]) {
  let fin = -1; for (const c of lista) { const s = +c.match(/<start>(\d+)/)[1], e = +c.match(/<end>(\d+)/)[1]; if (s < fin || e <= s) throw new Error(`solape en ${nombre}: ${s}-${e}`); fin = e; }
}
const faltan = usados.filter(f => !fs.existsSync(f)); if (faltan.length) throw new Error('faltan archivos: ' + faltan.join(', '));

const tipo = solo ? 'GRAFICAS' : 'EDIT';
const carpeta = solo ? '05_ENTREGA/GRAFICAS_RENDER' : '02_PREMIERE_AFTER';
let version = typeof a.version === 'string' ? a.version : null;
if (!version) for (let k = 1; !version; k++) if (!fs.existsSync(P.abs(`${carpeta}/${P.prefijo}_${tipo}_V${nn(k)}.xml`))) version = 'V' + nn(k);
const nombre = `${P.prefijo}_${tipo}_${version}`, pistas = l => l.map(x => `<track>${x}</track>`).join('');
const video = solo ? pistas(xmlG) : pistas([v1.join(''), ...xmlG]);
const audio = solo ? '' : `<track>${vo.join('')}</track>${musica}`;
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE xmeml>
<xmeml version="4"><sequence id="seq-1"><name>${nombre}</name><duration>${E.total}</duration>${RATE}<media><video><format>${VFMT(W, H)}</format>${video}</video><audio><numOutputChannels>2</numOutputChannels><format><samplecharacteristics><depth>16</depth><samplerate>48000</samplerate></samplecharacteristics></format>${audio}</audio></media>${marcas.join('')}</sequence></xmeml>
`;
const pila = []; for (const m of xml.replace(/<\?.*?\?>|<!DOCTYPE.*?>/g, '').matchAll(/<(\/?)([A-Za-z0-9]+)[^>]*?(\/?)>/g)) { if (m[3]) continue; if (m[1]) { if (pila.pop() !== m[2]) throw new Error('XML mal formado en ' + m[2]); } else pila.push(m[2]); }
if (pila.length) throw new Error('XML sin cerrar: ' + pila.join(','));
const out = P.out(`${carpeta}/${nombre}.xml`);
fs.writeFileSync(out, xml);
console.log(`XML ${out}`);
console.log(`duración ${tc(E.total, FPS)} · videos ${v1.length} · gráficas ${graficas.length} · voz ${vo.length} · marcadores ${marcas.length} · archivos ${usados.length} (todos existen)`);
if (escalados) console.log(`${escalados} clips llevan escala (Basic Motion). Después de importar, revisá en un clip que «Scale» y no solo «Scale Width» tenga ese valor.`);
avisos.forEach(x => console.log('aviso: ' + x));
