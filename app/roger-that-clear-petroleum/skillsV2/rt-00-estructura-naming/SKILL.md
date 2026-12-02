---
name: rt-00-estructura-naming
description: Estructura de carpetas y naming convention de los Shared Drives de cliente de Roger That. Es el skill que se activa PRIMERO, antes de cualquier rt-clear-v2 u otro trabajo de producción. Usalo siempre que se arranque o retome un cliente o un video, y antes de crear, generar, guardar, descargar, exportar, renombrar, mover o buscar cualquier asset (imágenes, plates, personajes, videos, voz, música, gráficas, documentos, proyectos de Premiere, entregas, rondas de cambios), aunque no pidan nombres ni carpetas.
---

# RT · 00 · Estructura y nombres

Fuente única de **dónde va cada archivo y cómo se llama** en cualquier cliente de Roger That. Si otro skill dice algo distinto sobre carpetas o nombres, manda este. Hablás en español rioplatense con voseo.

## Al activarlo

1. **Unidad del cliente.** Buscala en `H:\Shared drives\` (la letra puede cambiar según la PC). Si hay dudas sobre cuál es, preguntá.
2. **Prefijo.** `RT_<CLIENTE>_<PROYECTO>`. `<CLIENTE>` sale del nombre de la unidad sin el número.
3. **Mirá lo que existe** antes de crear. Si el proyecto ya usa otra variante (`02_AFTER_PREMIERE`, `05_ENTREGAS`, otras subcarpetas de `03_AI`), respetala y avisá. Los scripts V2 de edit y XML escriben en `02_PREMIERE_AFTER`: avisalo antes de correrlos en un proyecto distinto.
4. Decí en una línea unidad, proyecto y prefijo, y seguí con el skill del paso que corresponda.

**No renombres, muevas ni borres archivos existentes sin permiso explícito:** Premiere pierde los vínculos. Estas reglas valen para lo nuevo.

## 1. Unidad compartida del cliente

Nombre: `<NNN>_<CLIENTE>` (ej. `028_CLEAR_PETROLEUM`, `032_NOVA381`). `NNN` son tres dígitos que define el equipo: preguntalo, no lo inventes. La unidad la crea en Google Drive una persona con permiso.

```
<NNN>_<CLIENTE>\
  01_CLIENT_INPUT\            lo que manda el cliente, sin renombrar
      01_Material\  02_Prompts\  03_Marca\
  02_CHARACTER_SHEETS\        hojas de personaje aprobadas
  03_WORKFLOW_AUTOMATION\     herramientas, código y copia de instalación de skills
  04_GENERAL_ASSETS\          lo reutilizable entre proyectos
      Locaciones\  Personajes\  Musica\  Prompts\  Onboarding\
  RT_<CLIENTE>_<PROYECTO>\    una carpeta por video
```

## 2. Carpeta de proyecto

```
RT_<CLIENTE>_<PROYECTO>\
  01_INPUT\                   PPT, PDF y referencias de este video
  02_PREMIERE_AFTER\          .prproj, .aep, XML, LEEME
      PLACEHOLDERS\
  03_AI\
      00_IMAGENES\            Locaciones\  Personajes\  Props\  FIRST_FRAMES\
      01_VIDEOS\              <MODELO>_<RES>_<SEG>s\ (con DESCARTADOS\)
                              CAMBIOS_<AAAA-MM-DD>\ (una por ronda de cambios)
      02_VO\                  <MODELO_VOZ>\  (ej. ELEVEN_V4)
      03_MUSICA\
      04_PROMPTS\             documentos y prompts
      05_GUION\               guion
  04_WIP\                     GRAFICAS\  EDITS\  storyboards
  05_ENTREGA\                 videos finales y referencias
      GRAFICAS_RENDER\INDIVIDUALES\
```

Las carpetas que crea Adobe (`Adobe Premiere Pro Auto-Save`, `… Audio Previews`) no se tocan.

## 3. Reglas de nombres

1. **MAYÚSCULAS**, sin tildes, eñes, espacios ni símbolos. `_` separa campos; `-` une palabras dentro de un campo (`PUNTO-CIEGO`). Extensión en minúsculas.
2. **Orden:** `<prefijo>_<TIPO>_<ID>_<MODELO>_V##.<ext>`. Se omite el campo que no aplica.
3. **ID:** `S##` toma, `T##` gráfica (número de la toma donde entra), `P##` plate. Planos agregados: letra o sigla pegada (`S32B`, `S35CEN`, `S35ALT`).
4. **Versión:** `V##` desde `V01`. Una versión nueva toma el siguiente número libre; no pisa la anterior. La vigente es la más alta, salvo que la tabla «Clips finales» o un LEEME diga otra. Nunca `FINAL`, `NUEVO`, `ULTIMO`, `copia` ni `(1)`.
5. **Derivados** de una versión: sufijo después de `V##` (`_V02_SINAUDIO`, `_V05_PAUSAS_CORTAS`, `_V03_RESPALDO`).
6. **Modelos:** `MINIMAXH3TURBO`, `OMNI`, `KLING40`, `SEEDANCE25`, `ELEVENV4`, `ELEVENMUSIC`. Uno nuevo: su nombre sin espacios ni puntos.
7. **Proyecto corto** (hasta 4 palabras): Windows corta las rutas cercanas a 260 caracteres.

**Excepciones:** archivos del cliente (nombre original), documentos (sección 6), datos que leen los scripts (nombre fijo) y música de librería (nombre original).

## 4. Assets del cliente (se reutilizan)

El mismo nombre en la biblioteca general y en la copia del proyecto.

| Asset | Carpeta | Nombre |
|---|---|---|
| Hoja de personaje | `02_CHARACTER_SHEETS\`, `04_GENERAL_ASSETS\Personajes\`, `00_IMAGENES\Personajes\` | `RT_<CLIENTE>_PERSONAJE_<NOMBRE>_V##.png` |
| Plate | `04_GENERAL_ASSETS\Locaciones\`, `00_IMAGENES\Locaciones\` | `RT_<CLIENTE>_PLATE_P##_V##.png` (variante: `P10B`) |
| Música propia | `04_GENERAL_ASSETS\Musica\` | `RT_<CLIENTE>_MUSICA_<TEMA>_<MODELO>_V##.<ext>` |

Un código `P##` nuevo continúa la numeración de la biblioteca. Lo que ya existe con nombre corto (`P1.png`, `Anibal.png`) se usa como está.

## 5. Assets del proyecto

Rutas desde la carpeta del proyecto. `<p>` = prefijo.

| Asset | Carpeta | Nombre |
|---|---|---|
| Sheet de props | `03_AI\00_IMAGENES\Props\` | `<p>_SHEET_<OBJETO>_V##.png` |
| First frame | `03_AI\00_IMAGENES\FIRST_FRAMES\` | `<p>_FIRST_FRAME_S##_V##.png` |
| Clip | `03_AI\01_VIDEOS\<MODELO>_<RES>_<SEG>s\` | `<p>_CLIP_S##_<MODELO>_V##.mp4` |
| Voz por toma | `03_AI\02_VO\<MODELO_VOZ>\` | `<p>_VO_S##_<MODELO>_V##.mp3` |
| Voz corrida para escuchar | `03_AI\02_VO\` | `<p>_VO_COMPLETA_ESCUCHA_V##.mp3` |
| Música generada | `03_AI\03_MUSICA\` | `<p>_MUSICA_<PARTE>_<MODELO>_V##.mp3` |
| Música armada para el edit | `03_AI\03_MUSICA\` | `<p>_MUSICA_EDIT_V##.wav` |
| Storyboard y hojas de contacto | `04_WIP\` | `<p>_STORYBOARD_<PARTE>_V##.jpg` |
| Gráficas, fuente | `04_WIP\GRAFICAS\` | `GRAFICAS_PREVIEW.html`, `graficas-datos.js` (fijos) |
| Datos del edit | `04_WIP\EDITS\` | `proyecto.json`, `tomas.json`, `edit.json` (fijos) |
| Proyecto de Premiere | `02_PREMIERE_AFTER\` | `<p>_V##.prproj` |
| Proyecto de After Effects | `02_PREMIERE_AFTER\` | `<p>_<PARTE>_AE_V##.aep` |
| Secuencia (dentro de Premiere) | — | `<p>_EDIT_V##`, con `_<MOTIVO>` si es copia (`_CAMBIOS`) |
| XML y su LEEME | `02_PREMIERE_AFTER\` | `<p>_EDIT_V##.xml`, `<p>_EDIT_V##_LEEME.txt` |
| Imagen provisoria | `02_PREMIERE_AFTER\PLACEHOLDERS\` | `<p>_PROVISORIO_S##_SIN_VIDEO.mp4` |
| Gráfica por toma | `05_ENTREGA\GRAFICAS_RENDER\INDIVIDUALES\` | `<p>_GFX_T##_<NOMBRE>_PRORES4444.mov`; si cambia, `…_PRORES4444_V02.mov` |
| Gráficas en un solo archivo | `05_ENTREGA\GRAFICAS_RENDER\` | `<p>_GRAFICAS_COMPLETO_ALPHA_PRORES4444_V##.mov` |
| Referencia del edit | `05_ENTREGA\` | `<p>_EDIT_V##_REFERENCIA.mp4` |
| Entrega | `05_ENTREGA\` | `<p>_V##.mp4`; variante `<p>_<VARIANTE>_V##.mp4` (`SUBTITULADO`, `VERTICAL`) |

Algunos scripts reemplazan su propia salida (música del edit, provisorias, render de gráficas, que borra la anterior del mismo número). Si hay que conservarla, copiala antes o renderizá en otra carpeta.

## 6. Documentos

`roger-that-<cliente-corto>-<proyecto>-<paso>.md`, en minúsculas y con guiones. `<cliente-corto>` es la primera palabra del cliente (`clear`, `nova`). Pasos: `script` (va en `05_GUION`) y, en `04_PROMPTS`, `shot-list`, `location-plates`, `first-frames`, `video-prompts`, `vo-elevenlabs`, `music-prompt`. Una revisión grande agrega `-v2` antes del paso (`…-plan-de-evacuacion-v2-script.md`).

## 7. Ronda de cambios

```
03_AI\01_VIDEOS\CAMBIOS_<AAAA-MM-DD>\
  LEEME_CAMBIOS.txt
  IMAGENES\       <p>_CAMBIOS_S##_<A|B|C>.png   (descartes en ALTERNATIVAS\)
  VIDEOS\         <p>_CLIP_S##_<MODELO>_V##.mp4 (DESCARTADOS\, SIN_AUDIO\)
  VO\             <p>_VO_S##_<MODELO>_V##.mp3
  GRAFICAS\       <p>_GFX_T##_<NOMBRE>_PRORES4444_V##.mov
  <p>_CAMBIOS_REVISION_<PARTE>_V##.jpg | .mp4
```

La versión sigue la numeración que ya tiene esa pieza en el proyecto. El LEEME dice qué archivo reemplaza a cuál y en qué tiempo.

## 8. Crear carpetas

El script no pisa ni borra nada. Corré primero con `--simular`, mostrá qué va a crear y esperá el sí.

```
node scripts/crear-estructura.mjs --unidad "H:/Shared drives/<NNN>_<CLIENTE>" --base --simular
node scripts/crear-estructura.mjs --unidad "H:/Shared drives/<NNN>_<CLIENTE>" --proyecto "<Título>" --simular
```

`--base` crea la estructura del cliente; `--proyecto`, la del video. Para un video del pipeline Clear usá `rt-clear-v2-00-pipeline`, que crea las mismas carpetas y además `proyecto.json`.

## Antes de dar algo por guardado

- [ ] Está en la carpeta de la tabla y el nombre cumple la sección 3
- [ ] No pisó una versión anterior
- [ ] Si falta una regla para un tipo de archivo nuevo, proponé una y preguntá antes de inventarla
