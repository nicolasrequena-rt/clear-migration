// Del guion arma tomas.json (texto literal + prompt con tags) y el documento de voz.
//   node preparar-vo.mjs guion.md --proyecto proyecto.json            crea tomas.json (no pisa uno existente)
//   node preparar-vo.mjs guion.md --proyecto proyecto.json --documento  rehace el .md desde tomas.json y controla el texto
import fs from 'node:fs';
import { argumentos, cargarProyecto, leerJSON, nn } from './comun.mjs';

const a = argumentos(), P = cargarProyecto(a.proyecto), guion = a._[0];
if (!guion) throw new Error('Falta la ruta del guion');
const shots = []; let cur = null, mod = '';
for (const line of fs.readFileSync(guion, 'utf8').split(/\r?\n/)) {
  let m;
  if ((m = line.match(/^### MÓDULO (\d+) · (.*)$/))) mod = `SC${m[1].padStart(2, '0')} · ${m[2]}`;
  else if ((m = line.match(/^\*\*TOMA 0*(\d+)\*\* · (\d+) s · ([^·]+)/))) { cur = { n: +m[1], seg: +m[2], plano: m[3].trim(), modulo: mod, texto: '' }; shots.push(cur); }
  else if (cur && (m = line.match(/^- \*\*Locución:\*\* «(.*)»/))) cur.texto = m[1];
}
if (!shots.length) throw new Error('El guion no tiene tomas con el formato «**TOMA 001** · 4 s · ...»');

const out = P.out(P.tomas || '04_WIP/EDITS/tomas.json');
let tomas;
if (fs.existsSync(out)) tomas = leerJSON(out);
else { tomas = shots.map(s => ({ ...s, prompt: s.texto ? `[confident] ${s.texto}` : '' })); fs.writeFileSync(out, JSON.stringify(tomas, null, 1)); console.log('creado', out); }

// texto sin tags ni deletreo, para comparar con el guion
const limpio = p => p.replace(/\[[^\]]+\]\s*/g, '').replace(/\b(?:[A-ZÁÉÍÓÚÑ]-){1,}[A-ZÁÉÍÓÚÑ]\b/g, m => m.replace(/-/g, '')).replace(/R-?O cien/g, 'RO-100').replace(/P-?L cero cinco/g, 'PL-05').replace(/\s+/g, ' ').trim();
const porN = new Map(shots.map(s => [s.n, s]));
const distintos = tomas.filter(t => !porN.has(t.n) || limpio(t.prompt) !== porN.get(t.n).texto.replace(/\s+/g, ' ').trim()).map(t => t.n);
const faltan = shots.filter(s => !tomas.some(t => t.n === s.n)).map(s => s.n);
const palabras = t => t.texto.trim() ? t.texto.trim().split(/\s+/).length : 0;
const total = tomas.reduce((x, t) => x + t.seg, 0);
console.log(`tomas ${tomas.length} · ${total} s · ${tomas.reduce((x, t) => x + palabras(t), 0)} palabras · caracteres a generar ${tomas.reduce((x, t) => x + t.prompt.length, 0)}`);
console.log('distintas al guion (revisar):', distintos.join(', ') || 'ninguna', faltan.length ? '| faltan: ' + faltan.join(', ') : '');

// tags de audio: variados, sin exagerar y con [confident] como el más usado (ver SKILL.md)
const principal = p => (p.match(/\[(?!(?:short |long )?pause\])([^\]]+)\]/i) || [])[1]?.toLowerCase() || 'sin tag';
const habladas = tomas.filter(t => t.prompt.trim()).sort((x, y) => x.n - y.n), n = habladas.length;
const cuenta = {}; for (const t of habladas) cuenta[principal(t.prompt)] = (cuenta[principal(t.prompt)] || 0) + 1;
const avisos = [], conf = cuenta.confident || 0;
if (Object.entries(cuenta).some(([k, v]) => k !== 'confident' && v >= conf)) avisos.push('[confident] tiene que ser el tag más usado');
if (n >= 10) {
  if (conf < n * 0.35 || conf > n * 0.5) avisos.push(`[confident] está en el ${Math.round(100 * conf / n)} % de las tomas (va entre 35 y 50 %)`);
  for (const [k, v] of Object.entries(cuenta)) if (k !== 'confident' && v > n * 0.2) avisos.push(`[${k}] supera el 20 %`);
  if (Object.keys(cuenta).length < 5) avisos.push('hay menos de 5 tags distintos');
}
for (let i = 0, j = 0; i < n; i = j) { // tandas de tomas seguidas con el mismo tag
  for (j = i + 1; j < n && principal(habladas[j].prompt) === principal(habladas[i].prompt); j++);
  if (j - i > 2) avisos.push(`${j - i} tomas seguidas con [${principal(habladas[i].prompt)}] (de la ${habladas[i].n} a la ${habladas[j - 1].n})`);
}
const vetados = habladas.filter(t => /\[(urgent|shouting|scared|angry|crying|very [^\]]+)\]/i.test(t.prompt)).map(t => t.n);
if (vetados.length) avisos.push('tags prohibidos en las tomas ' + vetados.join(', '));
console.log('tags:', Object.entries(cuenta).sort((x, y) => y[1] - x[1]).map(([k, v]) => `${k} ${v}`).join(' · '));
if (avisos.length) console.log('revisar tags:\n- ' + avisos.join('\n- '));

const slug = P.prefijo.replace(/^RT_CLEAR_PETROLEUM_/, '').toLowerCase().replace(/_/g, '-');
const md = P.out(`03_AI/04_PROMPTS/roger-that-clear-${slug}-vo-elevenlabs.md`);
if (a.documento || !fs.existsSync(md)) {
  const mods = [...new Set(tomas.map(t => t.modulo))];
  fs.writeFileSync(md, `# ${P.titulo} · Voz en off (ElevenLabs)

**Roger That × Clear Petroleum** · ${tomas.length} tomas · ${Math.floor(total / 60)}:${nn(total % 60)} de guion

## Cómo usarlo

- Modelo: Eleven v4 (\`eleven_v4\`). Voz: \`Lionel - Natural and Versatile Narrator\` (\`MjtZn5tagxL1RO6w9ER5\`).
- Una toma por archivo: \`${P.llenar(P.vo?.patron || '', { nn: '##' })}\`.
- Los tags entre corchetes no se leen. Si una toma sale mal, regenerar y reemplazar el mismo archivo.

## Líneas por toma
${mods.map(m => `
### ${m}
${tomas.filter(t => t.modulo === m).map(t => `
**Toma ${nn(t.n)}** · ${t.seg} s · ${t.plano} · ${palabras(t)} palabras (${(palabras(t) / t.seg).toFixed(2)} pal/s)

\`\`\`
${t.prompt}
\`\`\``).join('\n')}`).join('\n')}
`);
  console.log('documento', md);
}
process.exit(distintos.length || faltan.length || (a.documento && avisos.length) ? 2 : 0);
