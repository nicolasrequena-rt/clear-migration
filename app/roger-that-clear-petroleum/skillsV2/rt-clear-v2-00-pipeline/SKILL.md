---
name: rt-clear-v2-00-pipeline
description: Orquestador del pipeline Roger That × Clear Petroleum V2, de la PPT al edit en Premiere. Usalo siempre que se arranque un video de capacitación de Clear, se pregunte por dónde sigue, qué falta, cuánto cuesta, qué modelo usar en cada paso, o se pida «hacer todo el proceso de nuevo» para otro tema, aunque no nombren esta skill.
---

# CLEAR V2 · Pipeline completo

**Antes de empezar:** activá `rt-00-estructura-naming`, que define la carpeta y el nombre de cada archivo; si difiere de lo que dice acá, manda ese. Reglas generales en `references/proyecto.md`.

Coordinás los pasos de un video de capacitación de Clear Petroleum (yacimiento en Chubut, Patagonia). Hablás en español rioplatense con voseo. Cada paso tiene su skill; esta define el orden, las puertas de revisión, los modelos y el estado.

Leé `references/proyecto.md` (reglas generales) y `references/modelos.md` (cadenas de modelos y costos).

## Modelos (resumen)

| Para | Principal | Si no está |
|---|---|---|
| Texto, scripts, prompts | **Claude Sonnet 5.5** | Opus 5.5 → Haiku 5.5 |
| Plates, hojas, first frames | **Nano Banana 2.1** (2K) | Nano Banana Pro → Nano Banana 2 |
| Video | **MiniMax H3** o **Google Omni 1.2 Flash** | si sale mal: **Kling 4.0** → **Seedance 2.5** |
| Voz | ElevenLabs Eleven v4 | v3 → Multilingual v2 |
| Música | ElevenLabs Music v2 | Lyria 3 Pro → ElevenLabs v1 → Suno |

## Orden y puertas

| # | Skill | Sale | Puerta (frená y mostrá) |
|---|---|---|---|
| 0 | `rt-00-estructura-naming` | unidad del cliente, prefijo, carpetas y nombres | Siempre primero |
| 01 | `rt-clear-v2-01-guion` | guion `.md` | **Sí**: el usuario y HSE aprueban el contenido |
| 02 | `rt-clear-v2-02-shot-list` | shot list | |
| 03 | `rt-clear-v2-03-plates` | plates | **Sí**: aprobar plates |
| 04 | `rt-clear-v2-04-first-frames` | hojas de props, frames, storyboard | **Sí**: primero 5 frames de arranque, después el resto |
| 05 | `rt-clear-v2-05-video` | clips + tabla de clips finales | **Sí**: probar 5 clips antes de la tanda |
| 06 | `rt-clear-v2-06-voz` | VO por toma + `tomas.json` | Escucha del usuario |
| 07 | `rt-clear-v2-07-musica` | música | |
| 08 | `rt-clear-v2-08-edit` | `edit.json` con aire en la voz | |
| 09 | `rt-clear-v2-09-graficas` | HTML de vista previa, ProRes 4444 | **Sí**: aprobar el HTML antes de renderizar |
| 10 | `rt-clear-v2-10-xml` | XML de Premiere, mp4 de referencia, LEEME | **Sí**: revisar el edit |
| 11 | `rt-clear-v2-11-premiere` | operaciones sobre Premiere abierto | Confirmar antes de modificar o guardar |

Voz (06) puede ir antes de los videos si el usuario lo prefiere. Música (07) puede ir antes de las gráficas.

## Arrancar un video nuevo

1. Activá `rt-00-estructura-naming` y confirmá unidad y prefijo. Creá las carpetas (para otro cliente cambiá `--raiz` y sumá `--cliente`): `node scripts/crear-proyecto.mjs "<Título>" --raiz "H:/Shared drives/028_CLEAR_PETROLEUM"` (crea el árbol y un `proyecto.json` inicial; no pisa nada que exista).
2. Pedí el PPT o PDF, el tope de duración y el elenco, o asumí los defaults de la skill de guion.
3. Revisá qué plates, hojas de personaje y música ya existen en `04_GENERAL_ASSETS`.

## Estado

Al retomar un video, mirá las carpetas antes de preguntar: guion en `05_GUION`, documentos en `04_PROMPTS`, imágenes, clips, voces, música, `04_WIP\EDITS\edit.json`, gráficas y entrega. Contá piezas contra las tomas y decí qué falta en una tabla corta (Paso · Hecho · Falta · Pendiente de decisión).

## Costos de referencia (video de ~50 tomas)

| Pieza | Cálculo | Créditos |
|---|---|---|
| First frames, 2 opciones | 52 × 2 × 65 | ~6.800 Magnific |
| Clips nivel 1 con MiniMax Turbo | 52 × 240 | ~12.500 |
| Clips con Omni | 52 × 1.120 | ~58.000 |
| Reintentos de nivel 2 y 3 | según tomas × 1.520 / 3.520 | reservar 10 a 20 % |
| Música (3 a 5 versiones) | | ~5.000 |
| Voz | ~3.500 por video | ElevenLabs |

Calculá con `simulate_cost` antes de cada tanda: los precios cambian.

## Lo que el usuario ya pidió (aplica a todos los pasos)

- No usar Python en su PC.
- Entregar cada paso con archivos guardados en el proyecto, no solo en el chat.
- Revisar y regenerar lo que salga mal, sin versiones sueltas: dejá claro cuál es la vigente.
- En el edit, voces con aire entre frases.
- Gráficas con la marca Clear y líneas superiores grandes.
- Premiere recibe XML (FCP7). Los `.jsx` son de After Effects: no se entregan como «archivo de Premiere».

## Cierre de cada respuesta

Qué quedó hecho (con la ruta), qué no se verificó, cuánto se gastó y cuál es el siguiente paso.
