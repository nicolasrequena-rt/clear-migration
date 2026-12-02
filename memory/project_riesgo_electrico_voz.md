---
name: riesgo-electrico-voz-lionel
description: "Riesgo Eléctrico: voz en off hecha con Lionel (30/11/2026) y por qué el edit supera el tope de 5:00"
metadata:
  node_type: memory
  type: project
  originSessionId: 1f728d8c-7387-4364-89bb-3076e884f855
  modified: 2026-12-01T13:32:55.036Z
---

**Estado al 01/12/2026:** ronda de markers rojos (hasta el minuto 3) aplicada en `…_EDIT_V02` (respaldo `…_ANTES_CAMBIOS_12-01`), proyecto sin guardar por mí. VO vigente: V03 en 21 tomas, V02 en el resto, más la placa 18B. Detalle en `03_AI\01_VIDEOS\CAMBIOS_2026-12-01\LEEME_CAMBIOS.txt`. Sin escuchar ni reproducir. Pendientes: el final tiene el cierre de Línea de Fuego puesto por el usuario, la música termina en 5:58, y las gráficas largas del 30/11 y la revisión del `.aep` siguen sin hacer.

**Sección de EPP (pedida y montada el 01/12):** placa 50A y tomas 50B, 50C, 51B, 51C, 52B alrededor de la 51 y la 52 (4:37 a 5:19), en `…_EDIT_V02` (respaldo `…_EDIT_V02_ANTES_EPP`), proyecto sin guardar por mí; contenido hasta 6:52. Detalle en `02_AFTER_PREMIERE\…_EDIT_V02_SECCION_EPP_LEEME.txt`; gráficas en `04_WIP\GRAFICAS\graficas-datos_EPP.js` y `MOTOR\scripts\diagrama-epp.mjs`. Sin reproducir ni escuchar. Pértiga y banqueta a confirmar con HSE.

El 30/11/2026 el usuario pidió la VO de Riesgo Eléctrico con **Lionel** (ElevenLabs `MjtZn5tagxL1RO6w9ER5`, la misma de las voces alternativas de Plan de Evacuación) en lugar de la voz por defecto del skill. Quedó en `03_AI\02_VO\ELEVEN_V4` (70 tomas, 4.795 créditos), sin escuchar todavía.

**Why:** los 738 palabras del guion duran 5:23 solo de voz; con el aire que pide el usuario el edit estimado es 6:33, por encima del tope de 5:00 del guion.

El 30/11 el usuario decidió dejar ese largo («Dejalo así»).

**How to apply:** no recortar el guion ni sacar tomas; el edit vigente es el V02 de 5:58 (ver la ronda de cambios, abajo).

**Gráficas y XML (30/11):** el usuario aprobó las 46 gráficas; están renderizadas y el XML es `02_AFTER_PREMIERE\…_EDIT_V01.xml` (6:41, sin música, no abierto en Premiere por mí). El proyecto usa `02_AFTER_PREMIERE` (no `02_PREMIERE_AFTER`) y allí el usuario ya tiene un `.prproj`. 22 clips tienen versión `_AJUSTADO` (último cuadro sostenido, reencuadre o letras tapadas), anotados en `04_WIP\EDITS\clips-ajustados.json` y en el LEEME; el edit vigente es `04_WIP\EDITS\edit.json` (`edit-graficas.json` quedó superado). Para renderizar usé copias de los scripts: el espacio libre se mide en `E:` (ahí está el caché de Drive). En títulos, el motor pasa todo a mayúsculas: escribir «miliamperios», no «mA». Ver [[edit-con-aire-en-la-vo]], [[clear-vo-ll-como-sh]] y [[clear-vo-tags-variados]].

**Ronda de cambios (30/11, después de importar):** el usuario vio el edit de 6:41 como muy largo, pero **no quiso sacar tomas ni tocar el guion**: solo acortar los planos en el edit. Quedó la secuencia `…_EDIT_V02` de 5:58 en el mismo proyecto (sin guardar), con 18 clips Kling 4.0 Omni (markers en clips Rose), música de Línea de Fuego y placa final con logo todo blanco. Detalle y pendientes (tomas 23, 37 y 51) en `03_AI\01_VIDEOS\CAMBIOS_2026-11-30\LEEME_CAMBIOS.txt`. Los markers y labels de clip se leen del `.prproj` guardado (label Rose = `LabelColors.6`).
