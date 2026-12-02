# Skills Roger That × Clear Petroleum · V2

Versión del 25/11/2026. Armada con lo aprendido en **Plan de Evacuación** y **Línea de Fuego**: guiones, prompts, correcciones pedidas, scripts de edit, gráficas, XML y la conexión con Premiere.

**¿Empezás de cero?** Leé [GUIA_PARA_EDITORES.md](GUIA_PARA_EDITORES.md).

## Las 13 skills

Activá **primero** `rt-00-estructura-naming`.

| # | Skill | Hace | Scripts |
|---|---|---|---|
| Base | `rt-00-estructura-naming` | Estructura de carpetas y nombres de cualquier cliente | crear-estructura |
| 00 | `rt-clear-v2-00-pipeline` | Orden, puertas de revisión, costos, proyecto nuevo | crear-proyecto |
| 01 | `rt-clear-v2-01-guion` | PPT/PDF → guion | validar-guion |
| 02 | `rt-clear-v2-02-shot-list` | Guion → shot list con continuidad | validar-shot-list |
| 03 | `rt-clear-v2-03-plates` | Plates de locación | |
| 04 | `rt-clear-v2-04-first-frames` | Sheet de props, first frames, storyboard | hoja-contacto |
| 05 | `rt-clear-v2-05-video` | Prompts, generación, control de calidad, clips finales | hoja-contacto |
| 06 | `rt-clear-v2-06-voz` | Voz por toma | preparar-vo, medir-vo, unir-vo |
| 07 | `rt-clear-v2-07-musica` | Música | |
| 08 | `rt-clear-v2-08-edit` | **Edit** con aire en la voz; sincronizar con un montaje | armar-edit, sincronizar-con-edit |
| 09 | `rt-clear-v2-09-graficas` | **Gráficas** con el HTML aprobado, ProRes 4444 | construir-preview, hoja-revision, render-prores, verificar-graficas |
| 10 | `rt-clear-v2-10-xml` | **XML** de Premiere, mp4 de referencia, LEEME | generar-xml, referencia-mp4, leeme |
| 11 | `rt-clear-v2-11-premiere` | **Premiere** conectado: leer, importar, editar, verificar | carpeta-puente, premiere-cliente |

El HTML aprobado está en `rt-clear-v2-09-graficas/assets/aprobado/` (Línea de Fuego, vigente, y Plan de Evacuación).

## Modelos

Cada skill trae su cadena en `SKILL.md` y la tabla completa con IDs y costos en `references/modelos.md`. Si el principal **no está disponible**, pasa al siguiente y lo avisa.

| Para | Skills | Principal | Reemplazos, en orden |
|---|---|---|---|
| Texto, scripts, prompts | todas | **Claude Sonnet 5.5** | Opus 5.5 → Haiku 5.5 (solo tareas mecánicas) |
| Imágenes, plates, first frames | 03, 04 | **Nano Banana 2.1** | Nano Banana Pro → Nano Banana 2 |
| Video | 05 | **MiniMax H3** o **Google Omni 1.2 Flash** | si sale mal: **Kling 4.0** → si sale mal: **Seedance 2.5** |
| Voz | 06 | ElevenLabs Eleven v4 | Eleven v3 → Multilingual v2 |
| Música | 07 | ElevenLabs Music v2 | Lyria 3 Pro → ElevenLabs v1 → Suno |

El modelo de texto se elige en el selector de Claude: una skill no lo cambia sola.

## Instalar

- **Claude (app o web):** Configuración → Skills → subir cada archivo de `_instalables/`. Para evitar que compitan, desactivá las skills V1.
- **Claude Code:** copiar las carpetas `rt-*` a `%USERPROFILE%\.claude\skills\`.

Requisitos en la PC: Node 20.19 o más (probado con 22), ffmpeg (o `FFMPEG_PATH`), Edge o Chrome, conectores de Magnific y ElevenLabs, y para la 11 el conector `premiere-pro-mcp`. **Ningún script usa Python.**

## Qué cambia respecto de la V1 (`../skills/`)

- 5 skills nuevas: pipeline, edit, gráficas, XML y Premiere.
- Cadena de modelos explícita con reemplazos y costos.
- Más cortas: lo compartido pasó a `references/` y el trabajo repetible a scripts probados.
- Un `proyecto.json` por video: los scripts ya no tienen rutas fijas.
- Reglas nuevas surgidas de correcciones: sheet de herramientas antes de los frames, continuidad con lugar ancla, carga quieta en izajes, tags de voz variados con CONFIDENT como principal, aire en el edit, líneas superiores grandes en gráficas, XML (no `.jsx`) para Premiere.

## Qué está probado y qué no

Probado el 25/11/2026 con los datos de Línea de Fuego, escribiendo en una carpeta temporal:

| Prueba | Resultado |
|---|---|
| `armar-edit` contra el edit entregado | 4:48, 0 diferencias en los 52 planos |
| `generar-xml` contra el XML entregado | mismos 139 clips, tiempos, archivos, escalas y volumen |
| `sincronizar-con-edit` sobre la referencia | 52 de 52 voces en el cuadro exacto |
| Vista previa y láminas | 33 gráficas, mismo aspecto aprobado (láminas revisadas) |
| Render ProRes 4444 | 4 gráficas y un .mov completo de prueba (6.919 cuadros), alfa correcto |
| Referencia mp4 | parcial, tomas 7 a 10 |
| Validadores y voz | guion sin problemas; el shot list marca 4 personajes en la toma 51 |
| Premiere | carpeta puente y lista de herramientas |
| `crear-estructura` (26/11) | unidad de prueba y simulación sobre las unidades de Clear y Nova |

No probado: instalar las skills y usarlas en una sesión nueva, generar imágenes, video, voz o música con ellas (gasta créditos), e importar en Premiere un XML generado por estos scripts.

Pendiente conocido: en un clip importado en Premiere 27 la escala apareció en «Scale Width»; ver `rt-clear-v2-10-xml/references/formato-xmeml.md`.
