# Modelos por tarea (Roger That V2)

Verificado el 25/11/2026 en Magnific y ElevenLabs. Los catálogos cambian: **antes de generar, listá los modelos disponibles** (`images_models_list`, `video_models_list`) y usá el primero de la cadena que esté disponible.

## Regla de reemplazo (vale para todas las cadenas)

Un modelo **no está disponible** si no figura en el catálogo, si viene con `available: false`, si la cuenta no tiene acceso, o si falla dos veces seguidas por error del servicio (no por mal resultado). En ese caso:

1. Pasá al siguiente de la cadena.
2. Decilo en la respuesta en una línea: «Nano Banana 2.1 no estaba disponible; usé Nano Banana Pro».
3. Anotalo en el documento de salida (qué modelo hizo cada archivo) y en el nombre del archivo.

No cambies de modelo por tu cuenta si el principal está disponible.

## Texto: guion, shot list, prompts, documentos y scripts

| Orden | Modelo | ID | Cuándo |
|---|---|---|---|
| **1** | **Claude Sonnet 5.5** | `claude-sonnet-5-5` | Siempre, por defecto |
| 2 | Claude Opus 5.5 | `claude-opus-5-5` | Si Sonnet no está disponible |
| 3 | Claude Haiku 5.5 | `claude-haiku-5-5` | Último recurso, solo para tareas mecánicas (renombrar, tablas); revisá el resultado |

Una skill no cambia de modelo sola: el modelo se elige en el selector de Claude (o `--model` en Claude Code). Si estás corriendo otro modelo, avisalo al empezar y seguí.

## Imágenes: plates, hojas de referencia y first frames

| Orden | Modelo | `mode` en Magnific | Costo (2K) |
|---|---|---|---|
| **1** | **Google Nano Banana 2.1** | `imagen-nano-banana-2-1` | 65 créditos por imagen |
| 2 | Google Nano Banana Pro | `imagen-nano-banana-2` | consultar con `simulate_cost` |
| 3 | Google Nano Banana 2 | `imagen-nano-banana-2-flash` | consultar con `simulate_cost` |

Ajustes: 16:9, `resolution: "2k"`, `count: 2` en first frames (dos opciones por toma), referencias como `{"type":"image","identifier":...}` en orden: hojas de personaje, props, plate.

## Video: imagen a video

| Nivel | Modelo | `slug` | Ajustes probados | Créditos por clip |
|---|---|---|---|---|
| **1a** | **MiniMax H3 Max Turbo** | `minimax-video-3_0-max-turbo` | 768p, 6 s, `soundEffects: true`, `keyframes.start` | 240 |
| 1a (con referencias) | MiniMax H3 | `minimax-video-3_0` | 768p, 6 s. Referencias **o** primer frame, no las dos | 552 |
| **1b** | **Google Gemini Omni 1.2 Flash** | `gemini-omni-1_2-flash` | 720p, 8 s, `keyframes.start`; admite referencias | 1.120 |
| 2 | Kling 4.0 | `kling-40` (primer frame) · `kling-40-omni` (frames y hojas como referencias) | 720p, 8 s | 1.520 |
| 3 | Seedance 2.5 | `bytedance-seedance-pro-2.5` | 720p, 8 s, `withSoundEffects: true`, `noMusic: true` | 3.520 |

**Escalera de calidad (por toma, no por video):**

1. Primera opción: **MiniMax H3** (Max Turbo por costo) **o Google Omni**. Elegí MiniMax para una sola acción simple, planos detalle y generales; elegí Omni si la toma depende de identidad con varias referencias, manos con objetos o necesita más de 6 s.
2. Si el clip sale mal, probá **una vez** con el otro modelo del nivel 1.
3. Si sigue mal: **Kling 4.0**.
4. Si también sale mal: **Seedance 2.5**.
5. Si falla en los cuatro, no sigas gastando: simplificá la acción, partí la toma o corregí el first frame, y avisá.

«Sale mal» = falla cualquier punto de la lista de rechazo de la skill de video. MiniMax Hailuo 2.3 Fast (`minimax-video-2_3-fast`) **no usar**: falló en las pruebas.

## Voz

| Orden | Modelo | Nota |
|---|---|---|
| **1** | ElevenLabs **Eleven v4** (`eleven_v4`) | Voz `Lionel - Natural and Versatile Narrator` = `MjtZn5tagxL1RO6w9ER5` (la VO de Clear desde el 02/12) |
| 2 | Eleven v3 (`eleven_v3`) | Misma voz y mismos tags |
| 3 | Multilingual v2 (`eleven_multilingual_v2`) | Sin tags entre corchetes: quitarlos |

## Música

| Orden | Modelo | `model` en Magnific | Duración |
|---|---|---|---|
| **1** | ElevenLabs Music v2 | `elevenlabs-music-generation-v2` | 10 a 300 s |
| 2 | Google Lyria 3 Pro | `google-lyria-3-pro` | 30 a 180 s (la elige el modelo) |
| 3 | ElevenLabs Music v1 | `elevenlabs-music-generation` | 10 a 300 s |
| 4 | Suno (a mano) | — | si no hay conector disponible |

## Gasto

Antes de cada tanda calculá el costo (`simulate_cost`) y decilo: cantidad de piezas × créditos. Pedí confirmación para tandas de más de unas pocas piezas y para cualquier salto de nivel que multiplique el costo. Guardá lo gastado en el documento de salida.
