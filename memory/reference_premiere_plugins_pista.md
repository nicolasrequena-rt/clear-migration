---
name: premiere-plugins-de-pista
description: Cómo duplicar plugins de pista de audio en Premiere (el conector no puede) y qué se hizo con las voces alternativas de Plan de Evacuación
metadata:
  node_type: memory
  type: reference
  originSessionId: 302d4d75-3c19-43d3-ba8f-ced88b9ae23c
  modified: 2026-11-26T21:52:21.788Z
---

El conector `premiere-pro` no lee ni copia efectos de pista (Audio Track Mixer). El 26/11/2026, con OK del usuario, funcionó así: guardar el proyecto como versión nueva, crear las pistas y poner los clips por el conector, guardar, abrir otro proyecto para no quedarse sin ninguno, cerrar el nuevo, editar el `.prproj` (gzip + XML: clonar cada `AudioFilterComponent` y sus `AudioComponentParam` con ObjectID nuevos, binarios como referencia por `BinaryHash`) y reabrir. Premiere conservó los parámetros idénticos.

`close_project` puede devolver «still open» aunque haya cerrado y dejar el conector en `HOST_RECOVERY_REQUIRED`: se resuelve con `inspect_operation_recovery` y `acknowledge_operation_recovery`.

Plan de Evacuación: `..._V02.prproj` tiene las voces alternativas Lionel (`MjtZn5tagxL1RO6w9ER5`, pista «VO LIONEL») y Ezek (`Bolo9TuKD94c3ztuJyD8`, pista «VO EZEK»); los plugins del usuario están en la pista «Audio 2». Ver [[pipeline-videos-clear]].
