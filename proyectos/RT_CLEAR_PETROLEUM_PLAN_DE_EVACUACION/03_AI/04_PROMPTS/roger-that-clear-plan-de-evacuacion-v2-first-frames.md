# Tres de la mañana · Prompts de first frames

**Roger That × Clear Petroleum · Salud Ocupacional · Plan de evacuación ante emergencias y accidente in itinere** · Tomas: 63 · Frames: 63 · Versión: 1.0 · `[logo:off]` · `[text:off]`  
**Basado en:** shot list `claude/roger-that-clear-plan-de-evacuacion-v2-shot-list.md` (63 tomas, 4:33) y las plates en `03_AI/00_IMAGENES/Locaciones/` (las 5 nuevas P23, P23B, P23C, P8C y P12C ya están generadas). Hojas de personaje en `03_AI/00_IMAGENES/Personajes/`.  
**Elenco:** Yamila, Silvana, Sergio, Gabriela, José y Norma. **Sin Soledad, Gustavo, Aníbal ni Tomás** (sus hojas están en la carpeta, pero no se usan ni se adjuntan).  
**Modelo:** Nano Banana 2.1 · 2K · 16:9.  
**Alcance:** un prompt de imagen por toma, en inglés, con negativo y referencias. Clips, voz y música son los pasos siguientes.

---

## 1. Orden de trabajo

1. **Ajustes de generación (Nano Banana 2.1):** relación 16:9, resolución 2K. El modelo **no tiene campo de negativo**: pegá el bloque **Negativo** de cada toma al final del prompt, después de «Avoid: ». Adjuntá las referencias en el orden indicado (primero las hojas de personaje, después la plate y, en el trayecto, A1).
2. **Generar en orden de la sección 4.** La plate va siempre adjunta; si el modelo reinventa el lugar, regenerar con la plate como **primera** referencia.
3. **Primero las tomas de arranque** (1, 2, 7, 9, 31, 34, 48, 62 y 63): fijan casco, guantes y ropa de cada personaje. Aprobar un primer frame de cada uno y usarlo como referencia extra en el resto (decisión 3 de la sección 6).
4. **Frames de riesgo** (regenerar hasta acertar): manos y dedos 11 y 12, 17, 27, 33, 36, 44, 47, 57, 59 (10); pantallas, diagramas y pictogramas con riesgo de letras 6, 12, 14 a 16, 31 y 32, 55, 58 (9); pizarrón y tarjetas sin texto 9, 19, 26, 33, 45, 47 (6); pantalla dividida 60 y 61 (2); infografías CG sin letras 13, 23, 30, 49, 52 (5).
5. **Revisar con el checklist de la sección 5** y pasar a clips (paso 5) solo los frames aprobados, con pose estable.

## 2. Reglas de consistencia

- **Cast cerrado:** seis personajes con hoja. Máximo 3 con ancla completa por toma; el resto son figuras chicas, desenfocadas, de borde o solo manos (con un descriptor corto, sin ancla completa).
- **La hoja manda.** Las hojas son una sola imagen por personaje (frente, 3/4, perfil y espalda); sirven también de referencia de rostro. Las hojas de Yamila, Silvana y Sergio **no muestran casco ni guantes**: se fijaron según la tabla de colores (Yamila: casco azul cobalto, orejeras negras, guantes amarillos con almohadilla verde lima; Silvana: casco blanco, orejeras amarillas, guantes negros con puños grises y almohadillas amarillas; Sergio: casco blanco, orejeras negras, guantes negros de puño largo rojo) `[A CONFIRMAR]` con HSE (decisión 4). José y Gabriela comparten casco blanco, orejeras amarillas y guantes de cuero amarillo dorado, como en sus hojas.
- **EPP por modo.** *Campo* (cualquier exterior de trabajo y simulacro): casco puesto con orejeras levantadas, lentes, guantes y detector. *Oficina* (P5, P6, P13, P23B, P23C): casco y guantes **a la vista y nunca puestos** (bajo el brazo, en la mano, en el gancho o sobre el escritorio), con la excepción de Yamila en el simulacro (tomas 34 y 35). *Evacuación nocturna* (tomas 7, 8, 36, 38 y 40): mameluco Clear puesto y cerrado, botas, sin casco ni guantes y **sin campera** (decisión de Nico, 20/11). *Dormir* (tomas 2 a 6 y 60): remera gris lisa; el overol, el casco y las botas, a la vista como en P9. *Trayecto* (tomas 48 a 61): ropa de calle, casco de moto, chaleco reflectivo y luz encendida (referencia A1).
- **Uniforme `[logo:off]`:** overol azul marino mate, cinta reflectiva completa y simétrica, bandera argentina en la manga izquierda y pecho izquierdo liso. Norma usa la variante con cierre central; las mujeres, el corte práctico y relajado.
- **Texto `[text:off]`:** cero texto dentro del frame. Pantallas, tablets, carteles, pizarrones, tarjetas, carpetas, mapas y diagramas van en blanco o con pictogramas sin letras; todas las palabras entran en posproducción.
- **Plates sin cambios:** lo que cambia entre tomas (humo, baliza encendida, pulsador, detector, ambulancia, camión, moto) se agrega en el prompt de la toma. El único retoque de plate es el **casco azul cobalto sobre el gancho de P9** (tomas 2 a 6 y 60).
- **Sensibles** (tomas 3, 5, 12, 28, 29): sin gore, sin sangre ni gesto exagerado; camilla vacía; el casco de Silvana a la vista en la 28; paramédicos y bomberos sin rostro.
- **Frames listos para animar:** pose estable, sin acción a mitad de un movimiento brusco; los movimientos de cámara (rack focus, dolly, travelling) los hace el clip.

## 3. Referencias a tener a mano

| Referencia | Archivo | Se adjunta en las tomas |
|---|---|---|
| Yamila (hoja única) | `03_AI/00_IMAGENES/Personajes/Yamila.png` | 2 a 10, 14 y 15, 18 a 20, 25 y 26, 31 y 32, 34 y 35, 38, 46, 48, 50 y 51, 53 y 54, 56 a 63 (35) |
| Silvana (hoja única) | `03_AI/00_IMAGENES/Personajes/Silvana.png` | 7 y 8, 26, 28, 31 y 32, 34, 36, 38, 46, 62 y 63 (12) |
| Sergio (hoja única) | `03_AI/00_IMAGENES/Personajes/Sergio.png` | 27, 31, 33 y 34, 39, 42, 44, 63 (8) |
| Gabriela (hoja única) | `03_AI/00_IMAGENES/Personajes/Gabriela.png` | 9 a 12, 14 a 19, 26 y 27, 31, 33 y 34, 45 a 47, 63 (19) |
| José (hoja única) | `03_AI/00_IMAGENES/Personajes/Jose.png` | 29, 33 y 34, 37, 39, 41 a 43, 45, 63 (10) |
| Norma (hoja única) | `03_AI/00_IMAGENES/Personajes/Norma.png` | 33, 40 y 41, 45, 51, 53, 63 (7) |
| A1 · Atrezo de camino | `03_AI/00_IMAGENES/Locaciones/A1.png` (moto, casco de moto abierto y chaleco reflectivo) | 48, 50 y 51, 53 a 59, 61 (11) |
| Plate P5 · The camp's safety corner inside the container | `03_AI/00_IMAGENES/Locaciones/P5.png` | 9 a 12, 16 a 20, 26, 33, 45 a 47 (14) |
| Plate P6 · The training-module corridor with blank wall panels | `03_AI/00_IMAGENES/Locaciones/P6.png` | 14 y 15, 25, 31 y 32 (5) |
| Plate P7 · The camp seen from an elevated point | `03_AI/00_IMAGENES/Locaciones/P7.png` | 22 (1) |
| Plate P8 · The gravel esplanade of the camp at golden hour | `03_AI/00_IMAGENES/Locaciones/P8.png` | 62 (1) |
| Plate P8C · The gravel esplanade of the camp at night | `03_AI/00_IMAGENES/Locaciones/P8C.png` | 8, 37 a 40 (5) |
| Plate P9 · The camp's sleeping cabin at night | `03_AI/00_IMAGENES/Locaciones/P9.png` | 1 a 6, 60 (7) |
| Plate P12B · The access checkpoint at golden dusk | `03_AI/00_IMAGENES/Locaciones/P12B.png` | 51, 53, 57 a 59, 61 (6) |
| Plate P12C · The access checkpoint at night | `03_AI/00_IMAGENES/Locaciones/P12C.png` | 29, 41 (2) |
| Plate P13 · The camp's medical office | `03_AI/00_IMAGENES/Locaciones/P13.png` | 27 y 28 (2) |
| Plate P18 · The oil field at ground level at sunrise | `03_AI/00_IMAGENES/Locaciones/P18.png` | 24, 63 (2) |
| Plate P22 · The access road of the camp in low sun | `03_AI/00_IMAGENES/Locaciones/P22.png` | 48, 50, 54 a 56 (5) |
| Plate P23 · The corridor of the sleeping-cabin module at night | `03_AI/00_IMAGENES/Locaciones/P23.png` | 7, 36 (2) |
| Plate P23B · The corridor of the sleeping-cabin module by day | `03_AI/00_IMAGENES/Locaciones/P23B.png` | 21, 34 y 35 (3) |
| Plate P23C · The corridor of the sleeping-cabin module at dawn | `03_AI/00_IMAGENES/Locaciones/P23C.png` | 42 a 44 (3) |

Tomas sin referencias (infografía CG): **13, 23, 30, 49, 52**. Las hojas S1 y S2 del shot list no existen como archivos: cada hoja de personaje ya muestra uniforme y EPP, por eso no se adjuntan; tampoco hay hoja B de rostro, y en los primeros planos se adjunta la misma hoja.

## 4. Prompts por escena

### SC00 · Introducción · Tres de la mañana

#### SC00-01 · Toma 1 · Plano detalle · 3 s

**Locución:** «Son las tres de la mañana.»  
**Personajes:** — (sin personajes)  
**Lugar:** P9 Cabina de descanso, noche  
**Referencias a adjuntar (en orden):** `Locaciones/P9.png`  

**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Macro detail shot, 100mm macro lens, looking up at an angle at the ceiling corner, very shallow depth of field. Macro detail of a small, round, plain white ceiling smoke detector with no markings, mounted on the white ceiling near the upper corner of the dark cabin wall; its tiny red indicator light is glowing softly, the rest of the frame in deep night shadow, the wood-grain wall edge faintly visible and out of focus. Nothing else happens. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Environment: the camp's sleeping cabin at night (attached plate P9), unchanged. Dim night light: cold blue light through the window blind, a small warm night-light glowing low by the door, deep soft shadows, the room still reads clearly. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, people, faces, hands, smoke, flames
```

**Texto sobre el video:** «03:00»  
**Notas:** Solo el detector (no está en la plate P9): se agrega en el frame, con la luz roja encendida. Dejar el tercio inferior calmo para el «03:00».

#### SC00-02 · Toma 2 · Plano medio · 4 s

**Locución:** «Yamila tiene veintitrés años y duerme en el campamento.»  
**Personajes:** Yamila  
**Lugar:** P9 Cabina de descanso, noche  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Locaciones/P9.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, slightly high three-quarter angle from the foot of the bed, shallow depth of field. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Yamila is asleep on her side on the single bed, the grey blanket pulled up to her shoulder, her face half turned toward the camera on the pillow, thick black curls loose and spread over the pillow, her breathing calm and her expression relaxed. Her yellow gloves with lime-green rubber pads rest folded on the nightstand beside the lamp, in plain view. The only change to the plate: the hard hat on the wall hook is cobalt blue instead of white. Yamila sleeps in a plain dark-grey t-shirt with no coverall on her; her navy coverall hangs on the wall hook, her cobalt-blue hard hat hangs on the second hook and her brown steel-toe boots stand lined up below, all in plain view as in the plate. Environment: the camp's sleeping cabin at night (attached plate P9), unchanged. Dim night light: cold blue light through the window blind, a small warm night-light glowing low by the door, deep soft shadows, the room still reads clearly. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
coverall on Yamila or Silvana, hard hat on the head, gloves on the hands, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, flames, coverall worn by Yamila while asleep, helmet on Yamila's head
```

**Texto sobre el video:** —  
**Notas:** P9 trae el casco blanco colgado: en el frame se pide azul cobalto (el de Yamila). Si el modelo lo deja blanco, no es grave. El guion decía «sobre la silla»; se resuelve con la repisa y el gancho de la plate. `[A CONFIRMAR]` con Nico.

#### SC00-03 · Toma 3 · Primer plano · 3 s

**Locución:** «De pronto, suena la alarma.»  
**Personajes:** Yamila  
**Lugar:** P9 Cabina de descanso, noche  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Locaciones/P9.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level at the pillow, shallow depth of field. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Close-up of Yamila's face on the pillow in the dark: her eyes have just snapped open, wide and alert, her gaze fixed on the door off-frame at the right; a pulsing red beacon light entering from the edge of the door at the right tints her cheek and the pillow with a soft red glow. Her breathing is short and her mouth is slightly parted but closed in a tense silent line. Stillness, no shouting, no distorted expression; her hand is not in the frame. Yamila sleeps in a plain dark-grey t-shirt with no coverall on her; her navy coverall hangs on the wall hook, her cobalt-blue hard hat hangs on the second hook and her brown steel-toe boots stand lined up below, all in plain view as in the plate. Environment: the camp's sleeping cabin at night (attached plate P9), unchanged. Dim night light: cold blue light through the window blind, a small warm night-light glowing low by the door, deep soft shadows, the room still reads clearly. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
coverall on Yamila or Silvana, hard hat on the head, gloves on the hands, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, screaming, distorted or exaggerated expression, tears, blood, flames
```

**Texto sobre el video:** —  
**Notas:** **Sensible (miedo).** Sin gritos ni gesto exagerado. La baliza roja que entra por el borde de la puerta va en el frame; la puerta queda en el borde derecho, como en P9. Hoja única de Yamila como referencia de rostro.

#### SC00-04 · Toma 4 · Plano detalle · 4 s

**Locución:** «Por debajo de la puerta entra humo gris.»  
**Personajes:** Yamila (solo los pies)  
**Lugar:** P9 Cabina de descanso, noche  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Locaciones/P9.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Macro detail shot, 100mm macro lens, low angle at floor level, very shallow depth of field. Yamila's bare foot only, no face: freckle-dusted brown skin, short practical toenails. Foot only, no face. Macro detail of the bottom gap under the cabin door at the right edge of the frame: a thin wisp of grey smoke curls through the gap, with no flames, and a faint red pulse of beacon light from outside falls on the floor. In the soft-focus background, Yamila's bare foot, brown skin with a few freckles, touches the wooden floor beside the bed. Only the foot is visible, no face and no body. Sharp focus on the door gap, the foot softly blurred. Environment: the camp's sleeping cabin at night (attached plate P9), unchanged. Dim night light: cold blue light through the window blind, a small warm night-light glowing low by the door, deep soft shadows, the room still reads clearly. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
coverall on Yamila or Silvana, hard hat on the head, gloves on the hands, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, faces in a hands-only insert, flames, fire
```

**Texto sobre el video:** —  
**Notas:** Sin causa atribuida a nadie. El rack focus de la rendija al pie lo hace el clip (acá: rendija nítida, pie desenfocado). Humo y luz roja van en el frame.

#### SC00-05 · Toma 5 · Primer plano · 4 s

**Locución:** «Y Yamila, sentada en la cama, no sabe qué hacer.»  
**Personajes:** Yamila  
**Lugar:** P9 Cabina de descanso, noche  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Locaciones/P9.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, slightly from the side, shallow depth of field. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Close-up of Yamila sitting up in bed in her plain dark-grey t-shirt, the blanket bunched in her fist at her chest, her breathing short, her gaze fixed on the door off-frame at the right, the side of her face lit by a faint pulsing red glow. Calm stillness, no screaming, no exaggerated gesture. Yamila sleeps in a plain dark-grey t-shirt with no coverall on her; her navy coverall hangs on the wall hook, her cobalt-blue hard hat hangs on the second hook and her brown steel-toe boots stand lined up below, all in plain view as in the plate. Environment: the camp's sleeping cabin at night (attached plate P9), unchanged. Dim night light: cold blue light through the window blind, a small warm night-light glowing low by the door, deep soft shadows, the room still reads clearly. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
coverall on Yamila or Silvana, hard hat on the head, gloves on the hands, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, screaming, distorted or exaggerated expression, tears, blood, flames
```

**Texto sobre el video:** —  
**Notas:** **Sensible (miedo).** Respiración corta y mano apretando la manta, sin gritos. Nadie se burla de Yamila.

#### SC00-06 · Toma 6 · Plano medio · 4 s

**Locución:** «Pero hace unos días alguien le mostró el plan.»  
**Personajes:** Yamila  
**Lugar:** P9 Cabina de descanso, noche  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Locaciones/P9.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level from behind her shoulder, shallow depth of field. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Yamila sits at the edge of the bed with her feet on the floor, ready to stand, turning her head toward the wall at the right beside the door, where a plain framed evacuation diagram hangs: a simple floor-plan drawing made only of grey lines and bold green arrows, with no text, no letters and no numbers, lit by a small green emergency light mounted above it. She looks at it calmly and decisively. Yamila sleeps in a plain dark-grey t-shirt with no coverall on her; her navy coverall hangs on the wall hook, her cobalt-blue hard hat hangs on the second hook and her brown steel-toe boots stand lined up below, all in plain view as in the plate. Environment: the camp's sleeping cabin at night (attached plate P9), unchanged. Dim night light: cold blue light through the window blind, a small warm night-light glowing low by the door, deep soft shadows, the room still reads clearly. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
coverall on Yamila or Silvana, hard hat on the head, gloves on the hands, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, flames
```

**Texto sobre el video:** —  
**Notas:** El diagrama enmarcado y la luz verde van en el frame (decisión 10 del shot list); sin letras. Revisar que el diagrama no traiga texto.

#### SC00-07 · Toma 7 · Plano medio · 4 s

**Locución:** «Siguió las flechas verdes hasta la salida.»  
**Personajes:** Yamila, Silvana  
**Lugar:** P23 Pasillo del módulo de cabinas, noche (nueva)  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Personajes/Silvana.png`; `Locaciones/P23.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level from behind and slightly to the side, shallow depth of field. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Silvana, 44, medium height, slim and strong; olive skin with fine lines around the eyes and mouth, dark brown eyes, thin straight eyebrows, dark brown hair pulled back in a low bun with a few loose wisps falling at the temples, a calm closed-lip half-smile; a weathered, unglamorous face. Yamila and Silvana walk briskly side by side down the central corridor along the glowing green floor arrows toward the closed exit door at the far end; Yamila in the middle of the frame, Silvana a step to her left having just stepped out of a cabin door. Thin grey smoke hangs only at ceiling height along the top of the corridor, with no flames; the red alarm beacon above a door on the left is now lit and glowing red, tinting the wall softly. They look straight ahead, calm and focused, nobody runs. Yamila is fully dressed in the Clear coverall, closed to the collar, with brown leather steel-toe safety boots, laced, and an orange personal multi-gas detector clipped on the chest; bare head, her curls loosely gathered at the nape; no helmet, no gloves and no jacket of any kind. Silvana is fully dressed in the Clear coverall, closed to the collar, with brown leather steel-toe safety boots, laced, and an orange personal multi-gas detector clipped on the chest; bare head, her hair pulled back in a low bun; no helmet, no gloves and no jacket of any kind. Clear uniform worn identically by Yamila and Silvana: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; the women's coveralls in a practical relaxed women's cut. Environment: the corridor of the sleeping-cabin module at night (attached plate P23), unchanged. Night interior: only the dim green emergency lights and a few low amber night lights are on, a soft cool-green glow on the floor arrows and the door frames, deep soft shadows but the architecture reads clearly. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
padded jacket, puffer jacket, down jacket, coat, pajamas, t-shirt and sleep pants, bare arms, hard hat on the head, gloves on the hands, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, flames, fire, screaming
```

**Texto sobre el video:** —  
**Notas:** Humo a la altura del techo y baliza roja encendida van en el frame; flechas y luz verde ya están en P23. Pose estable al arrancar (caminan, no corren).

#### SC00-08 · Toma 8 · Plano general · 4 s

**Locución:** «Esta vez, el plan funcionó. Pero casi nadie lo logra.»  
**Personajes:** Yamila (figura chica), Silvana (figura chica), extras anónimos, figuras chicas sin rostro legible  
**Lugar:** P8C Explanada de ripio del campamento, noche (variante nueva)  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Personajes/Silvana.png`; `Locaciones/P8C.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Wide shot, 24mm lens, high angle, slightly from the left, deep focus. Yamila (short and sturdy, round freckled face, black curls in a low bun), small in the frame. Silvana (slim and strong, dark hair pulled back in a low bun), small in the frame. High-angle wide view of the lit gravel esplanade at night: an orderly file of small figures, anonymous workers in navy Clear coveralls with no helmets, faces not legible, walks out through the module's open door onto the lit gravel and toward the clear area at the lower right; Yamila and Silvana are small at the front of the file. A thin wisp of grey smoke rises from the module's roof edge, with no flames. The lower middle and right of the frame stay clean and empty. Clear uniform worn identically by Yamila and Silvana: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; the women's coveralls in a practical relaxed women's cut. Environment: the gravel esplanade of the camp at night (attached plate P8C), unchanged. Night: a clear dark-blue sky with a few stars, a tall camp floodlight just out of frame at the upper left casting cold white light over the gravel and the white trailer wall, long soft shadows from the left, a little warm light spilling from one trailer window, a cold blue ambient tone. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
padded jacket, puffer jacket, down jacket, coat, pajamas, t-shirt and sleep pants, bare arms, hard hat on the head, gloves on the hands, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, flames, fire, close-up faces
```

**Texto sobre el video:** —  
**Notas:** Humo en el techo del módulo y la fila de personas, en el frame. Figuras chicas: Yamila y Silvana se identifican por rulos y rodete. El módulo es el de P8.

### SC01 · Módulo 1 · Un plan para no improvisar

#### SC01-09 · Toma 9 · Plano medio · 4 s

**Locución:** «Gabriela, de HSE, se lo había explicado la primera semana.»  
**Personajes:** Gabriela, Yamila  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Personajes/Yamila.png`; `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, slightly low eye level, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair in a low bun with small braids and loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Gabriela stands at the wheeled whiteboard on the left and gestures toward it with one open hand; on the whiteboard, a simple sketch of the camp drawn only with plain boxes and lines, with no text, no letters and no numbers. Yamila stands facing her on the right, listening, her cobalt-blue hard hat held in her left hand at her side and her yellow gloves in her right hand. The whiteboard and the furniture do not move. Memory scene, warm light. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; her plain white vented hard hat with the yellow earmuffs clipped on it and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs hang together on the wall hook beside her in plain view; Gabriela does not wear the helmet on her head indoors. Yamila is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; her plain cobalt-blue vented hard hat is held under her left arm in plain view and her yellow gloves with lime-green rubber pads are held in her right hand; Yamila does not wear the helmet on her head indoors. Clear uniform worn identically by Gabriela and Yamila: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; the women's coveralls in a practical relaxed women's cut. Wear, Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Wear, Yamila: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on her. Environment: the camp's safety corner inside the container (attached plate P5), unchanged. Soft daylight from the sliding window mixed with the ceiling fluorescent tube, warm and calm. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** —  
**Notas:** Recuerdo (luz cálida). El plano del pizarrón va dibujado sin letras. El casco y los guantes de Gabriela cuelgan juntos del gancho de la plate.

#### SC01-10 · Toma 10 · Primer plano · 5 s

**Locución:** «Un plan de contingencias controla la emergencia y minimiza sus consecuencias.»  
**Personajes:** Gabriela, Yamila  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Personajes/Yamila.png`; `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair in a low bun with small braids and loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Yamila (short and sturdy, round freckled face, black curls in a low bun), softly out of focus. Close-up of Gabriela in the foreground, sharp, pointing with a black marker at the center of the whiteboard behind her, where a circle with a simple shield drawing is sketched, with no text; behind her, softly out of focus at the right, Yamila's attentive face. Gabriela's pointing hand wears no glove. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest; her plain white vented hard hat with the yellow earmuffs clipped on it and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs hang together on the wall hook beside her in plain view; Gabriela does not wear the helmet on her head indoors. Clear uniform worn identically by Gabriela and Yamila: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; the women's coveralls in a practical relaxed women's cut. Wear, Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Wear, Yamila: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on her. Environment: the camp's safety corner inside the container (attached plate P5), unchanged. Soft daylight from the sliding window mixed with the ceiling fluorescent tube, warm and calm. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «PLAN DE CONTINGENCIAS»  
**Notas:** Rack focus de Gabriela a Yamila: lo hace el clip (acá: Gabriela nítida). El escudo va dibujado, sin letras.

#### SC01-11 · Toma 11 · Plano detalle · 4 s

**Locución:** «Tiene una estructura estratégica y operativa para responder.»  
**Personajes:** Gabriela (solo manos)  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Macro detail shot, 100mm macro lens, slightly high angle over the desk, very shallow depth of field. Gabriela's hands only, no face: slim olive-tan hands, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band; five clear fingers each. Hands only, no face. Macro of Gabriela's two hands setting down two plain folders on the steel desk: one folder carries a simple printed compass icon and the other a simple gear icon, with no text on either; the clipboard and the mug on the desk are softly out of focus behind. Hands only, no face. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Environment: the camp's safety corner inside the container (attached plate P5), unchanged. Soft daylight from the sliding window mixed with the ceiling fluorescent tube, warm and calm. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, faces in a hands-only insert
```

**Texto sobre el video:** «ESTRATÉGICA» · «OPERATIVA»  
**Notas:** Manos: regenerar hasta acertar los 5 dedos. Íconos sin letras.

#### SC01-12 · Toma 12 · Primer plano · 4 s

**Locución:** «Ante una emergencia, la gente reacciona con pánico y gritos.»  
**Personajes:** Gabriela (solo manos, sostienen la tablet)  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, tight on the tablet, shallow depth of field. Gabriela's hands only, no face: slim olive-tan hands, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band; five clear fingers each. Hands only, no face. Close-up of a plain black tablet held by Gabriela's two hands only, no face; on its screen a simple CG scene of grey faceless silhouettes running in disorder in different directions along a corridor, with no faces, no text and no numbers; the tablet frame has no brand mark. The background is soft and out of focus. Environment: the camp's safety corner inside the container (attached plate P5), unchanged. Soft daylight from the sliding window mixed with the ceiling fluorescent tube, warm and calm. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, faces in a hands-only insert, screaming, distorted faces
```

**Texto sobre el video:** —  
**Notas:** **Sensible (pánico).** Siluetas CG grises, sin rostro y sin gritos. La tablet sin letras ni marca. Pantalla: regenerar si aparece texto.

#### SC01-13 · Toma 13 · Infografía CG · 5 s

**Locución:** «En un incendio, el 94% no usa las salidas de emergencia.»  
**Personajes:** — (sin personajes)  
**Lugar:** Sin plate (infografía CG)  
**Referencias a adjuntar (en orden):** ninguna (infografía CG)  

**Prompt:**

```
Flat sober infographic frame. On the left, a flat glowing green emergency-exit door icon with a few grey faceless silhouettes beside it; across the frame, a wide horizontal progress bar with a rounded track that is filled with bright green up to about 94 percent of its length and dark for the remainder, with no numerals and no text of any kind. The lower third of the frame stays calm and empty. No readable text, letters or numbers anywhere in the frame. Clean, sober 3D-rendered infographic on a dark navy-charcoal matte background, soft rim lighting and a gentle glow, flat rounded icons with subtle depth, a calm modern look with gentle Pixar-quality polish on the lighting only; no characters, no faces, no gore. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
people, faces, hands, readable text, letters, numbers, percent signs, labels, captions, subtitles, logos, watermark, realistic fire or smoke, gore, medical realism, flat clip-art look, photographic background, oversaturated colors, HDR halos
```

**Texto sobre el video:** «94%»  
**Notas:** Infografía CG sin plate. La barra va sin números: el «94%» entra en posproducción. Sin humo ni fuego realistas.

#### SC01-14 · Toma 14 · Plano medio · 4 s

**Locución:** «Y el 87% ni siquiera intenta usarlas.»  
**Personajes:** Gabriela, Yamila  
**Lugar:** P6 Pasillo de paneles del módulo de capacitación  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Personajes/Yamila.png`; `Locaciones/P6.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, slightly from the side, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair in a low bun with small braids and loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Gabriela and Yamila stand side by side at the left-center of the corridor looking down at a plain black tablet that Gabriela holds at chest height; the tablet is seen from the edge so its screen is not readable. Yamila swallows, her lips pressed together with a tight nervous look; Gabriela nods, serious. Their hard hats are held under their left arms and their gloves are tucked folded in a thigh pocket with the cuffs showing. The blank wall monitors in the corridor stay dark. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; her plain white vented hard hat is held under her left arm in plain view and her gloves are tucked folded in a thigh pocket with the cuffs showing; Gabriela does not wear the helmet on her head indoors. Yamila is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; her plain cobalt-blue vented hard hat is held under her left arm in plain view and her gloves are tucked folded in a thigh pocket with the cuffs showing; Yamila does not wear the helmet on her head indoors. Clear uniform worn identically by Gabriela and Yamila: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; the women's coveralls in a practical relaxed women's cut. Wear, Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Wear, Yamila: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on her. Environment: the training-module corridor with blank wall panels (attached plate P6), unchanged. Calm even light from the ceiling fluorescent tubes, with warm daylight coming through the open doorway at the far end. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «87%»  
**Notas:** Pantallas y monitores en blanco. El «87%» va en posproducción. Dejar el tercio inferior para el texto.

#### SC01-15 · Toma 15 · Plano medio · 4 s

**Locución:** «Por eso existe el plan: para que no tengas que improvisar.»  
**Personajes:** Gabriela, Yamila  
**Lugar:** P6 Pasillo de paneles del módulo de capacitación  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Personajes/Yamila.png`; `Locaciones/P6.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, slightly low eye level, from the front, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair in a low bun with small braids and loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Gabriela and Yamila walk side by side along the corridor toward the open doorway at the far end; Gabriela reaches out and touches with one finger a plain emergency door on the right wall, marked only with a generic green pictogram of an arrow pointing through an open door shape, with no text; Yamila nods. Their hard hats are under their left arms and their gloves are tucked folded in a thigh pocket with the cuffs showing. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; her plain white vented hard hat is held under her left arm in plain view and her gloves are tucked folded in a thigh pocket with the cuffs showing; Gabriela does not wear the helmet on her head indoors. Yamila is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; her plain cobalt-blue vented hard hat is held under her left arm in plain view and her gloves are tucked folded in a thigh pocket with the cuffs showing; Yamila does not wear the helmet on her head indoors. Clear uniform worn identically by Gabriela and Yamila: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; the women's coveralls in a practical relaxed women's cut. Wear, Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Wear, Yamila: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on her. Environment: the training-module corridor with blank wall panels (attached plate P6), unchanged. Calm even light from the ceiling fluorescent tubes, with warm daylight coming through the open doorway at the far end. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** —  
**Notas:** El pictograma verde de la puerta sin texto va en el frame si la plate no lo trae. Pose de caminata estable, sin movimiento brusco.

#### SC01-16 · Toma 16 · Primer plano · 5 s

**Locución:** «Cuidar a visitantes y colaboradores, mejorar la seguridad, proteger los bienes.»  
**Personajes:** Gabriela  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair in a low bun with small braids and loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Close-up of Gabriela holding a plain black tablet toward the camera at chest height, her face visible above it, calm and warm; on the screen four sober pictograms are lit in a row: a pair of people, a building with a gear, a set of equipment, and a shield; the tablet shows no text and no brand mark. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest; her plain white vented hard hat with the yellow earmuffs clipped on it and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs hang together on the wall hook beside her in plain view; Gabriela does not wear the helmet on her head indoors. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; the women's coveralls in a practical relaxed women's cut. Wear, Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the camp's safety corner inside the container (attached plate P5), unchanged. Soft daylight from the sliding window mixed with the ceiling fluorescent tube, warm and calm. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «VISITANTES Y COLABORADORES» · «SEGURIDAD» · «BIENES»  
**Notas:** Pictogramas sin texto. Pantalla: regenerar si aparecen letras. Dejar el tercio inferior para la lista.

#### SC01-17 · Toma 17 · Plano detalle · 4 s

**Locución:** «Cumplir la ley y analizar las amenazas de cada instalación.»  
**Personajes:** Gabriela (solo manos)  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Macro detail shot, 100mm macro lens, slightly high angle over the desk, very shallow depth of field. Gabriela's hands only, no face: slim olive-tan hands, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band; five clear fingers each. Hands only, no face. Macro of Gabriela's hand opening a plain generic folder on the steel desk and running one finger along two colored tabs, one yellow and one blue, with no text on them; at the right, softly out of focus, a plain white hard hat rests on the desk. Hand only, no face. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Environment: the camp's safety corner inside the container (attached plate P5), unchanged. Soft daylight from the sliding window mixed with the ceiling fluorescent tube, warm and calm. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, faces in a hands-only insert
```

**Texto sobre el video:** «CUMPLIMIENTO LEGAL» · «ANÁLISIS DE AMENAZAS» · «PO-02 REV. 5»  
**Notas:** Manos: regenerar hasta acertar los 5 dedos. Solapas sin texto.

#### SC01-18 · Toma 18 · Plano medio · 6 s

**Locución:** «Lo respaldan la Ley 19.587, el Decreto 351/79 y la ISO 45001.»  
**Personajes:** Gabriela, Yamila  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Personajes/Yamila.png`; `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 50mm lens, eye level, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair in a low bun with small braids and loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Gabriela has closed the folder and places it into Yamila's hands; Yamila holds it with both hands against her chest, respectfully, looking down at it, while Gabriela's hands still rest lightly on it. The whiteboard behind them and the hard hats on the desk, Gabriela's white one with yellow earmuffs and Yamila's cobalt-blue one, do not move, in plain view. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; her plain white vented hard hat with the yellow earmuffs clipped on it and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs rest on the desk beside her in plain view; Gabriela does not wear the helmet on her head indoors. Yamila is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; her plain cobalt-blue vented hard hat with the black earmuffs clipped on it and her yellow gloves with lime-green rubber pads rest on the desk beside her in plain view; Yamila does not wear the helmet on her head indoors. Clear uniform worn identically by Gabriela and Yamila: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; the women's coveralls in a practical relaxed women's cut. Wear, Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Wear, Yamila: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on her. Environment: the camp's safety corner inside the container (attached plate P5), unchanged. Soft daylight from the sliding window mixed with the ceiling fluorescent tube, warm and calm. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «LEY 19.587 · DEC. 351/79» · «ISO 45001:2018»  
**Notas:** El pizarrón y los cascos sobre el escritorio quedan quietos. Carpeta lisa, sin texto.

### SC02 · Módulo 2 · Tres palabras clave

#### SC02-19 · Toma 19 · Plano medio · 4 s

**Locución:** «Tres palabras para entender el plan: contingencia, emergencia y evacuación.»  
**Personajes:** Gabriela, Yamila  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Personajes/Yamila.png`; `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair in a low bun with small braids and loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Gabriela, at the whiteboard on the left, has drawn with a black marker three simple symbols, a curved question-mark shape, a starburst and an exit arrow; Yamila stands at the right copying with a pen into a plain notebook whose pages show only wavy pencil scribbles. Yamila's cobalt-blue hard hat rests on the desk beside her. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; her plain white vented hard hat with the yellow earmuffs clipped on it and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs hang together on the wall hook beside her in plain view; Gabriela does not wear the helmet on her head indoors. Yamila is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; her plain cobalt-blue vented hard hat with the black earmuffs clipped on it and her yellow gloves with lime-green rubber pads rest on the desk beside her in plain view; Yamila does not wear the helmet on her head indoors. Clear uniform worn identically by Gabriela and Yamila: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; the women's coveralls in a practical relaxed women's cut. Wear, Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Wear, Yamila: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on her. Environment: the camp's safety corner inside the container (attached plate P5), unchanged. Soft daylight from the sliding window mixed with the ceiling fluorescent tube, warm and calm. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «CONTINGENCIA» · «EMERGENCIA» · «EVACUACIÓN»  
**Notas:** Los símbolos del pizarrón sin letras (el signo de pregunta puede salir como glifo: regenerar si aparece un texto). Cuaderno con garabatos, no letras.

#### SC02-20 · Toma 20 · Primer plano · 4 s

**Locución:** «Contingencia: algo posible, no deseado, con potencial de daño.»  
**Personajes:** Yamila  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Close-up of Yamila, attentive, looking off-frame to the left at Gabriela; behind her, softly out of focus, the whiteboard with three circles joined by thin arrows, with no text. Her cobalt-blue hard hat is held in her hand below the frame; her head is bare. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Yamila is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest; her plain cobalt-blue vented hard hat is held under her left arm in plain view and her yellow gloves with lime-green rubber pads are held in her right hand; Yamila does not wear the helmet on her head indoors. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; the women's coveralls in a practical relaxed women's cut. Wear, Yamila: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on her. Environment: the camp's safety corner inside the container (attached plate P5), unchanged. Soft daylight from the sliding window mixed with the ceiling fluorescent tube, warm and calm. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «CONTINGENCIA»  
**Notas:** Rack focus de Yamila al pizarrón: lo hace el clip. Los tres círculos van sin texto; las palabras («personas», «ambiente», «bienes») no se escriben.

#### SC02-21 · Toma 21 · Plano detalle · 4 s

**Locución:** «Emergencia: un suceso súbito que ya ocurrió y produce daño.»  
**Personajes:** — (sin personajes)  
**Lugar:** P23B Pasillo del módulo de cabinas, día (variante nueva)  
**Referencias a adjuntar (en orden):** `Locaciones/P23B.png`  

**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Macro detail shot, 100mm macro lens, looking up at an angle at the ceiling, very shallow depth of field. Macro detail of a white ceiling smoke detector, switched off and still, with no light and no markings, mounted on the white ceiling of the corridor; right beside it a small alarm beacon, motionless, with a dark unlit red lens; a steel ceiling beam and a fluorescent tube softly out of focus behind. Everything is calm and still. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Environment: the corridor of the sleeping-cabin module by day (attached plate P23B), unchanged. Normal daytime interior light: all the ceiling fluorescent tubes on, even bright neutral-white light, soft reflections on the floor. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, people, faces, hands, smoke, flames
```

**Texto sobre el video:** «EMERGENCIA»  
**Notas:** Eco visual de la toma 1: mismo encuadre, ahora de día, apagado y quieto. Detector y baliza se agregan en el frame (la baliza de P23B ya está en la plate, apagada).

#### SC02-22 · Toma 22 · Plano general · 6 s

**Locución:** «Evacuar: llevar personas de una zona de mayor amenaza a otra de menor peligro.»  
**Personajes:** grupo pequeño de figuras anónimas, sin rostro legible  
**Lugar:** P7 Campamento visto desde un punto elevado  
**Referencias a adjuntar (en orden):** `Locaciones/P7.png`  

**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Wide shot, 24mm lens, high angle, deep focus. High-angle wide view over the camp: a small group of anonymous figures in navy coveralls and white hard hats, faces not legible, walks along the central gravel track away from one edge of the frame, which carries a very soft red tint (threat zone), toward a cleared open area that carries a very soft green tint (safe zone); a thin glowing line traces their route. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Environment: the camp seen from an elevated point (attached plate P7), unchanged. Soft early-morning light, the low sun raking across the camp, long gentle shadows over the gravel track. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, close-up faces, flames, readable text
```

**Texto sobre el video:** «EVACUACIÓN»  
**Notas:** Los tintes rojo y verde y la línea de recorrido son CG: si el modelo los resuelve mal, se agregan en posproducción. P7 en lugar de P8 (decisión 4).

### SC03 · Módulo 3 · Qué puede pasar y qué tan grave es

#### SC03-23 · Toma 23 · Infografía CG · 5 s

**Locución:** «Hay once contingencias posibles: incendio, explosión, derrames, fugas de gas.»  
**Personajes:** — (sin personajes)  
**Lugar:** Sin plate (infografía CG)  
**Referencias a adjuntar (en orden):** ninguna (infografía CG)  

**Prompt:**

```
Flat sober infographic frame. Eleven rounded-square cards, each with a simple flat icon, arranged in three rows (four, four and three); the first four cards are lit and glowing: a flame, an explosion burst, a droplet on the ground and a gas cloud; the remaining seven cards are dim and dark. No text, no numerals; the cards are sober, with no realistic fire or injured people. The lower third of the frame stays calm. No readable text, letters or numbers anywhere in the frame. Clean, sober 3D-rendered infographic on a dark navy-charcoal matte background, soft rim lighting and a gentle glow, flat rounded icons with subtle depth, a calm modern look with gentle Pixar-quality polish on the lighting only; no characters, no faces, no gore. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
people, faces, hands, readable text, letters, numbers, percent signs, labels, captions, subtitles, logos, watermark, realistic fire or smoke, gore, medical realism, flat clip-art look, photographic background, oversaturated colors, HDR halos
```

**Texto sobre el video:** «11 CONTINGENCIAS»  
**Notas:** Infografía CG sin plate. Las 11 tarjetas sin números ni letras; «11 CONTINGENCIAS» entra en posproducción.

#### SC03-24 · Toma 24 · Plano general · 5 s

**Locución:** «Accidentes de tránsito, emergencia médica, descontrol de pozo, clima extremo.»  
**Personajes:** — (sin personajes)  
**Lugar:** P18 Yacimiento a ras de suelo, amanecer  
**Referencias a adjuntar (en orden):** `Locaciones/P18.png`  

**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Wide shot, 24mm lens, ground level, deep focus. Wide ground-level view of the oil field at sunrise exactly as in the plate: the pumpjack standing against the pink-orange sky, the gravel in the foreground, and nobody in the frame, calm and still. Keep the sky in the upper third and the middle of the frame uncluttered, since four glowing CG icons are added in post. Environment: the oil field at ground level at sunrise (attached plate P18), unchanged. Cold clear sunrise light, the low sun just above the horizon, long soft shadows, a thin frost shimmer on the gravel, a pink-orange glow fading to pale blue in the sky. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, people, faces, hands, smoke, flames
```

**Texto sobre el video:** —  
**Notas:** Los cuatro íconos CG (vehículo, cruz médica, torre, copo de nieve) se agregan en posproducción: el frame sale limpio, igual que la plate. P18 en vez de P1 (decisión 5).

#### SC03-25 · Toma 25 · Primer plano · 4 s

**Locución:** «Y por último: incidentes especiales, conflictos y sabotaje.»  
**Personajes:** Yamila  
**Lugar:** P6 Pasillo de paneles del módulo de capacitación  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Locaciones/P6.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Close-up of Yamila looking down at a tablet held below the frame, the screen's cool glow faintly lighting her face; she tilts her head thoughtfully. Behind her, softly out of focus, the blank dark wall monitors of the corridor. Her hard hat is held under her arm below the frame; her head is bare. Yamila is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest; her plain cobalt-blue vented hard hat is held under her left arm in plain view and her gloves are tucked folded in a thigh pocket with the cuffs showing; Yamila does not wear the helmet on her head indoors. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; the women's coveralls in a practical relaxed women's cut. Wear, Yamila: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on her. Environment: the training-module corridor with blank wall panels (attached plate P6), unchanged. Calm even light from the ceiling fluorescent tubes, with warm daylight coming through the open doorway at the far end. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** —  
**Notas:** La tablet queda fuera de cuadro: solo su reflejo en la cara. Las tres últimas tarjetas se resuelven en el clip o en posproducción.

#### SC03-26 · Toma 26 · Plano medio · 5 s

**Locución:** «Cada contingencia se mide por su magnitud: baja, media o alta.»  
**Personajes:** Gabriela, Yamila, Silvana  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Personajes/Yamila.png`; `Personajes/Silvana.png`; `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, slightly low eye level, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair in a low bun with small braids and loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Silvana, 44, medium height, slim and strong; olive skin with fine lines around the eyes and mouth, dark brown eyes, thin straight eyebrows, dark brown hair pulled back in a low bun with a few loose wisps falling at the temples, a calm closed-lip half-smile; a weathered, unglamorous face. Gabriela, at the whiteboard on the left, has drawn three ascending steps with a marker, the first green, the second yellow and the third red, and points to the first step with her open hand; Yamila and Silvana stand together at the right watching, their arms relaxed. Yamila holds her cobalt-blue hard hat in her left hand; Silvana holds her white hard hat under her left arm. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; her plain white vented hard hat with the yellow earmuffs clipped on it and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs hang together on the wall hook beside her in plain view; Gabriela does not wear the helmet on her head indoors. Yamila is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; her plain cobalt-blue vented hard hat is held under her left arm in plain view and her yellow gloves with lime-green rubber pads are held in her right hand; Yamila does not wear the helmet on her head indoors. Silvana is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; her plain white vented hard hat is held under her left arm in plain view and her black woven-and-leather gloves with grey cuffs and yellow rubber pads are held in her right hand; Silvana does not wear the helmet on her head indoors. Clear uniform worn identically by Gabriela, Yamila and Silvana: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; the women's coveralls in a practical relaxed women's cut. Wear, Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Wear, Yamila: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on her. Wear, Silvana: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the camp's safety corner inside the container (attached plate P5), unchanged. Soft daylight from the sliding window mixed with the ceiling fluorescent tube, warm and calm. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «MAGNITUD»  
**Notas:** Los tres escalones (verde, amarillo y rojo) se dibujan en el frame, sin letras. 3 personajes nítidos (el máximo).

#### SC03-27 · Toma 27 · Plano detalle · 4 s

**Locución:** «Baja: sin asistencia médica, y la persona sigue trabajando.»  
**Personajes:** Gabriela (solo manos), Sergio (solo manos)  
**Lugar:** P13 Consultorio del campamento  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Personajes/Sergio.png`; `Locaciones/P13.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Macro detail shot, 100mm macro lens, slightly high angle over the desk, very shallow depth of field. Gabriela's hands only, no face: slim olive-tan hands, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band; five clear fingers each. Hands only, no face. Sergio's hands only, no face: broad light-olive hands with dark hair on the back of the fingers, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band; five clear fingers each. Hands only, no face. Macro of two pairs of hands over the exam desk: Gabriela's slim olive-tan hands press a small plain beige adhesive bandage onto the index finger of Sergio's broad light-olive hand, which rests palm-down on the desk with his thumb raised; the rest of the room is soft and out of focus. Hands only, no faces, no blood. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Environment: the camp's medical office (attached plate P13), unchanged. Soft clean daylight from the window together with the ceiling light, calm and neutral. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, faces in a hands-only insert, blood, gore, wounds
```

**Texto sobre el video:** «BAJA»  
**Notas:** Gesto difícil (pulgar arriba + apósito): regenerar hasta acertar los 5 dedos de cada mano. Sin sangre. El casco de Sergio aparece en el clip.

#### SC03-28 · Toma 28 · Plano medio · 4 s

**Locución:** «Media: necesita asistencia médica y no puede retomar sus tareas.»  
**Personajes:** Silvana, manos anónimas con guantes de látex  
**Lugar:** P13 Consultorio del campamento  
**Referencias a adjuntar (en orden):** `Personajes/Silvana.png`; `Locaciones/P13.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, shallow depth of field. Silvana, 44, medium height, slim and strong; olive skin with fine lines around the eyes and mouth, dark brown eyes, thin straight eyebrows, dark brown hair pulled back in a low bun with a few loose wisps falling at the temples, a calm closed-lip half-smile; a weathered, unglamorous face. Silvana sits on the edge of the exam bed; two pairs of anonymous hands in light-blue latex gloves, entering from the right edge of the frame, place a plain navy-blue sling around her forearm, her arm resting calmly at her belly; she looks calmly to the right at her white hard hat resting on the desk at the side, her gloves beside it, in plain view. No blood, no wound, no pain grimace. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Silvana is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; her plain white vented hard hat with the yellow earmuffs clipped on it and her black woven-and-leather gloves with grey cuffs and yellow rubber pads rest on the desk beside her in plain view; Silvana does not wear the helmet on her head indoors. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; the women's coveralls in a practical relaxed women's cut. Wear, Silvana: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the camp's medical office (attached plate P13), unchanged. Soft clean daylight from the window together with the ceiling light, calm and neutral. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, blood, gore, wounds, pain grimace, faces of the other people
```

**Texto sobre el video:** «MEDIA»  
**Notas:** **Sensible.** Cabestrillo liso, sin gore ni gesto de dolor; manos anónimas con guantes de látex (sin rostro). El casco queda a la vista sobre el escritorio.

#### SC03-29 · Toma 29 · Plano general · 4 s

**Locución:** «Alta: interviene Emergencias Médicas; no puede valerse por sí misma.»  
**Personajes:** José (en el borde del cuadro, desenfocado), manos anónimas, ambulancia genérica sin logos  
**Lugar:** P12C Puesto de control de acceso, noche (variante nueva)  
**Referencias a adjuntar (en orden):** `Personajes/Jose.png`; `Locaciones/P12C.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Wide shot, 24mm lens, eye level, slightly from the side, deep focus. José (robust, short black hair, dense eyebrows, short dark beard), only partly visible at the edge of the frame. A generic white ambulance with no logos, no lettering and no license plate stands at a three-quarter angle left of center on the gravel, its rear doors open and its warning lights on, glowing red and blue; an anonymous paramedic cropped by the left frame edge, only gloved hands and a sleeve visible, pushes an empty stretcher with a plain white mattress away from the ambulance. At the right edge, out of focus, José stands holding his white hard hat in his hand. The lower middle of the frame stays clear. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear, José: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the access checkpoint at night (attached plate P12C), unchanged. Night: a clear deep-blue night sky with a few stars, a floodlight on a pole beside the booth casting cold white light over the gravel, a warm light glowing in the booth window, a cold blue ambient tone over the steppe. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, blood, a patient on the stretcher, readable ambulance lettering, close-up faces
```

**Texto sobre el video:** «ALTA»  
**Notas:** **Sensible.** Camilla vacía, sin accidentado; ambulancia genérica sin logos ni letras (decisión 10); sin paramédicos con rostro. José en el borde, desenfocado, con el casco en la mano. Plate P12C (noche).

### SC04 · Módulo 4 · El antes: prepararse

#### SC04-30 · Toma 30 · Infografía CG · 5 s

**Locución:** «Tres etapas: el antes, el durante y el después.»  
**Personajes:** — (sin personajes)  
**Lugar:** Sin plate (infografía CG)  
**Referencias a adjuntar (en orden):** ninguna (infografía CG)  

**Prompt:**

```
Flat sober infographic frame. Three sober rounded panels in a row, joined by a thin glowing line: a shield on the left panel, an alarm beacon on the middle panel and a gear with a circular arrow on the right panel; the left panel is lit and glowing, the other two are dim. No text, no numerals. The lower third of the frame stays calm. No readable text, letters or numbers anywhere in the frame. Clean, sober 3D-rendered infographic on a dark navy-charcoal matte background, soft rim lighting and a gentle glow, flat rounded icons with subtle depth, a calm modern look with gentle Pixar-quality polish on the lighting only; no characters, no faces, no gore. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
people, faces, hands, readable text, letters, numbers, percent signs, labels, captions, subtitles, logos, watermark, realistic fire or smoke, gore, medical realism, flat clip-art look, photographic background, oversaturated colors, HDR halos
```

**Texto sobre el video:** «PREPARACIÓN» · «RESPUESTA» · «RECUPERACIÓN»  
**Notas:** Infografía CG sin plate. Se encienden de a uno en el clip.

#### SC04-31 · Toma 31 · Plano medio · 4 s

**Locución:** «El antes es el escudo, cuando todo está en calma.»  
**Personajes:** Gabriela, Yamila, Silvana, Sergio (al fondo, desenfocado)  
**Lugar:** P6 Pasillo de paneles del módulo de capacitación  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Personajes/Yamila.png`; `Personajes/Silvana.png`; `Personajes/Sergio.png`; `Locaciones/P6.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, slightly from the front, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair in a low bun with small braids and loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Silvana, 44, medium height, slim and strong; olive skin with fine lines around the eyes and mouth, dark brown eyes, thin straight eyebrows, dark brown hair pulled back in a low bun with a few loose wisps falling at the temples, a calm closed-lip half-smile; a weathered, unglamorous face. Sergio (stocky, black hair swept back, thick eyebrows, stubble), softly out of focus. Gabriela, Yamila and Silvana stand close together in the calm training corridor, looking at a floor plan of the camp projected on the wall screen, a simple architectural plan of blocks and lines with no text; behind them at the far end, softly out of focus, Sergio looks at it too. Everything is calm; their hard hats rest on a plain bench against the right wall, in plain view. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; her plain white vented hard hat is held under her left arm in plain view and her gloves are tucked folded in a thigh pocket with the cuffs showing; Gabriela does not wear the helmet on her head indoors. Yamila is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; her plain cobalt-blue vented hard hat is held under her left arm in plain view and her gloves are tucked folded in a thigh pocket with the cuffs showing; Yamila does not wear the helmet on her head indoors. Silvana is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; her plain white vented hard hat is held under her left arm in plain view and her gloves are tucked folded in a thigh pocket with the cuffs showing; Silvana does not wear the helmet on her head indoors. Clear uniform worn identically by Gabriela, Yamila, Silvana and Sergio: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; the women's coveralls in a practical relaxed women's cut. Wear, Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Wear, Yamila: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on her. Wear, Silvana: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Wear, Sergio: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the training-module corridor with blank wall panels (attached plate P6), unchanged. Calm even light from the ceiling fluorescent tubes, with warm daylight coming through the open doorway at the far end. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «1 · ANTES»  
**Notas:** Gabriela, Yamila y Silvana nítidas; Sergio desenfocado (decisión 2). El plano proyectado sin texto: regenerar si aparecen letras.

#### SC04-32 · Toma 32 · Primer plano · 4 s

**Locución:** «Primero: identificar qué puede fallar, como un incendio.»  
**Personajes:** Silvana, Yamila (al fondo, desenfocada)  
**Lugar:** P6 Pasillo de paneles del módulo de capacitación  
**Referencias a adjuntar (en orden):** `Personajes/Silvana.png`; `Personajes/Yamila.png`; `Locaciones/P6.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, three-quarter, shallow depth of field. Silvana, 44, medium height, slim and strong; olive skin with fine lines around the eyes and mouth, dark brown eyes, thin straight eyebrows, dark brown hair pulled back in a low bun with a few loose wisps falling at the temples, a calm closed-lip half-smile; a weathered, unglamorous face. Yamila (short and sturdy, round freckled face, black curls in a low bun), softly out of focus. Close-up of Silvana touching with a pencil tip a small rectangle on the floor plan shown on the wall screen, marking the electrical panel of the cabin corridor; behind her, softly out of focus, Yamila watches her. Silvana's hard hat is under her arm, her gloves tucked in a thigh pocket with the cuffs showing. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Silvana is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest; her plain white vented hard hat is held under her left arm in plain view and her gloves are tucked folded in a thigh pocket with the cuffs showing; Silvana does not wear the helmet on her head indoors. Clear uniform worn identically by Silvana and Yamila: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; the women's coveralls in a practical relaxed women's cut. Wear, Silvana: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Wear, Yamila: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on her. Environment: the training-module corridor with blank wall panels (attached plate P6), unchanged. Calm even light from the ceiling fluorescent tubes, with warm daylight coming through the open doorway at the far end. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «IDENTIFICAR RIESGOS»  
**Notas:** El plano sin texto; el rectángulo del tablero sin letras. Dejar el tercio inferior para el texto.

#### SC04-33 · Toma 33 · Plano medio · 5 s

**Locución:** «Luego, asignar roles claros: quién lidera, quién llama, quién comunica.»  
**Personajes:** José, Norma, Sergio, Gabriela (solo manos, en el borde)  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Jose.png`; `Personajes/Norma.png`; `Personajes/Sergio.png`; `Personajes/Gabriela.png`; `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, slightly from the side, shallow depth of field. José, about 40, robust and broad-chested; tan skin, short straight black hair, dense dark eyebrows, dark brown eyes, an incipient dark beard, a severe set mouth, a stern, focused gaze; a weathered, unglamorous face. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Sergio, 47, stocky and sturdy with a slight belly; light olive skin, a prominent long nose, thick black eyebrows, black hair swept back from a high forehead, a five-o'clock stubble, dark brown eyes, a stern, composed expression; a weathered, unglamorous face. Gabriela's hands only, no face: slim olive-tan hands, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band; five clear fingers each. Hands only, no face. At the left edge of the frame, Gabriela's hands and a bit of her shoulder hand out three plain rectangular role cards of different colors, all blank with no text; José, Norma and Sergio, standing in a row, each take one card and nod. Their hard hats are under their left arms. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. José is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; his plain white vented hard hat is held under his left arm in plain view and his gloves are tucked folded in a thigh pocket with the cuffs showing; José does not wear the helmet on his head indoors. Norma is indoors: the coverall closed to the collar, clear wraparound safety glasses with dark frames and side shields on the nose bridge, green foam earplugs on a blue cord hanging around her neck, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; her plain white vented hard hat is held under her left arm in plain view and her gloves are tucked folded in a thigh pocket with the cuffs showing; Norma does not wear the helmet on her head indoors. Sergio is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; his plain white vented hard hat is held under his left arm in plain view and his gloves are tucked folded in a thigh pocket with the cuffs showing; Sergio does not wear the helmet on his head indoors. Clear uniform worn identically by José and Sergio: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Clear uniform, Norma's version: dark navy-blue long-sleeve work coverall in matte cotton-blend twill with a central front zipper, two large flap chest pockets and a waist seam, with silver-grey retro-reflective tape 5 cm wide: a wide band over each shoulder, a band on each forearm and a band around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; practical relaxed women's cut. Wear, José: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Wear, Norma: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Wear, Sergio: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the camp's safety corner inside the container (attached plate P5), unchanged. Soft daylight from the sliding window mixed with the ceiling fluorescent tube, warm and calm. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, earmuffs on Norma, missing foam earplugs, faces of Gabriela
```

**Texto sobre el video:** «LIDERA» · «LLAMA» · «COMUNICA»  
**Notas:** En el guion eran 4 personajes: Gabriela solo manos y hombro, en el borde (decisión 2). Tarjetas lisas, sin texto. Regenerar si hay más de 3 caras.

#### SC04-34 · Toma 34 · Plano general · 5 s

**Locución:** «Y simulacros: practicar de verdad cada escenario posible y mejorarlo.»  
**Personajes:** Yamila (figura chica), Silvana (figura chica), Sergio (figura chica), José (figura chica), Gabriela (figura chica)  
**Lugar:** P23B Pasillo del módulo de cabinas, día (variante nueva)  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Personajes/Silvana.png`; `Personajes/Sergio.png`; `Personajes/Jose.png`; `Personajes/Gabriela.png`; `Locaciones/P23B.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Wide shot, 24mm lens, eye level down the corridor, deep focus. Yamila (short and sturdy, round freckled face, black curls in a low bun), small in the frame. Silvana (slim and strong, dark hair pulled back in a low bun), small in the frame. Sergio (stocky, black hair swept back, thick eyebrows, stubble), small in the frame. José (robust, short black hair, dense eyebrows, short dark beard), small in the frame. Gabriela (slim, dark hair in a low bun with small braids), small in the frame. Wide view down the daylit corridor during the drill: five small figures walk in a single file along the green floor arrows toward the far exit, Yamila first wearing her cobalt-blue hard hat, then Silvana, Sergio and José, and Gabriela last with a tablet in her hand; the red alarm beacon above a door is lit and glowing red. They walk calmly, orderly. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Clear uniform worn identically by Yamila, Silvana, Sergio, José and Gabriela: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; the women's coveralls in a practical relaxed women's cut. Wear, Yamila: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on her. Wear, Silvana: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Wear, Sergio: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Wear, José: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Wear, Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the corridor of the sleeping-cabin module by day (attached plate P23B), unchanged. Normal daytime interior light: all the ceiling fluorescent tubes on, even bright neutral-white light, soft reflections on the floor. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, close-up faces, flames
```

**Texto sobre el video:** «SIMULACRO»  
**Notas:** Grupo de cinco como figuras chicas en fila; la identidad por casco, silueta y uniforme. La baliza encendida va en el frame. Yamila con casco puesto adentro por el guion (simulacro) `[A CONFIRMAR]` con HSE.

#### SC04-35 · Toma 35 · Primer plano · 4 s

**Locución:** «Yamila lo practicó. Y su cuerpo lo recordó.»  
**Personajes:** Yamila  
**Lugar:** P23B Pasillo del módulo de cabinas, día (variante nueva)  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Locaciones/P23B.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Close-up of Yamila during the drill, wearing her cobalt-blue hard hat and clear safety glasses, her eyes following the green arrows on the floor ahead of her, looking forward and slightly down; the arrows and the corridor are softly out of focus behind her. Yamila wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; black clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow gloves with lime-green rubber pads on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; the women's coveralls in a practical relaxed women's cut. Wear, Yamila: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on her. Environment: the corridor of the sleeping-cabin module by day (attached plate P23B), unchanged. Normal daytime interior light: all the ceiling fluorescent tubes on, even bright neutral-white light, soft reflections on the floor. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** —  
**Notas:** Corte de eco con la toma 7 (mismo ángulo, de día). Casco puesto en el simulacro (ver toma 34).

### SC05 · Módulo 5 · El durante: la respuesta

#### SC05-36 · Toma 36 · Plano detalle · 4 s

**Locución:** «Durante: apenas se detecta algo anormal, se activa la alarma.»  
**Personajes:** Silvana (solo manos)  
**Lugar:** P23 Pasillo del módulo de cabinas, noche (nueva)  
**Referencias a adjuntar (en orden):** `Personajes/Silvana.png`; `Locaciones/P23.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Macro detail shot, 100mm macro lens, eye level at the wall, very shallow depth of field. Silvana's hands only, no face: olive-skinned slim strong hands with fine lines, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band; five clear fingers each. Hands only, no face. Macro of Silvana's bare olive hand pressing a red generic manual alarm pull station mounted on the wall: a plain red plastic box with a flat blank cover and a small round push button, with no lettering; behind it, softly out of focus, the corridor with the green floor arrows and the alarm beacon at the far end now lit and glowing red. Hand only, no face; the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Environment: the corridor of the sleeping-cabin module at night (attached plate P23), unchanged. Night interior: only the dim green emergency lights and a few low amber night lights are on, a soft cool-green glow on the floor arrows and the door frames, deep soft shadows but the architecture reads clearly. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
padded jacket, puffer jacket, down jacket, coat, pajamas, t-shirt and sleep pants, bare arms, hard hat on the head, gloves on the hands, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, faces in a hands-only insert
```

**Texto sobre el video:** «2 · DURANTE» · «ALARMA»  
**Notas:** El pulsador rojo, genérico y sin letras va en el frame (se monta sobre la placa gris de P23). La baliza del fondo se enciende en el clip. Manos: revisar dedos.

#### SC05-37 · Toma 37 · Primer plano · 4 s

**Locución:** «Se evalúa la gravedad: protocolo leve, moderado o severo.»  
**Personajes:** José  
**Lugar:** P8C Explanada de ripio del campamento, noche (variante nueva)  
**Referencias a adjuntar (en orden):** `Personajes/Jose.png`; `Locaciones/P8C.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field. José, about 40, robust and broad-chested; tan skin, short straight black hair, dense dark eyebrows, dark brown eyes, an incipient dark beard, a severe set mouth, a stern, focused gaze; a weathered, unglamorous face. Close-up of José looking off-frame to the left toward the cabin module, a plain black handheld radio held in his right hand at chest height; cold white floodlight on his face from the upper left and a little warm light from a window behind. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. José wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear, José: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the gravel esplanade of the camp at night (attached plate P8C), unchanged. Night: a clear dark-blue sky with a few stars, a tall camp floodlight just out of frame at the upper left casting cold white light over the gravel and the white trailer wall, long soft shadows from the left, a little warm light spilling from one trailer window, a cold blue ambient tone. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «GRAVEDAD»  
**Notas:** Rack focus de su cara al handy: lo hace el clip. Handy genérico sin marca ni letras. Dejar el tercio inferior para el texto.

#### SC05-38 · Toma 38 · Plano general · 4 s

**Locución:** «Se contiene, y lo primero es evacuar a todos.»  
**Personajes:** Yamila (figura chica), Silvana (figura chica), fila de extras anónimos, figuras chicas sin rostro legible  
**Lugar:** P8C Explanada de ripio del campamento, noche (variante nueva)  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Personajes/Silvana.png`; `Locaciones/P8C.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Wide shot, 24mm lens, high angle, deep focus. Yamila (short and sturdy, round freckled face, black curls in a low bun), small in the frame. Silvana (slim and strong, dark hair pulled back in a low bun), small in the frame. Wide view of the gravel esplanade at night: an orderly file of small figures in navy Clear coveralls with no helmets leaves the cabin module and gathers at the lit safe zone at the right; Yamila and Silvana are among them; nobody runs or shouts. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Clear uniform worn identically by Yamila and Silvana: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; the women's coveralls in a practical relaxed women's cut. Environment: the gravel esplanade of the camp at night (attached plate P8C), unchanged. Night: a clear dark-blue sky with a few stars, a tall camp floodlight just out of frame at the upper left casting cold white light over the gravel and the white trailer wall, long soft shadows from the left, a little warm light spilling from one trailer window, a cold blue ambient tone. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
padded jacket, puffer jacket, down jacket, coat, pajamas, t-shirt and sleep pants, bare arms, hard hat on the head, gloves on the hands, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, close-up faces, flames
```

**Texto sobre el video:** «EVACUAR»  
**Notas:** Extras en mameluco Clear sin casco, en fila; nadie corre. Figuras chicas.

#### SC05-39 · Toma 39 · Plano medio · 4 s

**Locución:** «Y también: usar extintores y cortar el gas.»  
**Personajes:** Sergio, José (al fondo, nítido)  
**Lugar:** P8C Explanada de ripio del campamento, noche (variante nueva)  
**Referencias a adjuntar (en orden):** `Personajes/Sergio.png`; `Personajes/Jose.png`; `Locaciones/P8C.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, slightly from the side, shallow depth of field. Sergio, 47, stocky and sturdy with a slight belly; light olive skin, a prominent long nose, thick black eyebrows, black hair swept back from a high forehead, a five-o'clock stubble, dark brown eyes, a stern, composed expression; a weathered, unglamorous face. José, about 40, robust and broad-chested; tan skin, short straight black hair, dense dark eyebrows, dark brown eyes, an incipient dark beard, a severe set mouth, a stern, focused gaze; a weathered, unglamorous face. Sergio in the foreground-left takes hold of the red wheeled fire extinguisher from its spot at the left end of the trailer, one hand on its handle; in the background, José turns the yellow handle of a generic valve on a short pipe stand, looking at it. No big flames. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Sergio wears, all correct and fully visible: a white vented hard hat seated level, brim forward; black clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; black gauntlet gloves with long red cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. José wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by Sergio and José: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear, Sergio: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Wear, José: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the gravel esplanade of the camp at night (attached plate P8C), unchanged. Night: a clear dark-blue sky with a few stars, a tall camp floodlight just out of frame at the upper left casting cold white light over the gravel and the white trailer wall, long soft shadows from the left, a little warm light spilling from one trailer window, a cold blue ambient tone. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, big flames, readable extinguisher label
```

**Texto sobre el video:** «EXTINTORES» · «CORTE DE GAS»  
**Notas:** El extintor de rueda ya está en P8C; la válvula con manija amarilla es genérica y va en el frame. Sin llamas grandes.

#### SC05-40 · Toma 40 · Primer plano · 4 s

**Locución:** «Se comunica a los equipos, para evitar rumores y pánico.»  
**Personajes:** Norma, grupo desenfocado al fondo  
**Lugar:** P8C Explanada de ripio del campamento, noche (variante nueva)  
**Referencias a adjuntar (en orden):** `Personajes/Norma.png`; `Locaciones/P8C.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Close-up of Norma, serene and firm, a plain black handheld radio in her right hand, speaking to a small group gathered behind her, softly out of focus, anonymous figures in navy Clear coveralls with no helmets listening calmly. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Norma wears, all correct and fully visible: a white vented hard hat seated level, brim forward; green foam earplugs on a blue cord in the ears, no earmuffs; clear wraparound safety glasses with dark frames and side shields on the nose bridge; black leather gloves with lime-green rubber pads and long cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest. Clear uniform, Norma's version: dark navy-blue long-sleeve work coverall in matte cotton-blend twill with a central front zipper, two large flap chest pockets and a waist seam, with silver-grey retro-reflective tape 5 cm wide: a wide band over each shoulder, a band on each forearm and a band around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; practical relaxed women's cut. Wear, Norma: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the gravel esplanade of the camp at night (attached plate P8C), unchanged. Night: a clear dark-blue sky with a few stars, a tall camp floodlight just out of frame at the upper left casting cold white light over the gravel and the white trailer wall, long soft shadows from the left, a little warm light spilling from one trailer window, a cold blue ambient tone. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, earmuffs on Norma, missing foam earplugs
```

**Texto sobre el video:** «COMUNICACIÓN»  
**Notas:** Grupo desenfocado al fondo. Norma con tapones de espuma verdes y cordón azul (sin orejeras).

#### SC05-41 · Toma 41 · Plano general · 5 s

**Locución:** «Si supera la capacidad interna, se da acceso a los servicios públicos.»  
**Personajes:** Norma, José, ambulancia y camión de bomberos genéricos, sin logos  
**Lugar:** P12C Puesto de control de acceso, noche (variante nueva)  
**Referencias a adjuntar (en orden):** `Personajes/Norma.png`; `Personajes/Jose.png`; `Locaciones/P12C.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Wide shot, 24mm lens, eye level, slightly from the side, deep focus. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. José, about 40, robust and broad-chested; tan skin, short straight black hair, dense dark eyebrows, dark brown eyes, an incipient dark beard, a severe set mouth, a stern, focused gaze; a weathered, unglamorous face. At the checkpoint, Norma, at the left, stands by the barrier post with the red-and-white barrier arm raised; a generic white ambulance and a generic red fire truck, with no logos, no lettering and no plates, wait on the road with their warning lights on; José at the center-right guides them in with one extended open hand toward the gate. No firefighters or paramedics with faces. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Norma wears, all correct and fully visible: a white vented hard hat seated level, brim forward; green foam earplugs on a blue cord in the ears, no earmuffs; clear wraparound safety glasses with dark frames and side shields on the nose bridge; black leather gloves with lime-green rubber pads and long cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. José wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Clear uniform, Norma's version: dark navy-blue long-sleeve work coverall in matte cotton-blend twill with a central front zipper, two large flap chest pockets and a waist seam, with silver-grey retro-reflective tape 5 cm wide: a wide band over each shoulder, a band on each forearm and a band around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; practical relaxed women's cut. Wear, Norma: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Wear, José: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the access checkpoint at night (attached plate P12C), unchanged. Night: a clear deep-blue night sky with a few stars, a floodlight on a pole beside the booth casting cold white light over the gravel, a warm light glowing in the booth window, a cold blue ambient tone over the steppe. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, earmuffs on Norma, missing foam earplugs, readable truck lettering, close-up faces of other people
```

**Texto sobre el video:** «COORDINACIÓN EXTERNA»  
**Notas:** Barrera levantada, ambulancia y camión genéricos (decisión 10), sin logos; sin bomberos ni paramédicos con rostro.

### SC06 · Módulo 6 · El después: recuperación

#### SC06-42 · Toma 42 · Plano medio · 4 s

**Locución:** «Pasado el peligro, empieza el regreso a la normalidad.»  
**Personajes:** José, Sergio  
**Lugar:** P23C Pasillo del módulo de cabinas, amanecer (variante nueva)  
**Referencias a adjuntar (en orden):** `Personajes/Jose.png`; `Personajes/Sergio.png`; `Locaciones/P23C.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, from the front, shallow depth of field. José, about 40, robust and broad-chested; tan skin, short straight black hair, dense dark eyebrows, dark brown eyes, an incipient dark beard, a severe set mouth, a stern, focused gaze; a weathered, unglamorous face. Sergio, 47, stocky and sturdy with a slight belly; light olive skin, a prominent long nose, thick black eyebrows, black hair swept back from a high forehead, a five-o'clock stubble, dark brown eyes, a stern, composed expression; a weathered, unglamorous face. José and Sergio walk side by side down the corridor in the calm dawn light: José carries a plain closed folder against his side in his left arm and a small flashlight in his right hand, his white hard hat clipped to his belt loop in plain view; Sergio walks beside him looking at the walls, his hard hat under his left arm. Emergency lights are off, no smoke. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. José is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; his plain white vented hard hat is held under his left arm in plain view and his gloves are tucked folded in a thigh pocket with the cuffs showing; José does not wear the helmet on his head indoors. Sergio is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; his plain white vented hard hat is held under his left arm in plain view and his gloves are tucked folded in a thigh pocket with the cuffs showing; Sergio does not wear the helmet on his head indoors. Clear uniform worn identically by José and Sergio: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear, José: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Wear, Sergio: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the corridor of the sleeping-cabin module at dawn (attached plate P23C), unchanged. Dawn interior light: soft cold pale-blue early-morning light entering through the glass panel of the exit door, a gentle blue-and-pink glow along the floor and the far wall; emergency lights off. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, smoke, flames
```

**Texto sobre el video:** «3 · DESPUÉS»  
**Notas:** Humo disipado y luces de emergencia apagadas (P23C). Carpeta lisa sin texto; linterna en el frame.

#### SC06-43 · Toma 43 · Primer plano · 4 s

**Locución:** «Se evalúan los daños: infraestructura, equipos, datos.»  
**Personajes:** José  
**Lugar:** P23C Pasillo del módulo de cabinas, amanecer (variante nueva)  
**Referencias a adjuntar (en orden):** `Personajes/Jose.png`; `Locaciones/P23C.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, from the side, shallow depth of field. José, about 40, robust and broad-chested; tan skin, short straight black hair, dense dark eyebrows, dark brown eyes, an incipient dark beard, a severe set mouth, a stern, focused gaze; a weathered, unglamorous face. Close-up of José with a small flashlight in his hand inspecting an opened grey electrical panel on the wall, the plain breakers visible inside, and writing with a pen on a plain closed folder; no reproach in his expression, only calm focus; the soft dawn light comes from the left. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. José is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest; his plain white vented hard hat is held under his left arm in plain view and his gloves are tucked folded in a thigh pocket with the cuffs showing; José does not wear the helmet on his head indoors. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear, José: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the corridor of the sleeping-cabin module at dawn (attached plate P23C), unchanged. Dawn interior light: soft cold pale-blue early-morning light entering through the glass panel of the exit door, a gentle blue-and-pink glow along the floor and the far wall; emergency lights off. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «EVALUAR DAÑOS»  
**Notas:** Tablero abierto y linterna en el frame. Ningún reproche en el gesto. Carpeta sin texto.

#### SC06-44 · Toma 44 · Plano detalle · 4 s

**Locución:** «Se restauran primero los servicios críticos, y luego los demás.»  
**Personajes:** Sergio (solo manos)  
**Lugar:** P23C Pasillo del módulo de cabinas, amanecer (variante nueva)  
**Referencias a adjuntar (en orden):** `Personajes/Sergio.png`; `Locaciones/P23C.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Macro detail shot, 100mm macro lens, eye level at the panel, very shallow depth of field. Sergio's hands only, no face: broad light-olive hands with dark hair on the back of the fingers, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band; five clear fingers each. Hands only, no face. Macro of Sergio's broad light-olive hand with dark hair on the back of the fingers raising a plain breaker switch on a small secondary electrical panel; in the soft background a small green LED light glows. Hand only, no face. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Environment: the corridor of the sleeping-cabin module at dawn (attached plate P23C), unchanged. Dawn interior light: soft cold pale-blue early-morning light entering through the glass panel of the exit door, a gentle blue-and-pink glow along the floor and the far wall; emergency lights off. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, faces in a hands-only insert
```

**Texto sobre el video:** «RESTAURAR»  
**Notas:** Manos: regenerar hasta acertar los 5 dedos. Sin letras en el tablero.

#### SC06-45 · Toma 45 · Plano medio · 4 s

**Locución:** «Los roles de emergencia se desactivan: vuelve el mando habitual.»  
**Personajes:** José, Gabriela, Norma  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Jose.png`; `Personajes/Gabriela.png`; `Personajes/Norma.png`; `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, shallow depth of field. José, about 40, robust and broad-chested; tan skin, short straight black hair, dense dark eyebrows, dark brown eyes, an incipient dark beard, a severe set mouth, a stern, focused gaze; a weathered, unglamorous face. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair in a low bun with small braids and loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. José, standing at the left, hands back plain role cards of different colors to Gabriela and Norma, who stand at the right across the steel desk and put them into a plain folder; the cards are blank, with no text. Fresh morning light. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. José is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; his plain white vented hard hat is held under his left arm in plain view and his yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs are held in his right hand; José does not wear the helmet on his head indoors. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; her plain white vented hard hat with the yellow earmuffs clipped on it and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs hang together on the wall hook beside her in plain view; Gabriela does not wear the helmet on her head indoors. Norma is indoors: the coverall closed to the collar, clear wraparound safety glasses with dark frames and side shields on the nose bridge, green foam earplugs on a blue cord hanging around her neck, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; her plain white vented hard hat is held under her left arm in plain view and her black leather gloves with lime-green rubber pads and long cuffs are held in her right hand; Norma does not wear the helmet on her head indoors. Clear uniform worn identically by José and Gabriela: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; the women's coveralls in a practical relaxed women's cut. Clear uniform, Norma's version: dark navy-blue long-sleeve work coverall in matte cotton-blend twill with a central front zipper, two large flap chest pockets and a waist seam, with silver-grey retro-reflective tape 5 cm wide: a wide band over each shoulder, a band on each forearm and a band around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; practical relaxed women's cut. Wear, José: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Wear, Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Wear, Norma: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the camp's safety corner inside the container (attached plate P5), unchanged. Fresh morning light through the sliding window mixed with the ceiling fluorescent tube, clean and calm. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, earmuffs on Norma, missing foam earplugs
```

**Texto sobre el video:** «TRANSICIÓN DE MANDO»  
**Notas:** Tarjetas lisas, sin texto. Luz de mañana. 3 nítidos (el máximo).

#### SC06-46 · Toma 46 · Primer plano · 5 s

**Locución:** «Se reúne al equipo: ¿qué funcionó y qué falló?»  
**Personajes:** Gabriela, Yamila (al fondo, desenfocada), Silvana (al fondo, desenfocada)  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Personajes/Yamila.png`; `Personajes/Silvana.png`; `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair in a low bun with small braids and loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Yamila (short and sturdy, round freckled face, black curls in a low bun), softly out of focus. Silvana (slim and strong, dark hair pulled back in a low bun), softly out of focus. Close-up of Gabriela, raising her eyes toward the table with a calm, attentive look; behind her, softly out of focus, Yamila nods a little shyly and Silvana takes notes in a plain notebook. All the hard hats rest on the table in plain view. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest; her plain white vented hard hat with the yellow earmuffs clipped on it and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs rest on the desk beside her in plain view; Gabriela does not wear the helmet on her head indoors. Clear uniform worn identically by Gabriela, Yamila and Silvana: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; the women's coveralls in a practical relaxed women's cut. Wear, Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Wear, Yamila: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on her. Wear, Silvana: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the camp's safety corner inside the container (attached plate P5), unchanged. Fresh morning light through the sliding window mixed with the ceiling fluorescent tube, clean and calm. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «LECCIONES APRENDIDAS»  
**Notas:** Yamila y Silvana al fondo, desenfocadas. Cascos a la vista sobre la mesa. Dejar el tercio inferior para el texto.

#### SC06-47 · Toma 47 · Plano detalle · 4 s

**Locución:** «Se actualiza el plan, y el ciclo vuelve a empezar.»  
**Personajes:** Gabriela (solo manos)  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Macro detail shot, 100mm macro lens, slightly high angle at the board, very shallow depth of field. Gabriela's hands only, no face: slim olive-tan hands, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band; five clear fingers each. Hands only, no face. Macro of Gabriela's slim olive-tan hand crossing out a route on a simple floor plan sketched on the whiteboard and drawing another route beside it with a green marker; next to it, a plain yellow note with a circular-arrow icon is stuck on; in the soft background, the row of hard hats. Hand only, no face; no text on the plan or the note. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Environment: the camp's safety corner inside the container (attached plate P5), unchanged. Fresh morning light through the sliding window mixed with the ceiling fluorescent tube, clean and calm. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, faces in a hands-only insert
```

**Texto sobre el video:** «ACTUALIZAR EL PLAN»  
**Notas:** Manos: regenerar hasta acertar los 5 dedos. El plano y la nota sin letras.

### SC07 · Módulo 7 · Accidente in itinere

#### SC07-48 · Toma 48 · Plano general · 5 s

**Locución:** «Yamila vuelve a casa. El camino también se cuida.»  
**Personajes:** Yamila (figura chica)  
**Lugar:** P22 Ruta de acceso al campamento, sol bajo  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Locaciones/P22.png`; `Locaciones/A1.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Use the attached prop sheet (black motorcycle, white open-face motorcycle helmet with clear visor, lime-green reflective vest with silver bands) for those objects, without any markings or lettering. Wide shot, 24mm lens, from the side at handlebar height, camera at road level, deep focus. Yamila (short and sturdy, round freckled face, black curls in a low bun), small in the frame. Medium-wide tracking view of the access road: Yamila rides slowly along the gravel road on the black motorcycle, seen in clean side profile moving from right to left, upright and relaxed, both hands on the handlebars and both boots on the footpegs, eyes on the road, wearing the white open-face helmet and the lime-green reflective vest over a dark jacket, the motorcycle's headlight on; she and the motorcycle fill about two thirds of the frame height with natural real-world scale; behind her, softly out of focus, the camp is a small cluster of white trailers with a pumpjack on the horizon. The lower third of the frame is calm empty gravel. Environment: the access road of the camp in low sun (attached plate P22), unchanged. Low sun raking from the left, long soft shadows across the gravel road, a warm pink-gold glow fading to pale blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
work hard hat on Yamila, missing motorcycle helmet, missing reflective vest, coverall on Yamila, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, rear license plate with characters, crash, fall, tiny distant rider
```

**Texto sobre el video:** «IN ÍTINERE»  
**Notas:** Replanteada el 20/11 a pedido de Nico (la versión de plano general con Yamila chica quedó descartada): plano medio-largo de costado, 85mm, con Yamila más grande. La moto, el casco y el chaleco salen de A1. Revisar que no tengan marcas ni letras. El camino de siempre, sin desvío todavía.

#### SC07-49 · Toma 49 · Infografía CG · 5 s

**Locución:** «Un accidente in itínere es un hecho súbito y violento, en el trayecto directo entre tu casa y el trabajo.»  
**Personajes:** — (sin personajes)  
**Lugar:** Sin plate (infografía CG)  
**Referencias a adjuntar (en orden):** ninguna (infografía CG)  

**Prompt:**

```
Flat sober infographic frame. A simple map on a dark background with two points, a small house icon and a small workplace tower icon, joined by one direct glowing line; the line is calm and steady. No streets, no labels, no text, no crash imagery. The lower third of the frame stays calm. No readable text, letters or numbers anywhere in the frame. Clean, sober 3D-rendered infographic on a dark navy-charcoal matte background, soft rim lighting and a gentle glow, flat rounded icons with subtle depth, a calm modern look with gentle Pixar-quality polish on the lighting only; no characters, no faces, no gore. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
people, faces, hands, readable text, letters, numbers, percent signs, labels, captions, subtitles, logos, watermark, realistic fire or smoke, gore, medical realism, flat clip-art look, photographic background, oversaturated colors, HDR halos
```

**Texto sobre el video:** «LEY 24.557 · ART. 6»  
**Notas:** Infografía CG sin plate. El destello sobre un punto se hace en el clip. Sin imágenes de choques.

#### SC07-50 · Toma 50 · Plano general · 5 s

**Locución:** «Primero: el recorrido debe ser el normal y habitual, sin pausas largas por intereses personales.»  
**Personajes:** Yamila (figura chica)  
**Lugar:** P22 Ruta de acceso al campamento, sol bajo  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Locaciones/P22.png`; `Locaciones/A1.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Use the attached prop sheet (black motorcycle, white open-face motorcycle helmet with clear visor, lime-green reflective vest with silver bands) for those objects, without any markings or lettering. Wide shot, 24mm lens, high angle, deep focus. Yamila (short and sturdy, round freckled face, black curls in a low bun), small in the frame. High-angle view of the access road in low sun: Yamila rides slowly along the usual gravel road on the black motorcycle, upright and relaxed, both hands on the handlebars, seen in side profile on the left third of the frame, and she and the motorcycle fill about one third of the frame height with natural real-world scale; she wears the white open-face helmet and the lime-green reflective vest over a dark jacket, the headlight on; to one side, a narrow dirt side track forks off the road. The lower middle of the frame stays open. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Environment: the access road of the camp in low sun (attached plate P22), unchanged. Low sun raking from the left, long soft shadows across the gravel road, a warm pink-gold glow fading to pale blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
work hard hat on Yamila, missing motorcycle helmet, missing reflective vest, coverall on Yamila, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, crash, fall
```

**Texto sobre el video:** «1 · RECORRIDO HABITUAL»  
**Notas:** La línea verde CG y el desvío con ícono de café entran en posproducción (o el clip). Moto, casco y chaleco: A1.

#### SC07-51 · Toma 51 · Plano medio · 4 s

**Locución:** «Segundo: el trayecto va de tu casa al trabajo, o del trabajo a tu casa.»  
**Personajes:** Yamila, Norma  
**Lugar:** P12B Puesto de control de acceso, atardecer  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Personajes/Norma.png`; `Locaciones/P12B.png`; `Locaciones/A1.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Use the attached prop sheet (black motorcycle, white open-face motorcycle helmet with clear visor, lime-green reflective vest with silver bands) for those objects, without any markings or lettering. Medium shot, 35mm lens, eye level, slightly low, shallow depth of field. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Yamila rides the black motorcycle through the checkpoint, passing under the raised barrier arm toward the road ahead, the helmet strap fastened, the vest on and the headlight on; at the right, Norma stands by the booth and waves her with one hand, a calm friendly look. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Yamila wears street clothes: a plain dark-grey padded jacket over a plain dark t-shirt, dark jeans and brown leather work boots, laced; her hair in a tight low bun under the white open-face motorcycle helmet with a clear visor from the attached prop sheet, the chin strap fastened; the lime-green reflective vest with silver bands from the prop sheet over the jacket; no coverall, no work hard hat. Norma wears, all correct and fully visible: a white vented hard hat seated level, brim forward; green foam earplugs on a blue cord in the ears, no earmuffs; clear wraparound safety glasses with dark frames and side shields on the nose bridge; black leather gloves with lime-green rubber pads and long cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform, Norma's version: dark navy-blue long-sleeve work coverall in matte cotton-blend twill with a central front zipper, two large flap chest pockets and a waist seam, with silver-grey retro-reflective tape 5 cm wide: a wide band over each shoulder, a band on each forearm and a band around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; practical relaxed women's cut. Wear, Norma: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the access checkpoint at golden dusk (attached plate P12B), unchanged. Warm golden dusk light, the low sun just above the horizon raking from the left, long soft shadows, a warm gold glow on the gravel, the barrier stripes and the cones, a deep orange glow fading to soft blue-violet in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, earmuffs on Norma, missing foam earplugs
```

**Texto sobre el video:** «2 · CASA ↔ TRABAJO»  
**Notas:** Barrera levantada en el frame. Moto, casco y chaleco: A1. Norma con casco puesto y tapones (afuera).

#### SC07-52 · Toma 52 · Infografía CG · 5 s

**Locución:** «Tercero: solo se aceptan tres desvíos. Estudio, otro trabajo, o un familiar directo enfermo.»  
**Personajes:** — (sin personajes)  
**Lugar:** Sin plate (infografía CG)  
**Referencias a adjuntar (en orden):** ninguna (infografía CG)  

**Prompt:**

```
Flat sober infographic frame. A straight glowing line between a small house icon and a small workplace tower icon, with three branches leaving it, each ending in a sober icon: a book, a briefcase and a person with a medical cross; the main line is lit and the three branches are dim. No text, no numerals. The lower third of the frame stays calm. No readable text, letters or numbers anywhere in the frame. Clean, sober 3D-rendered infographic on a dark navy-charcoal matte background, soft rim lighting and a gentle glow, flat rounded icons with subtle depth, a calm modern look with gentle Pixar-quality polish on the lighting only; no characters, no faces, no gore. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
people, faces, hands, readable text, letters, numbers, percent signs, labels, captions, subtitles, logos, watermark, realistic fire or smoke, gore, medical realism, flat clip-art look, photographic background, oversaturated colors, HDR halos
```

**Texto sobre el video:** «ESTUDIO» · «OTRO TRABAJO» · «FAMILIAR DIRECTO ENFERMO · NO CONVIVIENTE» · «3 · DESVÍOS»  
**Notas:** Infografía CG sin plate. Los tres ramales se encienden de a uno en el clip.

#### SC07-53 · Toma 53 · Primer plano · 4 s

**Locución:** «Y todo desvío se avisa antes y por escrito al empleador.»  
**Personajes:** Yamila, Norma (en el borde, recibe la hoja)  
**Lugar:** P12B Puesto de control de acceso, atardecer  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Personajes/Norma.png`; `Locaciones/P12B.png`; `Locaciones/A1.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Use the attached prop sheet (black motorcycle, white open-face motorcycle helmet with clear visor, lime-green reflective vest with silver bands) for those objects, without any markings or lettering. Close-up, 85mm lens, eye level, shallow depth of field. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Norma (sturdy and broad-shouldered, dark low ponytail), only partly visible at the edge of the frame. Close-up of Yamila, in her jacket and reflective vest, handing a folded blank sheet of paper to Norma, who receives it at the right edge of the frame with a slight smile, only partly visible; on the folding table beside them, Yamila's white motorcycle helmet and Norma's white hard hat rest in plain view. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Yamila wears street clothes: a plain dark-grey padded jacket over a plain dark t-shirt and the lime-green reflective vest with silver bands from the attached prop sheet; her head is bare, her hair in a tight low bun; no coverall, no work hard hat. Clear uniform, Norma's version: dark navy-blue long-sleeve work coverall in matte cotton-blend twill with a central front zipper, two large flap chest pockets and a waist seam, with silver-grey retro-reflective tape 5 cm wide: a wide band over each shoulder, a band on each forearm and a band around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; practical relaxed women's cut. Wear, Norma: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the access checkpoint at golden dusk (attached plate P12B), unchanged. Warm golden dusk light, the low sun just above the horizon raking from the left, long soft shadows, a warm gold glow on the gravel, the barrier stripes and the cones, a deep orange glow fading to soft blue-violet in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, earmuffs on Norma, missing foam earplugs
```

**Texto sobre el video:** «POR ESCRITO»  
**Notas:** La hoja doblada sin texto. Los dos cascos sobre el mostrador. Dejar el tercio inferior para el texto.

#### SC07-54 · Toma 54 · Plano medio · 5 s

**Locución:** «Las causas de estos accidentes pueden ser técnicas: el vehículo, la ruta o la señalización.»  
**Personajes:** Yamila  
**Lugar:** P22 Ruta de acceso al campamento, sol bajo  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Locaciones/P22.png`; `Locaciones/A1.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Use the attached prop sheet (black motorcycle, white open-face motorcycle helmet with clear visor, lime-green reflective vest with silver bands) for those objects, without any markings or lettering. Medium shot, 35mm lens, eye level, from the side, shallow depth of field. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Yamila slows the black motorcycle on a stretch of gravel with a few potholes, the white helmet and lime-green vest on, the headlight on, riding past calmly; at the side of the road, a generic sun-faded blank triangular warning sign on a post, with no symbol and no text. No fall, no crash. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Yamila wears street clothes: a plain dark-grey padded jacket over a plain dark t-shirt, dark jeans and brown leather work boots, laced; her hair in a tight low bun under the white open-face motorcycle helmet with a clear visor from the attached prop sheet, the chin strap fastened; the lime-green reflective vest with silver bands from the prop sheet over the jacket; no coverall, no work hard hat. Environment: the access road of the camp in low sun (attached plate P22), unchanged. Low sun raking from the left, long soft shadows across the gravel road, a warm pink-gold glow fading to pale blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
work hard hat on Yamila, missing motorcycle helmet, missing reflective vest, coverall on Yamila, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, fall, crash, readable road sign symbols
```

**Texto sobre el video:** «CAUSAS TÉCNICAS»  
**Notas:** La señal descolorida, genérica y en blanco, y los baches van en el frame. No hay caída ni choque. Moto, casco y chaleco: A1.

#### SC07-55 · Toma 55 · Plano detalle · 4 s

**Locución:** «O pueden ser humanas: el celular, el apuro, el cansancio o el exceso de confianza.»  
**Personajes:** — (sin personajes)  
**Lugar:** P22 Ruta de acceso al campamento, sol bajo  
**Referencias a adjuntar (en orden):** `Locaciones/P22.png`; `Locaciones/A1.png`  

**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Use the attached prop sheet (black motorcycle, white open-face motorcycle helmet with clear visor, lime-green reflective vest with silver bands) for those objects, without any markings or lettering. Macro detail shot, 100mm macro lens, slightly high angle at the seat, very shallow depth of field. Macro of a plain smartphone lying face up on the seat of the parked black motorcycle, its screen dark and blank, with no brand mark, in the low warm sun; the motorcycle's handlebar is softly out of focus behind it. Nobody touches it. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Environment: the access road of the camp in low sun (attached plate P22), unchanged. Low sun raking from the left, long soft shadows across the gravel road, a warm pink-gold glow fading to pale blue in the sky. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, people, faces, hands, readable screen content
```

**Texto sobre el video:** «CAUSAS HUMANAS»  
**Notas:** El halo rojo pulsante y los tres íconos (reloj, ojo cansado, velocímetro) son CG en el clip o posproducción. Pantalla en blanco.

#### SC07-56 · Toma 56 · Plano medio · 4 s

**Locución:** «Por eso, respetá las normas de tránsito y tu rol en la vía.»  
**Personajes:** Yamila, camión genérico sin logos  
**Lugar:** P22 Ruta de acceso al campamento, sol bajo  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Locaciones/P22.png`; `Locaciones/A1.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Use the attached prop sheet (black motorcycle, white open-face motorcycle helmet with clear visor, lime-green reflective vest with silver bands) for those objects, without any markings or lettering. Medium shot, 35mm lens, eye level, from the front, shallow depth of field. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Yamila has stopped the black motorcycle at a marked junction, one boot on the ground, the white helmet and lime-green vest on, the headlight on, turning her head to look carefully to her left; in the middle ground, a generic plain white truck with no logos passes across the junction. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Yamila wears street clothes: a plain dark-grey padded jacket over a plain dark t-shirt, dark jeans and brown leather work boots, laced; her hair in a tight low bun under the white open-face motorcycle helmet with a clear visor from the attached prop sheet, the chin strap fastened; the lime-green reflective vest with silver bands from the prop sheet over the jacket; no coverall, no work hard hat. Environment: the access road of the camp in low sun (attached plate P22), unchanged. Low sun raking from the left, long soft shadows across the gravel road, a warm pink-gold glow fading to pale blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
work hard hat on Yamila, missing motorcycle helmet, missing reflective vest, coverall on Yamila, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, crash, readable truck lettering
```

**Texto sobre el video:** «NORMAS DE TRÁNSITO»  
**Notas:** Camión genérico sin logos en el frame. Moto, casco y chaleco: A1.

#### SC07-57 · Toma 57 · Primer plano · 4 s

**Locución:** «Usá siempre casco, luces y chaleco reflectivo.»  
**Personajes:** Yamila  
**Lugar:** P12B Puesto de control de acceso, atardecer  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Locaciones/P12B.png`; `Locaciones/A1.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Use the attached prop sheet (black motorcycle, white open-face motorcycle helmet with clear visor, lime-green reflective vest with silver bands) for those objects, without any markings or lettering. Close-up, 85mm lens, eye level, shallow depth of field. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Close-up of Yamila fastening the chin strap of the white open-face motorcycle helmet under her chin with both hands, looking forward, calm; the lime-green reflective vest glows at the edge of the frame and the motorcycle's headlight, already on, is softly out of focus behind her. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Yamila wears street clothes: a plain dark-grey padded jacket over a plain dark t-shirt, dark jeans and brown leather work boots, laced; her hair in a tight low bun under the white open-face motorcycle helmet with a clear visor from the attached prop sheet, the chin strap fastened; the lime-green reflective vest with silver bands from the prop sheet over the jacket; no coverall, no work hard hat. Environment: the access checkpoint at golden dusk (attached plate P12B), unchanged. Warm golden dusk light, the low sun just above the horizon raking from the left, long soft shadows, a warm gold glow on the gravel, the barrier stripes and the cones, a deep orange glow fading to soft blue-violet in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
work hard hat on Yamila, missing motorcycle helmet, missing reflective vest, coverall on Yamila, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «CASCO · LUCES · CHALECO»  
**Notas:** Manos en el mentón: regenerar hasta acertar los 5 dedos. Casco y chaleco: A1.

#### SC07-58 · Toma 58 · Plano medio · 4 s

**Locución:** «Y antes de salir, informate del tránsito y del transporte.»  
**Personajes:** Yamila (de espaldas, sobre el hombro)  
**Lugar:** P12B Puesto de control de acceso, atardecer  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Locaciones/P12B.png`; `Locaciones/A1.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Use the attached prop sheet (black motorcycle, white open-face motorcycle helmet with clear visor, lime-green reflective vest with silver bands) for those objects, without any markings or lettering. Medium shot, 35mm lens, over the shoulder, eye level, shallow depth of field. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Over Yamila's shoulder, we see the back of her white helmet and her lime-green vest as she holds a plain smartphone at chest height; its screen shows a generic simple map with soft-grey roads, a green route line and a small smooth-traffic icon, with no street names, no letters and no app logos. The checkpoint behind is softly out of focus. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Yamila wears street clothes: a plain dark-grey padded jacket over a plain dark t-shirt, dark jeans and brown leather work boots, laced; her hair in a tight low bun under the white open-face motorcycle helmet with a clear visor from the attached prop sheet, the chin strap fastened; the lime-green reflective vest with silver bands from the prop sheet over the jacket; no coverall, no work hard hat. Environment: the access checkpoint at golden dusk (attached plate P12B), unchanged. Warm golden dusk light, the low sun just above the horizon raking from the left, long soft shadows, a warm gold glow on the gravel, the barrier stripes and the cones, a deep orange glow fading to soft blue-violet in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
work hard hat on Yamila, missing motorcycle helmet, missing reflective vest, coverall on Yamila, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «ANTES DE SALIR»  
**Notas:** De espaldas, sobre el hombro. Mapa genérico, sin nombres de calles ni marcas de apps: regenerar si aparecen letras.

#### SC07-59 · Toma 59 · Primer plano · 4 s

**Locución:** «Mientras manejás, evitá las distracciones: guardá el celular.»  
**Personajes:** Yamila  
**Lugar:** P12B Puesto de control de acceso, atardecer  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Locaciones/P12B.png`; `Locaciones/A1.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Use the attached prop sheet (black motorcycle, white open-face motorcycle helmet with clear visor, lime-green reflective vest with silver bands) for those objects, without any markings or lettering. Close-up, 85mm lens, eye level, chest height, shallow depth of field. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Close-up of Yamila's torso and one hand, her chin just visible at the top of the frame: with her hand she slides the phone into the inner pocket of her jacket and closes the zipper; behind her, softly out of focus, the black motorcycle ready. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Yamila wears street clothes: a plain dark-grey padded jacket over a plain dark t-shirt, dark jeans and brown leather work boots, laced; her hair in a tight low bun under the white open-face motorcycle helmet with a clear visor from the attached prop sheet, the chin strap fastened; the lime-green reflective vest with silver bands from the prop sheet over the jacket; no coverall, no work hard hat. Environment: the access checkpoint at golden dusk (attached plate P12B), unchanged. Warm golden dusk light, the low sun just above the horizon raking from the left, long soft shadows, a warm gold glow on the gravel, the barrier stripes and the cones, a deep orange glow fading to soft blue-violet in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
work hard hat on Yamila, missing motorcycle helmet, missing reflective vest, coverall on Yamila, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «CELULAR GUARDADO»  
**Notas:** Mano y torso (rostro apenas visible), rack focus a la moto en el clip. Manos: revisar dedos.

### SC08 · Módulo 8 · Errores frecuentes y cierre

#### SC08-60 · Toma 60 · Plano medio · 5 s

**Locución:** «Error: quedarte paralizado. Correcto: seguir la salida y el plan.»  
**Personajes:** Yamila (dos veces: mitad izquierda y mitad derecha)  
**Lugar:** P9 Cabina de descanso, noche  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Locaciones/P9.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, slightly from above, shallow depth of field. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Vertical split-screen composition with a thin clean dividing line, the same room framing and the same camera position in both halves, the same pose axis. Left half: Yamila lies still in bed under the blanket in the dark, thin grey smoke curling in under the door at the right. Right half: the same Yamila, already standing up beside the bed fully dressed in her navy Clear coverall and brown steel-toe boots, with no jacket of any kind, no helmet and no gloves, looking toward the door with a small glowing green arrow marking the floor toward it; on the wall hook in this half only her cobalt-blue hard hat hangs. No red cross or green tick in the image. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Yamila sleeps in a plain dark-grey t-shirt with no coverall on her; her navy coverall hangs on the wall hook, her cobalt-blue hard hat hangs on the second hook and her brown steel-toe boots stand lined up below, all in plain view as in the plate. Environment: the camp's sleeping cabin at night (attached plate P9), unchanged. Dim night light: cold blue light through the window blind, a small warm night-light glowing low by the door, deep soft shadows, the room still reads clearly. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
coverall on Yamila or Silvana, hard hat on the head, gloves on the hands, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, flames, mockery
```

**Texto sobre el video:** «INCORRECTO» · «CORRECTO»  
**Notas:** Pantalla dividida en una sola imagen, mismo encuadre en las dos mitades. La cruz roja y el tilde verde van en posproducción. Humo solo en la mitad izquierda.

#### SC08-61 · Toma 61 · Plano medio · 5 s

**Locución:** «Error: sin casco y con celular. Correcto: casco puesto y celular guardado.»  
**Personajes:** Yamila (dos veces: mitad izquierda y mitad derecha)  
**Lugar:** P12B Puesto de control de acceso, atardecer  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Locaciones/P12B.png`; `Locaciones/A1.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Use the attached prop sheet (black motorcycle, white open-face motorcycle helmet with clear visor, lime-green reflective vest with silver bands) for those objects, without any markings or lettering. Medium shot, 35mm lens, eye level, shallow depth of field. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Vertical split-screen composition with a thin clean dividing line, the same checkpoint framing and the same camera position in both halves. Left half: Yamila sits on the black motorcycle with no helmet and no vest, a smartphone in her hand, looking down at it. Right half: the same Yamila on the same motorcycle with the white open-face helmet strapped on, the lime-green vest on, the headlight lit and her phone not in her hand. No red cross or green tick in the image. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Yamila wears street clothes: a plain dark-grey padded jacket over a plain dark t-shirt, dark jeans and brown leather work boots, laced, identical in both halves; the white open-face motorcycle helmet and the lime-green reflective vest with silver bands from the attached prop sheet appear only in the right half; no coverall, no work hard hat. Environment: the access checkpoint at golden dusk (attached plate P12B), unchanged. Warm golden dusk light, the low sun just above the horizon raking from the left, long soft shadows, a warm gold glow on the gravel, the barrier stripes and the cones, a deep orange glow fading to soft blue-violet in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
work hard hat on Yamila, missing motorcycle helmet, missing reflective vest, coverall on Yamila, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, crash
```

**Texto sobre el video:** «INCORRECTO» · «CORRECTO»  
**Notas:** Pantalla dividida en una sola imagen. Cruz y tilde en posproducción. Moto, casco y chaleco: A1.

#### SC08-62 · Toma 62 · Primer plano · 5 s

**Locución:** «Cuando suena la alarma, no se improvisa: se ejecuta el plan.»  
**Personajes:** Yamila, Silvana (en el borde)  
**Lugar:** P8 Explanada de ripio del campamento, atardecer  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Personajes/Silvana.png`; `Locaciones/P8.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, slightly from the front, shallow depth of field. Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin. Silvana (slim and strong, dark hair pulled back in a low bun), only partly visible at the edge of the frame. Close-up of Yamila, now calm, her cobalt-blue hard hat on and her eyes steady, looking toward an unlit amber beacon on a pole softly out of focus at the left of the frame; Silvana gives her a pat on the shoulder from the right edge of the frame, only her hand, arm and part of her profile visible. Yamila wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; black clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow gloves with lime-green rubber pads on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest. Clear uniform worn identically by Yamila and Silvana: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; the women's coveralls in a practical relaxed women's cut. Wear, Yamila: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on her. Wear, Silvana: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the gravel esplanade of the camp at golden hour (attached plate P8), unchanged. Warm golden-hour light, the low sun raking from the left, long soft shadows across the gravel, warm gold on the white trailer wall. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** —  
**Notas:** La baliza apagada se agrega en el frame, desenfocada. Silvana en el borde. Dejar el tercio inferior para el texto.

#### SC08-63 · Toma 63 · Plano general · 4 s

**Locución:** «Conocé el plan hoy, para no improvisar mañana.»  
**Personajes:** Yamila (figura chica), Silvana (figura chica), Sergio (figura chica), Gabriela (figura chica), José (figura chica), Norma (figura chica)  
**Lugar:** P18 Yacimiento a ras de suelo, amanecer  
**Referencias a adjuntar (en orden):** `Personajes/Yamila.png`; `Personajes/Silvana.png`; `Personajes/Sergio.png`; `Personajes/Gabriela.png`; `Personajes/Jose.png`; `Personajes/Norma.png`; `Locaciones/P18.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Wide shot, 24mm lens, low angle at ground level, from the front, deep focus. Yamila (short and sturdy, round freckled face, black curls in a low bun), small in the frame. Silvana (slim and strong, dark hair pulled back in a low bun), small in the frame. Sergio (stocky, black hair swept back, thick eyebrows, stubble), small in the frame. Gabriela (slim, dark hair in a low bun with small braids), small in the frame. José (robust, short black hair, dense eyebrows, short dark beard), small in the frame. Norma (sturdy and broad-shouldered, dark low ponytail), small in the frame. Wide ground-level view of the oil field at sunrise: six small figures walk together in a loose line along the gravel track toward their work, the group not too close to the camera, Yamila (cobalt-blue hard hat), Silvana, Sergio, Gabriela, José and Norma, all in navy coveralls and hard hats; the pumpjack nods against the low sun behind them. No beacon. The lower middle of the frame stays open for the text. Keep the lower third of the frame calm and uncluttered, since the overlay text is added in post. Clear uniform worn identically by Yamila, Silvana, Sergio, Gabriela and José: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; the women's coveralls in a practical relaxed women's cut. Clear uniform, Norma's version: dark navy-blue long-sleeve work coverall in matte cotton-blend twill with a central front zipper, two large flap chest pockets and a waist seam, with silver-grey retro-reflective tape 5 cm wide: a wide band over each shoulder, a band on each forearm and a band around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; practical relaxed women's cut. Wear, Yamila: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on her. Wear, Silvana: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Wear, Sergio: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Wear, Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Wear, José: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Wear, Norma: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the oil field at ground level at sunrise (attached plate P18), unchanged. Cold clear sunrise light, the low sun just above the horizon, long soft shadows, a thin frost shimmer on the gravel, a pink-orange glow fading to pale blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, earmuffs on Norma, missing foam earplugs, close-up faces, flames
```

**Texto sobre el video:** «CONOCÉ EL PLAN»  
**Notas:** Seis figuras chicas en fila. Identidad por casco, silueta y uniforme: el de Yamila es azul cobalto. Dejar el centro de abajo libre para «CONOCÉ EL PLAN».

## 5. Checklist de verificación por frame

Corrido con código sobre los 63 prompts de este archivo (identidad, plano, elenco, uniforme, texto, referencias y archivos).

| Regla | Resultado |
|---|---|
| Un frame por toma, misma numeración del shot list | ✅ 63 frames (58 con plate y 5 infografías CG) |
| Anclas de personaje literales; máximo 3 personajes con ancla completa | ✅ máximo 3 (tomas 26, 31, 33 y 45) |
| Plano del prompt = plano del shot list | ✅ |
| Elenco del prompt = elenco del shot list | ✅ |
| Sin Aníbal, Tomás, Soledad ni Gustavo | ✅ |
| Casco y guantes: puestos en campo, a la vista en interior; nunca un casco de trabajo puesto en P5, P6, P13 o P9 | ✅ (excepción de guion: tomas 34 y 35, simulacro) |
| Uniforme literal con pecho izquierdo liso y bandera argentina; variante de Norma con cierre central | ✅ |
| «five clear fingers each» en todo frame con guantes puestos | ✅ |
| Plate adjunta y «unchanged» en cada frame con plate | ✅ |
| Todas las referencias existen en `03_AI/00_IMAGENES/` | ✅ |
| Cero texto: pantallas, carteles, pizarrones y tarjetas en blanco o con íconos | ✅ (frase «No readable text…» y negativo en los 63) |
| Fórmula de estilo literal (objeto/macro sin personajes: la variante fotográfica) y cierre «Frozen first frame… 16:9» | ✅ |
| Sensibles sin gore, sin sangre ni gesto de dolor | ✅ tomas 3, 5, 12, 28, 29 |
| Espacio libre para el texto sobre el video donde hay texto | ✅ |
| Sin marcas reales: ambulancia, camión, handy, tablet, celular y moto genéricos | ✅ |

Largo de los prompts: de 118 a 893 palabras.

## 6. Preguntas abiertas

| # | Tema | Decisión tomada | Quién confirma |
|---|---|---|---|
| 1 | Casco de Yamila en P9 | P9 tiene el casco **blanco** colgado del gancho y el casco de Yamila es **azul cobalto**. Los prompts de las tomas 2 a 6 y 60 piden el casco azul como único retoque de la plate. Si el modelo no lo cambia, se deja blanco o se genera una variante P9B con casco azul. | Roger That |
| 2 | Casco azul de Yamila y detalle de Silvana y Sergio | Las hojas de Yamila, Silvana y Sergio no muestran casco ni guantes. Se fijaron con la tabla del skill (casco azul cobalto para Yamila). Conviene aprobar el primer frame de cada una y usarlo como referencia extra del resto. | Roger That / HSE de Clear |
| 3 | Primer frame como referencia | Cuando salga el primer frame aprobado de cada personaje (tomas 1, 2, 7, 9, 31, 48, 62 y 63), se adjunta como cuarta referencia en las tomas siguientes para que casco, guantes y ropa no cambien. | Roger That |
| 4 | EPP por defecto | Si HSE prefiere otro color de guantes u orejeras para Yamila, Silvana, Sergio o José, se cambian las frases de EPP de esas tomas (la lista de tomas está en la sección 3). | HSE de Clear |
| 5 | Casco puesto en el simulacro | En las tomas 34 y 35 Yamila lleva el casco puesto adentro, como pide el guion. La regla del HSE es casco a la vista y no puesto en interiores. ¿Se mantiene por necesidad narrativa o se cambia? | HSE de Clear |
| 6 | Moto, casco de moto y chaleco (A1) | A1 existe, pero hay que revisar que no tenga marcas ni letras (ver decisión 6 del shot list). Se adjunta en 11 tomas: las 10 del shot list y la 53, donde el casco de moto y el chaleco aparecen sobre el mostrador. La moto viene del guion: ¿es el medio real del personal? | Nico / Clear |
| 7 | Infografías CG | Las 5 infografías (13, 23, 30, 49 y 52) salen sin plate y sin texto, sobre fondo oscuro. Los números, los rótulos y los íconos que se encienden de a uno se agregan en el clip o en posproducción. | Roger That |
| 8 | Elementos que no están en las plates | Detector de humo, baliza encendida, humo, diagrama de evacuación, pulsador, ambulancia, camión, camilla, señal descolorida y el casco de moto se piden dentro del prompt de cada toma. Si el modelo los resuelve mal, se hace una variante de plate. | Roger That |
| 9 | Tomas sensibles | Las 28 y 29 (cabestrillo y camilla vacía) y las 3, 5 y 12 (miedo y pánico) siguen pendientes de validación del contenido. | HSE / médico de Clear |
| 10 | Heredadas | Siguen abiertas las preguntas del guion y del shot list (duración, diagrama real, cómo mostrar la emergencia en alojamiento, el elenco, la moto, las plates nuevas). | Nico / Clear |
