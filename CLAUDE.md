# Roger That × Clear Petroleum — contexto para Claude

- Productora: **Roger That** (RT). Cliente: **Clear Petroleum** (petrolera). Producto: serie de videos cortos de capacitación HSE / Salud Ocupacional, hechos con IA a partir de PPT/PDF del cliente.
- El usuario habla español rioplatense: responder en español con voseo.
- Carpeta de trabajo: Shared Drive `H:\Shared drives\028_CLEAR_PETROLEUM` (un subdirectorio `RT_CLEAR_PETROLEUM_<TEMA>` por video). Los assets pesados viven ahí, no en este repo.

## Antes de trabajar

1. Leer `memory/MEMORY.md` y las notas que apliquen. Tienen reglas aprendidas que pisan los defaults (voz Lionel, tags de VO, aire entre frases, continuidad, fallas conocidas de Nano Banana / MiniMax / Kling, no usar Python en esta PC, espacio en disco).
2. Usar las skills `rt-00-estructura-naming` (dónde va cada archivo y cómo se llama) y `rt-clear-v2-00-pipeline` (orden de pasos, modelos, costos).
3. Para el estado detallado de un video, leer el resumen más reciente de `sesiones/` que lo mencione y los `LEEME*.txt` de su carpeta en `proyectos/`.

## Pipeline (skills rt-clear-v2)

01 guion → 02 shot list → 03 plates (Nano Banana 2.1 en Magnific) → 04 first frames → 05 video (MiniMax H3 / Omni → Kling 4.0 → Seedance 2.5) → 06 voz (ElevenLabs v4, Lionel `MjtZn5tagxL1RO6w9ER5`) → 07 música → 08 edit → 09 gráficas (HTML, Montserrat, rojo #D41920 y petróleo #003745, ProRes 4444 con alfa) → 10 XML de Premiere → 11 Premiere vía MCP.

## Reglas fijas

- Sin Python en la PC del usuario (la reinicia): usar PowerShell, Node, ffmpeg.
- Revisar espacio en disco antes de bajar tandas de media.
- No guardar el `.prproj` del usuario sin que lo pida.
- Rondas de cambios: markers rojos en clips → carpeta `CAMBIOS_<fecha>` con `LEEME_CAMBIOS.txt`.
