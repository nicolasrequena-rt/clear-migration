---
name: rt-clear-v2-10-xml
description: Genera el XML para importar en Premiere (FCP7 xmeml) de un video de Clear, con videos, gráficas con alfa, voz, música y marcadores, más el mp4 de referencia y el LEEME; también una secuencia solo de gráficas para pegar sobre el edit del usuario. Usalo siempre que se pida un archivo de Premiere, un XML, un timeline importable, un mp4 de referencia del edit o entregar el edit de un video de Clear.
---

# CLEAR V2 · 10 · XML de Premiere y entrega

**Antes de empezar:** activá `rt-00-estructura-naming`, que define la carpeta y el nombre de cada archivo; si difiere de lo que dice acá, manda ese. Reglas generales en `references/proyecto.md`.

**Texto y scripts:** Claude **Sonnet 5.5** (si no: Opus 5.5 → Haiku 5.5).
**Herramientas:** Node 20+, ffmpeg.
**Entradas:** `edit.json` (skill 08), gráficas renderizadas (skill 09, opcionales), `proyecto.json` (`references/proyecto-json.md`).

## Pasos

1. `node scripts/generar-xml.mjs --proyecto <proyecto.json>` → `02_PREMIERE_AFTER/<prefijo>_EDIT_V##.xml` (toma la primera versión libre; `--version V02` para elegirla).
   - Solo gráficas: `--solo-graficas` (con `--edit edit-sync.json` si siguen el edit del usuario).
2. `node scripts/referencia-mp4.mjs --proyecto <proyecto.json> --version V##` (segundo plano; varios minutos). **Mirá la hoja** `_HOJA.jpg` que genera: orden de tomas, gráficas en su lugar, transparencias.
3. `node scripts/leeme.mjs --proyecto <proyecto.json> --version V##`.
4. Si Premiere está abierto y el usuario lo aprueba, importá con la skill 11 y revisá escala y pistas. Si no, decí que **no se abrió en Premiere**.

## Estructura de la secuencia

| Pista | Contenido |
|---|---|
| V1 | Un clip por toma, escalado para llenar el cuadro |
| V2 | Gráficas ProRes 4444, alfa straight |
| A1 | Voz, un clip `VO S##` por toma |
| A2+A3 | Música estéreo a −15 dB |
| Marcadores | `T##` con el texto de la locución |

1920×1080, 24 fps. Detalles y problemas conocidos: `references/formato-xmeml.md`. Leelo antes de tocar el generador.

## Qué entregar y decir

Rutas del XML, del mp4 y del LEEME; duración; tomas provisorias; dónde la voz pasa al plano siguiente; avisos del script; y qué falta comprobar (importación en Premiere, escucha de la mezcla).

No entregues `.prproj` inventados ni `.jsx` como «archivo de Premiere».
