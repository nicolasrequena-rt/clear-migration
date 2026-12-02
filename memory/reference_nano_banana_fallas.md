---
name: nano-banana-fallas-frames-clear
description: "Fallas repetidas de Nano Banana 2.1 en plates, props y frames de Riesgo Eléctrico (27/11/2026) y cómo se resolvieron"
metadata:
  node_type: memory
  type: reference
  originSessionId: 1f728d8c-7387-4364-89bb-3076e884f855
  modified: 2026-12-01T13:06:55.273Z
---

Vistas el 27/11/2026 en Riesgo Eléctrico (proyecto Magnific «Clear Petroleum - Riesgo Electrico»):

- **Candado de bloqueo:** lo cuelga del precinto o deja el seccionador en vertical (conectado). Se resolvió generando un primer plano aparte (`..._SHEET_BLOQUEO-DETALLE_V01`) y usándolo como referencia en una edición.
- **Triángulo de riesgo del tablero:** desaparece en los frames (probablemente por «no text»). Pedirlo expreso o pegarlo localmente desde la plate.
- **Cambios de escala** («más chico», «patas más cortas»): casi no los aplica. Componer localmente sobre la plate original.
- **Pantalla de EPP en interiores:** duplica guantes (puestos y sobre la mesa).
- **Planos de solo manos:** puede salir una tercera mano o medio cuerpo; recortar la otra opción localmente suele alcanzar.
- **Enchufes:** sin pedirlo expreso salen europeos aunque se adjunte la hoja de props; una edición pidiendo el tipo argentino los corrige.
- **Primer plano del tablero con plate + hoja:** puede duplicar el seccionador o la tarjeta; funcionó sacar plate y hoja del tablero y pedir «aparece una sola vez».
- **Maestra con un estado posterior** (bloqueo puesto en una toma previa al bloqueo): no adjuntarla. Para pasar la manija de vertical a horizontal funcionó escribir «unlike in the location plate and the master frame».

Vistas el 30/11/2026 en Protección Respiratoria (maestras):

- **Piezas chicas de la plate** (baliza en la toma desde arriba) pueden desaparecer.
- **Lentes de Yamila:** su hoja no tiene EPP y pueden faltar aunque se pidan; al agregarlos por edición le cambió el color de ojos a gris.
- **P5:** las letras se copian al frame; se resolvió con la variante limpia `RT_CLEAR_PETROLEUM_PLATE_P5B_V01.png`.
- **Hojas de EPP:** cascos con barbijo y máscara de autónomo con la manguera en lazo; se corrigieron con una edición.
- **Arreglo barato:** las ediciones respetan el encuadre, así que se puede pasar solo la zona corregida a la imagen original con ffmpeg (`crop` + alfa difuminado + `overlay`).

Vistas el 01/12/2026 en la sección de EPP de Riesgo Eléctrico:

- **Pértiga:** pone una mano por encima del protector. Pedir «bajar las manos» no alcanzó; funcionó editar pidiendo **correr el protector** rojo arriba de las dos manos.
- **Primer plano de un personaje:** con hoja + plate cambió la cara o sobró una mano; funcionó poner el **frame maestro aprobado como primera referencia** y pedir «la misma persona, plano más cerrado».

**How to apply:** revisar ampliado estos puntos antes de mostrar; el arreglo local no gasta créditos. Ver [[pipeline-videos-clear]].

Vistas el 02/12/2026 en Protección Respiratoria (escala de personajes):

- **Personajes inflados:** Nano Banana los dibuja 10–25% más grandes que lo que pide el prompt. Funcionó una **guía de escala** (siluetas planas de colores sobre la plate, HTML + msedge headless, subida como última referencia) con la silueta ~0,8× del tamaño buscado y «small in frame, empty ground». Horizonte = altura de cámara (1,5 m); px por metro = (y_pies − horizonte)/1,5.
- **Interior (P5/P5B):** la plate es inconsistente (mesa y sillas chicas, lockers y pizarra grandes), la escala no se puede medir con precisión.
**How to apply:** en maestras y first frames de exterior, generar la guía antes; no gastar créditos intentando afinar interiores.

Vistas el 02/12/2026 al generar las 65 tomas de Protección Respiratoria:

- **Frase de horizonte:** agregar «la cámara está a 1,5 m; el casco queda apenas por encima del horizonte» y «pequeños en el cuadro, mucho ripio vacío» bajó la escala de 1,3× a 1,0–1,1×. Sin ella salen 25–35 % grandes.
- **Manga de viento junto a la cabeza:** pasa seguido en P27; mirar siempre y elegir la opción donde queda separada.
- **Pantallas divididas:** «una sola imagen, dos mitades, línea blanca fina» funciona; algunas opciones cambian el paisaje de una mitad.
- **Máscara en primer plano:** una opción puso una correa en lazo sobre la boca; revisar ampliado.
- **Descarga de lotes:** `projects_download_zip` con los ids de las creaciones; los archivos del zip terminan con el id. Una descarga de 65 PNG (420 MB) tarda varios minutos.
