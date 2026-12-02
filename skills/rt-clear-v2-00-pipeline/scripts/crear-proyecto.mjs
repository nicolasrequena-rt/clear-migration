// Crea las carpetas de un video de Clear y un proyecto.json inicial. No pisa nada existente.
//   node crear-proyecto.mjs "Trabajo en altura" --raiz "H:/Shared drives/028_CLEAR_PETROLEUM" [--cliente CLEAR_PETROLEUM]
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const titulo = args[0] && !args[0].startsWith('--') ? args[0] : null;
const base = opt('raiz');
if (!titulo || !base) { console.error('Uso: node crear-proyecto.mjs "<Título>" --raiz "<carpeta del cliente>" [--cliente CLEAR_PETROLEUM]'); process.exit(1); }

const mayus = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_|_$/g, '');
const cliente = opt('cliente', 'CLEAR_PETROLEUM');
const slug = mayus(titulo).toLowerCase().replace(/_/g, '-');
const prefijo = `RT_${cliente}_${mayus(titulo)}`;
const raiz = path.join(base, prefijo).replace(/\\/g, '/');
const dirs = [
  '01_INPUT', '02_PREMIERE_AFTER',
  '03_AI/00_IMAGENES/Locaciones', '03_AI/00_IMAGENES/Personajes', '03_AI/00_IMAGENES/Props', '03_AI/00_IMAGENES/FIRST_FRAMES',
  '03_AI/01_VIDEOS', '03_AI/02_VO/ELEVEN_V4', '03_AI/03_MUSICA', '03_AI/04_PROMPTS', '03_AI/05_GUION',
  '04_WIP/GRAFICAS', '04_WIP/EDITS', '05_ENTREGA/GRAFICAS_RENDER/INDIVIDUALES',
];
for (const d of dirs) fs.mkdirSync(`${raiz}/${d}`, { recursive: true });

const cfg = `${raiz}/04_WIP/EDITS/proyecto.json`;
if (fs.existsSync(cfg)) console.log('proyecto.json ya existe, no se toca');
else {
  fs.writeFileSync(cfg, JSON.stringify({
    prefijo, titulo, raiz, fps: 24, ancho: 1920, alto: 1080,
    tomas: '04_WIP/EDITS/tomas.json',
    vo: { patron: '03_AI/02_VO/ELEVEN_V4/{prefijo}_VO_S{nn}_ELEVENV4_V01.mp3' },
    clips: { tabla: `03_AI/04_PROMPTS/roger-that-clear-${slug}-video-prompts.md`, carpeta: '03_AI/01_VIDEOS/', archivos: {}, rangos: {} },
    provisorias: { patron: '03_AI/00_IMAGENES/FIRST_FRAMES/{prefijo}_FIRST_FRAME_S{nn}_{v}.png', version: {} },
    tiempos: { entrada: 0.5, cola: 0.6, aire: 1.0, respiroModulo: 1.0, final: 3.0 },
    musica: { archivo: '03_AI/03_MUSICA/{prefijo}_MUSICA_COMPLETA_ELEVENMUSIC_V01.mp3', nivelDb: -15, repetirDesde: 140 },
    graficas: { datos: '04_WIP/GRAFICAS/graficas-datos.js', pie: 'Salud Ocupacional' },
    edit: '04_WIP/EDITS/edit.json',
  }, null, 2));
}
console.log('listo:', raiz);
console.log('configuración:', cfg);
console.log('slug para los documentos:', slug);
