---
name: premiere-conector-edicion
description: "Límites del conector de Premiere al editar un timeline (visto el 01/12/2026): duración de clips, cuadros perdidos, bloqueo por recuperación, markers de clip"
metadata:
  node_type: memory
  type: reference
  originSessionId: 3f5b9e73-64a4-4e4b-9869-185449bdb14b
  modified: 2026-12-01T13:32:55.092Z
---

- `trim_clip` y `set_clip_duration` necesitan ffprobe y fallan. Un `trim_clip` fallido sobre una imagen fija dejó el conector en `HOST_RECOVERY_REQUIRED`: revisar la secuencia, `inspect_operation_recovery` y `acknowledge_operation_recovery`, y contárselo al usuario.
- Para alargar el logo fijo: `set_item_in_out` + `overwrite_clip` de un tramo nuevo y `set_clip_properties` para escala y posición.
- `set_item_in_out` redondea hacia abajo y puede perder un cuadro: pedir `(cuadros + 0,5) / 24`.
- Un logo fijo ya usado con `clear_item_in_out` no vuelve a aceptar `set_item_in_out` y ese fallo pide recuperación: importar una copia nueva del archivo y marcarla.
- Música con fundido al final: `remove_transition`, agregar la continuación contigua (mismo origen) y rehacer el fundido con `add_audio_keyframes`; así no hace falta moverla.
- `move_clip` se niega sobre clips con transiciones.
- Abrir tiempo en medio del edit: `move_clip` del último al primero (151 clips sin fallas); la música y el logo se tratan aparte.
- Los markers de clip y sus colores se leen del `.prproj` guardado (rojo = 4281740498), recorriendo la secuencia activa.

Ver [[premiere-plugins-pista]] y [[clear-rondas-de-cambios-por-markers]].
