---
name: minimax-h3-max-fallas-clear
description: "Resultado de MiniMax H3 Max (768p) en las maestras de video de Riesgo Eléctrico (27/11/2026): costo y fallas vistas"
metadata:
  node_type: memory
  type: reference
  originSessionId: 1f728d8c-7387-4364-89bb-3076e884f855
  modified: 2026-11-30T11:22:43.057Z
---

Probado el 27/11/2026 en Riesgo Eléctrico (`minimax-video-3_0-max`, 768p, primer frame; 480 créditos 6 s, 640 los 8 s; el usuario lo pidió en vez del Turbo). Los clips de 6 s duran 6,58 s.

- **Equipo de bombeo:** se movió en los 6 intentos de campo (tomas 1, 2, 59, dos veces cada una), tanto con el pedido en negativo como descrito en positivo («shut down, frozen like a photograph»). No reintentar en este modelo; probar Google Omni.
- **Silueta humana translúcida de perfil** (toma 15): bloqueada dos veces como contenido sensible, sin cargo. Pasó recortando el frame a la cintura y con prompt de «glass mannequin».
- Detalles chicos (tarjeta naranja a lo lejos) se deforman; en clips de 8 s el defecto suele aparecer después de los 3 s.
- CG de cable y gabinete, y la escena de oficina con 3 personas, salieron bien.
- Tanda de 42 tomas sin equipo de bombeo (27/11): 39 salieron y casi todas sirven (manos, oficina, pantallas partidas, drone). El filtro bloqueó 3 maniquíes de cuerpo entero o medio (21, 28, 30). Fallas sueltas: el maniquí gira y muestra cara, letras rojas inventadas en un interruptor, un personaje termina mirando a cámara.
- En prompts de CG, «repeats once» duplica el recorrido de la corriente; pedir «no new lines appear».
- Tomas 3, 5, 57, 61, 68 (equipo al borde, 27/11): se movió en las 5, incluso sin nombrarlo y pidiendo fondo quieto. Se resolvió ampliando 110–119 % anclado arriba a la derecha.
- El medidor en pantalla se prende solo e inventa números (toma 57): se tapó en local con ffmpeg pegando la pantalla apagada de un cuadro anterior.
- «Breathes out calmly» genera vapor visible saliendo de la boca (toma 61): no pedir respiración.

**Tanda del 30/11 (21 tomas, 8 s, 640 c/u):** salieron todas. MiniMax H3 no ofrece 720p (solo 480p, 768p y 2K en la versión no Max).

- El cuadro final igual al inicial NO frena el equipo de bombeo (bombea un ciclo y vuelve), pero deja la cámara quieta.
- **Solución que funcionó en 17 de 17, gratis:** pedir cámara fija y congelar el equipo en local con Node + ffmpeg: leer el clip en yuv444p, pegar los píxeles del cuadro 0 dentro de un polígono con borde suave (corrigiendo luz con el anillo del borde) y, si una cabeza pasa cerca, restar un polígono con cuadros clave. Si la persona pasa mucho por delante, congelarla junto con el equipo. Un «mapa de movimiento» (máxima diferencia contra el cuadro 0) sirve para dibujar el polígono y verificar.
- Cuerpos de vidrio: bajar la acción a «solo se mueve la luz» y decir «sculpture» pasó el filtro (21, 28, 30).
- Un «traza con el dedo y aparecen líneas» hace salir chispas de la mano (toma 36); «gira la cabeza hacia alguien fuera de cuadro» termina mirando a cámara (toma 23).

**How to apply:** revisar el fondo en cuadros a tamaño completo antes de dar un clip por bueno. Ver [[clear-modelo-de-video-barato]] y [[disco-c-casi-lleno]].
