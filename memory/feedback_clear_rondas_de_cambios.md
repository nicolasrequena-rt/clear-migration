---
name: clear-rondas-de-cambios-por-markers
description: "Cómo pide cambios el usuario en Clear (markers rojos en clips de Premiere), dónde entregar y qué corrigió: avisos en calma, personajes de las hojas, peligro lejos de la persona"
metadata:
  node_type: memory
  type: feedback
  originSessionId: ccfb7ad2-e5f1-42cb-ae82-8c021577eed6
  modified: 2026-11-26T13:30:41.076Z
---

El 26/11/2026 el usuario pidió cambios de Línea de Fuego poniendo **markers rojos en clips** (el pedido es el nombre del marker). Quiere que primero le diga qué voy a hacer y el costo, y recién después genere. Entrega en `03_AI\01_VIDEOS\CAMBIOS_<AAAA-MM-DD>\` (IMAGENES, GRAFICAS, VIDEOS), sin tocar el timeline.

Correcciones que hizo:
- Los avisos van **en calma**: «menos emergencia y grito».
- En grupos, usar los **character sheets**; «que no sean personajes aleatorios».
- Una fuga o peligro sale **hacia atrás**, nunca hacia el personaje.
- «El guante de los character sheet» = el amarillo y naranja de puño gris (`Props\..._SHEET_GUANTES_V01.png`).

**Why:** el material es capacitación de seguridad y revisa identidad y coherencia en detalle.

**How to apply:**
- Los markers de clip no salen por `list_markers`: están en el `.prproj` (XML gzip, color 4281740498 = rojo) si está guardado.
- Con 4 o más personajes, corregir **de a uno** (editar la imagen con la hoja + un recorte de la cara) y comparar caras contra las hojas antes de mostrar.
- En MiniMax no pedir nubes en movimiento: oscureció el clip entero; fijar «cielo despejado, luz constante, no time-lapse».

Ver [[pipeline-videos-clear]] y [[clear-continuidad-entre-escenas]].
