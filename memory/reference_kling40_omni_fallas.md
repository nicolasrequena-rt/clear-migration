---
name: kling-40-omni-fallas-clear
description: "Resultado de Kling 4.0 Omni 720p en 20 clips de Riesgo Eléctrico (30/11/2026): costo, fallas vistas y arreglos gratis"
metadata:
  node_type: memory
  type: reference
  originSessionId: c83aabc2-2822-4e82-8e8f-20ae9e22d219
  modified: 2026-12-01T10:32:58.565Z
---

`kling-40-omni` en Magnific: **190 créditos por segundo** a 720p (1280×720, bt709, 24 fps). No admite keyframe inicial: el first frame va en `references` y el prompt dice «Image 1 is the first frame». Respeta muy bien personajes y encuadre.

- **Corta a mitad de clip** (a los 3–4 s) y la segunda parte puede cambiar la cara o inventar letras. Pedir «one single continuous take, no cuts, no change of shot size» y controlar con `select='gt(scene,0.12)'`.
- **Mueve el equipo de bombeo** aunque se pida quieto (6 de 10 tomas de campo). Arreglo gratis: parche de congelado en Node + ffmpeg (ver [[minimax-h3-max-fallas-clear]]) o reencuadre 113–115 %. Con travelling no se puede parchear: pedir cámara fija.
- 01/12: con «slow push in» el equipo de bombeo se animó en 4 de 5 tomas de campo, aun pidiéndolo detenido. Se congeló en local siguiendo la cámara y recortando a la persona con contornos trazados: `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO\03_AI\01_VIDEOS\CAMBIOS_2026-12-01\HERRAMIENTA_CONGELAR`. Más barato: pedir cámara fija.
- Los clips traen pista de audio: para ponerlos por conector en Premiere hacer copia `_SINAUDIO` o pisan la voz.
- En una infografía el fondo petróleo viró a gris tras medio segundo; se corrigió con `curves` en rampa.
- Pictogramas grandes en tarjetas (frío, altura, eléctrico, radiactivo, confinados) quedan estables, sin texto.
