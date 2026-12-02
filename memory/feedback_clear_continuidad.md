---
name: clear-continuidad-entre-escenas
description: En los videos Clear las tomas seguidas tienen que compartir lugar y mostrar la relación causa-efecto en el mismo cuadro; plates de la apertura de Línea de Fuego
metadata:
  node_type: memory
  type: feedback
  originSessionId: 361c2e22-0c72-498d-8e9d-f8dfbfba3dd1
  modified: 2026-11-26T02:34:13.969Z
---

El 25/11/2026 el usuario rechazó la apertura de Línea de Fuego porque «no se entiende nada»: cada toma salía en un lugar distinto (la llave en un primer plano de otra plataforma, sin Tomás).

**Why:** el espectador tiene que entender la geografía: dónde está el peligro respecto de la persona.

**Más tarde el 25/11:** pidió rehacer la intro de Tomás (tomas 1–7) frame por frame, con los mismos plates y prompts, usando **el frame anterior como referencia del siguiente** y aprobando cada uno; la llave francesa pasa a ser **toda gris, sin color** (aprobó `Props\..._SHEET_LLAVE_FRANCESA_V03.png`; reemplaza al agarre rojo, que sigue en las tomas 8–52). Rechazó («muy malo») la toma 1 con Tomás caminando en el plano general. Estructura nueva: 1 = plano general de la plate P20B **sin Tomás** (S01 V08 es la plate tal cual); 2 = cenital sobre la plataforma con la llave en el borde casi cayendo y Tomás **abajo** (no arriba) agachado buscando caños (aprobada S02 V06, «Cenital A»); 3 = contrapicado desde abajo con la llave colgando sobre él (candidatas S03 V11 y V12, pendientes de aprobación). **Sin Aníbal** hasta que el usuario lo pida. En contrapicados, Nano Banana duplica la plataforma (exigir «exactly ONE platform») y pega la llave a la cara del zócalo: pedir que cuelgue por delante de la viga, por debajo del piso.

**Intro definitiva (25/11, noche):** el usuario cambió la llave de varios frames él mismo en Magnific (prompt «replace the wrench with the one in @img2 reference» + sheet V02) y armó `FIRST_FRAMES\INTRO\` con 10 frames; esa es la intro que vale (reemplaza las tomas 1–7 y mi numeración S01–S03). Quedó ordenada en `INTRO\01_FIRST_FRAMES` (11 frames: sumé 04 con llave gris y 08B, Aníbal frena a Tomás), prompts en `INTRO\04_PROMPTS_VIDEO`, clips en `INTRO\05_VIDEOS`. Tres pruebas de video (MiniMax/Gemini Omni, Kling 4.0 Omni 1.140/clip, Seedance 2.5 2.200/clip de 5 s; Magnific exige un sí **después** del intento de cobro): mejores 01, 04 y 07 en Seedance 2.5 (movimiento de personas), 08B y 09 en Kling Omni (la llave se lee mejor en el piso); faltan 02, 03, 05, 06, 08 y 10. Originales Seedance en H.264 4:4:4: convertir a 4:2:0 para Premiere. Luego el usuario cambió los frames 04 (sin llave) y 07 (llave acostada) y se regeneraron: vigentes `..._04_SEEDANCE25_V02` y `..._07_SEEDANCE25_V02`. El usuario edita frames por su cuenta: antes de generar video, mirar la fecha y el contenido actual de `01_FIRST_FRAMES`. **25/11 noche: los 11 clips de la intro están generados** (31.520 créditos); tabla vigente en la sección 12 del documento de prompts de la intro (38,9 s). Falta el edit/XML y gráficas de la intro. Shot list, XML y gráficas de la intro sin actualizar.

**How to apply:**
- Antes de generar frames, definir un lugar ancla por secuencia y mostrar peligro y persona en el mismo cuadro (en la apertura: la llave en el borde de la plataforma, arriba de Tomás, con la torre en altura).
- Generar primero la toma maestra y usarla como referencia de las siguientes.
- Apertura de Línea de Fuego: plates **P20B** y **P2b**; **no usar P2a** («está mal»). La plataforma del pozo tiene que verse con la torre.

Estado al 25/11: apertura rehecha (S01 V02, S02 V03, S03 V04, S04–S07 V02; storyboard `04_WIP\..._STORYBOARD_APERTURA_V02.jpg`, completo V03); el usuario pidió **saltear** la apertura y no aplicar por ahora la continuidad al resto; el 25/11 se escribieron los prompts de video de las tomas 8–52 (`..._video-prompts.md`, Kling 4.0 / Seedance 2.5, 720p 8 s) y se generaron los videos (estado y modelo en [[clear-modelo-de-video-barato]]). En tomas de izaje pedir la carga quieta: los modelos la suben sobre las personas. Ver [[pipeline-videos-clear]].
