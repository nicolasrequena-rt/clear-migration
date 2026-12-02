---
name: render-y-referencia-en-esta-pc
description: Qué falla en esta PC al renderizar gráficas y armar el mp4 de referencia (skills 09 y 10) y cómo se resolvió el 30/11/2026
metadata:
  node_type: memory
  type: reference
  originSessionId: 1f728d8c-7387-4364-89bb-3076e884f855
  modified: 2026-11-30T12:25:56.331Z
---

- `render-prores.mjs` mide el espacio libre en `C:` (casi lleno, ver [[disco-c-casi-lleno]]), pero el caché de Drive está en `E:\DriveCache`: correr una copia temporal con `libreGB('E:/')`. 46 gráficas (6518 cuadros) tardaron unos 6 min con `--paralelo 3` y ocupan 2,9 GB.
- `referencia-mp4.mjs` no corre con el ffmpeg de ShareX (4.3.1, sin `amix normalize`). Usar `FFMPEG_PATH=C:/pinokio/bin/miniconda/Library/bin/ffmpeg.exe` (8.1.2).
- Con 8.1.2 las gráficas ProRes salen con color corrido (rojo 195,3,34 en vez de 212,25,32): el `.mov` no declara matriz. En la copia temporal, a la gráfica: `scale=1280:720:in_color_matrix=bt709:out_color_matrix=bt709,setparams=colorspace=bt709:range=tv`; al clip: `out_color_matrix=bt709:out_range=tv`. Las hojas JPG se siguen viendo apenas corridas: controlar por píxel en el mp4.
