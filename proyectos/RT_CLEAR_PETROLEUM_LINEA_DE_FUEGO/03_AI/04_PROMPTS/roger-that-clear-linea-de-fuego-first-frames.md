# Un paso de distancia · Prompts de first frames

**Roger That × Clear Petroleum · Regla Inquebrantable: Línea de Fuego** · Tomas: 52 · Frames: 52 · Versión: 1.0 (25/11) · `[logo:off]` · `[text:off]`
**Basado en:** shot list `roger-that-clear-linea-de-fuego-shot-list.md` y las plates de `03_AI/00_IMAGENES/Locaciones/`. Hojas de personaje en `03_AI/00_IMAGENES/Personajes/`.
**Elenco:** Tomás, Aníbal, José, Gabriela y Silvana.
**Modelo:** Nano Banana 2.1 · 2K · 16:9.

---

## 1. Orden de trabajo

1. **Ajustes:** 16:9, 2K. El modelo no tiene campo de negativo: se pega el bloque **Negativo** al final del prompt, después de «Avoid: ». Referencias en el orden indicado (hojas de personaje y después la plate).
2. **Primero las tomas de arranque:** 2, 3, 8, 30, 32. Fijan la llave francesa con agarre rojo Clear (3), el casco y los guantes de cada personaje y el montaje del izaje (30). Se aprueban y se usan como referencia extra. Las herramientas salen del sheet «Props/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_SHEET_HERRAMIENTAS_V02.png» (llave francesa, candado y tarjeta, eslinga y grillete, soga, lazo y handy).
3. **El resto**, en orden. Las tomas de P24 llevan además el frame aprobado de la 30.
4. **Salida:** `03_AI/00_IMAGENES/FIRST_FRAMES/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S##_V01.png`.

## 2. Reglas de consistencia

- Cast cerrado de cinco personajes con hoja; máximo 3 con descripción completa por toma.
- La hoja manda: José va sin detector de gas porque su hoja no lo muestra. Silvana no tiene EPP en su hoja y usa el de la serie (casco blanco, orejeras amarillas, guantes negros con puños grises y almohadillas amarillas) `[A CONFIRMAR]`.
- Casco puesto en campo; en interiores, a la vista y nunca puesto. Aníbal siempre afeitado.
- Sin texto, números, logos ni marcas dentro del frame. Nadie resulta herido y la llave nunca toca a nadie.
- Misma llave, misma carga, mismos conos y misma grúa en todas las tomas donde aparecen. Vehículos con escala escrita.

## 3. Referencias a tener a mano

| Referencia | Se adjunta en tomas |
|---|---|
| `Personajes/Tomas.png` | 1, 2, 5, 7, 8, 10, 12, 16, 20, 21, 22, 23, 24, 28, 29, 30, 31, 32, 34, 35, 36, 37, 38, 39, 40, 42, 44, 45, 48, 49, 51, 52 |
| `Locaciones/P20B.png` | 1, 2, 4, 5, 6, 7, 15, 16, 17, 20, 42, 46 |
| `Personajes/Anibal.png` | 2, 4, 5, 12, 18, 20, 21, 22, 27, 28, 30, 35, 36, 39, 41, 43, 46, 50, 51 |
| `Props/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_SHEET_LLAVE_FRANCESA_V01.png` | 3, 6, 31, 34 |
| `Locaciones/P3.png` | 3, 26, 32, 33, 34, 35 |
| `Personajes/Gabriela.png` | 8, 11, 14, 15, 19 |
| `Locaciones/P5.png` | 8, 14 |
| `Locaciones/P19.png` | 10, 12 |
| `Props/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_SHEET_HERRAMIENTAS_V02.png` | 11, 19, 30, 33, 35, 48 |
| `Locaciones/P16.png` | 11, 13 |
| `Personajes/Jose.png` | 12, 13, 14, 16, 17, 28, 36, 38, 39, 40, 50, 51 |
| `Locaciones/P15.png` | 18, 19, 31, 43 |
| `Locaciones/P24.png` | 21, 22, 23, 27, 28, 30, 36, 37, 38, 39, 40, 48, 49 |
| `Personajes/Silvana.png` | 22, 25, 26, 32, 33, 47, 50, 51 |
| `Locaciones/P21C.png` | 24, 25 |
| `Locaciones/P14.png` | 29 |
| `Locaciones/P8.png` | 41, 44, 50, 52 |
| `Locaciones/P4.png` | 45 |
| `Locaciones/P6.png` | 47 |
| `Locaciones/P1.png` | 51 |

## 4. Prompts por escena

### SC00 · Introducción: un paso de distancia

#### SC00-01 · Toma 1 · Plano general · 24mm · 5 s

**Locución:** «Son las ocho de la mañana en la playa de tubos.»  
**Personajes:** Tomás  
**Lugar:** P20B Playa de tubos a ras de suelo, mañana, con plataforma amarilla al fondo  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Locaciones/P20B.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Wide shot, 24mm lens, eye level, deep focus. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás walks at an easy pace along the clean gravel lane between the pipe racks, in the lower left third of the frame, looking ahead toward his task; the yellow work platform stands behind him in the middle distance. Nothing else moves. Keep the upper part of the frame calm for the title. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the oil-field pipe yard with rows of grey drill pipes on steel racks, the clean gravel lane and the yellow work platform in the background (attached plate P20B), unchanged. Light: low early-morning sun, long soft shadows, clear pale blue sky with a soft peach horizon, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «LÍNEA DE FUEGO»  
**Notas:** Frame de apertura: dejar cielo libre para el título. Es el primer frame de Tomás en campo.

#### SC00-02 · Toma 2 · Plano medio · 35mm · 4 s

**Locución:** «Tomás tiene veinte años y está aprendiendo el oficio.»  
**Personajes:** Tomás, Aníbal (al fondo, desenfocado)  
**Lugar:** P20B Playa de tubos a ras de suelo, mañana, con plataforma amarilla al fondo  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Personajes/Anibal.png`; `Locaciones/P20B.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level from the front, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Secondary figure, only as described in the action, with the identity of the attached sheet and in the same coverall: Aníbal, a heavy-set older man with a completely clean-shaven face (no moustache, no stubble, bare upper lip) and a white hard hat. Tomás walks toward the camera between the pipe racks, attentive, eyes on his task, a pair of work gloves on his hands; a few meters behind, softly out of focus, Aníbal checks a pipe rack; his face is completely clean-shaven, with a smooth bare upper lip. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by Tomás and Aníbal: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the oil-field pipe yard with rows of grey drill pipes on steel racks, the clean gravel lane and the yellow work platform in the background (attached plate P20B), unchanged. Light: low early-morning sun, long soft shadows, clear pale blue sky with a soft peach horizon, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal, moustache on the older worker
```

**Texto sobre el video:** —  
**Notas:** Fija casco y guantes de Tomás y Aníbal.

#### SC00-03 · Toma 3 · Plano detalle · 100mm macro · 4 s

**Locución:** «Arriba, una herramienta quedó sin asegurar.»  
**Personajes:** — (sin personajes)  
**Lugar:** P3 Tope de plataforma con cabezal de pozo, válvulas y manómetros  
**Referencias a adjuntar (en orden):** `Props/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_SHEET_LLAVE_FRANCESA_V01.png`; `Locaciones/P3.png`  

**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. The tools must be identical to the attached tool reference sheet: show only the items named in the description, and never copy the sheet background or layout. Macro detail shot, 100mm macro lens, slightly low angle, very shallow depth of field. The adjustable wrench exactly as on the attached wrench reference sheet (satin chrome adjustable wrench with a fixed and a sliding jaw, knurled adjusting screw, round hanging hole at the end of the handle, and a crimson red grip sleeve with a dark petrol teal band at each end as the safe grip zone; no text or scale marks) lies carelessly on the edge of the platform floor just under the lower yellow guardrail, partly overhanging the edge, in an unstable position. No hands touch it. Beyond the edge, far below and out of focus, pale gravel. Environment: the top of the yellow work platform with its guardrails and the red wellhead with valves and gauges (attached plate P3), unchanged. Light: low warm morning sun, long soft shadows, a soft cool sky fill, matching the plate. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, people, faces, hands, hands, a tool tied with a lanyard, two wrenches, striking wrench, ring spanner, hammer, green paint
```

**Texto sobre el video:** «OBJETO SUELTO»  
**Notas:** La misma llave francesa vuelve en las tomas 6, 31 y 34: aprobar esta primero.

#### SC00-04 · Toma 4 · Primer plano · 85mm · 4 s

**Locución:** «La llave empieza a caer, justo sobre su camino.»  
**Personajes:** Aníbal  
**Lugar:** P20B Playa de tubos a ras de suelo, mañana, con plataforma amarilla al fondo  
**Referencias a adjuntar (en orden):** `Personajes/Anibal.png`; `Locaciones/P20B.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, slightly low angle, shallow depth of field. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Aníbal lifts his face and looks upward and to the right, out of frame, eyes widening with sudden alarm, lips parted, brows raised; the pipe yard and the yellow platform are soft behind him. Aníbal wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the oil-field pipe yard with rows of grey drill pipes on steel racks, the clean gravel lane and the yellow work platform in the background (attached plate P20B), unchanged. Light: low early-morning sun, long soft shadows, clear pale blue sky with a soft peach horizon, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal, shouting open mouth, exaggerated cartoon expression
```

**Texto sobre el video:** —  
**Notas:** Alarma contenida, sin gesto exagerado.

#### SC00-05 · Toma 5 · Plano medio · 35mm · 4 s

**Locución:** «Aníbal lo ve, no duda y detiene a Tomás.»  
**Personajes:** Aníbal, Tomás  
**Lugar:** P20B Playa de tubos a ras de suelo, mañana, con plataforma amarilla al fondo  
**Referencias a adjuntar (en orden):** `Personajes/Anibal.png`; `Personajes/Tomas.png`; `Locaciones/P20B.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level from the side, shallow depth of field. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Aníbal, on the right, extends his arm straight in front of Tomás with an open raised palm, firm and calm; Tomás, on the left, has just stopped short, weight on his back foot, looking at Aníbal with surprise. They do not touch and nobody pushes. Aníbal wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by Aníbal and Tomás: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty; Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the oil-field pipe yard with rows of grey drill pipes on steel racks, the clean gravel lane and the yellow work platform in the background (attached plate P20B), unchanged. Light: low early-morning sun, long soft shadows, clear pale blue sky with a soft peach horizon, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal, pushing, grabbing, falling person
```

**Texto sobre el video:** «¡PARÁ!»  
**Notas:** Sin contacto físico.

#### SC00-06 · Toma 6 · Plano detalle · 100mm macro · 4 s

**Locución:** «La llave golpea el piso, donde Tomás iba a pisar.»  
**Personajes:** Tomás (solo botas)  
**Lugar:** P20B Playa de tubos a ras de suelo, mañana, con plataforma amarilla al fondo  
**Referencias a adjuntar (en orden):** `Props/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_SHEET_LLAVE_FRANCESA_V01.png`; `Locaciones/P20B.png`; frame aprobado de la toma 3 (llave)  

**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. The tools must be identical to the attached tool reference sheet: show only the items named in the description, and never copy the sheet background or layout. Macro detail shot, 100mm macro lens, ground level, shallow depth of field. On the right, only the brown leather steel-toe boots and lower legs of a young worker in a navy coverall with a silver reflective band, standing completely still. One step ahead of the boots, the adjustable wrench exactly as on the attached wrench reference sheet (satin chrome adjustable wrench with a fixed and a sliding jaw, knurled adjusting screw, round hanging hole at the end of the handle, and a crimson red grip sleeve with a dark petrol teal band at each end as the safe grip zone; no text or scale marks), is still in the air about twenty centimeters above the pale gravel, falling, sharp. Nobody is touched or hurt. Environment: the oil-field pipe yard with rows of grey drill pipes on steel racks, the clean gravel lane and the yellow work platform in the background (attached plate P20B), unchanged. Light: low early-morning sun, long soft shadows, clear pale blue sky with a soft peach horizon, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, faces, upper bodies, wrench touching the boots or legs, blood, injury, faces
```

**Texto sobre el video:** —  
**Notas:** La llave en el aire es el punto de partida del clip: el golpe y el ripio se animan. Adjuntar también el frame aprobado de la toma 3.

#### SC00-07 · Toma 7 · Primer plano · 85mm · 5 s

**Locución:** «Ese lugar se llama línea de fuego. Y estuvo a un paso.»  
**Personajes:** Tomás  
**Lugar:** P20B Playa de tubos a ras de suelo, mañana, con plataforma amarilla al fondo  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Locaciones/P20B.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás looks down toward the ground just below the frame, shoulders dropping as he lets out a breath, sobered and relieved; his eyes are about to lift to the right. The pipe racks are soft behind him. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the oil-field pipe yard with rows of grey drill pipes on steel racks, the clean gravel lane and the yellow work platform in the background (attached plate P20B), unchanged. Light: low early-morning sun, long soft shadows, clear pale blue sky with a soft peach horizon, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, tears, crying, injury
```

**Texto sobre el video:** «LÍNEA DE FUEGO»  
**Notas:** Respiro de alivio, sin dramatizar.

### SC01 · Qué es la línea de fuego

#### SC01-08 · Toma 8 · Plano medio · 35mm · 6 s

**Locución:** «La línea de fuego es donde una persona, o parte de su cuerpo, puede ser impactada.»  
**Personajes:** Gabriela, Tomás  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Personajes/Tomas.png`; `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair in a low bun with small braids and loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Gabriela stands at the rolling whiteboard on the right and draws with a black marker a very simple faceless human outline with one large arrow pointing at it; Tomás sits on a chair at the left, watching attentively. The whiteboard shows only that drawing. Both of their hands and wrists are completely bare; the only gloves in the room are one pair for each of them resting on the desk. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced (when the feet are in frame); both hands completely bare, with no gloves and no glove cuffs on the wrists; Gabriela's white vented hard hat rests on the steel desk and the work gloves beside it in plain view; no helmet on the head indoors. Tomás is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced (when the feet are in frame); both hands completely bare, with no gloves and no glove cuffs on the wrists; Tomás's cobalt-blue vented hard hat rests on the steel desk and the work gloves beside it in plain view; no helmet on the head indoors. Clear uniform worn identically by Gabriela and Tomás: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut; Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the safety corner inside the container office with the rolling whiteboard, steel desk, chairs and lockers, with every wall sign, label and sticker completely blank (attached plate P5), unchanged. Light: soft window light mixed with a ceiling fluorescent tube, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, words or letters on the whiteboard, labels, gloves or glove cuffs on the hands or arms of either person, text on the eyewash station, fire extinguisher or dispensers
```

**Texto sobre el video:** «IMPACTADA»  
**Notas:** El pizarrón solo lleva la figura y la flecha.

#### SC01-09 · Toma 9 · Infografía CG · 6 s

**Locución:** «También golpeada o atrapada por objetos, materiales o energía que se libera de golpe.»  
**Personajes:** — (sin personajes)  
**Lugar:** Sin plate (infografía CG)  
**Referencias a adjuntar (en orden):** ninguna  

**Prompt:**

```
Clean frontal 3D infographic composition, centered, soft studio lighting. On a deep dark teal background (#003745) with a subtle floor reflection, a smooth faceless matte light-grey human silhouette stands in the center. Around it, three simple threats, evenly spaced and clearly separated: above, a stylized steel wrench falling with short red motion streaks; at its left side, two flat steel plates closing toward its hand; at its right side, a soft white pressure burst coming out of a short steel pipe joint. Small red accents (#D41920) only on the threats. Keep generous empty margins for overlay text. No readable text, letters or numbers anywhere in the frame. Sober, clean 3D motion-graphics render style, matte materials, no realism of the body. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
photorealistic human, face, eyes, skin, blood, wounds, injury, organs, gore, background scenery, cluttered composition, oversaturated colors, watermark, any readable text, letters, numbers, captions, logos, garbled or pseudo-text, extra symbols, face, blood, injury, organs, text, icons with letters, people
```

**Texto sobre el video:** «GOLPEADA» «ATRAPADA»  
**Notas:** Sin plate. Los tres elementos se activan de a uno en el clip.

#### SC01-10 · Toma 10 · Plano medio · 35mm · 5 s

**Locución:** «Mantené distancia del radio de acción de cargas, herramientas, equipos y energías.»  
**Personajes:** Tomás  
**Lugar:** P19 Playa de tubos desde arriba, mañana  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Locaciones/P19.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. High-angle wide-medium shot, 35mm lens, looking down at about sixty degrees, as in the plate. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás stands completely outside the yellow painted line, at the lower left, stopped, looking at the winch inside the marked zone; the winch cable is tight. Nobody is inside the zone. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the pipe yard seen from above, with the drill pipe racks, the rectangular work zone marked with a worn yellow painted line and the winch on its yellow skid (attached plate P19), unchanged. Light: low early-morning sun, long soft shadows, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, person inside the yellow line
```

**Texto sobre el video:** «MANTENÉ DISTANCIA»  
**Notas:** Tomás afuera de la línea.

#### SC01-11 · Toma 11 · Plano detalle · 100mm macro · 5 s

**Locución:** «Para evitarlo hay controles: bloqueo, barreras de protección y buena ubicación.»  
**Personajes:** Gabriela (solo manos)  
**Lugar:** P16 Escritorio visto desde arriba  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Props/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_SHEET_HERRAMIENTAS_V02.png`; `Locaciones/P16.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. The tools must be identical to the attached tool reference sheet: show only the items named in the description, and never copy the sheet background or layout. Top-down macro shot, 100mm lens, looking straight down, shallow depth of field. Gabriela's hands only, no face: slim olive-tan hands with short natural nails, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band, bare hands, five clear fingers each. Hands only, no face. On the steel desk, three objects placed in a neat row: a red safety padlock, a miniature orange traffic cone and a small round wooden token printed with a simple faceless human silhouette. The hands gently push the token into line with the other two. Environment: the steel desk seen from directly above (attached plate P16), unchanged. Light: soft even overhead light, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated hands with soft-clay skin and natural adult proportions, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, faces in a hands-only insert, letters on the padlock or token
```

**Texto sobre el video:** «BLOQUEO» «BARRERAS» «UBICACIÓN»  
**Notas:** Manos: regenerar hasta que queden cinco dedos.

### SC02 · Antes de empezar

#### SC02-12 · Toma 12 · Plano general · 24mm · 5 s

**Locución:** «Antes de cada tarea, identificá y analizá las líneas de fuego.»  
**Personajes:** José, Tomás, Aníbal  
**Lugar:** P19 Playa de tubos desde arriba, mañana  
**Referencias a adjuntar (en orden):** `Personajes/Jose.png`; `Personajes/Tomas.png`; `Personajes/Anibal.png`; `Locaciones/P19.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. High-angle medium-wide shot, 35mm lens, looking down at about forty-five degrees. José, about 40, robust and broad-chested; tan skin, short straight black hair, dense dark eyebrows, dark brown eyes, an incipient dark beard, a severe set mouth, a stern, focused gaze; a weathered, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Just outside the yellow painted line, José stands facing Tomás and Aníbal and points upward and to one side with his right arm while the other two look where he points. Nobody is inside the marked zone. José wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow earmuffs worn over his ears exactly as on the character sheet; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; brown leather steel-toe safety boots, laced. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Aníbal wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by José and Tomás and Aníbal: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: José: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty; Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him; Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the pipe yard seen from above, with the drill pipe racks, the rectangular work zone marked with a worn yellow painted line and the winch on its yellow skid (attached plate P19), unchanged. Light: low early-morning sun, long soft shadows, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal, person inside the yellow line
```

**Texto sobre el video:** «ANTES DE CADA TAREA»  
**Notas:** Tres personajes: revisar identidad de cada uno.

#### SC02-13 · Toma 13 · Plano detalle · 100mm macro · 4 s

**Locución:** «Usá el análisis de trabajo seguro, el ATS.»  
**Personajes:** José (solo manos)  
**Lugar:** P16 Escritorio visto desde arriba  
**Referencias a adjuntar (en orden):** `Personajes/Jose.png`; `Locaciones/P16.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Top-down macro shot, 100mm lens, looking straight down. José's hands only, no face: broad tan hands with short nails, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band, bare hands, five clear fingers each. Hands only, no face. A blank paper form with rows of empty square checkboxes and plain ruled lines lies on the desk; one hand holds it flat while the other draws a check mark in one box with a pen. The paper carries no letters, words or numbers. Environment: the steel desk seen from directly above (attached plate P16), unchanged. Light: soft even overhead light, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated hands with soft-clay skin and natural adult proportions, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, faces in a hands-only insert, writing, printed words, letterhead
```

**Texto sobre el video:** «ATS»  
**Notas:** Formulario sin letras.

#### SC02-14 · Toma 14 · Primer plano · 85mm · 3 s

**Locución:** «Sumá el permiso de trabajo RO-100.»  
**Personajes:** Gabriela, José (solo manos)  
**Lugar:** P5 Rincón de seguridad del container  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Personajes/Jose.png`; `Locaciones/P5.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field, rack focus start on the paper. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair in a low bun with small braids and loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Gabriela, in the center of the frame, holds out a blank paper form toward the right edge of the frame, where only José's broad tan hand and navy coverall cuff reach to receive it; she looks toward him calmly. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced (when the feet are in frame); both hands completely bare, with no gloves and no glove cuffs on the wrists; Gabriela's white vented hard hat rests on the steel desk and the work gloves beside it in plain view; no helmet on the head indoors. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the safety corner inside the container office with the rolling whiteboard, steel desk, chairs and lockers, with every wall sign, label and sticker completely blank (attached plate P5), unchanged. Light: soft window light mixed with a ceiling fluorescent tube, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, writing on the paper, José's face
```

**Texto sobre el video:** «PERMISO RO-100»  
**Notas:** Foco inicial en la planilla.

#### SC02-15 · Toma 15 · Plano medio · 35mm · 5 s

**Locución:** «El sistema de observación preventiva, SOP, ayuda a detectar peligros y riesgos.»  
**Personajes:** Gabriela  
**Lugar:** P20B Playa de tubos a ras de suelo, mañana, con plataforma amarilla al fondo  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Locaciones/P20B.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 50mm lens, eye level, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair in a low bun with small braids and loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Gabriela stands beside a pipe rack at a safe distance, holding a rugged tablet with a blank dark screen, and looks attentively toward an operation off frame to the left. Gabriela wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the oil-field pipe yard with rows of grey drill pipes on steel racks, the clean gravel lane and the yellow work platform in the background (attached plate P20B), unchanged. Light: low early-morning sun, long soft shadows, clear pale blue sky with a soft peach horizon, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, text or icons on the tablet
```

**Texto sobre el video:** «SOP»  
**Notas:** —

#### SC02-16 · Toma 16 · Plano medio · 35mm · 5 s

**Locución:** «En cada tarea operativa se aplica un concepto: el dueño de área.»  
**Personajes:** José, Tomás  
**Lugar:** P20B Playa de tubos a ras de suelo, mañana, con plataforma amarilla al fondo  
**Referencias a adjuntar (en orden):** `Personajes/Jose.png`; `Personajes/Tomas.png`; `Locaciones/P20B.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, shallow depth of field. José, about 40, robust and broad-chested; tan skin, short straight black hair, dense dark eyebrows, dark brown eyes, an incipient dark beard, a severe set mouth, a stern, focused gaze; a weathered, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. José stands at the entrance of a small work area delimited by orange traffic cones linked with red-and-white barrier tape and sweeps his open hand along the perimeter, showing it to Tomás, who stands beside him looking at the area. José wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow earmuffs worn over his ears exactly as on the character sheet; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; brown leather steel-toe safety boots, laced. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by José and Tomás: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: José: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty; Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the oil-field pipe yard with rows of grey drill pipes on steel racks, the clean gravel lane and the yellow work platform in the background (attached plate P20B), unchanged. Light: low early-morning sun, long soft shadows, clear pale blue sky with a soft peach horizon, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, person inside the taped area
```

**Texto sobre el video:** «DUEÑO DE ÁREA»  
**Notas:** —

#### SC02-17 · Toma 17 · Primer plano · 85mm · 5 s

**Locución:** «El trabajo no comienza hasta que todos conozcan la línea de fuego.»  
**Personajes:** José  
**Lugar:** P20B Playa de tubos a ras de suelo, mañana, con plataforma amarilla al fondo  
**Referencias a adjuntar (en orden):** `Personajes/Jose.png`; `Locaciones/P20B.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field. José, about 40, robust and broad-chested; tan skin, short straight black hair, dense dark eyebrows, dark brown eyes, an incipient dark beard, a severe set mouth, a stern, focused gaze; a weathered, unglamorous face. José looks steadily from one teammate to the next, just off camera to the left, chin slightly raised, waiting for their nod, serious and attentive. José wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow earmuffs worn over his ears exactly as on the character sheet; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: José: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the oil-field pipe yard with rows of grey drill pipes on steel racks, the clean gravel lane and the yellow work platform in the background (attached plate P20B), unchanged. Light: low early-morning sun, long soft shadows, clear pale blue sky with a soft peach horizon, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «TODOS LA CONOCEN»  
**Notas:** —

#### SC02-18 · Toma 18 · Plano detalle · 100mm macro · 4 s

**Locución:** «Verificá que cada peligro tenga sus protecciones, en condiciones óptimas.»  
**Personajes:** Aníbal (solo manos)  
**Lugar:** P15 Banco de trabajo dentro del container  
**Referencias a adjuntar (en orden):** `Personajes/Anibal.png`; `Locaciones/P15.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Macro detail shot, 100mm macro lens, slightly high angle. Aníbal's hands only, no face: thick weathered brown hands with deep knuckle creases, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band, both hands wearing yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs, five clear fingers each. Hands only, no face. A small yellow sheet-metal safety guard covering a rotating coupling of a compact pump rests on the workbench; the gloved hands seat the guard and tighten one of its wing nuts. Environment: the steel workbench inside the camp storage container (attached plate P15), unchanged. Light: soft side light from the small window, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated hands with soft-clay skin and natural adult proportions, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, faces in a hands-only insert, any moustache, beard or stubble on Aníbal, rotating exposed parts, text plates on the pump
```

**Texto sobre el video:** «PROTECCIONES»  
**Notas:** Manos con guantes.

#### SC02-19 · Toma 19 · Plano detalle · 100mm macro · 5 s

**Locución:** «Revisá estado y certificación de eslingas, guinches, elevadores y herramientas.»  
**Personajes:** Gabriela (solo manos)  
**Lugar:** P15 Banco de trabajo dentro del container  
**Referencias a adjuntar (en orden):** `Personajes/Gabriela.png`; `Props/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_SHEET_HERRAMIENTAS_V02.png`; `Locaciones/P15.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. The tools must be identical to the attached tool reference sheet: show only the items named in the description, and never copy the sheet background or layout. Macro detail shot, 100mm macro lens, side angle. Gabriela's hands only, no face: slim olive-tan hands with short natural nails, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band, both hands wearing yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs, five clear fingers each. Hands only, no face. A yellow flat lifting sling with a blank white certification tag lies across the workbench next to a galvanized steel shackle; the gloved hands turn the shackle to inspect its pin. Environment: the steel workbench inside the camp storage container (attached plate P15), unchanged. Light: soft side light from the small window, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated hands with soft-clay skin and natural adult proportions, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, faces in a hands-only insert, letters or numbers on the tag or shackle
```

**Texto sobre el video:** «CERTIFICACIÓN»  
**Notas:** Etiqueta en blanco.

#### SC02-20 · Toma 20 · Plano medio · 35mm · 5 s

**Locución:** «Equipos, protecciones y barreras se inspeccionan según plan y check list.»  
**Personajes:** Aníbal, Tomás  
**Lugar:** P20B Playa de tubos a ras de suelo, mañana, con plataforma amarilla al fondo  
**Referencias a adjuntar (en orden):** `Personajes/Anibal.png`; `Personajes/Tomas.png`; `Locaciones/P20B.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level from the side, shallow depth of field. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Aníbal walks along a pipe rack and a row of barrier posts holding a clipboard with a blank checklist, looking closely at the equipment; Tomás walks one step behind him, watching. Aníbal wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by Aníbal and Tomás: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty; Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the oil-field pipe yard with rows of grey drill pipes on steel racks, the clean gravel lane and the yellow work platform in the background (attached plate P20B), unchanged. Light: low early-morning sun, long soft shadows, clear pale blue sky with a soft peach horizon, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal, writing on the clipboard
```

**Texto sobre el video:** «CHECK LIST»  
**Notas:** —

### SC03 · Dónde pararte

#### SC03-21 · Toma 21 · Plano general · 24mm · 5 s

**Locución:** «Instalá y respetá barreras y zonas de exclusión en las áreas inseguras.»  
**Personajes:** Tomás, Aníbal  
**Lugar:** P24 Zona de izaje con grúa móvil genérica, mañana  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Personajes/Anibal.png`; `Locaciones/P24.png`; frame aprobado de la toma 30 (carga, conos y cinta)  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. High-angle wide shot, 24mm lens, camera raised about four meters, looking down. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Tomás places an orange cone on the gravel while Aníbal unrolls red-and-white barrier tape between two cones, closing a wide perimeter around the parked crane. No load is suspended yet. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Aníbal wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by Tomás and Aníbal: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him; Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the lifting zone with the parked white and yellow mobile truck crane on outriggers, the pipe rack and the windsock (attached plate P24), unchanged. Light: clear early-morning sun, long soft shadows, pale blue sky, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal, suspended load, person inside the perimeter
```

**Texto sobre el video:** «BARRERAS» «ZONA DE EXCLUSIÓN»  
**Notas:** La plate está a ras de suelo: pedir la cámara elevada y revisar que la grúa no cambie. Si la cambia, bajar a plano general a la altura de los ojos.

#### SC03-22 · Toma 22 · Plano medio · 35mm · 5 s

**Locución:** «Si no sos imprescindible, quedate fuera de la línea de fuego.»  
**Personajes:** Aníbal, Tomás, Silvana  
**Lugar:** P24 Zona de izaje con grúa móvil genérica, mañana  
**Referencias a adjuntar (en orden):** `Personajes/Anibal.png`; `Personajes/Silvana.png`; `Personajes/Tomas.png`; `Locaciones/P24.png`; frame aprobado de la toma 30 (carga, conos y cinta)  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium-wide shot, 35mm lens, eye level, shallow depth of field. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Silvana, 44, medium height, slim and strong; olive skin with fine lines around the eyes and mouth, dark brown eyes, thin straight eyebrows, dark brown hair pulled back under the helmet with a few loose wisps falling at the temples, a calm closed-lip half-smile; a weathered, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. In the foreground, outside a line of orange traffic cones linked with red-and-white barrier tape, Silvana and Tomás wait side by side watching; farther inside the perimeter, only Aníbal works, giving a hand signal to the crane. A bundle of five grey steel drill pipes about six meters long, strapped with two yellow round slings and hanging level from the crane hook block, sits just above the gravel near him. Aníbal wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Silvana wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; black knit-and-leather work gloves with grey cuffs and yellow pads on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by Aníbal and Silvana and Tomás: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty; Silvana: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut; Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the lifting zone with the parked white and yellow mobile truck crane on outriggers, the pipe rack and the windsock (attached plate P24), unchanged. Light: clear early-morning sun, long soft shadows, pale blue sky, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal, two people inside the perimeter, person under the load
```

**Texto sobre el video:** «SOLO IMPRESCINDIBLES»  
**Notas:** Tres personajes.

#### SC03-23 · Toma 23 · Primer plano · 85mm · 4 s

**Locución:** «Buscá una posición que evite la caída de objetos.»  
**Personajes:** Tomás  
**Lugar:** P24 Zona de izaje con grúa móvil genérica, mañana  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Locaciones/P24.png`; frame aprobado de la toma 30 (carga, conos y cinta)  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, low angle, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás tilts his head up toward the sky and begins a step to his left; high above and behind him, completely out of focus, hangs a bundle of five grey steel drill pipes about six meters long, strapped with two yellow round slings and hanging level from the crane hook block. He is clearly not under it. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the lifting zone with the parked white and yellow mobile truck crane on outriggers, the pipe rack and the windsock (attached plate P24), unchanged. Light: clear early-morning sun, long soft shadows, pale blue sky, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, load directly above his head
```

**Texto sobre el video:** «OBJETOS QUE CAEN»  
**Notas:** La carga desenfocada va a un costado, nunca sobre la cabeza.

#### SC03-24 · Toma 24 · Plano general · 24mm · 4 s

**Locución:** «También los objetos que se mueven.»  
**Personajes:** Tomás  
**Lugar:** P21C Playa de maniobras del campamento, mañana, sin vehículos  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Locaciones/P21C.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Wide shot, 24mm lens, eye level, deep focus. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. A generic yellow forklift with no brand, its cage top about one and a quarter times the height of an adult, drives slowly across the middle of the yard carrying a wooden pallet with crates; a small anonymous operator in a navy coverall and white hard hat sits inside, face not legible. Tomás stands still on the far right, well away from the forklift path, watching it. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the vehicle maneuvering yard with the white trailer, signpost with blank sign, amber beacon pole and orange cones (attached plate P21C), unchanged. Light: early low sun near the horizon, soft cool sky fill, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, person in front of the forklift, giant or miniature vehicle, brand lettering
```

**Texto sobre el video:** «OBJETOS EN MOVIMIENTO»  
**Notas:** Revisar escala del autoelevador.

#### SC03-25 · Toma 25 · Plano medio · 35mm · 4 s

**Locución:** «Y los vehículos: nunca te pares donde puedan alcanzarte.»  
**Personajes:** Silvana  
**Lugar:** P21C Playa de maniobras del campamento, mañana, sin vehículos  
**Referencias a adjuntar (en orden):** `Personajes/Silvana.png`; `Locaciones/P21C.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, shallow depth of field. Silvana, 44, medium height, slim and strong; olive skin with fine lines around the eyes and mouth, dark brown eyes, thin straight eyebrows, dark brown hair pulled back under the helmet with a few loose wisps falling at the temples, a calm closed-lip half-smile; a weathered, unglamorous face. Silvana stands in the foreground on the left, clear of the route, in full view of the driver, with one hand raised as a signal; behind her to the right a generic white tanker truck with a cylindrical steel tank, its cab roof about twice the height of an adult, maneuvers slowly; the anonymous driver is only a soft shape behind the windshield. Silvana wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; black knit-and-leather work gloves with grey cuffs and yellow pads on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Silvana: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the vehicle maneuvering yard with the white trailer, signpost with blank sign, amber beacon pole and orange cones (attached plate P21C), unchanged. Light: early low sun near the horizon, soft cool sky fill, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, person behind the truck, brand lettering, giant or miniature vehicle
```

**Texto sobre el video:** «VEHÍCULOS»  
**Notas:** Revisar escala del camión.

#### SC03-26 · Toma 26 · Plano detalle · 100mm macro · 5 s

**Locución:** «Frente a la presión, ubicate donde una liberación repentina no te alcance.»  
**Personajes:** Silvana (solo manos)  
**Lugar:** P3 Tope de plataforma con cabezal de pozo, válvulas y manómetros  
**Referencias a adjuntar (en orden):** `Personajes/Silvana.png`; `Locaciones/P3.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Macro detail shot, 100mm macro lens, side angle, very shallow depth of field. Silvana's hands only, no face: slim strong olive hands with fine lines, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band, both hands wearing black knit-and-leather work gloves with grey cuffs and yellow pads, five clear fingers each. Hands only, no face. Close on a round steel pressure gauge with a blank dial without numbers on the red wellhead and the steel pressure line leaving it; one gloved hand points flat toward the side area, away from the line of the fittings, without touching them. Environment: the top of the yellow work platform with its guardrails and the red wellhead with valves and gauges (attached plate P3), unchanged. Light: low warm morning sun, long soft shadows, a soft cool sky fill, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated hands with soft-clay skin and natural adult proportions, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, faces in a hands-only insert, numbers on the gauge, steam, leak
```

**Texto sobre el video:** «LIBERACIÓN DE PRESIÓN»  
**Notas:** Cuadrante sin números.

#### SC03-27 · Toma 27 · Primer plano · 85mm · 4 s

**Locución:** «Nunca trabajes debajo de una carga suspendida.»  
**Personajes:** Aníbal  
**Lugar:** P24 Zona de izaje con grúa móvil genérica, mañana  
**Referencias a adjuntar (en orden):** `Personajes/Anibal.png`; `Locaciones/P24.png`; frame aprobado de la toma 30 (carga, conos y cinta)  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, low angle looking up, shallow depth of field. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Aníbal shakes his head with a firm, calm expression and points down and to the side with his gloved index finger toward the ground below a suspended load, out of frame; high above and behind him, softly out of focus, part of the hanging pipe bundle. Aníbal wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the lifting zone with the parked white and yellow mobile truck crane on outriggers, the pipe rack and the windsock (attached plate P24), unchanged. Light: clear early-morning sun, long soft shadows, pale blue sky, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal, Aníbal under the load, angry shouting
```

**Texto sobre el video:** «NUNCA BAJO LA CARGA»  
**Notas:** —

#### SC03-28 · Toma 28 · Plano general · 24mm · 4 s

**Locución:** «Ni dentro del radio de giro de una maquinaria.»  
**Personajes:** José (figura chica), Aníbal (figura chica), Tomás (figura chica)  
**Lugar:** P24 Zona de izaje con grúa móvil genérica, mañana  
**Referencias a adjuntar (en orden):** `Personajes/Jose.png`; `Personajes/Anibal.png`; `Personajes/Tomas.png`; `Locaciones/P24.png`; frame aprobado de la toma 30 (carga, conos y cinta)  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Wide shot, 24mm lens, eye level, deep focus. Small figures, faces not legible, each with the identity of the attached sheets, all in the same navy coverall with silver reflective bands: a stocky supervisor with a white hard hat; a heavy-set older man with a completely clean-shaven face (no moustache, no stubble, bare upper lip) and a white hard hat; a lean young man with a cobalt-blue hard hat. The crane has swung its boom holding a bundle of five grey steel drill pipes about six meters long, strapped with two yellow round slings and hanging level from the crane hook block; a wide curved arc of orange traffic cones linked with red-and-white barrier tape on the gravel marks its full swing radius, and the three workers stand together well outside that arc, watching. Environment: the lifting zone with the parked white and yellow mobile truck crane on outriggers, the pipe rack and the windsock (attached plate P24), unchanged. Light: clear early-morning sun, long soft shadows, pale blue sky, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal, person inside the arc
```

**Texto sobre el video:** «RADIO DE GIRO»  
**Notas:** Figuras chicas.

#### SC03-29 · Toma 29 · Plano medio · 35mm · 5 s

**Locución:** «Jamás te expongas en los puntos ciegos de vehículos o equipos móviles.»  
**Personajes:** Tomás (en el espejo)  
**Lugar:** P14 Cabina de camioneta  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Locaciones/P14.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Point-of-view shot from the driver seat, 35mm lens, interior of the cab. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Looking from the driver seat toward the right side mirror outside the passenger window: Tomás appears small and clearly reflected in that mirror, just stepping into view on the gravel behind the truck, looking toward the mirror with one hand raised. No driver is visible. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the pickup truck cab seen from inside, with the steering wheel, windshield and side mirrors (attached plate P14), unchanged. Light: clear daylight through the windshield and side windows, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, driver face, manufacturer emblem on the steering wheel, Tomás inside the cab
```

**Texto sobre el video:** «PUNTO CIEGO»  
**Notas:** Si el reflejo no sale, generar a Tomás apenas visible en el borde del espejo.

#### SC03-30 · Toma 30 · Plano medio · 35mm · 5 s

**Locución:** «Manipulá cargas y herramientas con sogas, pértigas o extractores.»  
**Personajes:** Tomás, Aníbal  
**Lugar:** P24 Zona de izaje con grúa móvil genérica, mañana  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Personajes/Anibal.png`; `Props/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_SHEET_HERRAMIENTAS_V02.png`; `Locaciones/P24.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. The tools must be identical to the attached tool reference sheet: show only the items named in the description, and never copy the sheet background or layout. Medium-wide shot, 35mm lens, eye level, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. A bundle of five grey steel drill pipes about six meters long, strapped with two yellow round slings and hanging level from the crane hook block, floats about one meter above the gravel inside a perimeter of orange traffic cones linked with red-and-white barrier tape. Tomás, standing a few meters away to the side, guides it with the blue tagline rope, taut, hooked to one of the yellow slings and held with both hands; farther back Aníbal directs the maneuver with a hand signal. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Aníbal wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by Tomás and Aníbal: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him; Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the lifting zone with the parked white and yellow mobile truck crane on outriggers, the pipe rack and the windsock (attached plate P24), unchanged. Light: clear early-morning sun, long soft shadows, pale blue sky, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal, hands touching the pipes, person under the load
```

**Texto sobre el video:** «SOGAS» «PÉRTIGAS» «EXTRACTORES»  
**Notas:** Toma maestra del izaje: fija carga, conos, cinta y soga. Generarla primera entre las de P24.

#### SC03-31 · Toma 31 · Plano detalle · 100mm macro · 5 s

**Locución:** «Tomá cada herramienta por su zona de agarre seguro.»  
**Personajes:** Tomás (solo manos)  
**Lugar:** P15 Banco de trabajo dentro del container  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Props/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_SHEET_LLAVE_FRANCESA_V01.png`; `Locaciones/P15.png`; frame aprobado de la toma 3 (llave)  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. The tools must be identical to the attached tool reference sheet: show only the items named in the description, and never copy the sheet background or layout. Macro detail shot, 100mm macro lens, slightly high angle. Tomás's hands only, no face: lean brown hands with long fingers, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band, both hands wearing yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand, five clear fingers each. Hands only, no face. On the workbench lies the adjustable wrench exactly as on the attached wrench reference sheet (satin chrome adjustable wrench with a fixed and a sliding jaw, knurled adjusting screw, round hanging hole at the end of the handle, and a crimson red grip sleeve with a dark petrol teal band at each end as the safe grip zone; no text or scale marks); one gloved hand closes around it exactly on the red grip sleeve. Environment: the steel workbench inside the camp storage container (attached plate P15), unchanged. Light: soft side light from the small window, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated hands with soft-clay skin and natural adult proportions, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, faces in a hands-only insert, hand on the chrome head or jaws
```

**Texto sobre el video:** «AGARRE SEGURO»  
**Notas:** Misma llave que la toma 3: adjuntar ese frame.

### SC04 · Energías y objetos sueltos

#### SC04-32 · Toma 32 · Plano medio · 35mm · 5 s

**Locución:** «Antes de intervenir un equipo, Silvana aplica el aislamiento de energías.»  
**Personajes:** Silvana, Tomás (al fondo, desenfocado)  
**Lugar:** P3 Tope de plataforma con cabezal de pozo, válvulas y manómetros  
**Referencias a adjuntar (en orden):** `Personajes/Silvana.png`; `Personajes/Tomas.png`; `Locaciones/P3.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 50mm lens, eye level, shallow depth of field. Silvana, 44, medium height, slim and strong; olive skin with fine lines around the eyes and mouth, dark brown eyes, thin straight eyebrows, dark brown hair pulled back under the helmet with a few loose wisps falling at the temples, a calm closed-lip half-smile; a weathered, unglamorous face. Secondary figure, only as described in the action, with the identity of the attached sheet and in the same coverall: Tomás, a lean young man with a cobalt-blue hard hat. Silvana turns a red valve wheel on the wellhead with both hands, below the pressure gauge and without touching it, her eyes on the gauge; its dial is plain white with only small tick marks and no numbers, letters or words; Tomás stands behind her to the side, softly out of focus, watching from a safe distance. Silvana wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; black knit-and-leather work gloves with grey cuffs and yellow pads on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by Silvana and Tomás: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Silvana: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the top of the yellow work platform with its guardrails and the red wellhead with valves and gauges (attached plate P3), unchanged. Light: low warm morning sun, long soft shadows, a soft cool sky fill, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, numbers or words on the gauge dial, steam, leak
```

**Texto sobre el video:** «AISLAMIENTO DE ENERGÍAS»  
**Notas:** Fija casco y guantes de Silvana.

#### SC04-33 · Toma 33 · Plano detalle · 100mm macro · 4 s

**Locución:** «Bloqueá y etiquetá como si tu vida dependiera de eso.»  
**Personajes:** Silvana (solo manos)  
**Lugar:** P3 Tope de plataforma con cabezal de pozo, válvulas y manómetros  
**Referencias a adjuntar (en orden):** `Personajes/Silvana.png`; `Props/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_SHEET_HERRAMIENTAS_V02.png`; `Locaciones/P3.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. The tools must be identical to the attached tool reference sheet: show only the items named in the description, and never copy the sheet background or layout. Macro detail shot, 100mm macro lens, side angle, very shallow depth of field. Silvana's hands only, no face: slim strong olive hands with fine lines, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band, both hands wearing black knit-and-leather work gloves with grey cuffs and yellow pads, five clear fingers each. Hands only, no face. The gloved hands close a red safety lockout padlock through the closed red valve wheel of the wellhead; a blank red-and-white lockout tag with no writing hangs from it. Environment: the top of the yellow work platform with its guardrails and the red wellhead with valves and gauges (attached plate P3), unchanged. Light: low warm morning sun, long soft shadows, a soft cool sky fill, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated hands with soft-clay skin and natural adult proportions, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, faces in a hands-only insert, writing on the tag
```

**Texto sobre el video:** «BLOQUEÁ Y ETIQUETÁ»  
**Notas:** Tarjeta en blanco.

#### SC04-34 · Toma 34 · Primer plano · 85mm · 3 s

**Locución:** «Lo que está suelto, se asegura.»  
**Personajes:** Tomás  
**Lugar:** P3 Tope de plataforma con cabezal de pozo, válvulas y manómetros  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Props/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_SHEET_LLAVE_FRANCESA_V01.png`; `Locaciones/P3.png`; frame aprobado de la toma 3 (llave)  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. The tools must be identical to the attached tool reference sheet: show only the items named in the description, and never copy the sheet background or layout. Close-up, 85mm lens, eye level, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás, focused, clips a short tool lanyard that holds the adjustable wrench onto the yellow guardrail beside him; the red grip sleeve of the wrench is visible at the bottom of the frame. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the top of the yellow work platform with its guardrails and the red wellhead with valves and gauges (attached plate P3), unchanged. Light: low warm morning sun, long soft shadows, a soft cool sky fill, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, loose tool
```

**Texto sobre el video:** «ASEGURAR»  
**Notas:** —

#### SC04-35 · Toma 35 · Plano medio · 35mm · 5 s

**Locución:** «Y se informa: avisá sobre cualquier objeto que pueda caer.»  
**Personajes:** Tomás, Aníbal (figura chica)  
**Lugar:** P3 Tope de plataforma con cabezal de pozo, válvulas y manómetros  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Personajes/Anibal.png`; `Props/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_SHEET_HERRAMIENTAS_V02.png`; `Locaciones/P3.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. The tools must be identical to the attached tool reference sheet: show only the items named in the description, and never copy the sheet background or layout. Medium shot, 35mm lens, slightly high angle from the platform, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Secondary figure, only as described in the action, with the identity of the attached sheet and in the same coverall: Aníbal, a heavy-set older man with a completely clean-shaven face (no moustache, no stubble, bare upper lip) and a white hard hat. Tomás speaks into a generic black handheld two-way radio with a blank screen held in his left hand and points with his right arm down over the guardrail; far below on the ground, small and soft, Aníbal looks up and raises one hand in reply. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by Tomás and Aníbal: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the top of the yellow work platform with its guardrails and the red wellhead with valves and gauges (attached plate P3), unchanged. Light: low warm morning sun, long soft shadows, a soft cool sky fill, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal, brand on the radio, Tomás leaning over the guardrail
```

**Texto sobre el video:** «INFORMAR»  
**Notas:** —

### SC05 · La autoridad para parar

#### SC05-36 · Toma 36 · Plano general · 24mm · 4 s

**Locución:** «De repente cambia el viento y la carga se balancea.»  
**Personajes:** José (figura chica), Aníbal (figura chica), Tomás (figura chica)  
**Lugar:** P24 Zona de izaje con grúa móvil genérica, mañana  
**Referencias a adjuntar (en orden):** `Personajes/Jose.png`; `Personajes/Anibal.png`; `Personajes/Tomas.png`; `Locaciones/P24.png`; frame aprobado de la toma 30 (carga, conos y cinta)  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Wide shot, 24mm lens, eye level, deep focus. Small figures, faces not legible, each with the identity of the attached sheets, all in the same navy coverall with silver reflective bands: a stocky supervisor with a white hard hat; a heavy-set older man with a completely clean-shaven face (no moustache, no stubble, bare upper lip) and a white hard hat; a lean young man with a cobalt-blue hard hat. The orange-and-white windsock stands out horizontally, filled by a gust of wind; a bundle of five grey steel drill pipes about six meters long, strapped with two yellow round slings and hanging level from the crane hook block, swings slightly off vertical. The three workers stand together well outside a perimeter of orange traffic cones linked with red-and-white barrier tape, watching. Environment: the lifting zone with the parked white and yellow mobile truck crane on outriggers, the pipe rack and the windsock (attached plate P24), unchanged. Light: clear early-morning sun, long soft shadows, pale blue sky, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal, person near the load, storm clouds, flying debris
```

**Texto sobre el video:** —  
**Notas:** Viento solo en la manga y la carga.

#### SC05-37 · Toma 37 · Primer plano · 85mm · 4 s

**Locución:** «Tomás tiene una duda. Y no se la guarda.»  
**Personajes:** Tomás  
**Lugar:** P24 Zona de izaje con grúa móvil genérica, mañana  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Locaciones/P24.png`; frame aprobado de la toma 30 (carga, conos y cinta)  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás swallows and raises his gloved open hand beside his face, palm forward, eyes fixed on someone just off camera, nervous but determined; the crane is soft behind him. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the lifting zone with the parked white and yellow mobile truck crane on outriggers, the pipe rack and the windsock (attached plate P24), unchanged. Light: clear early-morning sun, long soft shadows, pale blue sky, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** —  
**Notas:** —

#### SC05-38 · Toma 38 · Plano medio · 35mm · 6 s

**Locución:** «Es la PL-05: ante la duda, parar, informar y tomar acción.»  
**Personajes:** Tomás, José  
**Lugar:** P24 Zona de izaje con grúa móvil genérica, mañana  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Personajes/Jose.png`; `Locaciones/P24.png`; frame aprobado de la toma 30 (carga, conos y cinta)  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. José, about 40, robust and broad-chested; tan skin, short straight black hair, dense dark eyebrows, dark brown eyes, an incipient dark beard, a severe set mouth, a stern, focused gaze; a weathered, unglamorous face. Tomás points toward the filled windsock in the background while José listens beside him, one hand raised flat toward the crane to hold the maneuver. A bundle of five grey steel drill pipes about six meters long, strapped with two yellow round slings and hanging level from the crane hook block, rests still just above the ground, away from them. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. José wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow earmuffs worn over his ears exactly as on the character sheet; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; brown leather steel-toe safety boots, laced. Clear uniform worn identically by Tomás and José: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him; José: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the lifting zone with the parked white and yellow mobile truck crane on outriggers, the pipe rack and the windsock (attached plate P24), unchanged. Light: clear early-morning sun, long soft shadows, pale blue sky, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, person under the load
```

**Texto sobre el video:** «PARAR» «INFORMAR» «ACTUAR»  
**Notas:** —

#### SC05-39 · Toma 39 · Plano medio · 35mm · 5 s

**Locución:** «Si las condiciones cambian, se para y se vuelve a evaluar.»  
**Personajes:** José, Tomás, Aníbal  
**Lugar:** P24 Zona de izaje con grúa móvil genérica, mañana  
**Referencias a adjuntar (en orden):** `Personajes/Jose.png`; `Personajes/Tomas.png`; `Personajes/Anibal.png`; `Locaciones/P24.png`; frame aprobado de la toma 30 (carga, conos y cinta)  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level from the side, shallow depth of field. José, about 40, robust and broad-chested; tan skin, short straight black hair, dense dark eyebrows, dark brown eyes, an incipient dark beard, a severe set mouth, a stern, focused gaze; a weathered, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. The three stand together just outside the line of orange traffic cones linked with red-and-white barrier tape, heads close over a clipboard with a blank form held by José, reviewing the maneuver again. José wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow earmuffs worn over his ears exactly as on the character sheet; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; brown leather steel-toe safety boots, laced. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Aníbal wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by José and Tomás and Aníbal: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: José: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty; Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him; Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the lifting zone with the parked white and yellow mobile truck crane on outriggers, the pipe rack and the windsock (attached plate P24), unchanged. Light: clear early-morning sun, long soft shadows, pale blue sky, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal, writing on the form
```

**Texto sobre el video:** «VOLVER A EVALUAR»  
**Notas:** Tres personajes.

#### SC05-40 · Toma 40 · Primer plano · 85mm · 5 s

**Locución:** «Todos están autorizados a detener una tarea insegura. Vos también.»  
**Personajes:** José, Tomás  
**Lugar:** P24 Zona de izaje con grúa móvil genérica, mañana  
**Referencias a adjuntar (en orden):** `Personajes/Jose.png`; `Personajes/Tomas.png`; `Locaciones/P24.png`; frame aprobado de la toma 30 (carga, conos y cinta)  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up two-shot, 85mm lens, eye level, shallow depth of field. José, about 40, robust and broad-chested; tan skin, short straight black hair, dense dark eyebrows, dark brown eyes, an incipient dark beard, a severe set mouth, a stern, focused gaze; a weathered, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. José, on the left, nods with a rare warm half-smile and rests his gloved hand on Tomás's shoulder; Tomás looks back at him, relieved and confident. José wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow earmuffs worn over his ears exactly as on the character sheet; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; brown leather steel-toe safety boots, laced. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by José and Tomás: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: José: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty; Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the lifting zone with the parked white and yellow mobile truck crane on outriggers, the pipe rack and the windsock (attached plate P24), unchanged. Light: clear early-morning sun, long soft shadows, pale blue sky, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «VOS TAMBIÉN»  
**Notas:** —

### SC06 · Autocuidado

#### SC06-41 · Toma 41 · Primer plano · 85mm · 5 s

**Locución:** «Autocuidado es todo lo que razonablemente podés hacer para no accidentarte.»  
**Personajes:** Aníbal  
**Lugar:** P8 Explanada de ripio del campamento  
**Referencias a adjuntar (en orden):** `Personajes/Anibal.png`; `Locaciones/P8.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Aníbal adjusts the brim of his hard hat with one gloved hand and looks slightly past the camera, calm and thoughtful. Aníbal wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the camp gravel yard beside the long white trailer with dark green trim, bench and red extinguisher cart (attached plate P8), unchanged. Light: soft warm low sun, light haze, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal
```

**Texto sobre el video:** «AUTOCUIDADO»  
**Notas:** —

#### SC06-42 · Toma 42 · Plano general · 24mm · 4 s

**Locución:** «Estate siempre alerta: mirá el área por donde te movés.»  
**Personajes:** Tomás  
**Lugar:** P20B Playa de tubos a ras de suelo, mañana, con plataforma amarilla al fondo  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Locaciones/P20B.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Wide shot, 24mm lens, eye level, deep focus. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás has stopped at the start of the gravel lane between the pipe racks and turns his head to look to one side before crossing, attentive; the yellow platform stands behind. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the oil-field pipe yard with rows of grey drill pipes on steel racks, the clean gravel lane and the yellow work platform in the background (attached plate P20B), unchanged. Light: low early-morning sun, long soft shadows, clear pale blue sky with a soft peach horizon, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «SIEMPRE ALERTA»  
**Notas:** —

#### SC06-43 · Toma 43 · Plano detalle · 100mm macro · 3 s

**Locución:** «Mantené el orden y la limpieza.»  
**Personajes:** Aníbal (solo manos)  
**Lugar:** P15 Banco de trabajo dentro del container  
**Referencias a adjuntar (en orden):** `Personajes/Anibal.png`; `Locaciones/P15.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Macro detail shot, 100mm macro lens, side angle. Aníbal's hands only, no face: thick weathered brown hands with deep knuckle creases, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band, both hands wearing yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs, five clear fingers each. Hands only, no face. The gloved hands coil a black rubber hose into neat loops on the workbench; a few hand tools are lined up in order beside it and the rest of the bench is clean. Environment: the steel workbench inside the camp storage container (attached plate P15), unchanged. Light: soft side light from the small window, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated hands with soft-clay skin and natural adult proportions, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, faces in a hands-only insert, any moustache, beard or stubble on Aníbal, clutter, oil spill
```

**Texto sobre el video:** «ORDEN Y LIMPIEZA»  
**Notas:** —

#### SC06-44 · Toma 44 · Plano medio · 35mm · 4 s

**Locución:** «Adoptá una postura segura para tu cuerpo.»  
**Personajes:** Tomás  
**Lugar:** P8 Explanada de ripio del campamento  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Locaciones/P8.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium full shot, 35mm lens, exact side profile, eye level. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás, seen in profile, lifts a plain cardboard box from the ground with knees well bent, back straight and the box close to his body. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the camp gravel yard beside the long white trailer with dark green trim, bench and red extinguisher cart (attached plate P8), unchanged. Light: soft warm low sun, light haze, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, bent rounded back, printed box
```

**Texto sobre el video:** «POSTURA SEGURA»  
**Notas:** Postura correcta: espalda recta y rodillas flexionadas.

#### SC06-45 · Toma 45 · Plano detalle · 100mm macro · 4 s

**Locución:** «Identificá los peligros y usá el EPP adecuado.»  
**Personajes:** Tomás (solo manos)  
**Lugar:** P4 Vestuario del campamento  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Locaciones/P4.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Macro detail shot, 100mm macro lens, high angle. Tomás's hands only, no face: lean brown hands with long fingers, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band, bare hands, five clear fingers each. Hands only, no face. On the wooden bench: a cobalt-blue vented hard hat with yellow earmuffs, clear wraparound safety glasses and a pair of yellow work gloves with lime-green pads; the hands straighten the gloves next to the glasses. Environment: the camp locker room with grey lockers and wooden bench (attached plate P4), unchanged. Light: soft window light mixed with a ceiling fluorescent tube, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated hands with soft-clay skin and natural adult proportions, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, faces in a hands-only insert, text on the helmet
```

**Texto sobre el video:** «EPP»  
**Notas:** —

#### SC06-46 · Toma 46 · Plano medio · 35mm · 5 s

**Locución:** «Si la tarea no sale como estaba planeada, detenete, pensá y recién actuá.»  
**Personajes:** Aníbal  
**Lugar:** P20B Playa de tubos a ras de suelo, mañana, con plataforma amarilla al fondo  
**Referencias a adjuntar (en orden):** `Personajes/Anibal.png`; `Locaciones/P20B.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye level, shallow depth of field. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Aníbal has set a hand tool down on a pipe rack and stands still with his hands on his hips, looking over the whole work area, thinking before continuing. Aníbal wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the oil-field pipe yard with rows of grey drill pipes on steel racks, the clean gravel lane and the yellow work platform in the background (attached plate P20B), unchanged. Light: low early-morning sun, long soft shadows, clear pale blue sky with a soft peach horizon, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal
```

**Texto sobre el video:** «DETENETE · PENSÁ · ACTUÁ»  
**Notas:** —

#### SC06-47 · Toma 47 · Primer plano · 85mm · 4 s

**Locución:** «Y sabé qué hacer en caso de emergencia.»  
**Personajes:** Silvana  
**Lugar:** P6 Pasillo de paneles del módulo de capacitación  
**Referencias a adjuntar (en orden):** `Personajes/Silvana.png`; `Locaciones/P6.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field, focus starting on the wall panel. Silvana, 44, medium height, slim and strong; olive skin with fine lines around the eyes and mouth, dark brown eyes, thin straight eyebrows, dark brown hair pulled back under the helmet with a few loose wisps falling at the temples, a calm closed-lip half-smile; a weathered, unglamorous face. Silvana points with a bare index finger at a wall panel that shows only a simple diagram of white arrows and plain boxes with no words, and looks toward the camera side, calm and sure. Silvana is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced (when the feet are in frame); both hands completely bare, with no gloves and no glove cuffs on the wrists; Silvana's white vented hard hat is held under the left arm and the work gloves beside it in plain view; no helmet on the head indoors. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Silvana: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the training-module corridor with its row of blank wall panels (attached plate P6), unchanged. Light: bright even fluorescent light, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, words or numbers on the panel
```

**Texto sobre el video:** «EMERGENCIAS»  
**Notas:** Diagrama sin letras.

### SC07 · Errores frecuentes y cierre

#### SC07-48 · Toma 48 · Plano general · 24mm · 6 s

**Locución:** «Error: pararte bajo la carga. Correcto: quedarte afuera y guiarla con soga.»  
**Personajes:** Tomás  
**Lugar:** P24 Zona de izaje con grúa móvil genérica, mañana  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Props/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_SHEET_HERRAMIENTAS_V02.png`; `Locaciones/P24.png`; frame aprobado de la toma 30 (carga, conos y cinta)  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. The tools must be identical to the attached tool reference sheet: show only the items named in the description, and never copy the sheet background or layout. Vertical split-screen composition with a thin clean white dividing line, wide shot, 24mm lens, same camera position and framing in both halves. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. The same worker, Tomás, appears once in each half. Left half: he stands directly under a bundle of five grey steel drill pipes about six meters long, strapped with two yellow round slings and hanging level from the crane hook block, and stays completely motionless; he is looking down at his gloves, unaware. Right half: he stands well outside a line of orange traffic cones linked with red-and-white barrier tape, guiding the same still load from a distance with a taut blue rope tagline. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the lifting zone with the parked white and yellow mobile truck crane on outriggers, the pipe rack and the windsock (attached plate P24), unchanged. Light: clear early-morning sun, long soft shadows, pale blue sky, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, load falling, injury, icons, crosses, check marks, uneven halves
```

**Texto sobre el video:** «INCORRECTO» «CORRECTO»  
**Notas:** Una sola imagen. Cruz y tilde en posproducción. Regenerar hasta que las mitades coincidan. `[A CONFIRMAR · HSE]`

#### SC07-49 · Toma 49 · Primer plano · 85mm · 5 s

**Locución:** «Error: callar la duda. Correcto: parar, informar y actuar.»  
**Personajes:** Tomás  
**Lugar:** P24 Zona de izaje con grúa móvil genérica, mañana  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Locaciones/P24.png`; frame aprobado de la toma 30 (carga, conos y cinta)  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Vertical split-screen composition with a thin clean white dividing line, close-up, 85mm lens, identical framing in both halves. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. The same worker, Tomás, appears once in each half in the same position. Left half: he lowers his eyes and keeps his mouth closed, hands down, hesitating in silence. Right half: he raises his gloved open hand beside his face, looking straight ahead with determination. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the lifting zone with the parked white and yellow mobile truck crane on outriggers, the pipe rack and the windsock (attached plate P24), unchanged. Light: clear early-morning sun, long soft shadows, pale blue sky, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, icons, crosses, check marks, uneven halves
```

**Texto sobre el video:** «INCORRECTO» «CORRECTO»  
**Notas:** Una sola imagen, mismo encuadre.

#### SC07-50 · Toma 50 · Primer plano · 85mm · 5 s

**Locución:** «Compartí estas reglas: todo el equipo las tiene que conocer y cumplir.»  
**Personajes:** Silvana, Aníbal (al fondo, desenfocado), José (al fondo, desenfocado)  
**Lugar:** P8 Explanada de ripio del campamento  
**Referencias a adjuntar (en orden):** `Personajes/Silvana.png`; `Personajes/Anibal.png`; `Personajes/Jose.png`; `Locaciones/P8.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye level, shallow depth of field. Silvana, 44, medium height, slim and strong; olive skin with fine lines around the eyes and mouth, dark brown eyes, thin straight eyebrows, dark brown hair pulled back under the helmet with a few loose wisps falling at the temples, a calm closed-lip half-smile; a weathered, unglamorous face. Secondary figure, only as described in the action, with the identity of the attached sheet and in the same coverall: Aníbal, a heavy-set older man with a completely clean-shaven face (no moustache, no stubble, bare upper lip) and a white hard hat. Secondary figure, only as described in the action, with the identity of the attached sheet and in the same coverall: José, a stocky supervisor with a white hard hat. Silvana explains something to her team with both gloved hands in a calm open gesture; behind her, softly out of focus, Aníbal and José listen and nod. Silvana wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; black knit-and-leather work gloves with grey cuffs and yellow pads on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by Silvana and Aníbal and José: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Silvana: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the camp gravel yard beside the long white trailer with dark green trim, bench and red extinguisher cart (attached plate P8), unchanged. Light: soft warm low sun, light haze, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal
```

**Texto sobre el video:** «COMUNICÁ LA REGLA»  
**Notas:** —

#### SC07-51 · Toma 51 · Plano general · 24mm · 6 s

**Locución:** «Cumplir las reglas inquebrantables es volver a casa sano y salvo.»  
**Personajes:** Aníbal (figura chica), Silvana (figura chica), José (figura chica), Tomás (figura chica)  
**Lugar:** P1 Yacimiento al amanecer, vista elevada  
**Referencias a adjuntar (en orden):** `Personajes/Anibal.png`; `Personajes/Silvana.png`; `Personajes/Jose.png`; `Personajes/Tomas.png`; `Locaciones/P1.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. High-angle wide shot, 24mm lens, deep focus, as in the plate. Small figures, faces not legible, each with the identity of the attached sheets, all in the same navy coverall with silver reflective bands: a heavy-set older man with a completely clean-shaven face (no moustache, no stubble, bare upper lip) and a white hard hat; a slim woman with a white hard hat; a stocky supervisor with a white hard hat; a lean young man with a cobalt-blue hard hat. Four small figures walk together along the gravel road toward the white camp trailers, seen from behind, relaxed, the workover rig and pumpjack behind them in warm evening light. Environment: the oil field with pumpjack, workover rig and white camp trailers seen from a high viewpoint (attached plate P1), unchanged. Light: low warm golden-hour light near the horizon, soft pink and blue sky, long shadows, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols, any moustache, beard or stubble on Aníbal, close figures, faces
```

**Texto sobre el video:** «SANO Y SALVO A CASA»  
**Notas:** Figuras muy chicas; el dolly out se hace en el clip.

#### SC07-52 · Toma 52 · Primer plano · 85mm · 4 s

**Locución:** «Antes de moverte, mirá: ¿estás en la línea de fuego?»  
**Personajes:** Tomás  
**Lugar:** P8 Explanada de ripio del campamento  
**Referencias a adjuntar (en orden):** `Personajes/Tomas.png`; `Locaciones/P8.png`  

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, slightly low angle, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás looks up, checks above him, a small confident smile, his weight shifting to take one step to the side; open sky takes the upper part of the frame, left calm for the closing text and logo. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector with a blank screen clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the camp gravel yard beside the long white trailer with dark green trim, bench and red extinguisher cart (attached plate P8), unchanged. Light: soft warm low sun, light haze, matching the plate. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Texto sobre el video:** «¿ESTÁS EN LA LÍNEA DE FUEGO?»  
**Notas:** Dejar espacio para el texto de cierre y el logo.

## 5. Checklist de verificación por frame

- [ ] Cara, contextura y pelo iguales a la hoja; Aníbal afeitado
- [ ] Casco, orejeras y guantes del color de cada personaje; interior sin casco puesto
- [ ] Uniforme azul marino con cinta completa, bandera en la manga izquierda y pecho sin letras
- [ ] Cinco dedos por mano
- [ ] Lugar igual a la plate
- [ ] Sin texto, números ni logos
- [ ] Nadie bajo la carga ni en la trayectoria, salvo la mitad «incorrecta» de la toma 48
- [ ] Escala de grúa, autoelevador y camión correcta
- [ ] Espacio libre para el texto sobre el video y pose estable para animar

## 6. Preguntas abiertas

1. EPP de Silvana. `[A CONFIRMAR · Roger That]`
2. Persona bajo la carga en la pantalla dividida (toma 48). `[A CONFIRMAR · HSE]`
3. La llave usa agarre rojo con bandas petróleo (colores Clear). La presentación (principio 3), la locución de la toma 31 y su texto dicen «verde»: hay que decidir si cambia el texto o la herramienta de esa toma. `[A CONFIRMAR · HSE]`

## 7. Resultado de la generación (25/11)

Las 52 tomas están generadas en `03_AI/00_IMAGENES/FIRST_FRAMES/`. Versiones a usar: S01 V02, S02 V03, S03 V04, S04 V02, S05 V02, S06 V02, S07 V02 (apertura nueva, sección 8), S08 V03, S09 V02, S12 V02, S28 V02, S30 V01, S32 V03, S48 V02 y V01 en el resto. Storyboard: `04_WIP/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_STORYBOARD_FIRST_FRAMES_V02.jpg`.

- Corregidas: 9 (figura de pictograma), 12 (los tres fuera de la línea), 28 (misma grúa que el resto del izaje) y 48 (Tomás bajo la carga en la mitad incorrecta; las dos mitades no tienen un encuadre idéntico).
- Detalle menor sin corregir: en la 14 asoma parte de la cara de José.
- **Pendiente de decisión:** el agarre de la llave es rojo y petróleo, pero la locución y el texto de la toma 31 dicen «verde».

## 8. Apertura V2 (25/11): reemplaza las tomas 1 a 7 de la sección 4

Pedido: la apertura tiene que suceder en la plataforma del pozo, con la torre en altura, y la llave a punto de caer arriba de Tomás. Plates indicadas: **P20B** y **P2b** (no usar P2a). Orden de generación para sostener la continuidad: primero las tomas 3, 2 y 1; las demás usan como referencia la 2 (encuadre lateral) o la 3 (contrapicado).

| Toma | Versión | Referencias usadas | Qué se ve |
|---|---|---|---|
| 1 | V02 | P20B, Tomás, llave | Plano general de la playa de tubos con la torre en altura. Tomás camina por el pasillo hacia la plataforma; arriba, en el borde, está apoyada la llave francesa de agarre rojo, que sobresale. |
| 2 | V03 | P2b, Tomás, Aníbal, llave (editada para dejar una sola llave) | Plano medio lateral al pie de la plataforma. Tomás camina hacia la escalera; Aníbal revisa los caños atrás. La llave asoma en el borde de la cubierta, adelante de Tomás. |
| 3 | V04 | P2b, P20B, Tomás, llave | Contrapicado desde el pie de la plataforma, con la torre hacia arriba. La llave asoma a medias sobre el borde y debajo entra el casco azul de Tomás, que no la ve. |
| 4 | V02 | toma 3, Aníbal | Primer plano de Aníbal que levanta la vista y abre los ojos; detrás, en altura, la llave empieza a caer del borde. |
| 5 | V02 | toma 2, Tomás, Aníbal (editada) | Mismo encuadre de la toma 2. Aníbal le pone la mano a Tomás y lo frena; la llave cae desde la cubierta, adelante de los dos. |
| 6 | V02 | toma 2, P2b, llave | Detalle a ras del piso, al pie de la escalera: la llave golpea el ripio a un paso de las botas de Tomás, detenidas. Sin heridos. |
| 7 | V02 | toma 3, Tomás | Primer plano de Tomás que mira hacia el borde de la plataforma, ya vacío, y respira; detrás, la torre. |

La toma 1 se retocó sin créditos: se volvió a pegar la plate sobre la llave y se apoyó la misma llave, más chica, en el borde.

## 9. Retoques antes de animar (25/11)

Tomas 22, 23 y 39: se usa **V02**. Se borró sin créditos la manga de viento que quedaba junto a la cara de un personaje; en el video de la toma 22 se leía como un cigarrillo.
