# Tipos de gráfica y formato de graficas-datos.js

El archivo define dos constantes. Ejemplo completo aprobado: `assets/ejemplo/graficas-datos.js`.

```js
const MODS = [ ['Nombre del módulo', [1, 3, 5]], ... ];   // agrupa el menú lateral
const G = {
  8:  { label: 'Definición', items: [{ type: 'key', kicker: 'Línea de fuego', title: 'Puede ser impactada', at: /línea de fuego/, pos: 'bc' }] },
  13: { label: 'ATS · RO-100 · SOP', until: 15, items: [ ... ] },   // sigue en pantalla hasta la toma 15
};
```

- **Clave** = número de toma donde entra. `label` = nombre del archivo render y del menú.
- `at` = expresión regular que busca la palabra **en la voz de esa toma**; la gráfica entra cuando la voz llega ahí. Para disparar desde una toma posterior: `at: [14, /permiso/]`.
- `until` = última toma en la que se mantiene.
- `pos`: `bl` `br` `tl` `tr` `cl` `cr` `bc` `c` (los de la derecha alinean a la derecha solos).
- `scrim` (en el momento): sombra de fondo si querés forzar otra (`bc` para pantallas divididas).

| type | Para qué | Campos |
|---|---|---|
| `key` | Concepto clave en panel | `kicker`, `title`, `sub`, `at`, `subAt`, `tone: 'red'` |
| `list` | Lista que aparece palabra por palabra | `kicker`, `rows: [{t, n?, sm?, at}]` (2 a 5) |
| `statement` | Frase de impacto en bandas | `kicker`, `lines: [{t, c: 'r'|'w', sm?, at}]` |
| `alert` | Advertencia roja con «!» | `kicker`, `title`, `huge?`, `at` |
| `badges` | Siglas o normas en tarjetas | `kicker`, `cards: [{k, v, at}]` |
| `tags` | Etiquetas que se acumulan | `kicker`, `tags: [{t, at}]` |
| `steps` | Pasos numerados | `kicker`, `cards: [{t, s?, at}]` (2 o 3) |
| `split` | Error / Correcto abajo | `bad`, `ok`, `atBad`, `atOk` |
| `compare` | Incorrecto / correcto apilado | `bad`, `ok`, `atBad`, `atOk` |
| `stat` | Cifra con anillo o puntos | `value`, `suffix?`, `label`, `kind?: 'dots'`, `at` |
| `clock` | Hora | `time: ['03','00']`, `label`, `at` |
| `meter` | Baja / media / alta | `kicker`, `mode: 'build'|'on'`, `at: [..]`, `active?`, `desc?` |
| `end` | Placa final con logo, pantalla completa | `big: ['línea 1','línea 2']`, `sub`, `at` |

## Reglas de contenido

- Textos **tomados del guion**; ninguna cifra o indicación nueva.
- Un momento por idea; en un video de 52 tomas fueron 33 momentos.
- Máximo 3 bloques a la vez; cada texto al menos 1 s.
- No tapar caras ni la acción: elegí `pos` mirando la lámina de revisión.
- Correspondencia con el shot list: STEP → `steps`/`list`, KEY → `key`, ALERT → `alert`, NUM → `stat`, LIST → `list`/`tags`, BAN → `statement`, END → `end`.
