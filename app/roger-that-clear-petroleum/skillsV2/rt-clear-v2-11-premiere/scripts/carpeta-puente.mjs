// Diagnostica la carpeta puente del conector de Premiere y, con --crear, arma una privada con los permisos correctos
// usando el control del propio conector. No cambia permisos de carpetas existentes.
//   node carpeta-puente.mjs                 muestra el estado de la carpeta configurada o por defecto
//   node carpeta-puente.mjs --crear [ruta]  crea <usuario>/premiere-mcp-bridge (o la ruta dada) si no existe
//   node carpeta-puente.mjs --carpeta ruta  controla otra carpeta
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2), crear = args.includes('--crear');
const valor = k => { const i = args.indexOf(k); return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : null; };
const npx = path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData/Local'), 'npm-cache/_npx');
const puente = (fs.existsSync(npx) ? fs.readdirSync(npx) : []).map(d => path.join(npx, d, 'node_modules/premiere-pro-mcp')).filter(d => fs.existsSync(path.join(d, 'dist/bridge/file-bridge.js')));
if (!puente.length) { console.error('No encontré premiere-pro-mcp en la caché de npx. Corré primero: npx --yes premiere-pro-mcp@1.31.0 --doctor'); process.exit(1); }
const b = await import(pathToFileURL(path.join(puente.at(-1), 'dist/bridge/file-bridge.js')).href);
let configurada = null;
try { configurada = JSON.parse(fs.readFileSync(path.join(os.homedir(), '.claude.json'), 'utf8')).mcpServers?.['premiere-pro']?.env?.PREMIERE_TEMP_DIR || null; } catch {}
const dir = crear ? (valor('--crear') || path.join(os.homedir(), 'premiere-mcp-bridge')) : (valor('--carpeta') || configurada || b.getTempDir({}));
console.log('carpeta:', dir);
console.log('configurada en Claude:', configurada || 'no');
if (!fs.existsSync(dir) && !crear) { console.log('no existe (usá --crear)'); process.exit(2); }
const existia = fs.existsSync(dir);
try {
  b.ensurePrivateBridgeDirectory(dir);
  console.log(existia ? 'control del conector: OK' : 'creada y controlada: OK');
  const latido = path.join(dir, 'bridge-heartbeat.json');
  console.log(fs.existsSync(latido) ? `panel de Premiere: último latido hace ${Math.round((Date.now() - fs.statSync(latido).mtimeMs) / 1000)} s` : 'panel de Premiere: sin latido (abrí el panel y apuntalo a esta carpeta)');
} catch (e) {
  console.log('RECHAZADA:', e.message);
  console.log('Creá una carpeta privada con --crear y apuntá ahí el servidor y el panel.');
  process.exit(2);
}
