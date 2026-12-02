// Crea la estructura base de un cliente o de un proyecto en su unidad compartida. No pisa ni borra nada.
//   node crear-estructura.mjs --unidad "H:/Shared drives/028_CLEAR_PETROLEUM" --base [--simular]
//   node crear-estructura.mjs --unidad "H:/Shared drives/028_CLEAR_PETROLEUM" --proyecto "Trabajo en altura" [--cliente CLEAR_PETROLEUM] [--simular]
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const flag = k => args.includes('--' + k);
const opt = k => { const i = args.indexOf('--' + k); const v = i >= 0 ? args[i + 1] : undefined; return v && !v.startsWith('--') ? v : undefined; };
const salir = m => { console.error(m); process.exit(1); };

const unidad = opt('unidad');
const titulo = opt('proyecto');
if (flag('proyecto') && !titulo) salir('Falta el título después de --proyecto.');
if (!unidad || (!flag('base') && !titulo)) salir('Uso: node crear-estructura.mjs --unidad "<unidad del cliente>" (--base | --proyecto "<Título>") [--cliente NOMBRE] [--simular]');
if (!fs.existsSync(unidad) || !fs.statSync(unidad).isDirectory()) salir(`No existe la unidad: ${unidad}. La unidad compartida se crea desde Google Drive.`);

const mayus = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_|_$/g, '');
const nombreUnidad = path.basename(path.resolve(unidad));
const m = nombreUnidad.match(/^(\d{3})_(.+)$/);
if (!m) console.warn(`Aviso: la unidad «${nombreUnidad}» no sigue la forma <NNN>_<CLIENTE>.`);
const cliente = mayus(opt('cliente') ?? m?.[2] ?? '');
if (!cliente) salir('No pude deducir el cliente: pasalo con --cliente.');

const BASE = [
  '01_CLIENT_INPUT/01_Material', '01_CLIENT_INPUT/02_Prompts', '01_CLIENT_INPUT/03_Marca',
  '02_CHARACTER_SHEETS', '03_WORKFLOW_AUTOMATION',
  '04_GENERAL_ASSETS/Locaciones', '04_GENERAL_ASSETS/Personajes', '04_GENERAL_ASSETS/Musica', '04_GENERAL_ASSETS/Prompts', '04_GENERAL_ASSETS/Onboarding',
];
const PROYECTO = [
  '01_INPUT', '02_PREMIERE_AFTER/PLACEHOLDERS',
  '03_AI/00_IMAGENES/Locaciones', '03_AI/00_IMAGENES/Personajes', '03_AI/00_IMAGENES/Props', '03_AI/00_IMAGENES/FIRST_FRAMES',
  '03_AI/01_VIDEOS', '03_AI/02_VO/ELEVEN_V4', '03_AI/03_MUSICA', '03_AI/04_PROMPTS', '03_AI/05_GUION',
  '04_WIP/GRAFICAS', '04_WIP/EDITS', '05_ENTREGA/GRAFICAS_RENDER/INDIVIDUALES',
];
// Variantes que usan proyectos anteriores: si ya están, no se crea la carpeta equivalente.
const VARIANTES = { '02_PREMIERE_AFTER': '02_AFTER_PREMIERE', '05_ENTREGA': '05_ENTREGAS' };

const simular = flag('simular');
let nuevas = 0, habia = 0;
const crear = (raiz, dirs) => {
  for (const d of dirs) {
    const [primera] = d.split('/'), otra = VARIANTES[primera];
    if (otra && fs.existsSync(path.join(raiz, otra))) { console.log(`omitida      ${d}  (ya existe «${otra}»)`); continue; }
    const destino = path.join(raiz, d);
    if (fs.existsSync(destino)) { habia++; console.log(`ya existe    ${d}`); continue; }
    if (!simular) fs.mkdirSync(destino, { recursive: true });
    nuevas++; console.log(`${simular ? 'crearía     ' : 'creada      '} ${d}`);
  }
};

if (flag('base')) { console.log(`\nCLIENTE · ${unidad}`); crear(unidad, BASE); }
if (titulo) {
  if (!mayus(titulo)) salir('El título no tiene letras ni números.');
  const prefijo = `RT_${cliente}_${mayus(titulo)}`;
  const raiz = path.join(unidad, prefijo);
  console.log(`\nPROYECTO · ${raiz}`);
  if (mayus(titulo).split('_').length > 4) console.warn('Aviso: nombre largo (más de 4 palabras); las rutas pueden pasar el límite de Windows.');
  crear(raiz, PROYECTO);
  console.log(`\nprefijo:    ${prefijo}`);
  console.log(`documentos: roger-that-${cliente.split('_')[0].toLowerCase()}-${mayus(titulo).toLowerCase().replace(/_/g, '-')}-<paso>.md`);
}
console.log(`\n${simular ? 'SIMULACIÓN, no se escribió nada. Carpetas a crear' : 'Carpetas creadas'}: ${nuevas} · ya existían: ${habia}`);
