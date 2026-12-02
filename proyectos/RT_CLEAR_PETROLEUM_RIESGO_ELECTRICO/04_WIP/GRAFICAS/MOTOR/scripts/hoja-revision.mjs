// Captura láminas con todas las gráficas (12 por imagen) para revisarlas antes de mostrar o renderizar.
//   node hoja-revision.mjs --proyecto proyecto.json [--tomas 8,9]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { argumentos, cargarProyecto, leerDatosGraficas, edge } from './comun.mjs';

const a = argumentos(), P = cargarProyecto(a.proyecto);
const preview = P.abs('04_WIP/GRAFICAS/GRAFICAS_PREVIEW.html');
const { tomas } = leerDatosGraficas(P.abs(P.graficas?.datos || '04_WIP/GRAFICAS/graficas-datos.js'));
const lista = a.tomas ? String(a.tomas).split(',').map(Number) : tomas;
const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'rt-hoja-'));
for (let i = 0; i * 12 < lista.length; i++) {
  const grupo = lista.slice(i * 12, i * 12 + 12), out = P.out(`04_WIP/GRAFICAS/revision_${i + 1}.png`);
  if (fs.existsSync(out)) fs.unlinkSync(out);
  spawnSync(edge(), ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', `--user-data-dir=${perfil}`, `--window-size=1920,${Math.ceil(grupo.length / 3) * 384}`, '--virtual-time-budget=9000', `--screenshot=${out}`, `${pathToFileURL(preview).href}?sheet=${grupo.join(',')}`], { timeout: 90000 });
  console.log(fs.existsSync(out) ? out : 'sin captura: ' + grupo.join(','));
}
try { fs.rmSync(perfil, { recursive: true, force: true }); } catch {}
