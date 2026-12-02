# proyecto.json: la configuración que usan los scripts

Un archivo por video, en `<raíz>\04_WIP\EDITS\proyecto.json`. Las rutas relativas parten de `raiz`. Ejemplo completo y probado (Línea de Fuego): `assets/proyecto-ejemplo.json`.

```json
{
  "prefijo": "RT_CLEAR_PETROLEUM_<PROYECTO>",
  "titulo": "Línea de Fuego",
  "raiz": "H:/Shared drives/028_CLEAR_PETROLEUM/RT_CLEAR_PETROLEUM_<PROYECTO>",
  "fps": 24, "ancho": 1920, "alto": 1080,
  "tomas": "04_WIP/EDITS/tomas.json",
  "vo": { "patron": "03_AI/02_VO/ELEVEN_V4/{prefijo}_VO_S{nn}_ELEVENV4_V01.mp3" },
  "clips": {
    "tabla": "03_AI/04_PROMPTS/roger-that-clear-<slug>-video-prompts.md",
    "carpeta": "03_AI/01_VIDEOS/",
    "archivos": { "14": "03_AI/01_VIDEOS/.../..._S14_..._V03.mp4" },
    "rangos": { "24": [0, 4.0], "33": [1.5, 99] }
  },
  "provisorias": { "patron": "03_AI/00_IMAGENES/FIRST_FRAMES/{prefijo}_FIRST_FRAME_S{nn}_{v}.png", "version": { "1": "V02" } },
  "tiempos": { "entrada": 0.5, "cola": 0.6, "aire": 1.0, "respiroModulo": 1.0, "final": 3.0 },
  "musica": { "archivo": "03_AI/03_MUSICA/{prefijo}_MUSICA_COMPLETA_ELEVENMUSIC_V01.mp3", "nivelDb": -15, "repetirDesde": 140 },
  "graficas": { "datos": "04_WIP/GRAFICAS/graficas-datos.js", "pie": "Salud Ocupacional" },
  "edit": "04_WIP/EDITS/edit.json"
}
```

| Campo | Qué es |
|---|---|
| `tomas` | JSON `[{n, seg, plano, modulo, texto, prompt}]`. Lo escribe `preparar-vo.mjs` desde el guion |
| `clips.tabla` | Documento con la sección «## Clips finales» (columnas Toma, Archivo, Usar, Nota). Un rango «0 a 4 s» en «Usar» limita el clip |
| `clips.archivos` | Pisa la tabla para una toma puntual |
| `clips.rangos` | `[desde, hasta]` en segundos; pisa lo que diga la tabla. También se puede dar solo `clips.archivos` sin tabla |
| `provisorias` | Imagen fija para tomas sin video. Sin `version`, toma la V más alta que exista |
| `tiempos` | Segundos: entrada de la voz tras el corte, cola, aire mínimo entre frases, respiro extra al arrancar módulo, final |
| `musica.repetirDesde` | Si el edit es más largo que la pista, repite un tramo que termina en ese segundo. Elegí una zona pareja de volumen |
| `edit` | Salida de `armar-edit.mjs`; la leen gráficas, XML y referencia |

Opcional para pruebas: `"salida": "<carpeta>"` hace que todo lo que se genera se escriba ahí y no en el proyecto (los medios se siguen leyendo de `raiz`).

## Herramientas que los scripts buscan solos

Node 20.19 o más. ffmpeg: variable `FFMPEG_PATH`, `ffmpeg` en el PATH, o el binario que trae `imageio_ffmpeg` (se ejecuta directo, sin Python). Edge: `EDGE_PATH` o la instalación estándar.
