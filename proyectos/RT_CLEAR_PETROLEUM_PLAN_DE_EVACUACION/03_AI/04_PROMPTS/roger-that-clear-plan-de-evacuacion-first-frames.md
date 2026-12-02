# Cuando suena la alarma · Prompts de first frames

**Roger That × Clear Petroleum · Salud Ocupacional · Plan de evacuación ante emergencias y accidente in itinere** · Tomas: 44 · Frames: 44 (más la hoja de atrezo A1) · Versión: 1.0 · `[logo:off]` · `[text:off]`  
**Basado en:** shot list `claude/roger-that-clear-plan-de-evacuacion-shot-list.md` (v1.1, 44 tomas, 178 s) y plates en `03_AI/00_IMAGENES/Locaciones/`. Hojas de personaje en `03_AI/00_IMAGENES/Personajes/`.  
**Elenco:** Tomás, Aníbal, Gabriela, Norma y José. **Sin Soledad** (sus hojas están en la carpeta, pero no se usan ni se adjuntan en ningún prompt).  
**Alcance:** un prompt de imagen por toma, en inglés, con negativo y referencias. Clips, voz y música son los pasos siguientes.

---

## 1. Orden de trabajo

1. **Faltantes resueltos:** la plate **P18** (toma 44) y la hoja de atrezo **A1** (moto, casco de moto y chaleco, tomas 30 a 40 y 42) ya están generadas y guardadas en `03_AI/00_IMAGENES/Locaciones/`. El prompt de A1 sigue al final de la sección 4 por si hay que regenerarla. Queda abierta la moto (ver sección 6).
2. **Aprobar la ambulancia en la toma 18** y adjuntarla como referencia en la 26, para que sea la misma.
3. **Generar los frames en el orden de la sección 4**, con las referencias en el orden indicado: primero las hojas de personaje, después la plate (y A1 en el módulo 6). La plate va siempre adjunta; si el modelo reinventa el lugar, regenerar con la plate como **primera** referencia.
4. **Frames de riesgo** (regenerar hasta acertar): manos y dedos 11, 20, 22, 29, 40 (5); pantalla dividida 41, 42 (2); conteo de tarjetas 15 (1); pantallas con pictogramas (7, 10, 36, 39) por si aparecen letras.
5. **Revisar con el checklist de la sección 5** y pasar a clips (paso 5) solo los frames aprobados, con pose estable.

## 2. Reglas de consistencia

- **Cast cerrado:** cinco personajes con hoja. Máximo 3 con ancla completa por toma; el resto son figuras chicas, de espaldas, desenfocadas o solo manos. Aníbal siempre afeitado.
- **La hoja manda.** Las hojas de esta carpeta son una sola imagen por personaje; las usé como fuente de verdad y coinciden con las anclas del skill. No hay hoja B de rostro: en los primeros planos se adjunta la misma hoja.
- **EPP por modo.** *Campo* (P21, P21B, P8, P12, P12B, P18, P22): casco puesto con orejeras levantadas, lentes, guantes y detector. *Oficina* (P5, P6, P13): casco y guantes a la vista y nunca puestos. *Camino* (tomas 30 a 40, 42): Tomás con ropa de camino, casco de moto abierto y chaleco (A1). Excepciones de guion: en las tomas 2 a 4 Tomás tiene el casco en la mano.
- **Uniforme `[logo:off]`:** pecho izquierdo liso, bandera argentina en la manga izquierda, cinta reflectiva completa y simétrica. Norma usa la variante de cierre central.
- **Texto `[text:off]`:** cero texto dentro del frame. Pantallas, tablets, carteles, pizarrones, carpetas y tarjetas van en blanco o con pictogramas sin letras; todas las palabras entran en posproducción.
- **Plates sin cambios:** lo que cambia entre tomas (humo, baliza encendida, pulsador, ambulancia, moto) se agrega en el prompt de la toma, no en la plate.
- **Sensibles** (tomas 3, 7, 16, 17 y 18): sin gore ni sangre ni gesto de dolor; camilla vacía; el casco de José a la vista en la 17.
- **Frames listos para animar:** pose estable, sin acción a mitad de un movimiento brusco; los movimientos de cámara (rack focus, dolly, travelling) los hace el clip.

## 3. Referencias a tener a mano

| Referencia | Archivo | Nota | Se adjunta en las tomas |
|---|---|---|---|
| Tomás | `03_AI/00_IMAGENES/Personajes/Tomas.png` | Hoja única (frente, 3/4, perfil y espalda); sirve también de referencia de rostro | 2 a 6, 9, 12, 19, 21, 22, 26, 28, 30, 32, 33, 35, 37 a 44 (24) |
| Aníbal | `03_AI/00_IMAGENES/Personajes/Anibal.png` | Hoja única (frente, 3/4, perfil y espalda); sirve también de referencia de rostro | 4 a 6, 9, 12, 16, 19 a 21, 24, 26, 27, 41, 43, 44 (15) |
| Gabriela | `03_AI/00_IMAGENES/Personajes/Gabriela.png` | Hoja única (frente, 3/4, perfil y espalda); sirve también de referencia de rostro | 6, 7, 10 a 12, 16, 19 a 21, 28, 29, 44 (12) |
| Norma | `03_AI/00_IMAGENES/Personajes/Norma.png` | Hoja única (frente, 3/4, perfil y espalda); sirve también de referencia de rostro | 19 a 21, 25, 26, 33, 44 (7) |
| José | `03_AI/00_IMAGENES/Personajes/Jose.png` | Hoja única (frente, 3/4, perfil y espalda); sirve también de referencia de rostro | 17, 18, 20, 21, 23, 24, 27, 28, 44 (9) |
| P5 Rincón de seguridad del container | `03_AI/00_IMAGENES/Locaciones/P5.png` | aprobada | 6, 7, 10 a 12, 20, 28, 29 (8) |
| P6 Pasillo de paneles del módulo de capacitación | `03_AI/00_IMAGENES/Locaciones/P6.png` | aprobada | 9, 19 (2) |
| P7 Campamento desde un punto elevado | `03_AI/00_IMAGENES/Locaciones/P7.png` | aprobada | 14 (1) |
| P8 Explanada de ripio, atardecer | `03_AI/00_IMAGENES/Locaciones/P8.png` | aprobada | 21, 24, 25, 43 (4) |
| P12 Control de acceso, mañana helada | `03_AI/00_IMAGENES/Locaciones/P12.png` | aprobada | 33, 36, 38 a 40, 42 (6) |
| P12B Control de acceso, atardecer (variante) | `03_AI/00_IMAGENES/Locaciones/P12B.png` | generada en esta sesión | 18, 26 (2) |
| P13 Consultorio | `03_AI/00_IMAGENES/Locaciones/P13.png` | aprobada | 16, 17 (2) |
| P18 Yacimiento a ras de suelo, amanecer | `03_AI/00_IMAGENES/Locaciones/P18.png` | generada en esta sesión | 44 (1) |
| P21 Estacionamiento del campamento, atardecer | `03_AI/00_IMAGENES/Locaciones/P21.png` | generada en esta sesión | 1 a 5, 13, 22, 23, 41 (9) |
| P21B Estacionamiento, amanecer (variante) | `03_AI/00_IMAGENES/Locaciones/P21B.png` | generada en esta sesión | 27 (1) |
| P22 Ruta de acceso, mañana helada | `03_AI/00_IMAGENES/Locaciones/P22.png` | generada en esta sesión | 30, 32, 35, 37 (4) |
| A1 · Atrezo de camino de Tomás | `03_AI/00_IMAGENES/Locaciones/A1.png` (generada en esta sesión) | Moto, casco de moto abierto y chaleco reflectivo | 30, 32, 33, 35 a 40, 42 (10) |
| Ambulancia aprobada (toma 18) | a guardar cuando se apruebe | Misma ambulancia genérica sin letras | 26 (1) |

Las hojas S1 (uniforme) y S2 (EPP) del shot list no existen como archivos: cada hoja de personaje ya muestra uniforme y EPP, por eso no se adjuntan.

## 4. Prompts por escena

### SC00 · Introducción · Cuando suena la alarma

#### SC00-01 · Toma 1 · Plano general · 3 s

**Locución:** «De pronto, suena la alarma.»  
**Personajes:** — (sin personajes)  
**Lugar:** P21 Estacionamiento del campamento, atardecer  
**Referencias a adjuntar (en orden):** `Locaciones/P21.png`  

**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Wide shot, 24mm lens, eye level, deep focus. Wide eye-level view of the parking area with the white pickup truck in the middle-left: thin grey smoke rises from its open hood, with no flames visible; the tall pole at the right holds the amber rotating beacon, now switched on and glowing amber, tinting the gravel; in the far background, tiny, a few anonymous workers in navy coveralls and white hard hats, tiny, softly out of focus, faces not legible walk quickly toward the camera along the gravel. The foreground and the lower middle of the frame stay clean and empty. The anonymous workers in the scene wear plain navy coveralls and white hard hats, tiny, faces not legible. Environment: the parking area of the oil-field camp (attached plate P21), unchanged. Warm golden dusk light, the low sun just above the horizon raking from the left, long soft shadows across the gravel, a warm gold rim on the pickup and the pole, a deep orange glow fading to soft blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, flames, fire, explosion, a named character close-up, readable license plate on the pickup
```

**Texto sobre el video:** —  
**Notas:** Humo, baliza encendida y operarios en el frame; la plate va limpia. Los operarios al fondo son figuras diminutas sin rostro legible. Dejar el centro de abajo libre.

#### SC00-02 · Toma 2 · Plano medio · 4 s

**Locución:** «Tomás tiene veinte años y una semana en el yacimiento.»  
**Personajes:** Tomás  
**Lugar:** P21 Estacionamiento del campamento, atardecer  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Locaciones/P21.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 50mm lens, slightly low eye level, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás stands still on the gravel left of center, seen in three-quarter view from the side, his gaze fixed on the pickup truck whose hood gives off thin grey smoke in the middle-right background, the amber beacon on its pole switched on and glowing; behind him, a few anonymous workers in navy coveralls and white hard hats, tiny, softly out of focus, faces not legible pass at a brisk walk, motion-calm and out of focus; nobody shouts at him or touches him. His shoulders are slightly stiff, his arms hang at his sides. Tomás wears: the coverall closed to the collar; clear wraparound safety glasses on the nose bridge; yellow gloves with lime-green rubber pads on both hands, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced; his cobalt-blue vented hard hat with the yellow earmuffs clipped on it is held in his right hand at his side in plain view, his head bare because he has not put it on yet. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear, Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the parking area of the oil-field camp (attached plate P21), unchanged. Warm golden dusk light, the low sun just above the horizon raking from the left, long soft shadows across the gravel, a warm gold rim on the pickup and the pole, a deep orange glow fading to soft blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, anyone shouting at or pushing Tomás, helmet worn on Tomás's head, flames
```

**Texto sobre el video:** —  
**Notas:** Parálisis sin dramatismo: nadie lo empuja ni le grita. Tomás con el casco en la mano (aún no se lo puso). `[A CONFIRMAR]` con HSE: personaje sin casco puesto en el exterior por necesidad narrativa (toma 4 se lo calza).

#### SC00-03 · Toma 3 · Primer plano · 3 s

**Locución:** «Y no sabe qué hacer.»  
**Personajes:** Tomás  
**Lugar:** P21 Estacionamiento del campamento, atardecer  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Locaciones/P21.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Close-up of Tomás's face, eyes wide open, breathing short and shallow, mouth slightly parted but closed in a silent tense line, his gaze fixed on the smoke off-frame to the right; the amber beacon glows softly out of focus behind him over his shoulder with a faint grey haze of smoke. Stillness, no shouting, no distorted expression. Tomás wears clear wraparound safety glasses on the nose bridge, the collar of the navy coverall closed up to the neck and the orange gas detector visible at the bottom edge of the frame; his head is bare, his cobalt-blue hard hat is held in his hand below the frame. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear, Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the parking area of the oil-field camp (attached plate P21), unchanged. Warm golden dusk light, the low sun just above the horizon raking from the left, long soft shadows across the gravel, a warm gold rim on the pickup and the pole, a deep orange glow fading to soft blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, screaming, distorted or exaggerated expression, tears, blood
```

**Texto sobre el video:** —  
**Notas:** **Sensible (pánico):** quietud y ojos abiertos, sin gritos ni rostro desfigurado. La hoja de Tomás sirve de referencia de rostro. El rack focus de la toma se hace en el clip (acá: cara nítida, baliza desenfocada).

#### SC00-04 · Toma 4 · Plano medio · 4 s

**Locución:** «Por suerte, Aníbal sí conoce el plan.»  
**Personajes:** Aníbal, Tomás  
**Lugar:** P21 Estacionamiento del campamento, atardecer  
**Referencias a adjuntar (en orden):** `Personajes/Anibal.png`; `Personajes/Tomas.png`; `Locaciones/P21.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, shallow depth of field. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Aníbal has just entered the frame from the right side: he stands beside Tomás with his right hand resting reassuringly on Tomás's shoulder and his left arm extended, pointing with an open hand toward the cleared stretch of gravel at the right of the frame; Aníbal looks calmly at Tomás, Tomás looks back at him, helmet still in his right hand. Behind them, out of focus, the pickup truck gives off thin grey smoke and the amber beacon glows. Aníbal wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Tomás wears: the coverall closed to the collar; clear wraparound safety glasses on the nose bridge; yellow gloves with lime-green rubber pads on both hands, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced; his cobalt-blue vented hard hat with the yellow earmuffs clipped on it is held in his right hand at his side in plain view, his head bare because he has not put it on yet. Clear uniform worn identically by Aníbal and Tomás: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear, Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Wear, Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the parking area of the oil-field camp (attached plate P21), unchanged. Warm golden dusk light, the low sun just above the horizon raking from the left, long soft shadows across the gravel, a warm gold rim on the pickup and the pole, a deep orange glow fading to soft blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal, flames
```

**Texto sobre el video:** —  
**Notas:** Pose estable (mano en el hombro y brazo señalando): el clip anima el casco que se calza. Aníbal siempre afeitado.

#### SC00-05 · Toma 5 · Plano general · 4 s

**Locución:** «Esta vez alcanzó. Pero la suerte no es un plan.»  
**Personajes:** Tomás (figura chica), Aníbal (figura chica)  
**Lugar:** P21 Estacionamiento del campamento, atardecer  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png` (figura chica); `Personajes/Anibal.png` (figura chica); `Locaciones/P21.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Wide shot, 24mm lens, eye level, deep focus. Wide eye-level view of the parking area: an orderly single file of tiny workers in navy coveralls and hard hats walks away from the pickup toward the cleared stretch of gravel at the right of the frame, seen from behind and from the side, faces not legible; in the middle of the file Tomás, a lean lanky young man in a cobalt-blue hard hat, at the end of the file Aníbal, a heavy-set round-bellied man in a white hard hat. Behind them thin grey smoke rises from the small pickup truck and the amber beacon glows on its pole; the file leads away from the smoke. The small figures wear dark navy coveralls with silver reflective tape and hard hats, identity by hard-hat color, silhouette and uniform, faces not legible. Environment: the parking area of the oil-field camp (attached plate P21), unchanged. Warm golden dusk light, the low sun just above the horizon raking from the left, long soft shadows across the gravel, a warm gold rim on the pickup and the pole, a deep orange glow fading to soft blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal, flames, close-up faces
```

**Texto sobre el video:** —  
**Notas:** Figuras chicas: la identidad se da por color de casco y silueta. Dejar libre el sector despejado de la derecha. Todos con casco puesto en el exterior.

### SC01 · MÓDULO 1 · Un plan para no improvisar

#### SC01-06 · Toma 6 · Plano medio · 4 s

**Locución:** «Un plan de contingencias controla la emergencia y minimiza sus consecuencias.»  
**Personajes:** Gabriela, Tomás, Aníbal  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Personajes/Tomas.png`; `Personajes/Anibal.png`; `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair in a low bun with small braids and loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Gabriela stands at the wheeled whiteboard on the left, pointing with a marker at a blank sheet of paper taped to the board, as if it were a floor plan with only a few plain rectangles and lines drawn on it, no writing; Tomás and Aníbal stand to the right, side by side, watching her attentively, their helmets on the desk in front of them. The whiteboard and the walls do not move. Gabriela, Tomás and Aníbal are indoors: the coverall closed to the collar, clear wraparound safety glasses on the nose bridge, an orange personal multi-gas detector clipped on the chest; Gabriela's white vented hard hat hangs on the wall hook beside her in plain view, her gloves in her left hand; Tomás's cobalt-blue vented hard hat rests on the steel desk in plain view with his gloves beside it; Aníbal's white vented hard hat rests on the steel desk in plain view with his gloves beside it; nobody wears a helmet on the head indoors. Five clear fingers on each visible hand. Clear uniform worn identically by Gabriela, Tomás and Aníbal: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear, Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Wear, Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Wear, Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the safety corner inside the camp container (attached plate P5), unchanged. Soft daylight from the sliding window mixed with the cool light of the ceiling fluorescent tube, calm and even. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal
```

**Texto sobre el video:** «PLAN DE CONTINGENCIAS»  
**Notas:** El plano del pizarrón sin letras (solo rectángulos y líneas). Texto «PLAN DE CONTINGENCIAS» en posproducción; dejar aire arriba del pizarrón.

#### SC01-07 · Toma 7 · Primer plano · 3 s

**Locución:** «Ante una emergencia, la gente reacciona con pánico.»  
**Personajes:** Gabriela  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair in a low bun with small braids and loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Close-up of Gabriela holding a tablet in the lower foreground, slightly soft; on its screen faceless grey silhouettes run in disorder in different directions inside a corridor, no text; her serious, concerned face is sharp behind it, her eyes on the screen. The window light falls softly on her face. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); her white vented hard hat hangs on the wall hook beside her out of frame and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs are in her left hand out of frame; she does not wear the helmet on her head indoors. Five clear fingers on each visible hand. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear, Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the safety corner inside the camp container (attached plate P5), unchanged. Soft daylight from the sliding window mixed with the cool light of the ceiling fluorescent tube, calm and even. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, readable text on the tablet screen, distorted faces on the silhouettes
```

**Texto sobre el video:** —  
**Notas:** **Sensible (pánico):** sugerido con siluetas grises sin rostro en la pantalla. La tablet muestra solo siluetas, nada de letras. Regenerar si aparecen caracteres en la pantalla.

#### SC01-08 · Toma 8 · Infografía CG · 6 s

**Locución:** «En un incendio, el 94% no usa las salidas de emergencia. El 87% ni lo intenta.»  
**Personajes:** — (sin personajes)  
**Lugar:** Sin plate (infografía CG)  
**Referencias a adjuntar (en orden):** ninguna (infografía sin plate)  

**Prompt:**

```
Clean, sober 3D infographic composition, no location plate needed. Clean 3D infographic on a dark navy background: on the left a green emergency-exit door with a simple running-figure pictogram above it and a few faceless grey silhouettes standing far from it; on the right two horizontal progress bars, one below the other: the first bar filled to about 94 percent and the second to about 87 percent, glowing softly, with no numbers or labels. No smoke or fire. Soft cinematic light on the icons, subtle glow, shallow depth of field. No readable text, letters or numbers anywhere in the frame. Clean, sober 3D infographic look: soft matte rounded icons on a dark background, gentle Pixar-quality polish on the lighting only, shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, people with faces, realistic photo, people with faces, realistic photo, flames, smoke
```

**Texto sobre el video:** «94%» / «87%»  
**Notas:** Infografía sin plate. Las barras van sin cifras: «94%» y «87%» se agregan en posproducción. Regenerar si aparece texto.

#### SC01-09 · Toma 9 · Plano medio · 4 s

**Locución:** «Por eso existe el plan: para que no tengas que improvisar.»  
**Personajes:** Aníbal, Tomás  
**Lugar:** P6 Pasillo de paneles del módulo de capacitación  
**Referencias a adjuntar (en orden):** `Personajes/Anibal.png`; `Personajes/Tomas.png`; `Locaciones/P6.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, shallow depth of field. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Aníbal and Tomás walk side by side along the corridor, seen in profile and slightly from the front; Aníbal touches with one finger an emergency door with a plain green running-figure icon and no text, and Tomás looks at it and nods. The panels on the walls stay blank and the doorway at the end of the corridor is lit. Aníbal and Tomás are indoors: the coverall closed to the collar, clear wraparound safety glasses on the nose bridge, an orange personal multi-gas detector clipped on the chest; Aníbal's white vented hard hat is under his left arm in plain view, his gloves in his right hand; Tomás's cobalt-blue vented hard hat is under his left arm in plain view, his gloves in his right hand; nobody wears a helmet on the head indoors. Five clear fingers on each visible hand. Clear uniform worn identically by Aníbal and Tomás: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear, Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Wear, Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the training module corridor with blank panels (attached plate P6), unchanged. Calm, even interior light from the ceiling panels and the doorway at the end of the corridor. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal
```

**Texto sobre el video:** —  
**Notas:** Si P6 no tiene puerta, agregarla en el frame (ícono verde sin texto). Casco bajo el brazo, no en la cabeza.

#### SC01-10 · Toma 10 · Primer plano · 4 s

**Locución:** «Cuidar a las personas, proteger los bienes y cumplir la ley.»  
**Personajes:** Gabriela  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair in a low bun with small braids and loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Close-up of Gabriela holding a tablet toward the camera with both hands at chest level; its screen shows four simple sober pictograms in a row (a person, a piece of equipment, a building, a balance scale), the first two lit and the other two dim, no text; her calm, responsible face is sharp behind it. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); her white vented hard hat hangs on the wall hook beside her out of frame and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs are in her left hand out of frame; she does not wear the helmet on her head indoors. Five clear fingers on each visible hand. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear, Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the safety corner inside the camp container (attached plate P5), unchanged. Soft daylight from the sliding window mixed with the cool light of the ceiling fluorescent tube, calm and even. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, readable text on the tablet screen
```

**Texto sobre el video:** «PERSONAS» / «BIENES» / «LEY»  
**Notas:** Los cuatro pictogramas sin letras. Riesgo medio: pictogramas a veces salen con texto; regenerar. «PERSONAS / BIENES / LEY» entran en posproducción.

#### SC01-11 · Toma 11 · Primer plano · 5 s

**Locución:** «La Ley 19.587 exige personal designado; la ISO 45001, procesos y responsables definidos.»  
**Personajes:** Gabriela (solo manos)  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png` (solo manos); `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field. Close-up of Gabriela's hands opening a plain generic folder on the steel desk and running one finger along two colored tabs, no readable text on the tabs or the pages; in the sharp second plane, a plain white vented hard hat rests on the desk beside her yellow-gold leather impact gloves. Both hands are bare, five clear fingers each. Gabriela's hands only, no face: slender olive-tan hands with short clean nails, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band. Hands only, no face. Environment: the safety corner inside the camp container (attached plate P5), unchanged. Soft daylight from the sliding window mixed with the cool light of the ceiling fluorescent tube, calm and even. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, faces in a hands-only insert, readable text on the folder
```

**Texto sobre el video:** «LEY 19.587 · DEC. 351/79» / «ISO 45001:2018»  
**Notas:** Solo manos, sin cara. Riesgo de dedos y de texto en la carpeta. «LEY 19.587 · DEC. 351/79» e «ISO 45001:2018» en posproducción.

### SC02 · MÓDULO 2 · Qué puede pasar y qué tan grave es

#### SC02-12 · Toma 12 · Plano medio · 4 s

**Locución:** «Contingencia: algo posible, no deseado, con potencial de daño.»  
**Personajes:** Gabriela, Aníbal, Tomás  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Personajes/Anibal.png`; `Personajes/Tomas.png`; `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair in a low bun with small braids and loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Gabriela, at the whiteboard on the left, has drawn with a marker three circles joined by thin arrows around a simple drawing of a pickup truck; each circle holds a plain pictogram (a person, a tree, a building), with no writing; she holds the marker lowered and looks at the others; Aníbal and Tomás stand to the right watching the drawing. The whiteboard does not move. Gabriela, Aníbal and Tomás are indoors: the coverall closed to the collar, clear wraparound safety glasses on the nose bridge, an orange personal multi-gas detector clipped on the chest; Gabriela's white vented hard hat hangs on the wall hook beside her in plain view, her gloves in her left hand; Aníbal's white vented hard hat rests on the steel desk in plain view with his gloves beside it; Tomás's cobalt-blue vented hard hat rests on the steel desk in plain view with his gloves beside it; nobody wears a helmet on the head indoors. Five clear fingers on each visible hand. Clear uniform worn identically by Gabriela, Aníbal and Tomás: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear, Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Wear, Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Wear, Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the safety corner inside the camp container (attached plate P5), unchanged. Soft daylight from the sliding window mixed with the cool light of the ceiling fluorescent tube, calm and even. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal
```

**Texto sobre el video:** «CONTINGENCIA»  
**Notas:** Dibujos del pizarrón sin letras. «CONTINGENCIA» en posproducción.

#### SC02-13 · Toma 13 · Primer plano · 3 s

**Locución:** «Emergencia: cuando ya ocurrió y causa daño.»  
**Personajes:** — (sin personajes)  
**Lugar:** P21 Estacionamiento del campamento, atardecer  
**Referencias a adjuntar (en orden):** `Locaciones/P21.png`  

**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Close-up, 85mm lens, eye level, shallow depth of field. Close-up of the amber rotating beacon on its galvanized pole, switched on and glowing in the sharp foreground; behind it, out of focus, the white pickup truck gives off thin grey smoke in the warm dusk light, an echo of the opening shot. Environment: the parking area of the oil-field camp (attached plate P21), unchanged. Warm golden dusk light, the low sun just above the horizon raking from the left, long soft shadows across the gravel, a warm gold rim on the pickup and the pole, a deep orange glow fading to soft blue in the sky. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, people, faces, hands, flames
```

**Texto sobre el video:** «EMERGENCIA»  
**Notas:** Sin personajes. Eco de la toma 1. Humo fino, sin llamas.

#### SC02-14 · Toma 14 · Plano general · 5 s

**Locución:** «Evacuar: mover personas de la zona de más amenaza a otra más segura.»  
**Personajes:** — (sin personajes)  
**Lugar:** P7 Campamento desde un punto elevado  
**Referencias a adjuntar (en orden):** `Locaciones/P7.png`  

**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Wide shot, 24mm lens, eye level, deep focus. High, wide view over the camp from a vantage point, the gravel track running down the middle between the white modules; a soft translucent red tint covers the threat zone at one edge of the frame and a soft translucent green tint covers the open safe area at the other edge, joined by a thin glowing route line along the track; a small group of tiny workers in navy coveralls and hard hats walks along the line from the red zone toward the green zone, faces not legible. The anonymous workers in the scene wear plain navy coveralls and white hard hats, tiny, faces not legible. Environment: the camp seen from a high vantage point (attached plate P7), unchanged. First-hour-of-the-morning light, the low sun raking across the camp, long soft shadows, a thin frost shimmer on the gravel track. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, readable text, flames, close-up faces
```

**Texto sobre el video:** «EVACUACIÓN»  
**Notas:** Tintes rojo y verde y línea de recorrido: CG sobre el frame, sin letras. Si queda raro con P7, generar una vista alta de P8 (decisión 6 del shot list).

#### SC02-15 · Toma 15 · Infografía CG · 5 s

**Locución:** «Hay once contingencias posibles. Del incendio al sabotaje.»  
**Personajes:** — (sin personajes)  
**Lugar:** Sin plate (infografía CG)  
**Referencias a adjuntar (en orden):** ninguna (infografía sin plate)  

**Prompt:**

```
Clean, sober 3D infographic composition, no location plate needed. Clean 3D infographic on a dark navy background: eleven rounded cards in two rows (six on top, five below), each with one sober icon and no text: a flame, an explosion burst, a drop of liquid on the ground, a gas cloud, a vehicle, a medical cross, a drilling rig, a radiation trefoil with a detonator, a gust of wind with snow, a group of people, a broken padlock; the first cards lit and the rest dim. No realistic fire, no injured people. Soft cinematic light on the icons, subtle glow, shallow depth of field. No readable text, letters or numbers anywhere in the frame. Clean, sober 3D infographic look: soft matte rounded icons on a dark background, gentle Pixar-quality polish on the lighting only, shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, people with faces, realistic photo, people with faces, realistic fire, realistic injuries
```

**Texto sobre el video:** «11 CONTINGENCIAS»  
**Notas:** Infografía sin plate. Riesgo: contar 11 tarjetas; regenerar hasta acertar. Sin números ni letras. «11 CONTINGENCIAS» en posproducción.

#### SC02-16 · Toma 16 · Plano medio · 4 s

**Locución:** «Se mide su magnitud. Baja: sin asistencia médica, seguís trabajando.»  
**Personajes:** Gabriela, Aníbal  
**Lugar:** P13 Consultorio  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Personajes/Anibal.png`; `Locaciones/P13.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair in a low bun with small braids and loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Aníbal sits on the exam bed in the clinic, calm and smiling a little, holding up his left thumb; Gabriela stands beside him in profile placing a small plain adhesive dressing on the back of his right hand, no blood, no wound visible; his helmet rests beside him on the bed. Gabriela and Aníbal are indoors: the coverall closed to the collar, clear wraparound safety glasses on the nose bridge, an orange personal multi-gas detector clipped on the chest; Gabriela's white vented hard hat hangs on the wall hook beside her in plain view, her gloves in her left hand; Aníbal's white vented hard hat rests on the exam bed beside him in plain view with his gloves beside it; nobody wears a helmet on the head indoors. Five clear fingers on each visible hand. Clear uniform worn identically by Gabriela and Aníbal: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear, Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Wear, Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the camp clinic (attached plate P13), unchanged. Soft, clean interior light from the window and the ceiling fluorescent tube, calm and even. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, blood, gore, wounds, pain grimace, any moustache, beard or stubble on Aníbal
```

**Texto sobre el video:** «MAGNITUD · BAJA»  
**Notas:** **Sensible:** solo un apósito en el dorso de la mano, sin sangre ni herida visible. «MAGNITUD · BAJA» en posproducción.

#### SC02-17 · Toma 17 · Primer plano · 4 s

**Locución:** «Media: necesita asistencia médica y no puede retomar sus tareas.»  
**Personajes:** José  
**Lugar:** P13 Consultorio  
**Referencias a adjuntar (en orden):** `Personajes/Jose.png`; `Locaciones/P13.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field. José, about 40, stocky and robust with a thick neck; olive-tan skin, short straight black hair, dense dark eyebrows, dark brown eyes, a faint five-o'clock stubble, a stern closed mouth; a weathered, unglamorous face. Close-up of José sitting on the exam bed in the clinic, his left forearm held across his chest in a plain beige sling that anonymous hands in pale blue latex gloves are adjusting at the edge of the frame; José looks, calm and serious, toward his white hard hat on the desk beside him; no blood, no gesture of pain. José is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, brown leather steel-toe safety boots, laced (when the feet are in frame); his white vented hard hat rests on the steel desk in plain view with the yellow earmuffs clipped on it and his yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs lie folded beside it; he does not wear the helmet on his head indoors. Five clear fingers on each visible hand. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear, José: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the camp clinic (attached plate P13), unchanged. Soft, clean interior light from the window and the ceiling fluorescent tube, calm and even. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, blood, gore, wounds, pain grimace, faces of the anonymous hands' owner
```

**Texto sobre el video:** «MEDIA»  
**Notas:** **Sensible:** cabestrillo, sin gore ni gesto de dolor; el casco de José queda a la vista sobre el escritorio. Las manos con guantes de látex son anónimas. «MEDIA» en posproducción.

#### SC02-18 · Toma 18 · Plano medio · 4 s

**Locución:** «Alta: interviene la emergencia médica; no puede valerse solo.»  
**Personajes:** José  
**Lugar:** P12B Control de acceso, atardecer (variante)  
**Referencias a adjuntar (en orden):** `Personajes/Jose.png`; `Locaciones/P12B.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, shallow depth of field. José, about 40, stocky and robust with a thick neck; olive-tan skin, short straight black hair, dense dark eyebrows, dark brown eyes, a faint five-o'clock stubble, a stern closed mouth; a weathered, unglamorous face. At the access checkpoint at dusk, a generic white box ambulance with plain red side bands, no lettering and no emblems, stands with its lights on and its rear door open; anonymous hands in pale blue latex gloves push an empty stretcher out of the frame to the right, nobody on it; at the left edge, out of focus, José stands with his white hard hat in his hand, watching. José wears: the coverall closed to the collar; clear wraparound safety glasses on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands, five clear fingers each; brown leather steel-toe safety boots, laced; his white vented hard hat with the yellow earmuffs clipped on it is held in one hand at his side in plain view. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear, José: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the personnel and vehicle access checkpoint, dusk (attached plate P12B), unchanged. Warm golden dusk light, the low sun just above the horizon raking from the left, long soft shadows, a warm gold glow on the gravel, the barrier stripes and the cones, a deep orange glow fading to soft blue-violet in the sky, no frost. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, a person lying on the stretcher, blood, gore, lettering or logos on the ambulance
```

**Texto sobre el video:** «ALTA»  
**Notas:** **Sensible:** camilla vacía, sin accidentado. La ambulancia es genérica y se aprueba primero para repetirla en la toma 26. «ALTA» en posproducción.

### SC03 · MÓDULO 3 · El antes

#### SC03-19 · Toma 19 · Plano medio · 4 s

**Locución:** «El antes es el escudo: identificá qué puede fallar.»  
**Personajes:** Gabriela, Tomás, Aníbal, Norma (al fondo, desenfocado)  
**Lugar:** P6 Pasillo de paneles del módulo de capacitación  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Personajes/Tomas.png`; `Personajes/Anibal.png`; `Personajes/Norma.png` (al fondo, desenfocado); `Locaciones/P6.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair in a low bun with small braids and loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Secondary figure, only as described in the action, with the identity of the attached sheet and in the same coverall: Norma, a sturdy broad-shouldered woman with a low ponytail, white hard hat in her hand, far in the background and out of focus. In a calm corridor of the training module, Gabriela, Tomás and Aníbal stand in front of a blank wall panel on which a simple colorless top-down schematic of a camp (plain rectangles and lines, no writing) is projected; Tomás points with one finger at the parking-lot rectangle while the other two look at it; Norma stands far behind them, out of focus, watching. Everything is calm. Gabriela, Tomás and Aníbal are indoors: the coverall closed to the collar, clear wraparound safety glasses on the nose bridge, an orange personal multi-gas detector clipped on the chest; Gabriela's white vented hard hat hangs on the wall hook beside her in plain view, her gloves in her left hand; Tomás's cobalt-blue vented hard hat is under his left arm in plain view, his gloves in his right hand; Aníbal's white vented hard hat is under his left arm in plain view, his gloves in his right hand; nobody wears a helmet on the head indoors. Five clear fingers on each visible hand. Clear uniform worn identically by Gabriela, Tomás and Aníbal: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's Clear uniform is the central-zipper variant: dark navy-blue long-sleeve work coverall in matte cotton-blend twill with a central front zipper, two large flap chest pockets and a waist seam, with silver-grey retro-reflective tape 5 cm wide: a wide band over each shoulder, a band on each forearm and one around each lower leg, all fully visible and symmetrical; no lettering or markings on the chest, a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; practical relaxed women's cut. Wear, Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Wear, Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Wear, Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Wear, Norma: light realistic work wear on the cuffs and knees, the tape slightly dusty. Environment: the training module corridor with blank panels (attached plate P6), unchanged. Calm, even interior light from the ceiling panels and the doorway at the end of the corridor. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal
```

**Texto sobre el video:** chip «1 · ANTES» + «PREPARACIÓN»  
**Notas:** Máximo 3 con ancla completa: Norma queda al fondo y desenfocada (decisión 2 del shot list). Recurso narrativo: simulacro posterior al susto. Chip «1 · ANTES» en posproducción.

#### SC03-20 · Toma 20 · Plano detalle · 4 s

**Locución:** «Hay roles claros: quién lidera, quién llama y quién comunica.»  
**Personajes:** Gabriela (solo manos), Aníbal (solo manos), Norma (solo manos), José (solo manos)  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png` (solo manos); `Personajes/Anibal.png` (solo manos); `Personajes/Norma.png` (solo manos); `Personajes/Jose.png` (solo manos); `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Extreme close-up macro, 100mm lens, very shallow depth of field. Macro view over the steel desk: three pairs of bare hands receive plain colored role cards (red, blue, green), each card blank with no text or symbols, handed over one by one by a fourth pair of hands; the hands in front are sharp, the pair of hands at the far edge of the frame is out of focus. Five clear fingers on each hand. Gabriela's hands only, no face: slender olive-tan hands with short clean nails, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band. Hands only, no face. Aníbal's hands only, no face: broad, thick, weathered brown hands with a few sun spots, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band. Hands only, no face. Norma's hands only, no face: strong, broad brown hands with short clean nails, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band. Hands only, no face. José's hands only, no face: sturdy olive-tan hands with dark hair on the knuckles, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band. Hands only, no face. Environment: the safety corner inside the camp container (attached plate P5), unchanged. Soft daylight from the sliding window mixed with the cool light of the ceiling fluorescent tube, calm and even. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal, faces in a hands-only insert, readable text on the cards
```

**Texto sobre el video:** «LIDERA» / «LLAMA» / «COMUNICA» + chip «1 · ANTES»  
**Notas:** Cuatro pares de manos (Gabriela, Aníbal, Norma y José desenfocado). Riesgo alto de dedos: regenerar hasta acertar. Tarjetas sin texto. «LIDERA / LLAMA / COMUNICA» en posproducción.

#### SC03-21 · Toma 21 · Plano general · 4 s

**Locución:** «Y simulacros: practicar de verdad cada escenario posible.»  
**Personajes:** Aníbal (figura chica), Tomás (figura chica), Norma (figura chica), José (figura chica), Gabriela (figura chica)  
**Lugar:** P8 Explanada de ripio, atardecer  
**Referencias a adjuntar (en orden):** `Personajes/Anibal.png` (figura chica); `Personajes/Tomas.png` (figura chica); `Personajes/Norma.png` (figura chica); `Personajes/Jose.png` (figura chica); `Personajes/Gabriela.png` (figura chica); `Locaciones/P8.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Wide shot, 24mm lens, eye level, deep focus. Wide eye-level view of the gravel esplanade at golden hour: a tall pole in the right foreground holds an amber rotating beacon, switched on; a group of five tiny figures in navy coveralls and hard hats walks in single file toward the open safe area at the left, seen from behind and from the side, faces not legible: Aníbal, a heavy-set round-bellied man in a white hard hat at the front, Tomás, a lean lanky young man in a cobalt-blue hard hat, Norma, a sturdy broad-shouldered woman in a white hard hat with a low ponytail, José, a stocky robust man in a white hard hat, and at the end Gabriela, a slim woman in a white hard hat with a low bun under it carrying a plain tablet with a blank screen. The small figures wear dark navy coveralls with silver reflective tape and hard hats, identity by hard-hat color, silhouette and uniform, faces not legible. Environment: the gravel esplanade of the camp (attached plate P8), unchanged. Warm golden-hour light, the low sun raking from the left, long soft shadows across the gravel, a deep orange glow fading to soft blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal
```

**Texto sobre el video:** «SIMULACRO» + chip «1 · ANTES»  
**Notas:** Simulacro. Grupo de cinco como figuras chicas; la identidad se da por casco, silueta y uniforme. La baliza se agrega en el frame (P8 no la tiene). La camioneta del guion no aparece (P8 no la tiene). «SIMULACRO» + chip en posproducción.

### SC04 · MÓDULO 4 · El durante

#### SC04-22 · Toma 22 · Plano detalle · 4 s

**Locución:** «Durante, lo primero: activá la alarma apenas detectes algo anormal.»  
**Personajes:** Tomás (solo manos)  
**Lugar:** P21 Estacionamiento del campamento, atardecer  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png` (solo manos); `Locaciones/P21.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Extreme close-up macro, 100mm lens, very shallow depth of field. Macro view of Tomás's gloved hand pressing a plain red round alarm push-button, generic and with no markings, mounted on a small blank grey plate on the bare steel post of the parking area; in the soft out-of-focus background the amber beacon on its pole begins to glow and the white pickup truck stands without smoke. Tomás's hands only, no face: lean brown hands with long fingers, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band. Hands only, no face. Tomás's hand wears a yellow work glove with lime-green rubber pads, five clear fingers. Environment: the parking area of the oil-field camp (attached plate P21), unchanged. Warm golden dusk light, the low sun just above the horizon raking from the left, long soft shadows across the gravel, a warm gold rim on the pickup and the pole, a deep orange glow fading to soft blue in the sky. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, faces in a hands-only insert, readable text on the button or the plate
```

**Texto sobre el video:** chip «2 · DURANTE»  
**Notas:** Solo mano. El pulsador rojo genérico, sin letras, se monta en el poste de P21. Chip «2 · DURANTE» en posproducción.

#### SC04-23 · Toma 23 · Primer plano · 4 s

**Locución:** «Se evalúa la gravedad: protocolo leve, moderado o severo.»  
**Personajes:** José  
**Lugar:** P21 Estacionamiento del campamento, atardecer  
**Referencias a adjuntar (en orden):** `Personajes/Jose.png`; `Locaciones/P21.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field. José, about 40, stocky and robust with a thick neck; olive-tan skin, short straight black hair, dense dark eyebrows, dark brown eyes, a faint five-o'clock stubble, a stern closed mouth; a weathered, unglamorous face. Close-up of José looking with a severe, focused expression toward a thin cloud of drill smoke off-frame to the right, a plain generic handheld two-way radio in his raised right hand held slightly in front of his face, soft; behind him the parking area in warm dusk light and a thin haze of smoke. José wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; brown leather steel-toe safety boots, laced. One hand holds a plain generic handheld two-way radio. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear, José: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the parking area of the oil-field camp (attached plate P21), unchanged. Warm golden dusk light, the low sun just above the horizon raking from the left, long soft shadows across the gravel, a warm gold rim on the pickup and the pole, a deep orange glow fading to soft blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «GRAVEDAD» + chip «2 · DURANTE»  
**Notas:** El handy es genérico y sin letras. «GRAVEDAD» + chip en posproducción.

#### SC04-24 · Toma 24 · Plano medio · 4 s

**Locución:** «Se contiene: evacuar, usar extintores, cortar el gas.»  
**Personajes:** Aníbal, José  
**Lugar:** P8 Explanada de ripio, atardecer  
**Referencias a adjuntar (en orden):** `Personajes/Anibal.png`; `Personajes/Jose.png`; `Locaciones/P8.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, shallow depth of field. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. José, about 40, stocky and robust with a thick neck; olive-tan skin, short straight black hair, dense dark eyebrows, dark brown eyes, a faint five-o'clock stubble, a stern closed mouth; a weathered, unglamorous face. On the esplanade at golden hour, in the background a single file of anonymous workers in navy coveralls and hard hats evacuates calmly, faces not legible; in the foreground Aníbal walks at the left holding a plain red fire extinguisher with no label by its handle at his side, and José, at the right, turns with one gloved hand the yellow handle of a generic valve on a short pipe; no flames. Aníbal wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. José wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; brown leather steel-toe safety boots, laced. Clear uniform worn identically by Aníbal and José: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear, Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Wear, José: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the gravel esplanade of the camp (attached plate P8), unchanged. Warm golden-hour light, the low sun raking from the left, long soft shadows across the gravel, a deep orange glow fading to soft blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, flames, fire, lettering or labels on the extinguisher, any moustache, beard or stubble on Aníbal
```

**Texto sobre el video:** «EVACUAR» / «EXTINTORES» / «CORTE DE GAS» + chip «2 · DURANTE»  
**Notas:** Aníbal usa el extintor y José cierra la válvula `[A CONFIRMAR]` (¿personal designado?). Sin llamas. «EVACUAR / EXTINTORES / CORTE DE GAS» + chip en posproducción.

#### SC04-25 · Toma 25 · Primer plano · 4 s

**Locución:** «Se comunica a los equipos, para evitar rumores y pánico.»  
**Personajes:** Norma  
**Lugar:** P8 Explanada de ripio, atardecer  
**Referencias a adjuntar (en orden):** `Personajes/Norma.png`; `Locaciones/P8.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Close-up of Norma, calm and firm, speaking into a plain generic handheld two-way radio in her right hand at the level of her chin; behind her, small and out of focus, a group of colleagues in navy coveralls and hard hats gathered in the safe area listens calmly, faces not legible. Norma wears, all correct and fully visible: a white vented hard hat seated level, brim forward; green foam earplugs with a blue cord in the ears (no earmuffs); clear wraparound safety glasses with dark frames with side shields on the nose bridge; black leather gloves with lime-green rubber pads and long black cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. One hand holds a plain generic handheld two-way radio. Norma's Clear uniform is the central-zipper variant: dark navy-blue long-sleeve work coverall in matte cotton-blend twill with a central front zipper, two large flap chest pockets and a waist seam, with silver-grey retro-reflective tape 5 cm wide: a wide band over each shoulder, a band on each forearm and one around each lower leg, all fully visible and symmetrical; no lettering or markings on the chest, a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; practical relaxed women's cut. Wear, Norma: light realistic work wear on the cuffs and knees, the tape slightly dusty. Environment: the gravel esplanade of the camp (attached plate P8), unchanged. Warm golden-hour light, the low sun raking from the left, long soft shadows across the gravel, a deep orange glow fading to soft blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «COMUNICAR» + chip «2 · DURANTE»  
**Notas:** Norma con tapones verdes con cordón azul (sin orejeras) y guantes negros con almohadillas verde lima. «COMUNICAR» + chip en posproducción.

#### SC04-26 · Toma 26 · Plano general · 5 s

**Locución:** «Si supera la capacidad interna, se da acceso a bomberos, policía y ambulancia.»  
**Personajes:** Norma, Aníbal, Tomás  
**Lugar:** P12B Control de acceso, atardecer (variante)  
**Referencias a adjuntar (en orden):** `Personajes/Norma.png`; `Personajes/Anibal.png`; `Personajes/Tomas.png`; `Locaciones/P12B.png`; la ambulancia aprobada de la toma 18 (cuando exista)  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Wide shot, 24mm lens, eye level, deep focus. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. At the access checkpoint at dusk, Norma, at the right by the booth, has lifted the red-and-white barrier arm to let in a generic white box ambulance with plain red side bands and a generic red fire truck, both with their lights on and no lettering or emblems, approaching in the middle distance on the gravel road; Aníbal and Tomás stand together at the left side of the road watching them pass; paramedics and firefighters are not visible. Norma wears, all correct and fully visible: a white vented hard hat seated level, brim forward; green foam earplugs with a blue cord in the ears (no earmuffs); clear wraparound safety glasses with dark frames with side shields on the nose bridge; black leather gloves with lime-green rubber pads and long black cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Aníbal wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow gloves with lime-green rubber pads on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by Aníbal and Tomás: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's Clear uniform is the central-zipper variant: dark navy-blue long-sleeve work coverall in matte cotton-blend twill with a central front zipper, two large flap chest pockets and a waist seam, with silver-grey retro-reflective tape 5 cm wide: a wide band over each shoulder, a band on each forearm and one around each lower leg, all fully visible and symmetrical; no lettering or markings on the chest, a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; practical relaxed women's cut. Wear, Norma: light realistic work wear on the cuffs and knees, the tape slightly dusty. Wear, Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Wear, Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the personnel and vehicle access checkpoint, dusk (attached plate P12B), unchanged. Warm golden dusk light, the low sun just above the horizon raking from the left, long soft shadows, a warm gold glow on the gravel, the barrier stripes and the cones, a deep orange glow fading to soft blue-violet in the sky, no frost. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, lettering, emblems or logos on the vehicles, real fire-truck or ambulance brand names, close-up faces of paramedics or firefighters, any moustache, beard or stubble on Aníbal
```

**Texto sobre el video:** «COORDINACIÓN EXTERNA» + chip «2 · DURANTE»  
**Notas:** La ambulancia debe ser la misma de la toma 18 (adjuntarla como referencia una vez aprobada). Camión de bomberos genérico, sin rostros. «COORDINACIÓN EXTERNA» + chip en posproducción.

### SC05 · MÓDULO 5 · El después

#### SC05-27 · Toma 27 · Plano medio · 4 s

**Locución:** «Después: se evalúan daños y se restauran primero los servicios críticos.»  
**Personajes:** José, Aníbal  
**Lugar:** P21B Estacionamiento, amanecer (variante)  
**Referencias a adjuntar (en orden):** `Personajes/Jose.png`; `Personajes/Anibal.png`; `Locaciones/P21B.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, shallow depth of field. José, about 40, stocky and robust with a thick neck; olive-tan skin, short straight black hair, dense dark eyebrows, dark brown eyes, a faint five-o'clock stubble, a stern closed mouth; a weathered, unglamorous face. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. At dawn in the parking area, the smoke has cleared and the pickup truck stands in its place; José walks at the left with a plain folder under his arm, looking toward the pickup; Aníbal stands at the right with one gloved hand on a small grey circuit-breaker box mounted on the bare steel post, a luminaire on the pole just lit. José wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; brown leather steel-toe safety boots, laced. Aníbal wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by José and Aníbal: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear, José: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Wear, Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the parking area of the oil-field camp at dawn (attached plate P21B), unchanged. Cold pre-dawn light, the sun still below the horizon, a cool blue-grey sky glow with a faint thin pink band at the horizon, cool blue shadows and a thin white frost on the gravel; no golden light. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, smoke, flames, lettering on the folder, any moustache, beard or stubble on Aníbal
```

**Texto sobre el video:** chip «3 · DESPUÉS» + «EVALUAR» / «RESTAURAR»  
**Notas:** Sin humo. Carpeta sin texto; llave térmica genérica. «EVALUAR / RESTAURAR» + chip «3 · DESPUÉS» en posproducción.

#### SC05-28 · Toma 28 · Primer plano · 4 s

**Locución:** «Se reúne al equipo: ¿qué funcionó y qué falló?»  
**Personajes:** Gabriela, Tomás (al fondo, desenfocado), José (al fondo, desenfocado)  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Personajes/Tomas.png` (al fondo, desenfocado); `Personajes/Jose.png` (al fondo, desenfocado); `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair in a low bun with small braids and loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Secondary figure, only as described in the action, with the identity of the attached sheet and in the same coverall: Tomás, a lean lanky young man, shy, in the background and out of focus, nodding, his cobalt-blue helmet on the table in front of him. Secondary figure, only as described in the action, with the identity of the attached sheet and in the same coverall: José, a stocky robust man, in the background and out of focus, taking notes on a plain blank notepad, his white helmet on the table in front of him. Close-up of Gabriela, who looks up from the table with an open, attentive expression, as if asking the group a question; behind her, out of focus, Tomás nods shyly and José writes on a blank notepad; all helmets rest on the table in plain view. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); her white vented hard hat rests on the table in plain view and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs are folded beside it; she does not wear the helmet on her head indoors. Five clear fingers on each visible hand. Clear uniform worn identically by Gabriela, Tomás and José: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear, Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Wear, Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Wear, José: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the safety corner inside the camp container (attached plate P5), unchanged. Soft daylight from the sliding window mixed with the cool light of the ceiling fluorescent tube, calm and even. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «LECCIONES APRENDIDAS» + chip «3 · DESPUÉS»  
**Notas:** Dos secundarios desenfocados; solo Gabriela con ancla completa. «LECCIONES APRENDIDAS» + chip en posproducción.

#### SC05-29 · Toma 29 · Plano detalle · 4 s

**Locución:** «Se corrige el plan y el ciclo vuelve a empezar.»  
**Personajes:** Gabriela (solo manos)  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png` (solo manos); `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Extreme close-up macro, 100mm lens, very shallow depth of field. Macro view of Gabriela's hand crossing out one line on a plain wall plan with a marker and drawing a new route with a green marker; next to it a small plain sticky note with a circular arrow icon and no writing; behind, out of focus, a row of helmets on a shelf. Bare hands, five clear fingers each. Gabriela's hands only, no face: slender olive-tan hands with short clean nails, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band. Hands only, no face. Environment: the safety corner inside the camp container (attached plate P5), unchanged. Soft daylight from the sliding window mixed with the cool light of the ceiling fluorescent tube, calm and even. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, faces in a hands-only insert, readable text on the plan or the note
```

**Texto sobre el video:** «ACTUALIZAR EL PLAN» + chip «3 · DESPUÉS»  
**Notas:** Solo manos. El plano de la pared sin letras (líneas y rectángulos). «ACTUALIZAR EL PLAN» + chip en posproducción.

### SC06 · MÓDULO 6 · Accidente in itinere

#### SC06-30 · Toma 30 · Plano general · 5 s

**Locución:** «Accidente in itinere: el del trayecto entre tu casa y el trabajo.»  
**Personajes:** Tomás (figura chica)  
**Lugar:** P22 Ruta de acceso, mañana helada  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png` (figura chica); `Locaciones/A1.png` (hoja de atrezo: moto, casco de moto y chaleco); `Locaciones/P22.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Use the attached A1 prop sheet for the motorcycle, the open-face helmet and the reflective vest, identical in every detail. Wide shot, 24mm lens, eye level, deep focus. Wide eye-level view down the access road: Tomás, a lean lanky young man rides a generic motorcycle slowly along the right lane of the gravel road, small in the frame, seen from behind and from the side, wearing an open-face white motorcycle helmet and a yellow-green reflective vest, the headlight on; the camp is tiny at the far end of the road and the horizon opens ahead. Environment: the access road to the oil-field camp (attached plate P22), unchanged. Cold clear morning light, the low sun just above the horizon raking from the left, long soft shadows, a thin frost shimmer on the gravel, a pink-orange glow fading to pale blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, bare hands near equipment, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, a second vehicle, road signs, readable license plate
```

**Texto sobre el video:** «IN ITÍNERE»  
**Notas:** Moto, casco y chaleco: ver hoja A1 (`Locaciones/A1.png`). Dejar aire arriba para el texto «IN ITÍNERE».

#### SC06-31 · Toma 31 · Infografía CG · 4 s

**Locución:** «Súbito y violento, según el artículo 6 de la Ley 24.557.»  
**Personajes:** — (sin personajes)  
**Lugar:** Sin plate (infografía CG)  
**Referencias a adjuntar (en orden):** ninguna (infografía sin plate)  

**Prompt:**

```
Clean, sober 3D infographic composition, no location plate needed. Clean 3D infographic on a dark navy background: a simple map with two points, a small house icon on the left and a small workplace icon (a plain derrick) on the right, joined by a straight glowing line; a brief flash marks one point of the line. No crash imagery, no text. Soft cinematic light on the icons, subtle glow, shallow depth of field. No readable text, letters or numbers anywhere in the frame. Clean, sober 3D infographic look: soft matte rounded icons on a dark background, gentle Pixar-quality polish on the lighting only, shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, people with faces, realistic photo, people with faces, realistic photo, crash imagery
```

**Texto sobre el video:** «LEY 24.557 · ART. 6»  
**Notas:** Infografía sin plate. Sin imágenes de choques ni letras. «LEY 24.557 · ART. 6» en posproducción.

#### SC06-32 · Toma 32 · Plano general · 5 s

**Locución:** «Primero: el recorrido normal y habitual, sin pausas largas por motivos personales.»  
**Personajes:** Tomás (figura chica)  
**Lugar:** P22 Ruta de acceso, mañana helada  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png` (figura chica); `Locaciones/A1.png` (hoja de atrezo: moto, casco de moto y chaleco); `Locaciones/P22.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Use the attached A1 prop sheet for the motorcycle, the open-face helmet and the reflective vest, identical in every detail. Wide shot, 24mm lens, eye level, deep focus. Wide view from a higher angle, about eight meters above the road, looking down the access road: Tomás, a lean lanky young man rides along the main road on a generic motorcycle, small in the frame, wearing an open-face white helmet and a yellow-green reflective vest; a thin translucent green line follows his route, and at the narrower dirt track forking off to the right a small plain coffee-cup pictogram is dimmed, almost off. Environment: the access road to the oil-field camp (attached plate P22), unchanged. Cold clear morning light, the low sun just above the horizon raking from the left, long soft shadows, a thin frost shimmer on the gravel, a pink-orange glow fading to pale blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, bare hands near equipment, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, readable text, a second vehicle
```

**Texto sobre el video:** «1 · RECORRIDO HABITUAL»  
**Notas:** Toma alta con P22 (cámara original a ~3 m): si la arquitectura se desvía, generar P22B aérea (decisión 5 del shot list). Línea verde y pictograma de café en el frame, sin letras. «1 · RECORRIDO HABITUAL» en posproducción.

#### SC06-33 · Toma 33 · Plano medio · 4 s

**Locución:** «Segundo: de tu casa al trabajo, o al revés.»  
**Personajes:** Tomás, Norma  
**Lugar:** P12 Control de acceso, mañana helada  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Personajes/Norma.png`; `Locaciones/A1.png` (hoja de atrezo: moto, casco de moto y chaleco); `Locaciones/P12.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Use the attached A1 prop sheet for the motorcycle, the open-face helmet and the reflective vest, identical in every detail. Medium shot, 35mm lens, eye level, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. At the access checkpoint on a frosty morning, Tomás rides slowly through the lifted barrier on a generic motorcycle toward the camera, calm and attentive; Norma, standing at the right beside the booth, greets him with a raised hand and a serious, friendly nod. Norma wears, all correct and fully visible: a white vented hard hat seated level, brim forward; green foam earplugs with a blue cord in the ears (no earmuffs); clear wraparound safety glasses with dark frames with side shields on the nose bridge; black leather gloves with lime-green rubber pads and long black cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Tomás wears plain commuting clothes instead of the coverall: a plain dark-grey padded riding jacket with no logos or lettering, closed to the chin, with a zipped inner pocket, dark jeans and brown leather boots; over the jacket a high-visibility yellow-green reflective vest with two silver horizontal bands; an open-face matte white motorcycle helmet with the chin strap fastened and the clear visor raised, so his face stays visible; the motorcycle's headlight is switched on. Norma's Clear uniform is the central-zipper variant: dark navy-blue long-sleeve work coverall in matte cotton-blend twill with a central front zipper, two large flap chest pockets and a waist seam, with silver-grey retro-reflective tape 5 cm wide: a wide band over each shoulder, a band on each forearm and one around each lower leg, all fully visible and symmetrical; no lettering or markings on the chest, a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; practical relaxed women's cut. Wear, Norma: light realistic work wear on the cuffs and knees, the tape slightly dusty. Environment: the personnel and vehicle access checkpoint, frosty morning (attached plate P12), unchanged. Cold clear frosty morning light, the low sun at the horizon raking from the left, long soft shadows, a thin frost on the gravel, a pink glow fading to pale blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, bare hands near equipment, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, a second vehicle, readable license plate
```

**Texto sobre el video:** «2 · CASA ↔ TRABAJO»  
**Notas:** Moto A1 y barrera levantada en el frame. Tomás de ropa de camino (no overol): decisión nueva, ver preguntas abiertas. «2 · CASA ↔ TRABAJO» en posproducción.

#### SC06-34 · Toma 34 · Infografía CG · 5 s

**Locución:** «Desvíos solo por estudio, otro trabajo o familiar directo enfermo, avisados por escrito.»  
**Personajes:** — (sin personajes)  
**Lugar:** Sin plate (infografía CG)  
**Referencias a adjuntar (en orden):** ninguna (infografía sin plate)  

**Prompt:**

```
Clean, sober 3D infographic composition, no location plate needed. Clean 3D infographic on a dark navy background: a straight glowing line between a small house icon and a small workplace icon, with three short branches leaving it, each ending in a sober icon with no text: an open book, a briefcase, and a person with a small medical cross; the three icons light up one by one. Soft cinematic light on the icons, subtle glow, shallow depth of field. No readable text, letters or numbers anywhere in the frame. Clean, sober 3D infographic look: soft matte rounded icons on a dark background, gentle Pixar-quality polish on the lighting only, shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, people with faces, realistic photo, people with faces, realistic photo
```

**Texto sobre el video:** «3 · DESVÍOS» / «ESTUDIO» / «OTRO TRABAJO» / «FAMILIAR DIRECTO ENFERMO · NO CONVIVIENTE»  
**Notas:** Infografía sin plate, sin letras. «3 · DESVÍOS» y los tres rótulos en posproducción (el tercero es largo: «FAMILIAR DIRECTO ENFERMO · NO CONVIVIENTE»).

#### SC06-35 · Toma 35 · Plano medio · 4 s

**Locución:** «Las causas pueden ser técnicas: el vehículo, la ruta, la señalización.»  
**Personajes:** Tomás  
**Lugar:** P22 Ruta de acceso, mañana helada  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Locaciones/A1.png` (hoja de atrezo: moto, casco de moto y chaleco); `Locaciones/P22.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Use the attached A1 prop sheet for the motorcycle, the open-face helmet and the reflective vest, identical in every detail. Medium shot, 35mm lens, eye level, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás rides a generic motorcycle slowly along a stretch of the gravel road with a few potholes, seen from the side, reducing speed and passing calmly; at the roadside a faded generic traffic sign with a blank worn-out face leans on its post; the headlight is on. Tomás wears plain commuting clothes instead of the coverall: a plain dark-grey padded riding jacket with no logos or lettering, closed to the chin, with a zipped inner pocket, dark jeans and brown leather boots; over the jacket a high-visibility yellow-green reflective vest with two silver horizontal bands; an open-face matte white motorcycle helmet with the chin strap fastened and the clear visor raised, so his face stays visible; the motorcycle's headlight is switched on. Environment: the access road to the oil-field camp (attached plate P22), unchanged. Cold clear morning light, the low sun just above the horizon raking from the left, long soft shadows, a thin frost shimmer on the gravel, a pink-orange glow fading to pale blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, bare hands near equipment, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, a crash, a fall, readable text or symbols on the sign
```

**Texto sobre el video:** «CAUSAS TÉCNICAS»  
**Notas:** Baches y señal descolorida en el frame, sin símbolos legibles. No hay caída ni choque. «CAUSAS TÉCNICAS» en posproducción.

#### SC06-36 · Toma 36 · Plano detalle · 4 s

**Locución:** «O humanas: el celular, el apuro, el cansancio, la velocidad.»  
**Personajes:** — (sin personajes)  
**Lugar:** P12 Control de acceso, mañana helada  
**Referencias a adjuntar (en orden):** `Locaciones/A1.png` (hoja de atrezo: moto, casco de moto y chaleco); `Locaciones/P12.png`  

**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Use the attached A1 prop sheet for the motorcycle, the open-face helmet and the reflective vest, identical in every detail. Extreme close-up macro, 100mm lens, very shallow depth of field. Macro view of the leather seat of a parked generic motorcycle: a generic black smartphone lies face up with a completely blank screen and a soft red halo pulsing around it, as if vibrating; beside it three sober icons float softly lit, a clock, a tired eye and a speedometer, with no text; the checkpoint behind is out of focus. Environment: the personnel and vehicle access checkpoint, frosty morning (attached plate P12), unchanged. Cold clear frosty morning light, the low sun at the horizon raking from the left, long soft shadows, a thin frost on the gravel, a pink glow fading to pale blue in the sky. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, people, faces, hands, numbers on the speedometer, readable text on the phone
```

**Texto sobre el video:** «CAUSAS HUMANAS»  
**Notas:** Sin personajes. La moto es la de la hoja A1. Riesgo: íconos con números o letras; regenerar o resolver el halo y los íconos en posproducción. «CAUSAS HUMANAS» en posproducción.

#### SC06-37 · Toma 37 · Plano medio · 4 s

**Locución:** «Respetá las normas de tránsito y tu rol en la vía.»  
**Personajes:** Tomás  
**Lugar:** P22 Ruta de acceso, mañana helada  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Locaciones/A1.png` (hoja de atrezo: moto, casco de moto y chaleco); `Locaciones/P22.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Use the attached A1 prop sheet for the motorcycle, the open-face helmet and the reflective vest, identical in every detail. Medium shot, 50mm lens, slightly low eye level, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás has stopped his generic motorcycle at the open junction where the second gravel road crosses the main one, one foot on the ground, his head turned to look to the left with attention; in the middle distance a generic white truck with no logos or lettering crosses the junction, slightly out of focus. Tomás wears plain commuting clothes instead of the coverall: a plain dark-grey padded riding jacket with no logos or lettering, closed to the chin, with a zipped inner pocket, dark jeans and brown leather boots; over the jacket a high-visibility yellow-green reflective vest with two silver horizontal bands; an open-face matte white motorcycle helmet with the chin strap fastened and the clear visor raised, so his face stays visible; the motorcycle's headlight is switched on. Environment: the access road to the oil-field camp (attached plate P22), unchanged. Cold clear morning light, the low sun just above the horizon raking from the left, long soft shadows, a thin frost shimmer on the gravel, a pink-orange glow fading to pale blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, bare hands near equipment, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, a collision, logos or lettering on the truck, real truck-maker brand names
```

**Texto sobre el video:** «NORMAS DE TRÁNSITO»  
**Notas:** Camión genérico sin logos en el frame. «NORMAS DE TRÁNSITO» en posproducción.

#### SC06-38 · Toma 38 · Primer plano · 3 s

**Locución:** «Usá casco, luces y chaleco reflectivo.»  
**Personajes:** Tomás  
**Lugar:** P12 Control de acceso, mañana helada  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Locaciones/A1.png` (hoja de atrezo: moto, casco de moto y chaleco); `Locaciones/P12.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Use the attached A1 prop sheet for the motorcycle, the open-face helmet and the reflective vest, identical in every detail. Close-up, 85mm lens, eye level, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Close-up of Tomás fastening the chin strap of his open-face white motorcycle helmet under his chin with both hands, looking ahead with a determined expression; the edge of the yellow-green reflective vest shines at the bottom of the frame and the motorcycle's lit headlight is out of focus behind him. Tomás wears plain commuting clothes instead of the coverall: a plain dark-grey padded riding jacket with no logos or lettering, closed to the chin, with a zipped inner pocket, dark jeans and brown leather boots; over the jacket a high-visibility yellow-green reflective vest with two silver horizontal bands; an open-face matte white motorcycle helmet with the chin strap fastened and the clear visor raised, so his face stays visible; the motorcycle's headlight is switched on. Environment: the personnel and vehicle access checkpoint, frosty morning (attached plate P12), unchanged. Cold clear frosty morning light, the low sun at the horizon raking from the left, long soft shadows, a thin frost on the gravel, a pink glow fading to pale blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, bare hands near equipment, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «CASCO» / «LUCES» / «CHALECO»  
**Notas:** Rostro de Tomás visible (casco abierto). «CASCO / LUCES / CHALECO» en posproducción.

#### SC06-39 · Toma 39 · Primer plano · 3 s

**Locución:** «Informate del estado del tránsito antes de salir.»  
**Personajes:** Tomás  
**Lugar:** P12 Control de acceso, mañana helada  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png` (de espaldas); `Locaciones/A1.png` (hoja de atrezo: moto, casco de moto y chaleco); `Locaciones/P12.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Use the attached A1 prop sheet for the motorcycle, the open-face helmet and the reflective vest, identical in every detail. Over-the-shoulder close-up, 85mm lens, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Over-the-shoulder view from behind Tomás: we see the back of his open-face white motorcycle helmet and the yellow-green vest, and in his hand a generic smartphone whose screen shows a generic map with a green route line and a small free-flowing-traffic icon, with no street names or text. Tomás wears plain commuting clothes instead of the coverall: a plain dark-grey padded riding jacket with no logos or lettering, closed to the chin, with a zipped inner pocket, dark jeans and brown leather boots; over the jacket a high-visibility yellow-green reflective vest with two silver horizontal bands; an open-face matte white motorcycle helmet with the chin strap fastened and the clear visor raised, so his face stays visible; the motorcycle's headlight is switched on. Environment: the personnel and vehicle access checkpoint, frosty morning (attached plate P12), unchanged. Cold clear frosty morning light, the low sun at the horizon raking from the left, long soft shadows, a thin frost on the gravel, a pink glow fading to pale blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, bare hands near equipment, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, readable text or street names on the map, brand logos of map apps
```

**Texto sobre el video:** «ANTES DE SALIR»  
**Notas:** Tomás de espaldas: la hoja sirve para la silueta. Mapa genérico sin nombres ni marcas de apps. «ANTES DE SALIR» en posproducción.

#### SC06-40 · Toma 40 · Plano detalle · 3 s

**Locución:** «Y guardá el celular: evitá las distracciones.»  
**Personajes:** Tomás (solo manos)  
**Lugar:** P12 Control de acceso, mañana helada  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png` (solo manos); `Locaciones/A1.png` (hoja de atrezo: moto, casco de moto y chaleco); `Locaciones/P12.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Use the attached A1 prop sheet for the motorcycle, the open-face helmet and the reflective vest, identical in every detail. Extreme close-up macro, 100mm lens, very shallow depth of field. Macro view of Tomás's bare hands putting a generic smartphone into the zipped inner pocket of a dark-grey riding jacket and closing the zipper; behind, out of focus, the parked motorcycle ready. Five clear fingers each. Tomás's hands only, no face: lean brown hands with long fingers. Hands only, no face. Environment: the personnel and vehicle access checkpoint, frosty morning (attached plate P12), unchanged. Cold clear frosty morning light, the low sun at the horizon raking from the left, long soft shadows, a thin frost on the gravel, a pink glow fading to pale blue in the sky. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, bare hands near equipment, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, faces in a hands-only insert, readable text on the phone
```

**Texto sobre el video:** «CELULAR GUARDADO»  
**Notas:** Solo manos. Mismo riesgo de dedos. «CELULAR GUARDADO» en posproducción.

### SC07 · MÓDULO 7 · Errores frecuentes y cierre

#### SC07-41 · Toma 41 · Plano medio · 4 s

**Locución:** «Error: improvisar. Correcto: usar la salida y seguir el plan.»  
**Personajes:** Tomás, Aníbal  
**Lugar:** P21 Estacionamiento del campamento, atardecer  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Personajes/Anibal.png`; `Locaciones/P21.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Vertical split-screen composition with a thin clean dividing line, the same framing, pose scale and background in both halves. Left half: Tomás stands motionless on the gravel with his cobalt-blue helmet in his hand while blurred colleagues pass behind him, in front of the parking area with the pickup truck. Right half: the same Tomás, now with his cobalt-blue helmet on, follows Aníbal, who walks ahead of him toward the cleared stretch of gravel at the right. Tomás wears: the coverall closed to the collar; clear wraparound safety glasses on the nose bridge; yellow gloves with lime-green rubber pads on both hands, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced; his cobalt-blue vented hard hat with the yellow earmuffs clipped on it is held in his right hand at his side in plain view, his head bare because he has not put it on yet. Aníbal wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by Tomás and Aníbal: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear, Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Wear, Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the parking area of the oil-field camp (attached plate P21), unchanged. Warm golden dusk light, the low sun just above the horizon raking from the left, long soft shadows across the gravel, a warm gold rim on the pickup and the pole, a deep orange glow fading to soft blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal, different framing between the two halves, a blurred dividing line, crosses or check marks drawn in the frame
```

**Texto sobre el video:** «INCORRECTO» / «CORRECTO»  
**Notas:** **Riesgo (split-screen):** una sola imagen, misma pose y encuadre en ambas mitades; la cruz roja y el tilde verde en posproducción. Humo solo si se muestra (omitido). «INCORRECTO / CORRECTO» en posproducción.

#### SC07-42 · Toma 42 · Plano medio · 5 s

**Locución:** «Error: salir sin casco ni chaleco. Correcto: equipo puesto y celular guardado.»  
**Personajes:** Tomás  
**Lugar:** P12 Control de acceso, mañana helada  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Locaciones/A1.png` (hoja de atrezo: moto, casco de moto y chaleco); `Locaciones/P12.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Use the attached A1 prop sheet for the motorcycle, the open-face helmet and the reflective vest, identical in every detail. Medium shot, 35mm lens, eye level, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Vertical split-screen composition with a thin clean dividing line, the same framing, pose and background in both halves. Left half: Tomás sits on his generic motorcycle without a helmet and without the reflective vest, a smartphone in his hand, looking at it. Right half: the same Tomás on the same motorcycle, with his open-face white helmet fastened, the yellow-green reflective vest on, the headlight lit and the phone put away. Tomás wears plain commuting clothes instead of the coverall: a plain dark-grey padded riding jacket with no logos or lettering, closed to the chin, with a zipped inner pocket, dark jeans and brown leather boots; over the jacket a high-visibility yellow-green reflective vest with two silver horizontal bands; an open-face matte white motorcycle helmet with the chin strap fastened and the clear visor raised, so his face stays visible; the motorcycle's headlight is switched on. Environment: the personnel and vehicle access checkpoint, frosty morning (attached plate P12), unchanged. Cold clear frosty morning light, the low sun at the horizon raking from the left, long soft shadows, a thin frost on the gravel, a pink glow fading to pale blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, bare hands near equipment, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, different framing between the two halves, a blurred dividing line, crosses or check marks drawn in the frame
```

**Texto sobre el video:** «INCORRECTO» / «CORRECTO»  
**Notas:** **Riesgo (split-screen):** una sola imagen. Tomás con ropa de camino idéntica en ambas mitades, salvo casco y chaleco. Cruz y tilde en posproducción. «INCORRECTO / CORRECTO» en posproducción.

#### SC07-43 · Toma 43 · Primer plano · 4 s

**Locución:** «Cuando suena la alarma, no se improvisa: se ejecuta el plan.»  
**Personajes:** Tomás, Aníbal  
**Lugar:** P8 Explanada de ripio, atardecer  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Personajes/Anibal.png`; `Locaciones/P8.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Close-up of Tomás, now calm and confident, his firm gaze toward the switched-off beacon on its pole in the out-of-focus background; at the left edge of the frame, partly cropped, Aníbal rests a hand on Tomás's shoulder with a gentle smile. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow gloves with lime-green rubber pads on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Aníbal wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by Tomás and Aníbal: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear, Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Wear, Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the gravel esplanade of the camp (attached plate P8), unchanged. Warm golden-hour light, the low sun raking from the left, long soft shadows across the gravel, a deep orange glow fading to soft blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal
```

**Texto sobre el video:** —  
**Notas:** Aníbal solo en el borde del cuadro (recortado). Baliza apagada al fondo. Sin texto sobre el video.

#### SC07-44 · Toma 44 · Plano general · 3 s

**Locución:** «Conocé el plan hoy, para no improvisar mañana.»  
**Personajes:** Tomás (figura chica), Aníbal (figura chica), Gabriela (figura chica), Norma (figura chica), José (figura chica)  
**Lugar:** P18 Yacimiento a ras de suelo, amanecer  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png` (figura chica); `Personajes/Anibal.png` (figura chica); `Personajes/Gabriela.png` (figura chica); `Personajes/Norma.png` (figura chica); `Personajes/Jose.png` (figura chica); `Locaciones/P18.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Wide shot, 24mm lens, eye level, deep focus. Wide eye-level view at ground level at sunrise: five tiny figures in navy coveralls and hard hats walk together along the gravel track away from the camera toward the oil field, side by side, seen from behind, faces not legible: Tomás, a lean lanky young man in a cobalt-blue hard hat, Aníbal, a heavy-set round-bellied man in a white hard hat, Gabriela, a slim woman in a white hard hat with a low bun under it, Norma, a sturdy broad-shouldered woman in a white hard hat with a low ponytail and José, a stocky robust man in a white hard hat; a pumpjack nods against the rising sun in the distance. The small figures wear dark navy coveralls with silver reflective tape and hard hats, identity by hard-hat color, silhouette and uniform, faces not legible. Environment: the oil field at ground level at sunrise (attached plate P18), unchanged. Cold clear sunrise light at ground level, the low sun just above the horizon, long soft shadows, a thin frost shimmer on the gravel, a pink-orange glow fading to pale blue in the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal, close-up faces
```

**Texto sobre el video:** «CONOCÉ EL PLAN»  
**Notas:** P18 generada con la P1 como referencia de arquitectura y guardada como `Locaciones/P18.png`. Alternativa: P1 con sol alto. «CONOCÉ EL PLAN» en posproducción.

### Atrezo · A1 (generada; prompt para regenerar)

**Se usa en:** tomas 30, 32, 33, 35 a 40, 42 (10). Una sola imagen de referencia con la moto, el casco y el chaleco, para que sean idénticos en todas las tomas del camino.

**Prompt:**

```
Prop reference sheet on a plain light-grey studio background, three props shown clearly side by side with soft even lighting: (1) a generic commuter motorcycle in matte dark graphite with a single round headlight, shown in three views (front three-quarter, side and rear), no brand names, no badges, no lettering and a plain blank license plate; (2) an open-face matte white motorcycle helmet with a clear visor, shown in three views (front, side, back), no logos; (3) a high-visibility yellow-green reflective vest with two horizontal silver bands and two vertical silver bands over the shoulders, shown front and back, no lettering. Photorealistic props with a subtle Pixar-quality CG polish on the lighting only, real-world scale, materials and textures accurate and photographic; clean, sober, unglamorous. No people, no hands, no logos or lettering anywhere. No readable text, letters or numbers anywhere in the frame. Frozen reference sheet, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
people, hands, faces, readable text, letters, numbers, logos, brand names, lettering on the motorcycle or the vest, garbled signage, flat 2D cartoon, anime, toy or toon-shaded look, watermark, oversaturated colors, HDR halos
```

**Notas:** sin personas ni manos. Generada con Nano Banana 2.1 en 2k 16:9 y guardada como `Locaciones/A1.png`; se adjunta en las tomas del módulo 6 (30 a 40 y 42).

## 5. Checklist de verificación por frame

Corrido con código sobre los 44 prompts de este archivo (el negativo y los bloques literales se pegaron desde una sola fuente).

| Regla | Resultado |
|---|---|
| Duración: los segundos de cada toma coinciden con el shot list | ✅ 44 de 44 (suma 178 s = 2:58) |
| La locución de cada toma es literal del shot list | ✅ 44 de 44 |
| Fórmula de estilo literal (o la variante macro / infografía sin personajes) | ✅ 44 de 44 |
| Cierre «Frozen first frame… 16:9, 1920x1080» | ✅ 44 de 44 |
| «No readable text, letters or numbers anywhere in the frame» | ✅ 44 de 44 |
| Plate adjunta y nombrada con «unchanged» (en las 40 tomas con plate) | ✅ 44 de 44 |
| Máximo 3 personajes con ancla completa | ✅ 44 de 44 |
| Anclas de personaje literales en cada prompt | ✅ 44 de 44 |
| Aníbal afeitado (ancla literal + línea en el negativo) | ✅ 44 de 44 |
| Soledad ausente de prompts y negativos | ✅ 44 de 44 |
| Negativo con «any readable text, letters, numbers» | ✅ 44 de 44 |
| Pecho izquierdo liso en toda toma con uniforme | ✅ 44 de 44 |
| Casco no puesto en la cabeza en P5, P6 y P13 | ✅ 44 de 44 |
| «Cinco dedos claros» en toda toma con guantes u manos visibles | ✅ 44 de 44 |
| Relación 16:9 | ✅ 44 de 44 |
| Longitud de los prompts | Promedio 427 palabras; los de 3 personajes llegan a 921 por los bloques literales de ancla, EPP, uniforme y desgaste |
| Texto, pantallas y carteles en blanco | ✅ todos los prompts lo piden; revisar visualmente las tomas 7, 10, 36 y 39 |
| Frames sensibles tratados con respeto | ✅ tomas 3, 7, 16, 17 y 18 (sin gore ni dolor; camilla vacía) |

**A revisar a ojo en cada frame:** que el lugar sea la plate sin cambios, que los cascos y guantes sean del color de la hoja, que haya cinco dedos por mano y que no aparezca ningún texto.

## 6. Preguntas abiertas

| # | Tema | Qué hice | Quién confirma |
|---|---|---|---|
| 1 | **P18 resuelta.** La toma 44 usa P18 (yacimiento a ras de suelo, amanecer), que faltaba en `Locaciones`. | Generada con Nano Banana 2.1 en 2k 16:9, con P1 como referencia de arquitectura, y guardada como `Locaciones/P18.png`. Alternativa: P1 con sol alto (decisión 1 del shot list). | Nico |
| 2 | **Moto: se mantiene (decidido por Nico).** La moto no está en el PPT. Ninguna lámina menciona una moto: el texto dice solo «casco, luces, chaleco reflectivo» y «conductor, peatón, pasajero, ciclista» (lámina 16), y las imágenes de esa lámina son un libro de «Normas de tránsito», un mapa de celular con un auto y un cartel de celular prohibido. La moto viene del guion v1.0, que la usó para poder mostrar casco, luces y chaleco. | Hoja A1 generada y guardada como `Locaciones/A1.png`. En las tomas del camino Tomás va con campera gris oscura, jean y botas (no overol), porque el guion habla del «bolsillo interior de la campera» en la toma 40; el casco de moto es abierto para que se vea la cara. Se mantiene la moto; queda por confirmar con Clear si es el medio real del personal (pregunta 10 del guion). | Clear |
| 3 | **EPP de José.** El shot list decía que su hoja no definía EPP. | La hoja sí lo define: casco blanco con chapita lisa, orejeras amarillas y guantes de cuero dorado con almohadillas naranjas y puño largo gris. Eso cierra la decisión 8 del shot list. La hoja no muestra detector de gases, así que no se lo puse. | HSE de Clear |
| 4 | `[A CONFIRMAR]` **Casco en el exterior.** El shot list pedía «casco en la mano» en P8, P12 y P12B; el guion pide a Tomás sin casco puesto solo en las tomas 2 a 4. | Usé el modo más conservador: casco puesto en todo el exterior, salvo Tomás en las tomas 2 a 4 (guion) y las tomas 18 y 41. ¿HSE acepta a Tomás sin casco en esas tomas por necesidad narrativa? | HSE de Clear |
| 5 | **P8 no tiene baliza ni camioneta.** | En la toma 21 la baliza se agrega en el frame sobre un poste; la camioneta del guion se omitió. | Nico |
| 6 | **Ambulancia.** Aparece en las tomas 18 y 26. | Genérica, sin letras ni emblemas. Aprobarla en la 18 y adjuntarla en la 26. | Nico |
| 7 | **Prompts largos.** Los de 3 personajes superan las 600 palabras. | Es por los bloques literales del skill. Si el motor ignora el final del prompt, quitar primero las líneas «Wear:». | Nico |
| 8 | **Infografías (tomas 8, 15, 31 y 34).** El modelo suele escribir números y letras en barras y tarjetas. | Los prompts piden todo sin texto. Si no se logra, resolver las infografías en posproducción (motion graphics) y usar solo el fondo. | Nico |
| 9 | **Heredadas.** Siguen abiertas las preguntas del guion v1.0 y del shot list v1.1 (duración, validación legal, escalas de gravedad, 94 % y 87 %, lema final). | Sin cambios. | Nico / Clear |

