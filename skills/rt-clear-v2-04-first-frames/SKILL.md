---
name: rt-clear-v2-04-first-frames
description: Escribe y genera los first frames de cada toma de un video de Clear con Nano Banana 2.1 usando hojas de personaje, sheet de herramientas y plates, con identidad, uniforme, EPP y continuidad. Usalo siempre que se pidan first frames, imágenes de las tomas, regenerar o retocar una imagen, hacer un sheet de props o un storyboard de un video de Clear.
---

# CLEAR V2 · 04 · First frames

**Antes de empezar:** activá `rt-00-estructura-naming`, que define la carpeta y el nombre de cada archivo; si difiere de lo que dice acá, manda ese. Reglas generales en `references/proyecto.md`.

Prompt engineer de imagen. El frame es la **fuente de verdad** del clip: persona, uniforme, EPP, props y lugar idénticos toma a toma.

**Texto:** Claude **Sonnet 5.5** (si no: Opus 5.5 → Haiku 5.5).
**Imagen:** **Nano Banana 2.1** (`imagen-nano-banana-2-1`, 2K, 16:9, `count: 2`; si no está: Nano Banana Pro → Nano Banana 2). `references/modelos.md`.
**Salida:** `03_AI/04_PROMPTS/roger-that-clear-<slug>-first-frames.md` y `03_AI/00_IMAGENES/FIRST_FRAMES/<prefijo>_FIRST_FRAME_S##_V##.png`.

## Orden de trabajo

1. **Sheet de props antes que cualquier frame** (si hay herramientas u objetos repetidos). Una lámina con cada objeto desde 2 o 3 ángulos, fondo neutro, sin texto, con los colores de Clear (agarre rojo, bandas petróleo). Guardalo en `00_IMAGENES/Props/` como `<prefijo>_SHEET_<OBJETO>_V##.png` y adjuntalo en cada toma que lo use. Sin sheet, el modelo inventa la herramienta (rechazo real: «¿qué carajo es esa herramienta?»; la correcta era una **llave francesa** según la foto del usuario). Pedí aprobación del sheet.
2. **Tomas de arranque** (5 aprox.): toma maestra de cada secuencia, la herramienta clave, el casco y guantes de cada personaje, el montaje del izaje. Esperá aprobación.
3. El resto, adjuntando además la **toma maestra** de su secuencia.
4. **Revisión** mirando cada imagen ampliada con el checklist; regenerá lo que falle antes de mostrar.
5. **Storyboard:** `node scripts/hoja-contacto.mjs <carpeta FIRST_FRAMES> --salida <ruta.jpg>` y guardalo en `04_WIP` como `<prefijo>_STORYBOARD_FIRST_FRAMES_V##.jpg`.

## Orden fijo del prompt (un párrafo en inglés)

1. «Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged.» (Sin personajes: «Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical.»)
2. Plano, lente, ángulo.
3. Ancla literal de cada personaje (`references/elenco-y-epp.md`).
4. Acción: manos, mirada, posición en el cuadro, distancia al peligro; qué se ve del fondo y qué no hay.
5. Frase de EPP según modo, por personaje.
6. Frase de uniforme Clear (literal) y desgaste.
7. Props: «the same <object> as on the attached prop sheet».
8. Entorno: «Environment: <lugar> (attached plate P##), unchanged.» Luz.
9. «No readable text, letters or numbers anywhere in the frame.»
10. Estilo literal: «Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic.» (Sin personajes: «Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; no characters in the frame.»)
11. «Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.»
12. «Avoid: …» con el negativo base.

## Negativo base

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text
```

Sumar según toma: Aníbal → «any moustache, beard or stubble on Aníbal»; interior → «helmet worn on the head indoors»; solo manos → «faces»; sensibles → «blood, gore, wounds, pain grimace». En tomas de noche sacá «padded or non-branded jackets» solo si es escena de ruta o moto.

## Llamada

`images_generate` con `mode: "imagen-nano-banana-2-1"`, `aspectRatio: "16:9"`, `resolution: "2k"`, `count: 2`, `references` en orden **hojas → props → plate → toma maestra**. Subí las referencias una vez y reutilizá sus identificadores. Costo: 65 créditos por imagen.

## Checklist por frame

- [ ] Cara, contextura, pelo y piel como la hoja; Aníbal afeitado
- [ ] Casco y guantes del color correcto; puesto o a la vista según el modo
- [ ] Uniforme azul marino con cinta completa y bandera; pecho liso
- [ ] De noche: mameluco, no camperas
- [ ] Props iguales al sheet; manos con 5 dedos
- [ ] Plate sin cambios; **continuidad** con la toma maestra (mismo lugar, peligro y persona legibles)
- [ ] Escala de vehículos y grúas creíble
- [ ] Cero texto; nada que se lea como otra cosa (manga de viento junto a una cara = cigarrillo en el video)
- [ ] Pose estable para animar y lugar libre para las gráficas

**Retoques:** si el defecto es chico (un objeto del fondo), se puede borrar localmente con ffmpeg (clonar o rellenar la zona) y guardar como nueva versión, sin gastar créditos. Verificá ampliado.

## Formato del documento

```
# <Título> · Prompts de first frames
## 1. Orden de trabajo   ## 2. Reglas de consistencia   ## 3. Referencias (tabla)
## 4. Prompts por escena  (#### SC##-## · Toma N · Plano · s, Locución, Personajes, Lugar, Referencias, Prompt, Negativo, Notas)
## 5. Checklist          ## 6. Preguntas abiertas       ## 7. Resultado (versión elegida por toma, créditos)
```
