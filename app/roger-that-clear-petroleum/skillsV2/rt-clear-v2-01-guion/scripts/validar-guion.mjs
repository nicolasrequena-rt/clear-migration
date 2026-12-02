// Controla un guion de Clear: segundos, palabras, ritmo, planos seguidos y distribución.
//   node validar-guion.mjs guion.md [--tope 4:00]
import fs from 'node:fs';

const [file, ...rest] = process.argv.slice(2);
if (!file) { console.error('Uso: node validar-guion.mjs <guion.md> [--tope m:ss]'); process.exit(1); }
const i = rest.indexOf('--tope');
const tope = i >= 0 ? rest[i + 1].split(':').reduce((a, v) => a * 60 + +v, 0) : null;

const shots = []; let mod = '', cur = null;
for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
  let m;
  if ((m = line.match(/^### MÓDULO (\d+) · (.*)$/))) mod = `SC${m[1].padStart(2, '0')} · ${m[2]}`;
  else if ((m = line.match(/^\*\*TOMA 0*(\d+)\*\* · (\d+) s · ([^·]+)/))) { cur = { n: +m[1], seg: +m[2], plano: m[3].trim(), mod, texto: '' }; shots.push(cur); }
  else if (cur && (m = line.match(/^- \*\*Locución:\*\* «(.*)»/))) cur.texto = m[1];
}
if (!shots.length) { console.error('No encontré tomas con el formato «**TOMA 001** · 4 s · Plano · ...»'); process.exit(1); }

const problemas = [], avisos = [];
const palabras = s => (s.texto.trim() ? s.texto.trim().split(/\s+/).length : 0);
const clase = p => /general/i.test(p) ? 'General' : /detalle/i.test(p) ? 'Detalle' : /primer/i.test(p) ? 'Primer plano' : /medio/i.test(p) ? 'Medio' : 'Otro';
shots.forEach((s, k) => {
  if (s.n !== k + 1) problemas.push(`numeración: esperaba la toma ${k + 1} y encontré ${s.n}`);
  if (s.seg < 3 || s.seg > 6) problemas.push(`T${s.n}: dura ${s.seg} s (3 a 6)`);
  const w = palabras(s), r = w / s.seg;
  if (w > 18) problemas.push(`T${s.n}: ${w} palabras (máximo 18)`);
  if (r > 2.8) problemas.push(`T${s.n}: ${r.toFixed(2)} palabras/s (máximo 2,8)`);
  if (w && r < 1.2) avisos.push(`T${s.n}: ${r.toFixed(2)} palabras/s (lento; válido solo si es intencional)`);
  if (!s.texto) avisos.push(`T${s.n}: sin locución`);
  if (k >= 2 && clase(s.plano) === clase(shots[k - 1].plano) && clase(s.plano) === clase(shots[k - 2].plano)) problemas.push(`T${s.n}: tres planos seguidos «${clase(s.plano)}»`);
  if (/\b(ITS)\b/.test(s.texto)) problemas.push(`T${s.n}: dice ITS, va ETS`);
  if (/\b(100|101|107|911)\b/.test(s.texto) && /emergencia|llam|ambulancia/i.test(s.texto)) problemas.push(`T${s.n}: parece un número de emergencias`);
});
const total = shots.reduce((a, s) => a + s.seg, 0), mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
if (tope && total > tope) problemas.push(`duración ${mmss(total)} supera el tope ${mmss(tope)}`);

console.log(`Tomas ${shots.length} · Duración ${mmss(total)} · Palabras ${shots.reduce((a, s) => a + palabras(s), 0)}`);
console.log(`Edit estimado con aire en la voz: ${mmss(Math.round(total * 1.2))}`);
console.log('\nPlanos (objetivo: General 15 · Medio 35 · Primer plano 30 · Detalle 20)');
for (const c of ['General', 'Medio', 'Primer plano', 'Detalle', 'Otro']) { const n = shots.filter(s => clase(s.plano) === c).length; if (n) console.log(`  ${c}: ${n} (${(n / shots.length * 100).toFixed(0)} %)`); }
console.log('\nMódulos');
for (const m of [...new Set(shots.map(s => s.mod))]) { const l = shots.filter(s => s.mod === m); console.log(`  ${m || '(sin módulo)'}: tomas ${l[0].n}–${l.at(-1).n}, ${l.reduce((a, s) => a + s.seg, 0)} s`); }
console.log(`\nProblemas: ${problemas.length || 'ninguno'}`); problemas.forEach(p => console.log('  - ' + p));
if (avisos.length) { console.log(`Avisos: ${avisos.length}`); avisos.forEach(p => console.log('  - ' + p)); }
process.exit(problemas.length ? 2 : 0);
