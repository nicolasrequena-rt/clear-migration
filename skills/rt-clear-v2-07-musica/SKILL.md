---
name: rt-clear-v2-07-musica
description: Arma el prompt y genera la música instrumental de un video de Clear (ElevenLabs Music v2, alternativa Google Lyria o Suno) siguiendo la curva del guion y dejando lugar a la locución. Usalo siempre que se pida música, banda sonora, intro o final musical, una versión larga de un tema de referencia o el prompt de Suno para Clear.
---

# CLEAR V2 · 07 · Música

**Antes de empezar:** activá `rt-00-estructura-naming`, que define la carpeta y el nombre de cada archivo; si difiere de lo que dice acá, manda ese. Reglas generales en `references/proyecto.md`.

**Texto:** Claude **Sonnet 5.5** (si no: Opus 5.5 → Haiku 5.5).
**Música:** **ElevenLabs Music v2** (`elevenlabs-music-generation-v2`, instrumental, 10 a 300 s) → Lyria 3 Pro → ElevenLabs v1 → Suno a mano. `references/modelos.md`.
**Salida:** `03_AI/04_PROMPTS/roger-that-clear-<slug>-music-prompt.md` y `03_AI/03_MUSICA/<prefijo>_MUSICA_<PARTE>_ELEVENMUSIC_V##.mp3`.

## Antes de escribir: preguntá la estructura (con default)

- **Default: una sola pista** cálida y esperanzada, sin tensión, como la referencia «A New Beginning» (`04_GENERAL_ASSETS/Musica/`). Es lo que pidió el usuario en Línea de Fuego.
- Alternativa: **intro con algo de tensión** parecida a la referencia + el tema de referencia para el final (Plan de Evacuación).

Si hay un archivo de referencia, describí su instrumentación, tempo y carácter en el prompt (no lo copies ni lo subas si no hace falta).

## Pasos

1. Duración objetivo: la del **edit** (no la del guion) más 3 s. Si todavía no hay edit, estimá guion × 1,2. El máximo por generación es 300 s: si falta, el paso 08 repite un tramo con fundido.
2. Mapa de tiempos por módulo (calculado, no a ojo) si la música sigue el relato.
3. Prompt (máximo 2.000 caracteres en Magnific).
4. `simulate_cost`, generá 3 versiones, bajalas.
5. Controlá con ffmpeg duración y volumen por tramos (`volumedetect`), que no haya cortes ni silencios, y decí que falta escucharlas.

## Prompt base (ajustar)

```
Warm, hopeful, uplifting instrumental cinematic underscore for a safety training video about <tema>, oil field in Patagonia. Felt piano, soft acoustic guitar plucks, light strings, subtle marimba, gentle sub pulse, clean light percussion, 90 BPM, major key. Steady and even energy from start to end, spacious mid-low register so a voice-over sits on top, no melody lines in the vocal range. Clean ending that rings out. Instrumental only: no vocals, no choir, no spoken words, no heavy drums, no EDM, no horror stingers, no cheesy stock sound.
```

Con tensión (solo si se pide): «short intro with contained suspense: low pad, quiet low cello pulse, soft ticking, no horror, resolving into the warm main theme».

## Mezcla (para el paso 08 y la entrega)

- Música a **−15 dB** respecto de su archivo bajo la voz (ajustable en `proyecto.json` → `musica.nivelDb`).
- Pista ideal en torno a −17 LUFS. Fundido final de 2,5 a 3 s.
- No poner golpes fuertes cuando entra una gráfica de alerta.

## Documento

```
# <Título> · Prompt de música
## 1. Prompt corto  ## 2. Prompt con tiempos  ## 3. Exclusiones  ## 4. Ajustes
## 5. Plan B        ## 6. Notas de mezcla     ## 7. Mapa de tiempos
## 8. Resultado (archivo elegido, duración, LUFS, créditos)
```

Derechos: confirmar con Clear el uso de música generada y guardar prompt y fecha.
