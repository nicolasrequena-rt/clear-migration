// LEEME del edit: cómo importar, pistas, tiempos de voz, pendientes y tabla de gráficas.
//   node leeme.mjs --proyecto proyecto.json [--version V01] [--edit edit-sync.json]
import fs from 'node:fs';
import { argumentos, cargarProyecto, leerEdit, leerDatosGraficas, calcularMomentos, graficasRenderizadas, nn, tc } from './comun.mjs';

const a = argumentos(), P = cargarProyecto(a.proyecto), E = leerEdit(P, a.edit), FPS = E.fps;
const v = typeof a.version === 'string' ? a.version : 'V01';
const datos = P.abs(P.graficas?.datos || '04_WIP/GRAFICAS/graficas-datos.js');
const G = fs.existsSync(datos) ? leerDatosGraficas(datos).G : {};
const M = calcularMomentos(E, G, FPS), R = graficasRenderizadas(P);
const filas = Object.keys(M).map(Number).sort((x, y) => x - y).map(n => `T${nn(n)}  ${tc(M[n].s, FPS)}  ${tc(M[n].count, FPS)}  ${G[n].label}${R[n] ? '' : '  (sin render)'}`);
const gb = Object.values(R).reduce((x, f) => x + fs.statSync(f).size / 1e9, 0);
const sigue = E.numeros.filter((n, i) => i < E.numeros.length - 1 && E.shots[n].vs + E.shots[n].vl > E.shots[n].s + E.shots[n].len).map(n => `T${nn(n)} (+${((E.shots[n].vs + E.shots[n].vl - E.shots[n].s - E.shots[n].len) / FPS).toFixed(1)} s)`);
const prov = E.numeros.filter(n => E.shots[n].clip?.provisional);
const t = { entrada: 0.5, aire: 1.0, respiroModulo: 1.0, ...(P.tiempos || {}) };
const txt = `${P.titulo.toUpperCase()} - EDIT ${v}
Roger That × Clear Petroleum

IMPORTAR EN PREMIERE
  Archivo > Importar > 02_PREMIERE_AFTER/${P.prefijo}_EDIT_${v}.xml
  Secuencia ${P.ancho}x${P.alto}, ${FPS} fps, duración ${tc(E.total, FPS)}.
  Si pide ubicar medios, apuntar a la carpeta del proyecto en la unidad compartida.
  Después de importar, revisar en un clip que Motion > Scale tenga la escala correcta.

PISTAS
  V1  Videos por toma (sin su audio).
  V2  ${Object.keys(R).length} gráficas ProRes 4444 con alfa (straight).
  A1  Voz en off, una toma por clip (${E.numeros.length}).
  A2+A3  Música estéreo a ${P.musica?.nivelDb ?? -15} dB.
  Marcadores: uno por toma, con el texto de la locución.

TIEMPOS DE LA VOZ
  Entra ${t.entrada} s después del corte (${(t.entrada + t.respiroModulo).toFixed(1)} s al arrancar un módulo).
  Mínimo ${t.aire} s de aire entre una frase y la siguiente.
  La voz sigue sobre el plano siguiente en: ${sigue.join(', ') || 'ninguna toma'}.

A TENER EN CUENTA
${prov.length ? `  - Tomas sin video (imagen fija provisoria en 02_PREMIERE_AFTER/PLACEHOLDERS): ${prov.join(', ')}.\n` : ''}  - Escuchar el empalme de la música si el edit es más largo que la pista.
  - El XML se controla por script (archivos, tiempos y solapes): confirmar la importación en Premiere.

REFERENCIA
  05_ENTREGA/${P.prefijo}_EDIT_${v}_REFERENCIA.mp4 (720p, mismos tiempos que el XML)

GRÁFICAS (05_ENTREGA/GRAFICAS_RENDER/INDIVIDUALES, ${gb.toFixed(1)} GB)
Toma ENTRA        DURACIÓN     NOMBRE
${filas.join('\n')}
`;
const out = P.out(`02_PREMIERE_AFTER/${P.prefijo}_EDIT_${v}_LEEME.txt`);
fs.writeFileSync(out, '﻿' + txt.replace(/\n/g, '\r\n'));
console.log('LEEME', out, '·', filas.length, 'gráficas');
