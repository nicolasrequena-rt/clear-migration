// Cruza el shot list con el guion: tomas, segundos, locución literal, personajes por toma y planos seguidos.
//   node validar-shot-list.mjs shot-list.md guion.md
import fs from 'node:fs';

const [sl, g] = process.argv.slice(2);
if (!sl || !g) { console.error('Uso: node validar-shot-list.mjs <shot-list.md> <guion.md>'); process.exit(1); }

const guion = new Map(); let cur = null;
for (const line of fs.readFileSync(g, 'utf8').split(/\r?\n/)) {
  let m;
  if ((m = line.match(/^\*\*TOMA 0*(\d+)\*\* · (\d+) s/))) { cur = { n: +m[1], seg: +m[2], texto: '' }; guion.set(cur.n, cur); }
  else if (cur && (m = line.match(/^- \*\*Locución:\*\* «(.*)»/))) cur.texto = m[1];
}
let head = null; const filas = [];
for (const line of fs.readFileSync(sl, 'utf8').split(/\r?\n/)) {
  if (!line.startsWith('|')) { continue; }
  const c = line.split('|').slice(1, -1).map(s => s.trim());
  if (c.includes('Shot ID')) { head = c; continue; }
  if (head && /^SC\d+-\d+/.test(c[0])) filas.push(Object.fromEntries(head.map((h, i) => [h, c[i] || ''])));
}
if (!filas.length) { console.error('No encontré la tabla con la columna «Shot ID»'); process.exit(1); }

const col = (f, re) => f[Object.keys(f).find(k => re.test(k))] || '';
const norm = s => s.replace(/[«»"]/g, '').replace(/\s+/g, ' ').trim();
const problemas = []; const vistas = new Set(); let total = 0;
for (const f of filas) {
  const n = parseInt(col(f, /^Toma$/), 10), seg = parseFloat(col(f, /^Seg/).replace(',', '.')) || 0;
  total += seg; vistas.add(n);
  const s = guion.get(n);
  if (!s) { problemas.push(`T${n}: no está en el guion`); continue; }
  if (s.texto && norm(col(f, /Locuci/)) && !norm(s.texto).includes(norm(col(f, /Locuci/)).replace(/…$/, ''))) problemas.push(`T${n}: la locución no coincide con el guion`);
  const p = col(f, /Personajes/).replace(/\(.*?\)/g, '').split(',').map(x => x.trim()).filter(x => x && !/^—|sin personajes/i.test(x));
  if (p.length > 3) problemas.push(`T${n}: ${p.length} personajes (máximo 3 interactuando)`);
  const plano = col(f, /Plano/).split('·')[0].trim().split(' ').slice(0, 2).join(' ');
  f.__plano = plano; f.__n = n;
  if (!col(f, /Lugar/)) problemas.push(`T${n}: sin lugar o plate`);
  if (!col(f, /Referencias/) && p.length) problemas.push(`T${n}: sin referencias`);
}
for (let k = 2; k < filas.length; k++) if (filas[k].__plano === filas[k - 1].__plano && filas[k].__plano === filas[k - 2].__plano) problemas.push(`T${filas[k].__n}: tres «${filas[k].__plano}» seguidos`);
for (const [n, s] of guion) {
  if (!vistas.has(n)) problemas.push(`T${n}: falta en el shot list`);
  const seg = filas.filter(f => f.__n === n).reduce((a, f) => a + (parseFloat(col(f, /^Seg/).replace(',', '.')) || 0), 0);
  if (seg && Math.abs(seg - s.seg) > 0.01) problemas.push(`T${n}: ${seg} s en el shot list y ${s.seg} s en el guion`);
}
console.log(`Filas ${filas.length} · tomas en el guion ${guion.size} · ${Math.floor(total / 60)}:${String(Math.round(total % 60)).padStart(2, '0')}`);
console.log(`Problemas: ${problemas.length || 'ninguno'}`); problemas.forEach(p => console.log('  - ' + p));
process.exit(problemas.length ? 2 : 0);
