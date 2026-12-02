# XML de Premiere (FCP7, xmeml v4): lo que hay que respetar

- Raíz `<xmeml version="4">` con una `<sequence>`: `name`, `duration` (cuadros), `rate` (`timebase` 24, `ntsc` FALSE), `media` y `marker`.
- Video: `<format>` con `samplecharacteristics` (rate, width, height, anamorphic FALSE, pixelaspectratio square, fielddominance none); luego un `<track>` por pista, en orden V1, V2…
- `clipitem`: `name`, `enabled`, `duration` (largo del **archivo**), `rate`, `start`/`end` (en la secuencia), `in`/`out` (en el archivo), `file`, `sourcetrack`.
- `file` se define completo una vez (`id`); las repeticiones usan `<file id="..."/>`.
- `pathurl`: `file://localhost/H%3a/Shared%20drives/...` (dos puntos codificados, cada tramo con codificación URL).
- Gráficas: `<alphatype>straight</alphatype>` en el clipitem.
- Voz mono: `channelcount` 1, `samplerate` 44100.
- Música estéreo: **dos pistas** con `currentExplodedTrackIndex`, `totalExplodedTrackCount="2"`, `premiereTrackType="Stereo"`, clipitems con `premiereChannelType="stereo"`, `sourcetrack` 1 y 2, `link` entre ambos y `outputchannelindex` 1 y 2.
- Volumen: filtro «Audio Levels» (`audiolevels`), valor lineal (−15 dB = 0.1778).
- Escala: filtro «Basic Motion», parámetro `scale` en % respecto del tamaño del archivo (1344×768 → 142,9 para llenar 1920×1080; 1284×716 → 150,9).
- Marcadores: `name`, `comment`, `in` en cuadros, `out` -1.

## Lo que se aprendió

- **Entregar XML, no `.prproj`** (no se puede generar) **ni `.jsx`** (es de After Effects).
- Secuencia solo de gráficas (`--solo-graficas`): sirve para copiar y pegar sobre el edit del usuario desde 00:00:00:00, con destino en pistas libres.
- **Observado el 25/11/2026 (Premiere 27.0):** en un proyecto con el XML importado, el clip revisado (S24) tenía Motion «Scale» 100 y el valor del XML en «Scale Width» con «Uniform Scale» activado; la secuencia estaba en 720p, distinta de la del XML. No se confirmó la causa. Revisá un clip después de importar; si pasa, corregí con la skill 11 (poner la escala en «Scale») o usá «Set to Frame Size». Con `--sin-escala` el XML sale sin filtros de escala.
- Un XML de referencia real exportado por Premiere está en el repo `roger-that-clear-petroleum/packages/exporters/reference/`.
