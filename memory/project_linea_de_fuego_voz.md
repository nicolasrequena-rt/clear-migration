---
name: linea-de-fuego-voz-lionel
description: "Línea de Fuego: desde el 01/12/2026 la voz vigente es Lionel; dónde quedó y cómo se reemplazó en Premiere"
metadata:
  node_type: memory
  type: project
  originSessionId: ccfb7ad2-e5f1-42cb-ae82-8c021577eed6
  modified: 2026-12-01T08:39:04.544Z
---

El 01/12/2026 el usuario pidió regenerar la VO de Línea de Fuego con **Lionel** (ElevenLabs `MjtZn5tagxL1RO6w9ER5`, `eleven_v4`) y reemplazarla en la secuencia abierta. Archivos en `03_AI\02_VO\ELEVEN_V4_LIONEL` (52 tomas, 3.506 créditos). En `..._V03.prproj`, secuencia `RT_CLEAR_LINEA_DE_FUEGO_EDIT_V02_CAMBIOS`, pista «Audio 1» (tiene 3 efectos de pista del usuario), clips a -3 dB; la voz anterior quedó en la secuencia `..._VO_ANTERIOR`. Proyecto sin guardar por mí y audio sin escuchar.

Más tarde ese día se rehízo con tags variados: **vigente la V02** (`..._V02.mp3`, 3.728 créditos), en Audio 1 a -4 dB; la V01 de Lionel quedó en la secuencia `..._VO_LIONEL_V01`.

**Why:** es la misma voz usada en Riesgo Eléctrico y en las alternativas de Plan de Evacuación.

**How to apply:** para reemplazar una voz en una secuencia, ubicar cada toma nueva alineando el arranque del habla (medido con silencedetect), reemplazar en la misma pista para conservar sus efectos y usar `premiere-cliente.mjs llamar` para las tandas largas (122 llamadas sin fallas). Ver [[riesgo-electrico-voz-lionel]] y [[clear-vo-tags-variados]].
