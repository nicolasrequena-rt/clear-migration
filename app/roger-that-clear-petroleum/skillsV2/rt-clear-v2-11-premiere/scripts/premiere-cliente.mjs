// Cliente mínimo del servidor de Premiere, para sesiones que no cargaron sus herramientas.
//   node premiere-cliente.mjs nombres "regex"        nombres y primera frase de las herramientas
//   node premiere-cliente.mjs ver "regex"            parámetros de las que coinciden
//   node premiere-cliente.mjs llamar llamadas.json   ejecuta [{ "name", "arguments" }] en orden; se detiene si una falla
// Usa el registro "premiere-pro" de ~/.claude.json. Las llamadas que modifican el proyecto requieren permiso del usuario.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execSync } from 'node:child_process';

const [modo, arg] = process.argv.slice(2);
if (!['nombres', 'ver', 'llamar'].includes(modo)) { console.error('Uso: node premiere-cliente.mjs nombres|ver|llamar <regex|archivo>'); process.exit(1); }
const cfg = JSON.parse(fs.readFileSync(path.join(os.homedir(), '.claude.json'), 'utf8')).mcpServers?.['premiere-pro'];
if (!cfg) { console.error('No hay un servidor "premiere-pro" registrado. Ver references/conexion.md'); process.exit(1); }
const p = spawn(cfg.command, cfg.args, { stdio: ['pipe', 'pipe', 'ignore'], env: { ...process.env, ...cfg.env } });
let id = 0, buf = ''; const espera = new Map();
const send = m => p.stdin.write(JSON.stringify({ jsonrpc: '2.0', ...m }) + '\n');
const pedir = (method, params) => new Promise((res, rej) => { const i = ++id, t = setTimeout(() => rej(new Error('sin respuesta: ' + method)), 120000); espera.set(i, m => { clearTimeout(t); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); }); send({ id: i, method, params }); });
p.stdout.on('data', d => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const l = buf.slice(0, i); buf = buf.slice(i + 1); try { const m = JSON.parse(l); espera.get(m.id)?.(m); espera.delete(m.id); } catch {} } });
p.on('close', c => { if (espera.size) { console.error('el servidor se cerró con código ' + c); process.exit(1); } });
let salida = 0;
try {
  await pedir('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'claude', version: '2' } });
  send({ method: 'notifications/initialized' });
  if (modo === 'llamar') {
    for (const c of JSON.parse(fs.readFileSync(arg, 'utf8'))) {
      const r = await pedir('tools/call', { name: c.name, arguments: c.arguments || {} });
      const texto = r.content.map(x => x.text || x.type).join('\n');
      console.log(`=== ${c.name} ${JSON.stringify(c.arguments || {})}${r.isError ? ' (ERROR)' : ''}\n${texto.slice(0, c.max || 4000)}`);
      if (r.isError || /"success":\s*false/.test(texto)) { salida = 2; break; }
    }
  } else {
    const todas = []; let cursor;
    do { const r = await pedir('tools/list', cursor ? { cursor } : {}); todas.push(...r.tools); cursor = r.nextCursor; } while (cursor);
    const re = new RegExp(arg || '.', 'i'), hit = todas.filter(t => re.test(t.name));
    console.log(`${hit.length} de ${todas.length} herramientas`);
    for (const t of hit) console.log(modo === 'nombres' ? `${t.name}: ${(t.description || '').split(/(?<=\.)\s/)[0].slice(0, 110)}` : `## ${t.name}\n${(t.description || '').slice(0, 400)}\n${JSON.stringify(t.inputSchema?.properties || {}, (k, v) => k === 'expected_cep_target' ? undefined : v).slice(0, 1500)}`);
  }
} catch (e) { console.error('ERROR', e.message); salida = 1; }
try { process.platform === 'win32' ? execSync(`taskkill /pid ${p.pid} /T /F`, { stdio: 'ignore' }) : p.kill(); } catch {}
process.exit(salida);
