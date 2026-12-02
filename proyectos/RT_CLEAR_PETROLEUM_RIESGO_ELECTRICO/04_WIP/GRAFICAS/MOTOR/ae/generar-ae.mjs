// Arma el script de After Effects con las gráficas editables, a partir de graficas-datos.js y edit.json.
//   node generar-ae.mjs <proyecto.json> [--auto <carpeta de control> --version V01]
// Sin --auto escribe 02_AFTER_PREMIERE/<prefijo>_GRAFICAS_AE.jsx (para correrlo a mano).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cargarProyecto, leerEdit, leerJSON, leerDatosGraficas, calcularMomentos, nn, posix } from '../scripts/comun.mjs';

const [proyecto, ...resto] = process.argv.slice(2);
const opcion = (k) => { const i = resto.indexOf('--' + k); return i >= 0 ? resto[i + 1] : null; };
const P = cargarProyecto(proyecto), E = leerEdit(P), FPS = E.fps;
const aqui = path.dirname(fileURLToPath(import.meta.url));
const datos = P.abs(P.graficas?.datos || '04_WIP/GRAFICAS/graficas-datos.js');
const { G, tomas } = leerDatosGraficas(datos);
const M = calcularMomentos(E, G, FPS);
const AJ = G.ajuste || null;
const textos = Object.fromEntries(leerJSON(P.abs(P.tomas || '04_WIP/EDITS/tomas.json')).map((t) => [t.n, t.texto]));
const N = Math.max(...Object.keys(E.shots).map(Number));

// mismos tiempos que el motor HTML
const tw = (n, pat) => { const t = textos[n], i = t.search(new RegExp(pat.source, 'i')); const s = E.shots[n]; return s.vs / FPS + (i < 0 ? 0 : i / t.length) * (s.vl / FPS) * 0.95 - 0.08; };
const esDisparo = (k, v) => ['at', 'subAt', 'atBad', 'atOk'].includes(k) && v && typeof v === 'object' && (typeof v.source === 'string' || typeof v[0] === 'number');
const momentos = tomas.map((n) => {
  const g = G[n], T0 = E.shots[n].s / FPS;
  const orig = (a) => Math.max(0.2, (a.source === undefined ? tw(a[0], a[1]) : tw(n, a)) - T0);
  const disparos = [];
  const juntar = (o) => { for (const [k, v] of Object.entries(o)) { if (esDisparo(k, v)) disparos.push(orig(v)); else if (Array.isArray(v)) v.forEach((i) => i && typeof i === 'object' && juntar(i)); } };
  g.items.forEach(juntar);
  const primero = disparos.length ? Math.min(...disparos) : 0.2;
  const adelantar = (v) => {
    if (!AJ) return v;
    const cierre = g.items[0].type === 'end';
    const p = Math.max(AJ.minimo, cierre ? primero - AJ.adelanto : Math.min(primero - AJ.adelanto, AJ.entrada));
    return v <= primero ? p : Math.max(p + Math.min(v - primero, 0.45), v - AJ.adelanto);
  };
  const resolver = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => {
    if (esDisparo(k, v)) return [k, +adelantar(orig(v)).toFixed(3)];
    if (Array.isArray(v)) return [k, v.map((i) => (i && typeof i === 'object' ? resolver(i) : i))];
    return [k, v];
  }));
  const items = g.items.map(resolver);
  return { n, label: g.label, s: M[n].s, count: M[n].count, sinSalida: (g.until || n) === N, scrim: items[0].type === 'end' ? 'none' : (g.scrim || items[0].pos || 'bl'), items };
});

const videos = Object.keys(E.shots).map(Number).sort((a, b) => a - b).map((n) => { const s = E.shots[n]; return { n, file: s.clip.file, s: s.s, len: s.len, entrada: s.clip.in || 0 }; });
const audios = videos.map(({ n }) => { const s = E.shots[n]; return { name: 'VO S' + nn(n), file: P.llenar(P.vo.patron, { nn: nn(n) }), s: s.vs, len: s.vl, entrada: s.vi, db: 0 }; });
if (E.music) audios.push({ name: 'Música', file: E.music, s: 0, len: E.total, entrada: 0, db: P.musica?.nivelDb ?? -15 });

// piezas probadas del generador de Plan de Evacuación: colores, utilidades de animación y logo vectorial
const previo = fs.readFileSync('H:/Shared drives/028_CLEAR_PETROLEUM/RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION/02_PREMIERE_AFTER/RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_GRAFICAS_AE.jsx', 'utf8').replace(/\r/g, '');
const trozo = (desde, hasta) => { const i = previo.indexOf(desde), j = previo.indexOf(hasta, i); if (i < 0 || j < 0) throw new Error('no encontré el tramo ' + desde); return previo.slice(i, j); };
const logo = previo.split('\n').find((l) => l.startsWith('var LOGO='));
const colores = trozo('function RGB(h)', 'var LOG = [];');
const utiles = trozo('function easeKeys(prop, inf)', 'function kicker(');
const cortar = trozo('function breakLines(', '/* ====');

const ascii = (s) => s.replace(/[^\x00-\x7f]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
const control = opcion('auto'), version = opcion('version') || 'V01';
const salidaAep = `${P.prefijo}_GRAFICAS_AE_${version}.aep`;
const cabecera = `// ${P.prefijo} - GRAFICAS EDITABLES PARA AFTER EFFECTS
// Roger That x Clear Petroleum
// Como usarlo: en After Effects, Archivo > Scripts > Ejecutar archivo de script, y elegir este .jsx.
// Arma una composicion por grafica (textos, formas y logo editables) y una maestra alineada con el edit.
// Los videos son capas guia (no se renderizan). Tipografia: Montserrat instalada.
// Generado por 04_WIP/GRAFICAS/MOTOR/ae/generar-ae.mjs: no editar a mano.
#target aftereffects
var FPS = ${FPS}, TOTAL = ${E.total}, PIE = ${JSON.stringify(P.graficas?.pie || 'Salud Ocupacional')};
var MASTER_NAME = "RIESGO_ELECTRICO_GRAFICAS_${version}";
var ROOT = (new File($.fileName)).parent.parent.fsName;
if (!(new File(ROOT + "/04_WIP/EDITS/edit.json")).exists) { ROOT = ${JSON.stringify(P.raiz)}; }
var MOMENTS = ${JSON.stringify(momentos)};
var VIDEOS = ${JSON.stringify(videos)};
var AUDIOS = ${JSON.stringify(audios)};
var LOG = [];
${logo}
${colores}var F_BL = "Montserrat-Black";
`;
const plantillas = fs.readFileSync(`${aqui}/plantillas.jsx`, 'utf8').replace(/\r/g, '');
// la versión automática guarda el proyecto y deja un registro, sin diálogos
const final = control ? `
var CONTROL = ${JSON.stringify(posix(control))};
function escribir(nombre, texto) { var f = new File(CONTROL + "/" + nombre); f.encoding = "UTF-8"; f.open("w"); f.write(texto); f.close(); }
try {
    var aep = new File(ROOT + "/02_AFTER_PREMIERE/${salidaAep}");
    if (aep.exists) { LOG.push("ya existia " + aep.fsName + ": no lo piso"); } else { app.project.save(aep); }
    var master = null;
    for (var q = 1; q <= app.project.numItems; q++) { if (app.project.item(q).name === MASTER_NAME) { master = app.project.item(q); } }
    var guias = [];
    for (var z = 1; z <= master.numLayers; z++) { var ly = master.layer(z); if (/guia|^VO S10$|^M/.test(ly.name) && (z % 9 === 0 || /^S01 |^S70 /.test(ly.name))) { guias.push(ly.name + " " + Math.round(ly.inPoint * FPS) + "-" + Math.round(ly.outPoint * FPS)); } }
    LOG.push("capas: " + master.numLayers + " | " + guias.join(" | "));
} catch (e9) { LOG.push("control: " + e9.toString() + (e9.line ? " (linea " + e9.line + ")" : "")); }
escribir("ae_log.txt", resumen + "\\n" + LOG.join("\\n") + "\\nFIN");
// proyecto guardado: se cierra After Effects para renderizar los cuadros de control con aerender
if ((new File(CONTROL + "/salir.txt")).exists) { app.quit(); }
` : `
alert("Listo: " + resumen + (LOG.length ? "\\n\\nAvisos (" + LOG.length + "):\\n" + LOG.slice(0, 14).join("\\n") : ""));
`;
const guarda = control ? `
var abierto = app.project && app.project.file ? app.project.file.name : "";
if (app.project && app.project.numItems > 0) {
    if (abierto.indexOf("RIESGO_ELECTRICO_GRAFICAS_AE") < 0) { throw new Error("Hay otro proyecto abierto en After Effects: no lo toco."); }
    app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
}
app.newProject();
` : "";
const jsx = ascii(cabecera + utiles + cortar + plantillas.replace('var resumen = "";', () => guarda + 'var resumen = "";') + final);
const destino = control ? `${posix(control)}/auto.jsx` : P.out(`02_AFTER_PREMIERE/${P.prefijo}_GRAFICAS_AE.jsx`);
fs.writeFileSync(destino, '\ufeff' + jsx);
console.log('script', destino, '·', momentos.length, 'gráficas ·', (jsx.length / 1024).toFixed(0), 'KB');
