---
name: pipeline-videos-clear
description: "Proceso completo de los videos de capacitación Clear usado en Plan de Evacuación, a repetir en Línea de Fuego (desde 25/11/2026)"
metadata:
  node_type: memory
  type: project
  originSessionId: 912fd4ad-0c4c-4aea-8cd7-92e4a08d81fb
  modified: 2026-11-25T17:29:58.750Z
---

El 25/11/2026 el usuario pidió repetir "todo este proceso" para **Línea de Fuego** (`H:\Shared drives\028_CLEAR_PETROLEUM\RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO`; PDF en `01_INPUT`).

Orden y decisiones que ya aprobó en Plan de Evacuación (`..._RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION`):
1. Guion → shot list → plates (Nano Banana 2.1 2K en Magnific) → first frames → videos 720p 8 s (Kling 4.0 / Seedance 2.5; pide ambos según la toma).
2. VO ElevenLabs v4, voz `YjsM1DmhZqJjoj4T2qy2`, un take por escena, tags suaves (solo calm/warm/pausas). Al reemplazar VO no crea V2: sobrescribe. La locución tiene que explicar qué pasa, igual que la gráfica.
3. Evacuaciones: máx. 8 personas, usando las hojas de personaje existentes; cuidar escala de vehículos y alucinaciones (ver [[night-coverall]]).
4. Gráficas de marca (logo vectorial del manual, Pantone 1805C #D41920 y 5463C #003745, Montserrat) en HTML; le gustaron mucho. Luego HTML sincronizado con su edit de Premiere (voz ubicada por correlación de audio), render ProRes 4444 con alfa (individuales + completo), mp4 de referencia y XML de Premiere solo con las gráficas. Entrega en `05_ENTREGA\GRAFICAS_RENDER` (LEEME.txt, `GRAFICAS_SYNC_EDIT_V01.html` en `04_WIP\GRAFICAS` contiene el motor).
5. Música: intro tensa + final (tema propio de Suno / ElevenLabs Music).

Línea de Fuego al 25/11/2026: guion, shot list (`03_AI\04_PROMPTS`) y las 4 plates nuevas (P19, P20B, P21C, P24) hechos; los 52 prompts de first frames están escritos y generados los de arranque (tomas 2, 3, 8, 30, 32) en `00_IMAGENES\FIRST_FRAMES`; el usuario pidió corregir las herramientas, así que hay un sheet en `00_IMAGENES\Props` (Magnific `huGx8g2vqL`) y las 5 se regeneraron (S02 V02, S03 V02, S08 V03, S30 V01/V02, S32 V03); el usuario rechazó la llave de golpe: quiere **llave francesa** (foto de referencia) con agarre rojo y bandas petróleo de Clear, no verde (sheet `..._SHEET_HERRAMIENTAS_V02`, Magnific `JNuWnb9Oq4`; llave sola `79EY2MrJAL`). Las 52 tomas quedaron generadas el 25/11; 9, 12, 28 y 48 corregidas (V02); storyboard `04_WIP\..._STORYBOARD_FIRST_FRAMES_V02.jpg`. Falta decidir el «verde» de la toma 31 y siguen los videos. P5 trae carteles con letras falsas: pedirlos en blanco.

**Después (Línea de Fuego):** clips 8–52 en `03_AI\01_VIDEOS` (casi todos MiniMax H3 Max Turbo; elegidos en la tabla «Clips finales» de video-prompts; 14 usa V03), VO 52 tomas, una sola música sin tensión, gráficas en `04_WIP\GRAFICAS\GRAFICAS_PREVIEW.html`, edit `02_PREMIERE_AFTER\..._EDIT_V01.xml` (4:48, con `_LEEME.txt`), 33 gráficas ProRes 4444 en `05_ENTREGA\GRAFICAS_RENDER\INDIVIDUALES` y referencia en `05_ENTREGA`. Pendiente: videos de las tomas 1–7 (van imágenes provisorias), OK de HSE (toma 48, siglas). No se renderizó el .mov de gráficas completo (poco espacio en C:, ~4,7 GB libres).

**Aprendido:** antes de generar frames en los que aparezcan herramientas, armar un sheet de herramientas (sin él, Nano Banana inventa la llave de golpe) y adjuntarlo como referencia. Proyecto de Magnific «Clear Petroleum - Linea de Fuego», reference `4b1cccb3-208e-44c2-8a7f-79485f2545d9`; la P24 buena es la «limpia».

Ver [[no-python-en-esta-pc]].
