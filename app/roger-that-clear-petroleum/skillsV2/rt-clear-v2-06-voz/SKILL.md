---
name: rt-clear-v2-06-voz
description: Prepara y genera la voz en off de un video de Clear con ElevenLabs (Eleven v4, voz Lionel (MjtZn5tagxL1RO6w9ER5)), una toma por archivo, con tags de audio variados (CONFIDENT el más usado, sin exagerar), siglas deletreadas, medición de duración y una pista corrida para escuchar. Usalo siempre que se pida la VO, locución o voz de un video de Clear, regenerar tomas de voz o bajar la exageración.
---

# CLEAR V2 · 06 · Voz en off

**Antes de empezar:** activá `rt-00-estructura-naming`, que define la carpeta y el nombre de cada archivo; si difiere de lo que dice acá, manda ese. Reglas generales en `references/proyecto.md`.

**Texto:** Claude **Sonnet 5.5** (si no: Opus 5.5 → Haiku 5.5).
**Voz:** **Eleven v4** (`eleven_v4`), voz `MjtZn5tagxL1RO6w9ER5` (si no: `eleven_v3` → `eleven_multilingual_v2` sin tags). `references/modelos.md`.
**Entradas:** guion aprobado. **Salida:** `03_AI/04_PROMPTS/roger-that-clear-<slug>-vo-elevenlabs.md`, `03_AI/02_VO/ELEVEN_V4/<prefijo>_VO_S##_ELEVENV4_V01.mp3`, `04_WIP/EDITS/tomas.json`.

## Pasos

1. `node scripts/preparar-vo.mjs <guion.md> --proyecto <proyecto.json>` → escribe `tomas.json` (texto literal) y un borrador del documento con `[confident]` en cada toma. Ese borrador **no se genera así**.
2. Editá en `tomas.json` el campo `prompt`: tags (según «Tags de audio»), pausas y deletreo. **No cambies palabras.** Volvé a correr con `--documento` para regenerar el documento y controlar que el texto sin tags sea igual al guion y que el reparto de tags cumpla las reglas.
3. Generá **una toma por archivo** (`creative_generate_speech`, un resultado por toma). Bajá cada audio con su nombre. Antes, estimá créditos (≈ caracteres).
4. `node scripts/medir-vo.mjs --proyecto <proyecto.json>` → `vo.json` (duración, silencios, ritmo) y avisos.
5. `node scripts/unir-vo.mjs --proyecto <proyecto.json>` → pista completa para escuchar (no se usa en el edit).
6. Pedí que la escuchen: vos no podés oírla. Marcá siglas y nombres a revisar.

## Tags de audio (variar siempre)

Dos cosas se rechazan: **el mismo tag en todas las tomas** (ni siempre `[calm]` ni siempre otro) y las **emociones exageradas**. Cada toma lleva el tag que pide su frase.

- El más usado es **`[confident]`**: entre el 35 y el 50 % de las tomas.
- El resto se reparte según el contenido: ningún otro tag supera el 20 % y hay al menos 5 tags distintos.
- Nunca más de **2 tomas seguidas** con el mismo tag, `[confident]` incluido.
- Un tag por toma. Un segundo tag solo después de `[short pause]` y si cambia el tono (error → correcto).
- `[short pause]` separa dos ideas y no cuenta como tag de emoción.
- Prohibidos: `[urgent]`, `[shouting]`, `[scared]`, `[angry]`, `[crying]`, intensificadores (`[very excited]`) y tags apilados.

| Tag | Para qué | Cuánto |
|---|---|---|
| `[confident]` | indicaciones, controles, qué hacer, cierre firme | el más usado |
| `[neutral]` | datos, contexto, nombres de procedimientos | hasta 20 % |
| `[calm]` | explicaciones, autocuidado, posturas | hasta 20 % |
| `[serious]` | prohibiciones, riesgo grave, «Error:» | hasta 20 % |
| `[concerned]` | un peligro que aparece en la historia | pocas |
| `[excited]` | motivar o celebrar, cerca del cierre | 1 a 3 por video |
| `[warm]` | la persona, el cuidado, volver a casa | pocas |
| `[thoughtful]`, `[reassuring]` | una duda, acompañar | pocas |

Antes de generar, mostrá el reparto (cuántas tomas por tag).

## Estilo (aprendido)

- **Una toma por escena** para el edit; si además piden «una VO completa sola», se arma uniendo.
- La voz **explica qué pasa** (como la gráfica). Si una parte no se entiende, reescribí la locución con aprobación, actualizá el guion y regenerá.
- Regenerar = **reemplazar el mismo archivo** (sin V2) salvo que pidan versiones.
- No acelerar audio en la edición: si no entra, regenerar o dejar que el edit alargue el plano.
- Siglas deletreadas: `A-T-S`, `R-O cien`, `S-O-P`, `P-L cero cinco`, `E-P-P`, `R-C-P`, `D-E-A`, `H-S-E`; ETS «e-te-ese». Cifras como las pronuncia la guía de v4.
- Sin números de emergencia. Voseo rioplatense.

## Documento

```
# <Título> · Voz en off (ElevenLabs)
## Cómo usarlo   ## Dirección por tramo   ## Tags usados
## Líneas por toma        (**Toma 01** · 5 s · plano · palabras (pal/s) + bloque con el prompt)
## Ritmo y duraciones     (tabla con la medición real)
## Notas de pronunciación ## Resultado (modelo, créditos, qué falta escuchar)
```
