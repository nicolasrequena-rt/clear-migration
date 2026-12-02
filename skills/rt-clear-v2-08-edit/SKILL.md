---
name: rt-clear-v2-08-edit
description: Arma el edit de un video de Clear a partir de los clips, la voz por toma y la música, con aire entre las frases, recortes de clips, imágenes provisorias para tomas sin video y música ajustada al largo; o resincroniza con un edit que el usuario ya montó. Usalo siempre que se pida el edit, el timeline, separar más las voces, un edit distinto, o sincronizar gráficas con un montaje de Premiere.
---

# CLEAR V2 · 08 · Edit (línea de tiempo)

**Antes de empezar:** activá `rt-00-estructura-naming`, que define la carpeta y el nombre de cada archivo; si difiere de lo que dice acá, manda ese. Reglas generales en `references/proyecto.md`.

**Texto y scripts:** Claude **Sonnet 5.5** (si no: Opus 5.5 → Haiku 5.5).
**Herramientas:** Node 20+, ffmpeg. Sin Python.
**Entradas:** `tomas.json`, voces por toma, tabla «Clips finales», música, first frames. Configuración: `references/proyecto-json.md` (ejemplo probado en `assets/proyecto-ejemplo.json`).
**Salida:** `04_WIP/EDITS/edit.json`, `02_PREMIERE_AFTER/PLACEHOLDERS/`, `03_AI/03_MUSICA/<prefijo>_MUSICA_EDIT_V01.wav`. El XML lo hace el paso 10 y las gráficas el 09.

## Regla principal: la voz respira

El usuario pidió en los dos videos que el edit no esté todo junto. Defaults: la voz entra 0,5 s después del corte (1,5 s al arrancar un módulo), mínimo 1 s entre frases, 1 s extra entre módulos, 3 s de cola final. El plano se alarga lo necesario hasta donde alcance el clip; si no alcanza, la voz sigue sobre el plano siguiente (corte en L) y se informa.

## Pasos

1. Revisá `proyecto.json` (rutas, rangos de clips, versiones de imágenes provisorias, `musica.repetirDesde`).
2. `node scripts/armar-edit.mjs --proyecto <proyecto.json>`
3. Leé el informe y decí en la respuesta:
   - duración final y diferencia con el guion (avisá si supera el tope);
   - tomas donde la voz pasa al plano siguiente (las de más de 1 s conviene resolverlas: alargar el clip, acortar la frase con aprobación o bajar el aire);
   - planos acortados, tomas provisorias y empalme de música.
4. Seguí con gráficas (09) y XML (10).

Para probar sin escribir en el proyecto, agregá `"salida": "<carpeta temporal>"` a una copia del `proyecto.json`.

## Elegir los puntos de la música

Si el edit es más largo que la pista, se repite un tramo que termina en `repetirDesde` con un fundido de 2 s. Antes de elegirlo, mirá el volumen por tramos (`ffmpeg -ss X -t 10 -i pista -af volumedetect -f null -`) y usá una zona pareja; evitá la intro y el final.

## Sincronizar con un edit del usuario

Cuando el usuario monta o ajusta en Premiere y quiere las gráficas exactas:

- **Con Premiere abierto** (skill 11): leé la secuencia activa; los clips de voz se llaman `VO S##` y dan el cuadro de entrada de cada toma. Actualizá `vs`, `s` y `len` en una copia del edit.
- **Con un mp4 exportado:** `node scripts/sincronizar-con-edit.mjs --proyecto <proyecto.json> --video <export.mp4>` → `edit-sync.json`. Revisá las voces marcadas como dudosas. Probado contra un edit con música: las ubica con precisión de un cuadro.

Después, en los pasos 09 y 10 usá `--edit <edit-sync.json>` y entregá el XML **solo de gráficas** para pegar sobre su secuencia (`--solo-graficas`). No le pises su edit.

## Notas

- Los clips que no son 16:9 exactos se escalan en el XML para llenar el cuadro (ver paso 10).
- El audio ambiente de los clips no va en el edit salvo que lo pidan.
