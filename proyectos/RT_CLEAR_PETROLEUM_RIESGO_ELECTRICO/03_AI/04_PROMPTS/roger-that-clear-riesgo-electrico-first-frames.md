# Antes de tocar · Prompts de first frames

**Roger That × Clear Petroleum · Riesgo eléctrico** · Versión 1.0 (27/11): los 70 prompts, con poses de trabajo naturales.
**Estado:** las 70 tomas generadas y aprobadas (27/11).

## 1. Orden de trabajo

1. **Maestras** (aprobar una por una): 001, 002, 059, 042, 051, 007, 009, 013, 015.
2. **Segundas maestras**, porque otras tomas dependen de ellas: 003, 039, 054, 055, 057.
3. **El resto** (56 tomas), adjuntando la maestra indicada en cada una.
4. Revisión ampliada y storyboard en `04_WIP`.

Cada toma: Nano Banana 2.1, 2K, 16:9, `count: 2`, 130 créditos. Las 70 son 140 imágenes: **9.100 créditos como mínimo**, sin repeticiones.

## 2. Reglas de consistencia

- Valen las del shot list (sección 2). Las referencias de este documento mandan sobre las de su tabla.
- **Poses:** cada personaje está en plena tarea (camina, deja la caja, se agacha, señala, escribe, entrega, revisa), con el peso en una pierna y la mirada en lo que hace. Las hojas se usan para identidad y ropa, nunca para la pose. Solo en la 069 miran a cámara.
- **Seguridad:** Tomás nunca toca el tablero ni cruza la cadena; nadie toca metal del tablero antes de la maniobra con guantes dieléctricos.
- **Utilería que viaja:** la caja de herramientas roja la lleva Norma hasta la maniobra, después la maneja Tomás y vuelve con Norma en la 067.
- **Guantes de Norma:** de cuero (su hoja) en 001–050 y 067–070; dieléctricos en 051–062 (en interior de la 052 y la 060, manos desnudas porque los revisa o escribe).
- **Bloqueo:** de la 055 a la 062, manija horizontal con el candado atravesándola y la tarjeta. En la 054 la manija todavía está vertical.
- **Aprendido en las pruebas:** revisar siempre el triángulo de riesgo, la manija y el candado, y que no aparezcan guantes duplicados en interiores.

## 3. Referencias

| Referencia | Archivo | Identificador en Magnific |
|---|---|---|
| Hoja Tomás | `00_IMAGENES/Personajes/Tomas.png` | `w4EPE657EI` |
| Hoja Norma | `00_IMAGENES/Personajes/Norma.png` | `ksBLBwd16B` |
| Hoja José | `00_IMAGENES/Personajes/Jose.png` | `ksBLBJB16B` |
| Hoja Beatriz | `00_IMAGENES/Personajes/Beatriz.png` | subir |
| SHEET_TABLERO | `00_IMAGENES/Props` | `ovRhbks829` |
| SHEET_BLOQUEO | `00_IMAGENES/Props` | `xSIgzPTjfW` |
| SHEET_BLOQUEO-DETALLE | `00_IMAGENES/Props` | `Bh3mkjDoQR` |
| SHEET_BANCO | `00_IMAGENES/Props` | `jUtS3mqLD0` |
| SHEET_CG | `00_IMAGENES/Props` | `Eb0qSpLuuO` |
| Plate P18B | `00_IMAGENES/Locaciones` | `eINo4JIdqL` |
| Plate P18C | `00_IMAGENES/Locaciones` | `tCAaAgSmZJ` |
| Plate P5 | `00_IMAGENES/Locaciones` | `w4EPEAj7EI` |
| Plate P1B (composición local) | `00_IMAGENES/Locaciones` | `5jdjkC1Kxe` |
| Plate P15 | `00_IMAGENES/Locaciones` | `N2K2i756D9` |
| Plate P16 | `00_IMAGENES/Locaciones` | `s7hJbtAl8e` |
| Plates P10A, P18D, P21C, P25 | `00_IMAGENES/Locaciones` | subir |

### Maestras y tomas que las adjuntan

| Maestra | La adjuntan |
|---|---|
| 001 | 070 |
| 002 | 003, 004, 005, 006, 012, 023, 027, 036, 037, 038, 053, 059, 067, 069 |
| 059 | 062 |
| 042 | 043, 044, 045, 046, 047, 048, 049, 050 |
| 051 | 040, 041, 052 |
| 007 | 011 |
| 009 | 010 |
| 013 | 016, 022 |
| 015 | 014, 017, 018, 020, 021, 024, 025, 026, 028, 029, 030, 031, 033 |
| 003 | 068 |
| 039 | 066 |
| 054 | 055 |
| 055 | 056, 057, 058 |
| 057 | 061 |

## 4. Prompts por escena

### SC00 · Antes de tocar

#### SC00-01 · Toma 1 · Plano general · 24mm · 4 s
**Locución:** «Amanece en el yacimiento, y un aparato de bombeo está detenido.»
**Personajes:** Tomás, Norma (figuras chicas) · **Lugar:** P1B Yacimiento al amanecer, drone, con el tablero reubicado · ancla F · **Cámara en el clip:** Drone, descenso lento
**Referencias (en este orden):** hoja Tomás, hoja Norma · SHEET_TABLERO, SHEET_BANCO · plate P1B
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. High aerial wide shot, 24mm lens, looking down at the whole well pad. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Norma and Tomás, small in the frame, walk side by side across the gravel from the lower left toward the electrical cabinet, caught mid-stride. Norma carries the red toolbox in her left hand and looks ahead at the cabinet; Tomás, half a step behind, turns his head toward the completely still pumpjack and lifts one hand toward it as if asking why it stopped. Their long shadows stretch over the gravel. Candid working moment caught mid-action: natural asymmetric posture, weight shifted onto one leg, relaxed shoulders, hands busy with the task, eyes on what they are doing; nobody stands stiffly, poses or looks into the camera. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields; yellow-gold work gloves with bright lime-green rubber impact pads, five clear fingers each, exactly as on his character sheet; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Norma wears, all correct and fully visible: a white vented hard hat seated level, brim forward; green foam earplugs on a blue cord; clear wraparound safety glasses with side shields; black leather impact gloves with lime-green pads and long black cuffs exactly as on her character sheet, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's version of the uniform: central front zipper, two large flap chest pockets and a waist seam, a wide reflective band over each shoulder, a band on each forearm and lower leg, practical relaxed women's cut, exactly as on her character sheet. Wear: a brand-new clean coverall with bright crisp tape, a little large, on Tomás; light realistic work wear and dust on Norma. The electrical cabinet is the one on the attached prop sheet, door fully closed, with its quarter-turn latch and its yellow warning triangle with a black lightning bolt clearly visible on the door (this pictogram must remain). All tools and safety objects are exactly the same as on the attached prop sheets. Environment: high aerial view of the oil-field well pad with the single electrical cabinet standing to the right of the pumpjack (attached plate P1B), unchanged. Cold clear early morning light, low sun, long soft shadows. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, open cabinet door, a second cabinet, missing warning triangle, hands touching the cabinet.
```
**Notas:** Maestra V01 (opción A). Respeta el encuadre de P1B.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S01_V##.png`

#### SC00-02 · Toma 2 · Plano medio · 50mm · 5 s
**Locución:** «Tomás tiene veinte años. Norma, electricista autorizada, viene a revisar el tablero.»
**Personajes:** Tomás, Norma · **Lugar:** P18B Tablero junto al aparato de bombeo · ancla A · **Cámara en el clip:** Steadicam suave
**Referencias (en este orden):** hoja Tomás, hoja Norma · SHEET_TABLERO, SHEET_BANCO · plate P18B
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Medium shot, 50mm lens, slightly below eye level, framed from the knees up, cabinet in the right third. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Norma has just arrived one full step from the closed cabinet and is lowering the red toolbox to the gravel, knees slightly bent, eyes already on the cabinet door. Tomás is arriving beside her mid-step, torso still turned toward the stopped pumpjack behind them, pointing back at it with his thumb while his face turns toward the cabinet with a curious look. Neither touches the cabinet. Candid working moment caught mid-action: natural asymmetric posture, weight shifted onto one leg, relaxed shoulders, hands busy with the task, eyes on what they are doing; nobody stands stiffly, poses or looks into the camera. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields; yellow-gold work gloves with bright lime-green rubber impact pads, five clear fingers each, exactly as on his character sheet; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Norma wears, all correct and fully visible: a white vented hard hat seated level, brim forward; green foam earplugs on a blue cord; clear wraparound safety glasses with side shields; black leather impact gloves with lime-green pads and long black cuffs exactly as on her character sheet, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's version of the uniform: central front zipper, two large flap chest pockets and a waist seam, a wide reflective band over each shoulder, a band on each forearm and lower leg, practical relaxed women's cut, exactly as on her character sheet. Wear: a brand-new clean coverall with bright crisp tape, a little large, on Tomás; light realistic work wear and dust on Norma. The electrical cabinet is the one on the attached prop sheet, door fully closed, with its quarter-turn latch and its yellow warning triangle with a black lightning bolt clearly visible on the door (this pictogram must remain). All tools and safety objects are exactly the same as on the attached prop sheets. Environment: the oil-field well pad with the electrical cabinet next to the pumpjack (attached plate P18B), unchanged. Cold clear early morning light, low sun, long soft shadows, calm clear sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, open cabinet door, a second cabinet, missing warning triangle, hands touching the cabinet.
```
**Notas:** Maestra V02 (opción B). La A tenía una baranda amarilla de más. La V01 es la prueba estática anterior.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S02_V##.png`

#### SC00-03 · Toma 3 · Primer plano · 85mm · 4 s
**Locución:** «A simple vista, ese tablero parece apagado y tranquilo.»
**Personajes:** Tomás · **Lugar:** P18B Tablero junto al aparato de bombeo · ancla A · **Cámara en el clip:** Dolly in lento
**Referencias (en este orden):** hoja Tomás · SHEET_TABLERO · plate P18B · frame maestro S02
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Close-up, 85mm lens, eye level, three-quarter view, the edge of the closed cabinet door with its warning triangle in the right foreground. The last attached image is the approved master frame of this sequence: keep the same people, place, light and object positions, but give this shot its own action and framing. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás leans his head a little forward toward the cabinet from a step away, thumbs hooked on the edges of his chest pockets, relaxed half-smile and curious raised eyebrows, as if thinking the equipment is simply off. Candid moment caught mid-gesture: head slightly tilted, natural asymmetric shoulders, a living expression, eyes on what matters in the scene, never posing or looking into the camera. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields; yellow-gold work gloves with bright lime-green rubber impact pads, five clear fingers each, exactly as on his character sheet; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: a brand-new clean coverall with bright crisp tape, a little large, on Tomás. The electrical cabinet is the one on the attached prop sheet, door fully closed, with its quarter-turn latch and its yellow warning triangle with a black lightning bolt clearly visible on the door (this pictogram must remain). Environment: the oil-field well pad with the electrical cabinet next to the pumpjack (attached plate P18B), unchanged. Cold clear early morning light, low sun, long soft shadows, calm clear sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, open cabinet door, a second cabinet, missing warning triangle, hands touching the cabinet.
```
**Notas:** Generada V01 (opción B, recortada local a primer plano, 2048 px).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S03_V##.png`

#### SC00-04 · Toma 4 · Plano detalle · 100mm macro · 4 s
**Locución:** «No hace ruido, no huele, no se mueve nada.»
**Personajes:** Tomás (hombro desenfocado) · **Lugar:** P18B Tablero junto al aparato de bombeo · ancla A · **Cámara en el clip:** Fijo
**Referencias (en este orden):** hoja Tomás · SHEET_TABLERO · plate P18B · frame maestro S02
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Macro detail, 100mm lens: the quarter-turn latch of the closed dusty cabinet door fills the right half of the frame, the warning triangle partly visible above it. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. In the soft-focus left foreground only the shoulder and the side of the blue hard hat of Tomás enter the frame as he turns to look closer, one gloved finger raised near his chin, well away from the metal. Nothing on the cabinet moves; no lights. Candid working moment caught mid-action: natural asymmetric posture, weight shifted onto one leg, relaxed shoulders, hands busy with the task, eyes on what they are doing; nobody stands stiffly, poses or looks into the camera. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields; yellow-gold work gloves with bright lime-green rubber impact pads, five clear fingers each, exactly as on his character sheet; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: a brand-new clean coverall with bright crisp tape, a little large, on Tomás. The electrical cabinet is the one on the attached prop sheet, door fully closed, with its quarter-turn latch and its yellow warning triangle with a black lightning bolt clearly visible on the door (this pictogram must remain). Environment: the oil-field well pad with the electrical cabinet next to the pumpjack (attached plate P18B), unchanged. Cold clear early morning light, low sun, long soft shadows, calm clear sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, open cabinet door, a second cabinet, missing warning triangle, hands touching the cabinet.
```
**Notas:** Generada V01 (opción B). La puerta salió más clara (crema) que en el resto de las tomas.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S04_V##.png`

#### SC00-05 · Toma 5 · Primer plano · 85mm · 3 s
**Locución:** «Pero puede tener tensión. Y puede matarte.»
**Personajes:** Norma · **Lugar:** P18B Tablero junto al aparato de bombeo · ancla A · **Cámara en el clip:** Fijo
**Referencias (en este orden):** hoja Norma · SHEET_TABLERO, SHEET_BANCO · plate P18B · frame maestro S02
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Close-up, 85mm lens, eye level, the closed cabinet door edge visible on one side of the frame. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Norma, still holding the toolbox handle low in one hand, has just turned toward someone off-frame on the left and raises her other gloved palm at chest height in a calm "wait" gesture, brows slightly raised, lips parted mid-sentence, serene and firm, no alarm. Candid moment caught mid-gesture: head slightly tilted, natural asymmetric shoulders, a living expression, eyes on what matters in the scene, never posing or looking into the camera. Norma wears, all correct and fully visible: a white vented hard hat seated level, brim forward; green foam earplugs on a blue cord; clear wraparound safety glasses with side shields; black leather impact gloves with lime-green pads and long black cuffs exactly as on her character sheet, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's version of the uniform: central front zipper, two large flap chest pockets and a waist seam, a wide reflective band over each shoulder, a band on each forearm and lower leg, practical relaxed women's cut, exactly as on her character sheet. Wear: light realistic work wear and dust on Norma. The electrical cabinet is the one on the attached prop sheet, door fully closed, with its quarter-turn latch and its yellow warning triangle with a black lightning bolt clearly visible on the door (this pictogram must remain). All tools and safety objects are exactly the same as on the attached prop sheets. Environment: the oil-field well pad with the electrical cabinet next to the pumpjack (attached plate P18B), unchanged. Cold clear early morning light, low sun, long soft shadows, calm clear sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, open cabinet door, a second cabinet, missing warning triangle, hands touching the cabinet.
```
**Notas:** Generada V01 (opción A). Recortada local a primer plano, 2048 px.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S05_V##.png`

#### SC00-06 · Toma 6 · Plano medio · 50mm · 5 s
**Locución:** «Antes de tocar, los dos se detienen. Hay mucho que no se ve.»
**Personajes:** Norma, Tomás · **Lugar:** P18B Tablero junto al aparato de bombeo · ancla A · **Cámara en el clip:** Travelling lateral
**Referencias (en este orden):** hoja Norma, hoja Tomás · SHEET_TABLERO, SHEET_BANCO · plate P18B · frame maestro S02
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Medium shot, 50mm lens, eye level, slight side angle so both faces and the cabinet read. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Both stand a full step back from the closed cabinet. Norma crouches on one knee-bent stance and points at the door with an open index finger from a clear distance while explaining, looking at Tomás; Tomás bends toward her with one hand resting on his thigh, nodding, eyes following her finger. The toolbox sits on the gravel between them. Candid working moment caught mid-action: natural asymmetric posture, weight shifted onto one leg, relaxed shoulders, hands busy with the task, eyes on what they are doing; nobody stands stiffly, poses or looks into the camera. Norma wears, all correct and fully visible: a white vented hard hat seated level, brim forward; green foam earplugs on a blue cord; clear wraparound safety glasses with side shields; black leather impact gloves with lime-green pads and long black cuffs exactly as on her character sheet, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields; yellow-gold work gloves with bright lime-green rubber impact pads, five clear fingers each, exactly as on his character sheet; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's version of the uniform: central front zipper, two large flap chest pockets and a waist seam, a wide reflective band over each shoulder, a band on each forearm and lower leg, practical relaxed women's cut, exactly as on her character sheet. Wear: light realistic work wear and dust on Norma; a brand-new clean coverall with bright crisp tape, a little large, on Tomás. The electrical cabinet is the one on the attached prop sheet, door fully closed, with its quarter-turn latch and its yellow warning triangle with a black lightning bolt clearly visible on the door (this pictogram must remain). All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the oil-field well pad with the electrical cabinet next to the pumpjack (attached plate P18B), unchanged. Cold clear early morning light, low sun, long soft shadows, calm clear sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, open cabinet door, a second cabinet, missing warning triangle, hands touching the cabinet.
```
**Notas:** Generada V01 (opción B).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S06_V##.png`

### SC01 · La corriente que no se ve

#### SC01-07 · Toma 7 · Plano general · — (CG) · 5 s
**Locución:** «La electricidad es el movimiento de cargas a través de un conductor.»
**Personajes:** — · **Lugar:** Sin plate (infografía CG) · ancla E1 · **Cámara en el clip:** Travelling por el cable
**Referencias (en este orden):** SHEET_CG
**Prompt:**

```
Use the attached style sheet as the exact visual reference: same deep dark petrol-teal background (#003745), same translucent frosted blue-white material, same warm amber-white current light with small particles. Clean 3D infographic, travelling view inside a long power cable seen in translucent cutaway, running diagonally across the frame. Many small amber points of light move in one same direction along the copper core, with a short motion trail that shows the flow. Keep a calm, uncluttered area in the lower third for an on-screen title added later. No readable text, letters or numbers anywhere in the frame. Clean, elegant 3D infographic readable on a phone, consistent materials and lighting; no real people, no photographic environment. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: facial features, photographic people, clothing, skin, text, letters, numbers, labels, arrows with captions, logos, watermark, blood, wounds, gore, skeleton horror look, neon rainbow colors, white background.
```
**Notas:** Maestra V01 (opción B): se ve el flujo a lo largo del cable.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S07_V##.png`

#### SC01-08 · Toma 8 · Plano general · 24mm · 4 s
**Locución:** «En un rayo, millones de voltios cruzan el aire en milisegundos.»
**Personajes:** — · **Lugar:** P25 Meseta con tormenta lejana · **Cámara en el clip:** Fijo (cámara lenta en edit)
**Referencias (en este orden):** plate P25
**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Very wide shot, 24mm lens, low horizon. The distant lightning bolt under the storm cell is at its brightest instant, with a faint violet glow lighting the rain curtain; the foreground stays calm and empty. Environment: the empty Patagonian steppe under a distant thunderstorm (attached plate P25), unchanged. No readable text, letters or numbers anywhere in the frame. Photographic real-world landscape with soft cinematic color grading; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: people, characters, faces, hands, readable text, letters, numbers, logos, brand names, garbled signage, sparks, flat 2D cartoon, toy look, watermark.
```
**Notas:** Generada V01 (opción B). La plate ya trae el rayo; la opción generada lo muestra más intenso.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S08_V##.png`

#### SC01-09 · Toma 9 · Plano detalle · — (CG) · 4 s
**Locución:** «Imaginá agua entre dos tanques: la corriente es como el caudal.»
**Personajes:** — · **Lugar:** Sin plate (infografía CG) · ancla E2 · **Cámara en el clip:** Fijo
**Referencias (en este orden):** SHEET_CG
**Prompt:**

```
Use the attached style sheet as the exact visual reference: same deep dark petrol-teal background (#003745), same translucent frosted blue-white material, same warm amber-white current light with small particles. Clean 3D infographic, front view, medium wide. Two transparent water tanks at clearly different water levels, joined by a pipe with a small valve; water flows through the pipe from the fuller tank to the other, shown with moving highlights and bubbles. Keep a calm, uncluttered area in the lower third for an on-screen title added later. No readable text, letters or numbers anywhere in the frame. Clean, elegant 3D infographic readable on a phone, consistent materials and lighting; no real people, no photographic environment. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: facial features, photographic people, clothing, skin, text, letters, numbers, labels, arrows with captions, logos, watermark, blood, wounds, gore, skeleton horror look, neon rainbow colors, white background.
```
**Notas:** Maestra V01 (opción B).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S09_V##.png`

#### SC01-10 · Toma 10 · Primer plano · — (CG) · 5 s
**Locución:** «La resistencia es como un caño angosto que le dificulta el paso.»
**Personajes:** — · **Lugar:** Sin plate (infografía CG) · ancla E2 · **Cámara en el clip:** Empuje lento
**Referencias (en este orden):** SHEET_CG · frame maestro S09
**Prompt:**

```
Use the attached style sheet as the exact visual reference: same deep dark petrol-teal background (#003745), same translucent frosted blue-white material, same warm amber-white current light with small particles. Clean 3D infographic, close view of the same pipe, push-in angle. The last attached image is the approved master frame of this infographic sequence: keep the same silhouette or objects, materials and light, with the new action described here. The pipe narrows sharply in the middle section; the water crowds and slows down at the narrow throat, with turbulence before it and a thin stream after it. Keep a calm, uncluttered area in the lower third for an on-screen title added later. No readable text, letters or numbers anywhere in the frame. Clean, elegant 3D infographic readable on a phone, consistent materials and lighting; no real people, no photographic environment. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: facial features, photographic people, clothing, skin, text, letters, numbers, labels, arrows with captions, logos, watermark, blood, wounds, gore, skeleton horror look, neon rainbow colors, white background.
```
**Notas:** Generada V01 (opción B).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S10_V##.png`

#### SC01-11 · Toma 11 · Plano medio · — (CG) · 4 s
**Locución:** «La intensidad se mide en amperios: más corriente, más electrones.»
**Personajes:** — · **Lugar:** Sin plate (infografía CG) · ancla E1 · **Cámara en el clip:** Travelling
**Referencias (en este orden):** SHEET_CG · frame maestro S07
**Prompt:**

```
Use the attached style sheet as the exact visual reference: same deep dark petrol-teal background (#003745), same translucent frosted blue-white material, same warm amber-white current light with small particles. Clean 3D infographic, travelling view. The last attached image is the approved master frame of this infographic sequence: keep the same silhouette or objects, materials and light, with the new action described here. The pipe from the water analogy morphs into the translucent power cable: the left part is still water pipe, the right part is cable, and many more amber points of light crowd the conductor toward the right, showing a stronger current. Keep a calm, uncluttered area in the lower third for an on-screen title added later. No readable text, letters or numbers anywhere in the frame. Clean, elegant 3D infographic readable on a phone, consistent materials and lighting; no real people, no photographic environment. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: facial features, photographic people, clothing, skin, text, letters, numbers, labels, arrows with captions, logos, watermark, blood, wounds, gore, skeleton horror look, neon rainbow colors, white background.
```
**Notas:** Generada V01 (opción B).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S11_V##.png`

#### SC01-12 · Toma 12 · Primer plano · 85mm · 5 s
**Locución:** «Y tus sentidos no te avisan: no la ves ni la escuchás.»
**Personajes:** Tomás · **Lugar:** P18B Tablero junto al aparato de bombeo · ancla A · **Cámara en el clip:** Fijo
**Referencias (en este orden):** hoja Tomás · SHEET_TABLERO · plate P18B · frame maestro S02
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Close-up, 85mm lens, eye level, the closed cabinet door edge with its triangle in the frame. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás cups one gloved hand behind his ear and tilts his head toward the cabinet from a step away, eyes narrowed and sideways, mouth slightly open, trying to hear something and getting nothing. Candid moment caught mid-gesture: head slightly tilted, natural asymmetric shoulders, a living expression, eyes on what matters in the scene, never posing or looking into the camera. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields; yellow-gold work gloves with bright lime-green rubber impact pads, five clear fingers each, exactly as on his character sheet; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: a brand-new clean coverall with bright crisp tape, a little large, on Tomás. The electrical cabinet is the one on the attached prop sheet, door fully closed, with its quarter-turn latch and its yellow warning triangle with a black lightning bolt clearly visible on the door (this pictogram must remain). Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the oil-field well pad with the electrical cabinet next to the pumpjack (attached plate P18B), unchanged. Cold clear early morning light, low sun, long soft shadows, calm clear sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, open cabinet door, a second cabinet, missing warning triangle, hands touching the cabinet.
```
**Notas:** Generada V01 (opción A). Recortada local a primer plano, 2048 px.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S12_V##.png`

#### SC01-13 · Toma 13 · Plano detalle · — (CG) · 5 s
**Locución:** «No tiene olor: solo en un cortocircuito el aire se descompone y aparece ozono.»
**Personajes:** — · **Lugar:** Sin plate (infografía CG) · ancla E3 · **Cámara en el clip:** Empuje macro
**Referencias (en este orden):** SHEET_CG
**Prompt:**

```
Use the attached style sheet as the exact visual reference: same deep dark petrol-teal background (#003745), same translucent frosted blue-white material, same warm amber-white current light with small particles. Clean 3D infographic, macro view into a closed electrical cabinet shown in translucent cutaway. Two bare conductors inside; a small contained spark crackles between them and a faint pale haze begins to spread around the spark and drift upward. Keep a calm, uncluttered area in the lower third for an on-screen title added later. No readable text, letters or numbers anywhere in the frame. Clean, elegant 3D infographic readable on a phone, consistent materials and lighting; no real people, no photographic environment. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: facial features, photographic people, clothing, skin, text, letters, numbers, labels, arrows with captions, logos, watermark, blood, wounds, gore, skeleton horror look, neon rainbow colors, white background.
```
**Notas:** Maestra V01 (opción B).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S13_V##.png`

#### SC01-14 · Toma 14 · Plano medio · — (CG) · 5 s
**Locución:** «Y tu cuerpo puede actuar como circuito entre dos puntos con distinta tensión.»
**Personajes:** — · **Lugar:** Sin plate (infografía CG) · ancla E4 · **Cámara en el clip:** Dolly in
**Referencias (en este orden):** SHEET_CG · frame maestro S15
**Prompt:**

```
Use the attached style sheet as the exact visual reference: same deep dark petrol-teal background (#003745), same translucent frosted blue-white material, same warm amber-white current light with small particles. Clean 3D infographic, medium view, the featureless silhouette centred. The last attached image is the approved master frame of this infographic sequence: keep the same silhouette or objects, materials and light, with the new action described here. The silhouette stands mid-action with feet apart, one hand gripping a metal contact on the left at shoulder height and the other touching a second contact on the right at waist height; one continuous amber current line runs from the first hand through the torso to the second. Keep a calm, uncluttered area in the lower third for an on-screen title added later. No readable text, letters or numbers anywhere in the frame. Clean, elegant 3D infographic readable on a phone, consistent materials and lighting; no real people, no photographic environment. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: facial features, photographic people, clothing, skin, text, letters, numbers, labels, arrows with captions, logos, watermark, blood, wounds, gore, skeleton horror look, neon rainbow colors, white background.
```
**Notas:** Generada V01 (opción A).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S14_V##.png`

### SC02 · Cómo llega al cuerpo

#### SC02-15 · Toma 15 · Plano medio · — (CG) · 5 s
**Locución:** «Riesgo eléctrico es la posibilidad de que la corriente atraviese tu cuerpo.»
**Personajes:** — · **Lugar:** Sin plate (infografía CG) · ancla E4 · **Cámara en el clip:** Fijo
**Referencias (en este orden):** SHEET_CG
**Prompt:**

```
Use the attached style sheet as the exact visual reference: same deep dark petrol-teal background (#003745), same translucent frosted blue-white material, same warm amber-white current light with small particles. Clean 3D infographic, medium shot, camera level with the chest. One single featureless translucent human silhouette in side profile facing right, placed left of centre, framed from the top of the head to mid-thigh, takes a natural half step and extends its right arm forward, open hand reaching a small bare metal contact on the right. One continuous amber current line enters through that hand, travels up the arm, crosses the torso and fades low in the abdomen. Large calm empty background on the right. Keep a calm, uncluttered area in the lower third for an on-screen title added later. No readable text, letters or numbers anywhere in the frame. Clean, elegant 3D infographic readable on a phone, consistent materials and lighting; no real people, no photographic environment. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: facial features, photographic people, clothing, skin, text, letters, numbers, labels, arrows with captions, logos, watermark, blood, wounds, gore, skeleton horror look, neon rainbow colors, white background.
```
**Notas:** Maestra V02 (opción B editada): las dos opciones salieron con cara y se alisó la cabeza.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S15_V##.png`

#### SC02-16 · Toma 16 · Plano detalle · — (CG) · 4 s
**Locución:** «También es riesgo un cortocircuito o un arco eléctrico.»
**Personajes:** — · **Lugar:** Sin plate (infografía CG) · ancla E3 · **Cámara en el clip:** Fijo (cámara lenta en edit)
**Referencias (en este orden):** SHEET_CG · frame maestro S13
**Prompt:**

```
Use the attached style sheet as the exact visual reference: same deep dark petrol-teal background (#003745), same translucent frosted blue-white material, same warm amber-white current light with small particles. Clean 3D infographic, macro, slow-motion feeling. The last attached image is the approved master frame of this infographic sequence: keep the same silhouette or objects, materials and light, with the new action described here. Inside the same translucent cabinet cutaway, a bright short arc jumps between two bare conductors, frozen at its peak, with small molten particles suspended around it. No people. No readable text, letters or numbers anywhere in the frame. Clean, elegant 3D infographic readable on a phone, consistent materials and lighting; no real people, no photographic environment. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: facial features, photographic people, clothing, skin, text, letters, numbers, labels, arrows with captions, logos, watermark, blood, wounds, gore, skeleton horror look, neon rainbow colors, white background.
```
**Notas:** Generada V01 (opción A).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S16_V##.png`

#### SC02-17 · Toma 17 · Plano general · — (CG) · 5 s
**Locución:** «Pasa si sos conductor, formás parte del circuito y hay diferencia de potencial.»
**Personajes:** — · **Lugar:** Sin plate (infografía CG) · ancla E4 · **Cámara en el clip:** Travelling lateral
**Referencias (en este orden):** SHEET_CG · frame maestro S15
**Prompt:**

```
Use the attached style sheet as the exact visual reference: same deep dark petrol-teal background (#003745), same translucent frosted blue-white material, same warm amber-white current light with small particles. Clean 3D infographic, wide view, full body. The last attached image is the approved master frame of this infographic sequence: keep the same silhouette or objects, materials and light, with the new action described here. The featureless silhouette stands relaxed mid-task between a glowing source on the upper left and the ground: one arm reaches up to the source, weight on one leg. The closed circuit reads clearly: current enters at the hand, runs through the body and leaves by the supporting foot into a glowing ground line, with soft halos at the entry and exit points. Keep a calm, uncluttered area in the lower third for an on-screen title added later. No readable text, letters or numbers anywhere in the frame. Clean, elegant 3D infographic readable on a phone, consistent materials and lighting; no real people, no photographic environment. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: facial features, photographic people, clothing, skin, text, letters, numbers, labels, arrows with captions, logos, watermark, blood, wounds, gore, skeleton horror look, neon rainbow colors, white background.
```
**Notas:** Generada V01 (opción B).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S17_V##.png`

#### SC02-18 · Toma 18 · Primer plano · — (CG) · 4 s
**Locución:** «Si recibís una descarga, es electrización. Si te mata, es electrocución.»
**Personajes:** — · **Lugar:** Sin plate (infografía CG) · ancla E4 · **Cámara en el clip:** Fijo
**Referencias (en este orden):** SHEET_CG · frame maestro S15
**Prompt:**

```
Use the attached style sheet as the exact visual reference: same deep dark petrol-teal background (#003745), same translucent frosted blue-white material, same warm amber-white current light with small particles. Clean 3D infographic, close-up of the chest and shoulders of the featureless silhouette, three-quarter view. The last attached image is the approved master frame of this infographic sequence: keep the same silhouette or objects, materials and light, with the new action described here. A single amber pulse beats across the chest and is fading gently toward the lower right, the light dimming; the silhouette bows its head slightly. Calm and respectful. Keep a calm, uncluttered area in the lower third for an on-screen title added later. No readable text, letters or numbers anywhere in the frame. Clean, elegant 3D infographic readable on a phone, consistent materials and lighting; no real people, no photographic environment. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: facial features, photographic people, clothing, skin, text, letters, numbers, labels, arrows with captions, logos, watermark, blood, wounds, gore, skeleton horror look, neon rainbow colors, white background, pain grimace, blood, gore, wounds.
```
**Notas:** Generada V01 (opción A).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S18_V##.png`

#### SC02-19 · Toma 19 · Plano detalle · 100mm macro · 4 s
**Locución:** «Contacto directo: tocar una parte conductora desnuda o sin aislar.»
**Personajes:** — · **Lugar:** P15 Banco de trabajo del container · ancla D · **Cámara en el clip:** Empuje lento
**Referencias (en este orden):** SHEET_BANCO, SHEET_CG · plate P15
**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Macro detail, 100mm lens, over the workbench. The disconnected cable with the damaged bare end lies on the table. A translucent glowing infographic hand, clearly a CG overlay and not a real person, comes in from the right with fingers about to pinch the bare copper, and a small amber light marks the contact point. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the container workbench corner (attached plate P15), unchanged. Soft side daylight from the window. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: real people, faces, bodies, readable text, letters, numbers, logos, brand names, garbled signage, sparks, flat 2D cartoon, toy look, watermark.
```
**Notas:** Generada V01 (opción A).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S19_V##.png`

#### SC02-20 · Toma 20 · Plano medio · — (CG) · 5 s
**Locución:** «Contacto indirecto: tocar un equipo que quedó con tensión por una falla.»
**Personajes:** — · **Lugar:** Sin plate (infografía CG) · ancla E4 · **Cámara en el clip:** Fijo
**Referencias (en este orden):** SHEET_CG · frame maestro S15
**Prompt:**

```
Use the attached style sheet as the exact visual reference: same deep dark petrol-teal background (#003745), same translucent frosted blue-white material, same warm amber-white current light with small particles. Clean 3D infographic, medium view. The last attached image is the approved master frame of this infographic sequence: keep the same silhouette or objects, materials and light, with the new action described here. A generic industrial motor with a translucent metal housing glows from inside; the featureless silhouette leans in mid-step to steady itself with one palm on the housing, and an amber current line runs from the housing into its arm and down to the ground. Keep a calm, uncluttered area in the lower third for an on-screen title added later. No readable text, letters or numbers anywhere in the frame. Clean, elegant 3D infographic readable on a phone, consistent materials and lighting; no real people, no photographic environment. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: facial features, photographic people, clothing, skin, text, letters, numbers, labels, arrows with captions, logos, watermark, blood, wounds, gore, skeleton horror look, neon rainbow colors, white background.
```
**Notas:** Generada V01 (opción A).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S20_V##.png`

#### SC02-21 · Toma 21 · Plano medio · — (CG) · 4 s
**Locución:** «Arco eléctrico: una descarga que salta a través del aire.»
**Personajes:** — · **Lugar:** Sin plate (infografía CG) · ancla E4 · **Cámara en el clip:** Fijo (cámara lenta en edit)
**Referencias (en este orden):** SHEET_CG · frame maestro S15
**Prompt:**

```
Use the attached style sheet as the exact visual reference: same deep dark petrol-teal background (#003745), same translucent frosted blue-white material, same warm amber-white current light with small particles. Clean 3D infographic, medium view. The last attached image is the approved master frame of this infographic sequence: keep the same silhouette or objects, materials and light, with the new action described here. A brilliant arc leaps across the air gap between two electrodes on the left; the featureless silhouette on the right recoils, torso turned away and one forearm raised to shield its head, a clear space between it and the electrodes. Keep a calm, uncluttered area in the lower third for an on-screen title added later. No readable text, letters or numbers anywhere in the frame. Clean, elegant 3D infographic readable on a phone, consistent materials and lighting; no real people, no photographic environment. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: facial features, photographic people, clothing, skin, text, letters, numbers, labels, arrows with captions, logos, watermark, blood, wounds, gore, skeleton horror look, neon rainbow colors, white background.
```
**Notas:** Generada V01 (opción A).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S21_V##.png`

#### SC02-22 · Toma 22 · Plano detalle · — (CG) · 4 s
**Locución:** «Y las sobrecargas pueden provocar un incendio o una explosión.»
**Personajes:** — · **Lugar:** Sin plate (infografía CG) · ancla E3 · **Cámara en el clip:** Dolly in
**Referencias (en este orden):** SHEET_CG · frame maestro S13
**Prompt:**

```
Use the attached style sheet as the exact visual reference: same deep dark petrol-teal background (#003745), same translucent frosted blue-white material, same warm amber-white current light with small particles. Clean 3D infographic, close view, dolly-in angle. The last attached image is the approved master frame of this infographic style: use it only for materials, light and background; the subject is the one described here. A translucent wall socket overloaded with several stacked plug adapters and cables glows hot from inside; thin smoke starts to rise and the first small ember light appears. No people. Keep a calm, uncluttered area in the lower third for an on-screen title added later. No readable text, letters or numbers anywhere in the frame. Clean, elegant 3D infographic readable on a phone, consistent materials and lighting; no real people, no photographic environment. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: facial features, photographic people, clothing, skin, text, letters, numbers, labels, arrows with captions, logos, watermark, blood, wounds, gore, skeleton horror look, neon rainbow colors, white background.
```
**Notas:** Generada V01 (opción A).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S22_V##.png`

#### SC02-23 · Toma 23 · Primer plano · 85mm · 4 s
**Locución:** «Directo, indirecto, arco o incendio: reconocé el riesgo antes de acercarte.»
**Personajes:** Tomás · **Lugar:** P18B Tablero junto al aparato de bombeo · ancla A · **Cámara en el clip:** Fijo
**Referencias (en este orden):** hoja Tomás · SHEET_TABLERO · plate P18B · frame maestro S02
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Close-up, 85mm lens, eye level, the closed cabinet door edge in the frame. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás eases half a step back from the cabinet, one gloved hand lifted at chest height as if to say "got it", while he turns his head from the door toward someone off-frame, thoughtful and alert, lips pressed. Candid moment caught mid-gesture: head slightly tilted, natural asymmetric shoulders, a living expression, eyes on what matters in the scene, never posing or looking into the camera. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields; yellow-gold work gloves with bright lime-green rubber impact pads, five clear fingers each, exactly as on his character sheet; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: a brand-new clean coverall with bright crisp tape, a little large, on Tomás. The electrical cabinet is the one on the attached prop sheet, door fully closed, with its quarter-turn latch and its yellow warning triangle with a black lightning bolt clearly visible on the door (this pictogram must remain). Environment: the oil-field well pad with the electrical cabinet next to the pumpjack (attached plate P18B), unchanged. Cold clear early morning light, low sun, long soft shadows, calm clear sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, open cabinet door, a second cabinet, missing warning triangle, hands touching the cabinet.
```
**Notas:** Generada V01 (opción A). Recortada local a primer plano, 2048 px.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S23_V##.png`

### SC03 · Lo que le hace a tu cuerpo

#### SC03-24 · Toma 24 · Plano detalle · — (CG) · 4 s
**Locución:** «Con siete miliamperios, el cuerpo ya puede reaccionar por reflejo.»
**Personajes:** — · **Lugar:** Sin plate (infografía CG) · ancla E4 · **Cámara en el clip:** Fijo
**Referencias (en este orden):** SHEET_CG · frame maestro S15
**Prompt:**

```
Use the attached style sheet as the exact visual reference: same deep dark petrol-teal background (#003745), same translucent frosted blue-white material, same warm amber-white current light with small particles. Clean 3D infographic, macro of the translucent hand and forearm. The last attached image is the approved master frame of this infographic sequence: keep the same silhouette or objects, materials and light, with the new action described here. The hand jerks back from a small contact with the fingers spread, motion trail showing the reflex, a short amber pulse running up the forearm. Keep a calm, uncluttered area in the lower third for an on-screen title added later. No readable text, letters or numbers anywhere in the frame. Clean, elegant 3D infographic readable on a phone, consistent materials and lighting; no real people, no photographic environment. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: facial features, photographic people, clothing, skin, text, letters, numbers, labels, arrows with captions, logos, watermark, blood, wounds, gore, skeleton horror look, neon rainbow colors, white background.
```
**Notas:** Generada V01 (opción A).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S24_V##.png`

#### SC03-25 · Toma 25 · Plano medio · — (CG) · 4 s
**Locución:** «Entre diez y quince, los músculos se agarrotan y te inmovilizan.»
**Personajes:** — · **Lugar:** Sin plate (infografía CG) · ancla E4 · **Cámara en el clip:** Fijo
**Referencias (en este orden):** SHEET_CG · frame maestro S15
**Prompt:**

```
Use the attached style sheet as the exact visual reference: same deep dark petrol-teal background (#003745), same translucent frosted blue-white material, same warm amber-white current light with small particles. Clean 3D infographic, medium close view of the translucent arm. The last attached image is the approved master frame of this infographic sequence: keep the same silhouette or objects, materials and light, with the new action described here. The hand is clenched tight around a metal bar and cannot open; forearm and upper-arm muscles show as rigid glowing fibres, the elbow locked. Keep a calm, uncluttered area in the lower third for an on-screen title added later. No readable text, letters or numbers anywhere in the frame. Clean, elegant 3D infographic readable on a phone, consistent materials and lighting; no real people, no photographic environment. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: facial features, photographic people, clothing, skin, text, letters, numbers, labels, arrows with captions, logos, watermark, blood, wounds, gore, skeleton horror look, neon rainbow colors, white background.
```
**Notas:** Generada V01 (opción B).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S25_V##.png`

#### SC03-26 · Toma 26 · Primer plano · — (CG) · 4 s
**Locución:** «A treinta miliamperios aparece la fibrilación ventricular, en décimas de segundo.»
**Personajes:** — · **Lugar:** Sin plate (infografía CG) · ancla E4 · **Cámara en el clip:** Empuje lento
**Referencias (en este orden):** SHEET_CG · frame maestro S15
**Prompt:**

```
Use the attached style sheet as the exact visual reference: same deep dark petrol-teal background (#003745), same translucent frosted blue-white material, same warm amber-white current light with small particles. Clean 3D infographic, close-up of the schematic heart inside the translucent chest. The last attached image is the approved master frame of this infographic sequence: keep the same silhouette or objects, materials and light, with the new action described here. The heart glows; behind it an amber pulse trace goes from a regular rhythm on the left to a disordered irregular scribble on the right. No numbers. Keep a calm, uncluttered area in the lower third for an on-screen title added later. No readable text, letters or numbers anywhere in the frame. Clean, elegant 3D infographic readable on a phone, consistent materials and lighting; no real people, no photographic environment. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: facial features, photographic people, clothing, skin, text, letters, numbers, labels, arrows with captions, logos, watermark, blood, wounds, gore, skeleton horror look, neon rainbow colors, white background, pain grimace, blood, gore, wounds.
```
**Notas:** Generada V01 (opción B).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S26_V##.png`

#### SC03-27 · Toma 27 · Primer plano · 85mm · 3 s
**Locución:** «Es la principal causa de muerte.»
**Personajes:** Norma · **Lugar:** P18B Tablero junto al aparato de bombeo · ancla A · **Cámara en el clip:** Fijo
**Referencias (en este orden):** hoja Norma · SHEET_TABLERO, SHEET_BANCO · plate P18B · frame maestro S02
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Close-up, 85mm lens, eye level, the closed cabinet door edge behind her shoulder. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Norma, crouched by the open red toolbox and pausing with one gloved hand on its lid, looks up and off-frame toward Tomás with a steady, serious gaze, mouth closed, completely still for a beat. Candid moment caught mid-gesture: head slightly tilted, natural asymmetric shoulders, a living expression, eyes on what matters in the scene, never posing or looking into the camera. Norma wears, all correct and fully visible: a white vented hard hat seated level, brim forward; green foam earplugs on a blue cord; clear wraparound safety glasses with side shields; black leather impact gloves with lime-green pads and long black cuffs exactly as on her character sheet, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's version of the uniform: central front zipper, two large flap chest pockets and a waist seam, a wide reflective band over each shoulder, a band on each forearm and lower leg, practical relaxed women's cut, exactly as on her character sheet. Wear: light realistic work wear and dust on Norma. The electrical cabinet is the one on the attached prop sheet, door fully closed, with its quarter-turn latch and its yellow warning triangle with a black lightning bolt clearly visible on the door (this pictogram must remain). All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the oil-field well pad with the electrical cabinet next to the pumpjack (attached plate P18B), unchanged. Cold clear early morning light, low sun, long soft shadows, calm clear sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, open cabinet door, a second cabinet, missing warning triangle, hands touching the cabinet, blood, gore, wounds.
```
**Notas:** Generada V01 (opción A). Recortada local a plano más cerrado, 2048 px; la caja queda cortada abajo.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S27_V##.png`

#### SC03-28 · Toma 28 · Plano medio · — (CG) · 4 s
**Locución:** «Según su recorrido, puede causar asfixia o paro cardiorrespiratorio.»
**Personajes:** — · **Lugar:** Sin plate (infografía CG) · ancla E4 · **Cámara en el clip:** Fijo
**Referencias (en este orden):** SHEET_CG · frame maestro S15
**Prompt:**

```
Use the attached style sheet as the exact visual reference: same deep dark petrol-teal background (#003745), same translucent frosted blue-white material, same warm amber-white current light with small particles. Clean 3D infographic, medium view of the translucent torso, three-quarter angle. The last attached image is the approved master frame of this infographic sequence: keep the same silhouette or objects, materials and light, with the new action described here. An amber line crosses the thorax; the two schematic lungs dim and the silhouette brings one hand to its chest, slightly bent forward. Keep a calm, uncluttered area in the lower third for an on-screen title added later. No readable text, letters or numbers anywhere in the frame. Clean, elegant 3D infographic readable on a phone, consistent materials and lighting; no real people, no photographic environment. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: facial features, photographic people, clothing, skin, text, letters, numbers, labels, arrows with captions, logos, watermark, blood, wounds, gore, skeleton horror look, neon rainbow colors, white background.
```
**Notas:** Generada V01 (opción A).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S28_V##.png`

#### SC03-29 · Toma 29 · Primer plano · — (CG) · 5 s
**Locución:** «Después pueden aparecer quemaduras internas o superficiales y problemas cardíacos o renales.»
**Personajes:** — · **Lugar:** Sin plate (infografía CG) · ancla E4 · **Cámara en el clip:** Travelling vertical
**Referencias (en este orden):** SHEET_CG · frame maestro S15
**Prompt:**

```
Use the attached style sheet as the exact visual reference: same deep dark petrol-teal background (#003745), same translucent frosted blue-white material, same warm amber-white current light with small particles. Clean 3D infographic, full-height vertical travelling view. The last attached image is the approved master frame of this infographic sequence: keep the same silhouette or objects, materials and light, with the new action described here. The featureless silhouette stands slightly hunched holding one forearm with the other hand; a soft patch on the surface of the forearm, the heart and both kidneys light up gently one above another. No wounds. Keep a calm, uncluttered area in the lower third for an on-screen title added later. No readable text, letters or numbers anywhere in the frame. Clean, elegant 3D infographic readable on a phone, consistent materials and lighting; no real people, no photographic environment. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: facial features, photographic people, clothing, skin, text, letters, numbers, labels, arrows with captions, logos, watermark, blood, wounds, gore, skeleton horror look, neon rainbow colors, white background.
```
**Notas:** Generada V01 (opción A).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S29_V##.png`

#### SC03-30 · Toma 30 · Plano general · — (CG) · 5 s
**Locución:** «Y la reacción involuntaria puede causar caídas, golpes o proyección de partículas.»
**Personajes:** — · **Lugar:** Sin plate (infografía CG) · ancla E4 · **Cámara en el clip:** Fijo (cámara lenta en edit)
**Referencias (en este orden):** SHEET_CG · frame maestro S15
**Prompt:**

```
Use the attached style sheet as the exact visual reference: same deep dark petrol-teal background (#003745), same translucent frosted blue-white material, same warm amber-white current light with small particles. Clean 3D infographic, wide view, frozen slow-motion. The last attached image is the approved master frame of this infographic sequence: keep the same silhouette or objects, materials and light, with the new action described here. The featureless silhouette on a simple translucent ladder has jerked off balance after a pulse in its hand: one foot leaving the rung, arms flailing, a tool and small particles flying; frozen well before any impact. Keep a calm, uncluttered area in the lower third for an on-screen title added later. No readable text, letters or numbers anywhere in the frame. Clean, elegant 3D infographic readable on a phone, consistent materials and lighting; no real people, no photographic environment. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: facial features, photographic people, clothing, skin, text, letters, numbers, labels, arrows with captions, logos, watermark, blood, wounds, gore, skeleton horror look, neon rainbow colors, white background, pain grimace, blood, gore, wounds.
```
**Notas:** Generada V01 (opción A).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S30_V##.png`

#### SC03-31 · Toma 31 · Plano medio · — (CG) · 5 s
**Locución:** «Cuánto daño hace depende de la intensidad y del tiempo de contacto.»
**Personajes:** — · **Lugar:** Sin plate (infografía CG) · ancla E4 · **Cámara en el clip:** Fijo
**Referencias (en este orden):** SHEET_CG · frame maestro S15
**Prompt:**

```
Use the attached style sheet as the exact visual reference: same deep dark petrol-teal background (#003745), same translucent frosted blue-white material, same warm amber-white current light with small particles. Clean 3D infographic, medium view. The last attached image is the approved master frame of this infographic sequence: keep the same silhouette or objects, materials and light, with the new action described here. The featureless silhouette holds a contact with one hand; beside it two vertical glowing bars grow together, one taller than the other, showing current and time. No numbers. Keep a calm, uncluttered area in the lower third for an on-screen title added later. No readable text, letters or numbers anywhere in the frame. Clean, elegant 3D infographic readable on a phone, consistent materials and lighting; no real people, no photographic environment. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: facial features, photographic people, clothing, skin, text, letters, numbers, labels, arrows with captions, logos, watermark, blood, wounds, gore, skeleton horror look, neon rainbow colors, white background.
```
**Notas:** Generada V01 (opción B).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S31_V##.png`

#### SC03-32 · Toma 32 · Primer plano · 85mm · 5 s
**Locución:** «La piel húmeda o lastimada resiste menos, así que el peligro crece.»
**Personajes:** Tomás (mano) · **Lugar:** P15 Banco de trabajo del container · ancla D · **Cámara en el clip:** Fijo
**Referencias (en este orden):** hoja Tomás · plate P15
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Macro close-up, 85mm lens, slightly above the table. Tomás's hand only, no face: young brown skin, long slim fingers, short nails, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band. Hands only, no face. His bare wet hand rests on the white workbench next to a crumpled hand towel he has just reached for, fingers relaxed and curled, clear water drops on the skin and a few on the table. No cable, tool or electrical object anywhere near. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the container workbench corner (attached plate P15), unchanged. Soft side daylight from the window. No readable text, letters or numbers anywhere in the frame. Photographic real-world environment with soft cinematic color grading; the hands are stylized Pixar-quality 3D with soft-clay skin and realistic adult proportions; shallow depth of field. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, faces, a full person.
```
**Notas:** Generada V01 (opción A).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S32_V##.png`

#### SC03-33 · Toma 33 · Plano medio · — (CG) · 5 s
**Locución:** «Y del recorrido: más órganos vitales en el camino, más peligro.»
**Personajes:** — · **Lugar:** Sin plate (infografía CG) · ancla E4 · **Cámara en el clip:** Travelling lateral
**Referencias (en este orden):** SHEET_CG · frame maestro S15
**Prompt:**

```
Use the attached style sheet as the exact visual reference: same deep dark petrol-teal background (#003745), same translucent frosted blue-white material, same warm amber-white current light with small particles. Clean 3D infographic, wide view, slight orbit angle. The last attached image is the approved master frame of this infographic sequence: keep the same silhouette or objects, materials and light, with the new action described here. Three featureless silhouettes in different natural working stances (reaching up, reaching forward, crouching) each show one different current path in amber; in the central one the path crosses the heart and head and glows brightest. Keep a calm, uncluttered area in the lower third for an on-screen title added later. No readable text, letters or numbers anywhere in the frame. Clean, elegant 3D infographic readable on a phone, consistent materials and lighting; no real people, no photographic environment. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: facial features, photographic people, clothing, skin, text, letters, numbers, labels, arrows with captions, logos, watermark, blood, wounds, gore, skeleton horror look, neon rainbow colors, white background.
```
**Notas:** Generada V01 (opción A).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S33_V##.png`

### SC04 · Barreras antes del contacto

#### SC04-34 · Toma 34 · Plano detalle · 100mm macro · 4 s
**Locución:** «Primera barrera, el aislamiento: cables recubiertos, herramientas aisladas y enchufes protegidos.»
**Personajes:** — · **Lugar:** P15 Banco de trabajo del container · ancla D · **Cámara en el clip:** Travelling corto
**Referencias (en este orden):** SHEET_BANCO · plate P15
**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Detail shot, 100mm lens, low travelling angle along the workbench. Laid out as in the middle of a job, all disconnected: the coil of intact insulated cable partly unrolled, the pliers with insulated red handles resting across it, and the protected plug beside its socket. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the container workbench corner (attached plate P15), unchanged. Soft side daylight from the window. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: people, characters, faces, hands, readable text, letters, numbers, logos, brand names, garbled signage, sparks, flat 2D cartoon, toy look, watermark.
```
**Notas:** Generada V01 (opción B). Recortada local a plano detalle, 2048 px.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S34_V##.png`

#### SC04-35 · Toma 35 · Plano detalle · 100mm macro · 5 s
**Locución:** «La puesta a tierra deriva la corriente de falla desde las partes metálicas.»
**Personajes:** — · **Lugar:** P18B Tablero junto al aparato de bombeo · ancla A · **Cámara en el clip:** Travelling vertical hacia abajo
**Referencias (en este orden):** SHEET_TABLERO · plate P18B
**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Macro detail, 100mm lens, low angle at ground level. The green-and-yellow grounding cable runs from its bolted terminal on the galvanized leg of the cabinet down to the copper ground rod in the gravel, crisp and well lit, with fine dust on the stones. No hands. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the oil-field well pad with the electrical cabinet next to the pumpjack (attached plate P18B), unchanged. Cold clear early morning light, low sun, long soft shadows, calm clear sky. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: people, characters, faces, hands, readable text, letters, numbers, logos, brand names, garbled signage, sparks, flat 2D cartoon, toy look, watermark.
```
**Notas:** Generada V01 (opción B).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S35_V##.png`

#### SC04-36 · Toma 36 · Plano medio · 50mm · 4 s
**Locución:** «La equipotencialidad une esas partes y evita diferencias peligrosas.»
**Personajes:** Norma · **Lugar:** P18B Tablero junto al aparato de bombeo · ancla A · **Cámara en el clip:** Fijo
**Referencias (en este orden):** hoja Norma · SHEET_TABLERO · plate P18B · frame maestro S02
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Medium shot, 50mm lens, eye level, side view. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Norma squats on her heels beside the cabinet base, one forearm resting on her knee, and traces the metal legs and body with the index finger of the other hand held a clear distance away, not touching, speaking over her shoulder. Thin glowing amber infographic lines join the metal parts together. Candid working moment caught mid-action: natural asymmetric posture, weight shifted onto one leg, relaxed shoulders, hands busy with the task, eyes on what they are doing; nobody stands stiffly, poses or looks into the camera. Norma wears, all correct and fully visible: a white vented hard hat seated level, brim forward; green foam earplugs on a blue cord; clear wraparound safety glasses with side shields; black leather impact gloves with lime-green pads and long black cuffs exactly as on her character sheet, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's version of the uniform: central front zipper, two large flap chest pockets and a waist seam, a wide reflective band over each shoulder, a band on each forearm and lower leg, practical relaxed women's cut, exactly as on her character sheet. Wear: light realistic work wear and dust on Norma. The electrical cabinet is the one on the attached prop sheet, door fully closed, with its quarter-turn latch and its yellow warning triangle with a black lightning bolt clearly visible on the door (this pictogram must remain). Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the oil-field well pad with the electrical cabinet next to the pumpjack (attached plate P18B), unchanged. Cold clear early morning light, low sun, long soft shadows, calm clear sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, open cabinet door, a second cabinet, missing warning triangle, hands touching the cabinet.
```
**Notas:** Generada V01 (opción B).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S36_V##.png`

#### SC04-37 · Toma 37 · Plano medio · 50mm · 5 s
**Locución:** «Tapas, gabinetes cerrados y rejas ponen una barrera entre vos y la tensión.»
**Personajes:** Tomás, Norma · **Lugar:** P18B Tablero junto al aparato de bombeo · ancla A · **Cámara en el clip:** Steadicam suave
**Referencias (en este orden):** hoja Tomás, hoja Norma · SHEET_TABLERO · plate P18B · frame maestro S02
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Medium wide shot, 35mm lens, eye level. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Tomás bends to set down the second foot of the low yellow guard rail in front of the closed cabinet, both hands on the rail. Norma stands beside him pointing to the exact spot on the gravel with her other hand on her hip, checking the closed door with a glance. Nobody touches the cabinet. Candid working moment caught mid-action: natural asymmetric posture, weight shifted onto one leg, relaxed shoulders, hands busy with the task, eyes on what they are doing; nobody stands stiffly, poses or looks into the camera. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields; yellow-gold work gloves with bright lime-green rubber impact pads, five clear fingers each, exactly as on his character sheet; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Norma wears, all correct and fully visible: a white vented hard hat seated level, brim forward; green foam earplugs on a blue cord; clear wraparound safety glasses with side shields; black leather impact gloves with lime-green pads and long black cuffs exactly as on her character sheet, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's version of the uniform: central front zipper, two large flap chest pockets and a waist seam, a wide reflective band over each shoulder, a band on each forearm and lower leg, practical relaxed women's cut, exactly as on her character sheet. Wear: a brand-new clean coverall with bright crisp tape, a little large, on Tomás; light realistic work wear and dust on Norma. The electrical cabinet is the one on the attached prop sheet, door fully closed, with its quarter-turn latch and its yellow warning triangle with a black lightning bolt clearly visible on the door (this pictogram must remain). Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the oil-field well pad with the electrical cabinet next to the pumpjack (attached plate P18B), unchanged. Cold clear early morning light, low sun, long soft shadows, calm clear sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, open cabinet door, a second cabinet, missing warning triangle, hands touching the cabinet.
```
**Notas:** Generada V01 (opción B).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S37_V##.png`

#### SC04-38 · Toma 38 · Plano general · 24mm · 5 s
**Locución:** «La instalación va alta o fuera de alcance. Respetá las distancias de seguridad.»
**Personajes:** Tomás, Norma · **Lugar:** P18D Yacimiento a ras de suelo con el tablero reubicado · ancla A · **Cámara en el clip:** Dolly out
**Referencias (en este orden):** hoja Tomás, hoja Norma · plate P18D · frame maestro S02
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Very wide shot, 24mm lens, low angle from the road. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. An overhead power line on wooden poles crosses the sky high above the yard. Far below it and well to the side, small in the frame, Norma and Tomás walk along the gravel road; Norma stops mid-stride and points up at the wires, Tomás shades his eyes with one hand to look. Candid working moment caught mid-action: natural asymmetric posture, weight shifted onto one leg, relaxed shoulders, hands busy with the task, eyes on what they are doing; nobody stands stiffly, poses or looks into the camera. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields; yellow-gold work gloves with bright lime-green rubber impact pads, five clear fingers each, exactly as on his character sheet; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Norma wears, all correct and fully visible: a white vented hard hat seated level, brim forward; green foam earplugs on a blue cord; clear wraparound safety glasses with side shields; black leather impact gloves with lime-green pads and long black cuffs exactly as on her character sheet, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's version of the uniform: central front zipper, two large flap chest pockets and a waist seam, a wide reflective band over each shoulder, a band on each forearm and lower leg, practical relaxed women's cut, exactly as on her character sheet. Wear: a brand-new clean coverall with bright crisp tape, a little large, on Tomás; light realistic work wear and dust on Norma. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the oil-field well pad seen at ground level with the single cabinet right of the pumpjack (attached plate P18D), unchanged. Cold clear early morning light, long soft shadows. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera.
```
**Notas:** Generada V01 (opción A).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S38_V##.png`

#### SC04-39 · Toma 39 · Plano detalle · 100mm macro · 4 s
**Locución:** «El interruptor diferencial corta la corriente automáticamente cuando detecta una fuga.»
**Personajes:** — · **Lugar:** P15 Banco de trabajo del container · ancla D · **Cámara en el clip:** Fijo
**Referencias (en este orden):** SHEET_BANCO · plate P15
**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Macro detail, 100mm lens, slightly low. The residual-current differential breaker mounted on its small demonstration panel on the workbench, unpowered; its lever is caught halfway down, dropping, with a slight motion blur on the lever only. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the container workbench corner (attached plate P15), unchanged. Soft side daylight from the window. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: people, characters, faces, hands, readable text, letters, numbers, logos, brand names, garbled signage, sparks, flat 2D cartoon, toy look, watermark.
```
**Notas:** Generada V01 (opción B): se borraron localmente dos marcas con letras en el interruptor.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S39_V##.png`

#### SC04-40 · Toma 40 · Primer plano · 85mm · 5 s
**Locución:** «Otra opción es la baja tensión de seguridad: doce o veinticuatro voltios.»
**Personajes:** Norma · **Lugar:** P15 Banco de trabajo del container · ancla D · **Cámara en el clip:** Handheld leve
**Referencias (en este orden):** hoja Norma · SHEET_BANCO · plate P15 · frame maestro S51
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Close-up to medium close, 85mm lens, eye level. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Norma leans her hip against the workbench and turns the switched-off portable work lamp in her bare hands, tilting its cage toward someone off-frame to show it, explaining with a slight smile. Her white hard hat and black gloves lie on the table. Candid moment caught mid-gesture: head slightly tilted, natural asymmetric shoulders, a living expression, eyes on what matters in the scene, never posing or looking into the camera. Norma wears clear safety glasses, green earplugs hanging on their blue cord, her orange gas detector on the chest and brown safety boots; no helmet on her head. Indoors nobody wears a helmet on the head. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's version of the uniform: central front zipper, two large flap chest pockets and a waist seam, a wide reflective band over each shoulder, a band on each forearm and lower leg, practical relaxed women's cut, exactly as on her character sheet. Wear: light realistic work wear and dust on Norma. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the container workbench corner (attached plate P15), unchanged. Soft side daylight from the window. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: no safety glasses, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, helmet worn on the head indoors, duplicated gloves.
```
**Notas:** Generada V01 (opción A). Recortada local a primer plano medio, 2048 px (saca un elemento desenfocado).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S40_V##.png`

#### SC04-41 · Toma 41 · Plano medio · 35mm · 4 s
**Locución:** «Y todo se revisa periódicamente, para detectar fallas a tiempo.»
**Personajes:** Norma, Tomás · **Lugar:** P15 Banco de trabajo del container · ancla D · **Cámara en el clip:** Travelling lateral
**Referencias (en este orden):** hoja Norma, hoja Tomás · SHEET_BANCO · plate P15 · frame maestro S51
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Medium shot, 35mm lens, slight side angle across the workbench. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Both inspect the unplugged cable over the table: Norma slides it slowly through her fingers, bent forward looking closely at the insulation, while Tomás feeds her the coil from his two hands and leans in to see the same spot. Their helmets rest on the shelf and table; gloves are off, lying beside the cable. Candid working moment caught mid-action: natural asymmetric posture, weight shifted onto one leg, relaxed shoulders, hands busy with the task, eyes on what they are doing; nobody stands stiffly, poses or looks into the camera. Norma wears clear safety glasses, green earplugs hanging on their blue cord, her orange gas detector on the chest and brown safety boots; no helmet on her head. Tomás wears clear safety glasses, his orange gas detector on the chest and brown safety boots; no helmet on his head. Indoors nobody wears a helmet on the head. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's version of the uniform: central front zipper, two large flap chest pockets and a waist seam, a wide reflective band over each shoulder, a band on each forearm and lower leg, practical relaxed women's cut, exactly as on her character sheet. Wear: light realistic work wear and dust on Norma; a brand-new clean coverall with bright crisp tape, a little large, on Tomás. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the container workbench corner (attached plate P15), unchanged. Soft side daylight from the window. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: no safety glasses, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, helmet worn on the head indoors, duplicated gloves.
```
**Notas:** Generada V01 (opción A).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S41_V##.png`

### SC05 · El permiso de trabajo

#### SC05-42 · Toma 42 · Plano general · 24mm · 5 s
**Locución:** «Antes de intervenir, el trabajo necesita un permiso: una barrera de control.»
**Personajes:** José, Norma, Tomás · **Lugar:** P5 Rincón de seguridad del container · ancla C · **Cámara en el clip:** Dolly in
**Referencias (en este orden):** hoja José, hoja Norma, hoja Tomás · SHEET_BANCO · plate P5
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Wide shot, 24mm lens, eye level, all three visible from head to boots around the table. José, about 40, a sturdy robust man, short straight black hair, dense eyebrows, light stubble, a stern but approachable mouth, identity exactly as on his character sheet. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. José leans over the metal table writing on the permit form on the clipboard with a pen and looks up mid-sentence. Norma, across the table, rests one palm on it and points at a line of the form with the other index finger. Tomás, between them and slightly back, leans forward to read, holding his blue hard hat against his hip. Norma's white hard hat and black gloves are on the table; José's white hard hat and gloves rest on a chair. Nobody wears gloves. Candid working moment caught mid-action: natural asymmetric posture, weight shifted onto one leg, relaxed shoulders, hands busy with the task, eyes on what they are doing; nobody stands stiffly, poses or looks into the camera. José wears clear safety glasses and brown safety boots, no gas detector, as on his sheet; no helmet on his head. Norma wears clear safety glasses, green earplugs hanging on their blue cord, her orange gas detector on the chest and brown safety boots; no helmet on her head. Tomás wears clear safety glasses, his orange gas detector on the chest and brown safety boots; no helmet on his head. Indoors nobody wears a helmet on the head. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's version of the uniform: central front zipper, two large flap chest pockets and a waist seam, a wide reflective band over each shoulder, a band on each forearm and lower leg, practical relaxed women's cut, exactly as on her character sheet. Wear: light realistic work wear on José, identity and tape layout exactly as on his sheet; light realistic work wear and dust on Norma; a brand-new clean coverall with bright crisp tape, a little large, on Tomás. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the container safety corner (attached plate P5), keeping its architecture, furniture and layout; every wall sign, label, extinguisher sticker and poster is completely blank. Soft morning daylight from the window and ceiling tubes. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: no safety glasses, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, helmet worn on the head indoors, duplicated gloves.
```
**Notas:** Maestra V02 (opción A): las letras de los carteles, la botella, el matafuego y los dispensers se borraron localmente. Para 043 a 050 usar esta versión.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S42_V##.png`

#### SC05-43 · Toma 43 · Plano detalle · 100mm macro · 4 s
**Locución:** «Ahí se define la tarea y se identifican sus peligros.»
**Personajes:** José (manos) · **Lugar:** P16 Escritorio cenital · ancla C · **Cámara en el clip:** Cenital
**Referencias (en este orden):** hoja José · SHEET_BANCO · plate P16 · frame maestro S42
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Top-down detail, directly overhead. The last attached image is the approved master frame of this sequence: keep the same people, place, light and object positions, but give this shot its own action and framing. José's hands only, no face: broad brown hands with short nails, the cuffs of a dark navy matte coverall with a 5 cm silver-grey retro-reflective forearm band. Hands only, no face. The clipboard with the blank permit form lies on the desk; one hand holds a pen mid-stroke ticking an empty box while the other flattens the sheet with spread fingers. A mate gourd sits near the corner. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the desk seen from directly above (attached plate P16), unchanged. Soft morning window light. No readable text, letters or numbers anywhere in the frame. Photographic real-world environment with soft cinematic color grading; the hands are stylized Pixar-quality 3D with soft-clay skin and realistic adult proportions; shallow depth of field. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, faces, a full person.
```
**Notas:** Generada V01 (opción B).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S43_V##.png`

#### SC05-44 · Toma 44 · Primer plano · 85mm · 4 s
**Locución:** «También las medidas de seguridad y quién responde por cada cosa.»
**Personajes:** José · **Lugar:** P5 Rincón de seguridad del container · ancla C · **Cámara en el clip:** Fijo
**Referencias (en este orden):** hoja José · SHEET_BANCO · plate P5 · frame maestro S42
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Close-up, 85mm lens, eye level. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. José, about 40, a sturdy robust man, short straight black hair, dense eyebrows, light stubble, a stern but approachable mouth, identity exactly as on his character sheet. José glances up from the clipboard with the pen still touching the paper, head tilted, mouth slightly open mid-explanation, eyes on a colleague off-frame. Candid moment caught mid-gesture: head slightly tilted, natural asymmetric shoulders, a living expression, eyes on what matters in the scene, never posing or looking into the camera. José wears clear safety glasses and brown safety boots, no gas detector, as on his sheet; no helmet on his head. Indoors nobody wears a helmet on the head. Nobody wears gloves indoors; each pair of work gloves is folded in a thigh pocket. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: light realistic work wear on José, identity and tape layout exactly as on his sheet. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the container safety corner (attached plate P5), keeping its architecture, furniture and layout; every wall sign, label, extinguisher sticker and poster is completely blank. Soft morning daylight from the window and ceiling tubes. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: no safety glasses, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, helmet worn on the head indoors, duplicated gloves.
```
**Notas:** Generada V01 (opción A). Recortada local a primer plano, 2048 px (deja afuera un cartel con letras).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S44_V##.png`

#### SC05-45 · Toma 45 · Plano medio · 35mm · 4 s
**Locución:** «José es el solicitante: coordina los trabajos y pide el permiso.»
**Personajes:** José · **Lugar:** P5 Rincón de seguridad del container · ancla C · **Cámara en el clip:** Fijo
**Referencias (en este orden):** hoja José · SHEET_BANCO · plate P5 · frame maestro S42
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Medium shot, 35mm lens, eye level. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. José, about 40, a sturdy robust man, short straight black hair, dense eyebrows, light stubble, a stern but approachable mouth, identity exactly as on his character sheet. José leans across the table and slides the clipboard forward toward a colleague just off-frame, pen tucked between two fingers of the other hand, asking for approval with a direct, open look. Candid working moment caught mid-action: natural asymmetric posture, weight shifted onto one leg, relaxed shoulders, hands busy with the task, eyes on what they are doing; nobody stands stiffly, poses or looks into the camera. José wears clear safety glasses and brown safety boots, no gas detector, as on his sheet; no helmet on his head. Indoors nobody wears a helmet on the head. Nobody wears gloves indoors; each pair of work gloves is folded in a thigh pocket. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: light realistic work wear on José, identity and tape layout exactly as on his sheet. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the container safety corner (attached plate P5), keeping its architecture, furniture and layout; every wall sign, label, extinguisher sticker and poster is completely blank. Soft morning daylight from the window and ceiling tubes. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: no safety glasses, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, helmet worn on the head indoors, duplicated gloves.
```
**Notas:** Generada V01 (opción A). Letras y logos del matafuego, la botella y los dispensers borrados localmente.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S45_V##.png`

#### SC05-46 · Toma 46 · Plano medio · 35mm · 4 s
**Locución:** «Beatriz autoriza: responde por la instalación y comprueba las condiciones.»
**Personajes:** Beatriz, José · **Lugar:** P5 Rincón de seguridad del container · ancla C · **Cámara en el clip:** Travelling lateral
**Referencias (en este orden):** hoja Beatriz, hoja José · SHEET_BANCO · plate P5 · frame maestro S42
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Medium shot, 35mm lens, eye level. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Beatriz, 53, tall, heavy-set and strong with broad shoulders and hips, a full round face with a double chin, sun-weathered olive-brown skin, short grey-streaked dark hair cropped at the neck, small lively dark eyes with crow's feet, a big warm laugh; the coverall fits comfortably over her frame in a practical relaxed women's cut. José, about 40, a sturdy robust man, short straight black hair, dense eyebrows, light stubble, a stern but approachable mouth, identity exactly as on his character sheet. Beatriz, who has just stepped in, holds the clipboard in one hand and runs the finger of the other down the form, chin slightly down, reading carefully over her safety glasses; José stands at her side turned toward her, pointing at a section of the sheet. Beatriz's white hard hat with black earmuffs sits on the table. Nobody wears gloves; her gloves are in her thigh pocket and his are on the chair. Candid working moment caught mid-action: natural asymmetric posture, weight shifted onto one leg, relaxed shoulders, hands busy with the task, eyes on what they are doing; nobody stands stiffly, poses or looks into the camera. Beatriz wears clear safety glasses, her orange gas detector on the chest and brown safety boots; no helmet on her head. José wears clear safety glasses and brown safety boots, no gas detector, as on his sheet; no helmet on his head. Indoors nobody wears a helmet on the head. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: light realistic work wear on Beatriz; light realistic work wear on José, identity and tape layout exactly as on his sheet. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the container safety corner (attached plate P5), keeping its architecture, furniture and layout; every wall sign, label, extinguisher sticker and poster is completely blank. Soft morning daylight from the window and ceiling tubes. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: no safety glasses, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, helmet worn on the head indoors, duplicated gloves.
```
**Notas:** Generada V01 (opción B). Letras del cartel lavaojos, la botella, el matafuego y los dispensers borradas localmente.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S46_V##.png`

#### SC05-47 · Toma 47 · Primer plano · 85mm · 4 s
**Locución:** «Norma es la ejecutante: la empleada autorizada responsable de la tarea.»
**Personajes:** Norma · **Lugar:** P5 Rincón de seguridad del container · ancla C · **Cámara en el clip:** Fijo
**Referencias (en este orden):** hoja Norma · plate P5 · frame maestro S42
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Close-up, 85mm lens, eye level. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Norma adjusts the arm of her safety glasses with two fingers while she nods, eyes on a colleague off-frame, concentrated, her white hard hat tucked under the other arm. Candid moment caught mid-gesture: head slightly tilted, natural asymmetric shoulders, a living expression, eyes on what matters in the scene, never posing or looking into the camera. Norma wears clear safety glasses, green earplugs hanging on their blue cord, her orange gas detector on the chest and brown safety boots; no helmet on her head. Indoors nobody wears a helmet on the head. Nobody wears gloves indoors; each pair of work gloves is folded in a thigh pocket. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's version of the uniform: central front zipper, two large flap chest pockets and a waist seam, a wide reflective band over each shoulder, a band on each forearm and lower leg, practical relaxed women's cut, exactly as on her character sheet. Wear: light realistic work wear and dust on Norma. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the container safety corner (attached plate P5), keeping its architecture, furniture and layout; every wall sign, label, extinguisher sticker and poster is completely blank. Soft morning daylight from the window and ceiling tubes. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: no safety glasses, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, helmet worn on the head indoors, duplicated gloves.
```
**Notas:** Generada V01 (opción A). Recortada local a primer plano, 2048 px y letras del matafuego borradas.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S47_V##.png`

#### SC05-48 · Toma 48 · Primer plano · 85mm · 4 s
**Locución:** «Y Tomás participa: apoya a Norma, bajo su responsabilidad.»
**Personajes:** Tomás · **Lugar:** P5 Rincón de seguridad del container · ancla C · **Cámara en el clip:** Fijo
**Referencias (en este orden):** hoja Tomás · plate P5 · frame maestro S42
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Close-up, 85mm lens, eye level. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás shifts his cobalt-blue hard hat higher under his arm and leans in to listen, eyes following someone off-frame, eyebrows raised, a small attentive nod. Candid moment caught mid-gesture: head slightly tilted, natural asymmetric shoulders, a living expression, eyes on what matters in the scene, never posing or looking into the camera. Tomás wears clear safety glasses, his orange gas detector on the chest and brown safety boots; no helmet on his head. Indoors nobody wears a helmet on the head. Nobody wears gloves indoors; each pair of work gloves is folded in a thigh pocket. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: a brand-new clean coverall with bright crisp tape, a little large, on Tomás. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the container safety corner (attached plate P5), keeping its architecture, furniture and layout; every wall sign, label, extinguisher sticker and poster is completely blank. Soft morning daylight from the window and ceiling tubes. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: no safety glasses, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, helmet worn on the head indoors, duplicated gloves.
```
**Notas:** Generada V01 (opción B).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S48_V##.png`

#### SC05-49 · Toma 49 · Plano medio · 35mm · 5 s
**Locución:** «Hay permisos en frío, en altura, eléctricos, radiactivos y de espacios confinados.»
**Personajes:** José · **Lugar:** P5 Rincón de seguridad del container · ancla C · **Cámara en el clip:** Dolly out
**Referencias (en este orden):** hoja José · plate P5 · frame maestro S42
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Medium shot, 35mm lens, eye level. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. José, about 40, a sturdy robust man, short straight black hair, dense eyebrows, light stubble, a stern but approachable mouth, identity exactly as on his character sheet. In front of the white board, José presses the fifth blank card of a neat row onto the board with one hand and looks back over his shoulder toward the others, the remaining magnets in his other hand. The five cards are completely blank. Candid working moment caught mid-action: natural asymmetric posture, weight shifted onto one leg, relaxed shoulders, hands busy with the task, eyes on what they are doing; nobody stands stiffly, poses or looks into the camera. José wears clear safety glasses and brown safety boots, no gas detector, as on his sheet; no helmet on his head. Indoors nobody wears a helmet on the head. Nobody wears gloves indoors; each pair of work gloves is folded in a thigh pocket. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: light realistic work wear on José, identity and tape layout exactly as on his sheet. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the container safety corner (attached plate P5), keeping its architecture, furniture and layout; every wall sign, label, extinguisher sticker and poster is completely blank. Soft morning daylight from the window and ceiling tubes. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: no safety glasses, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, helmet worn on the head indoors, duplicated gloves.
```
**Notas:** Generada V01 (opción A). Recortada local (saca un cartel con letras), 2560 px.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S49_V##.png`

#### SC05-50 · Toma 50 · Plano medio · 35mm · 4 s
**Locución:** «Recién con la aprobación de Beatriz, el trabajo puede ejecutarse.»
**Personajes:** Beatriz, Norma · **Lugar:** P5 Rincón de seguridad del container · ancla C · **Cámara en el clip:** Fijo
**Referencias (en este orden):** hoja Beatriz, hoja Norma · SHEET_BANCO · plate P5 · frame maestro S42
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Medium shot, 35mm lens, eye level, side view across the table. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Beatriz, 53, tall, heavy-set and strong with broad shoulders and hips, a full round face with a double chin, sun-weathered olive-brown skin, short grey-streaked dark hair cropped at the neck, small lively dark eyes with crow's feet, a big warm laugh; the coverall fits comfortably over her frame in a practical relaxed women's cut. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Beatriz has just signed and, with the pen still in her fingers, hands the clipboard across to Norma, who reaches out and takes it with both hands; they exchange a confirming look at the instant the clipboard is held by both. Candid working moment caught mid-action: natural asymmetric posture, weight shifted onto one leg, relaxed shoulders, hands busy with the task, eyes on what they are doing; nobody stands stiffly, poses or looks into the camera. Beatriz wears clear safety glasses, her orange gas detector on the chest and brown safety boots; no helmet on her head. Norma wears clear safety glasses, green earplugs hanging on their blue cord, her orange gas detector on the chest and brown safety boots; no helmet on her head. Indoors nobody wears a helmet on the head. Nobody wears gloves indoors; each pair of work gloves is folded in a thigh pocket. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's version of the uniform: central front zipper, two large flap chest pockets and a waist seam, a wide reflective band over each shoulder, a band on each forearm and lower leg, practical relaxed women's cut, exactly as on her character sheet. Wear: light realistic work wear on Beatriz; light realistic work wear and dust on Norma. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the container safety corner (attached plate P5), keeping its architecture, furniture and layout; every wall sign, label, extinguisher sticker and poster is completely blank. Soft morning daylight from the window and ceiling tubes. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: no safety glasses, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, helmet worn on the head indoors, duplicated gloves.
```
**Notas:** Generada V01 (opción B).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S50_V##.png`

### SC06 · Cero tensión

#### SC06-51 · Toma 51 · Primer plano · 85mm · 5 s
**Locución:** «Para esta tarea, Norma revisa casco, anteojos, calzado y guantes dieléctricos.»
**Personajes:** Norma · **Lugar:** P15 Banco de trabajo del container · ancla D · **Cámara en el clip:** Handheld leve
**Referencias (en este orden):** hoja Norma · SHEET_BLOQUEO · plate P15
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Close-up to medium close, 85mm lens, eye level, the workbench in the foreground. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Behind the workbench, where her white hard hat, safety glasses case, a spare pair of brown safety boots and the second red glove are laid out, Norma holds one red insulating dielectric glove up to the window light with both bare hands and squeezes it to check the surface and fingers, head tilted, concentrated. Candid moment caught mid-gesture: head slightly tilted, natural asymmetric shoulders, a living expression, eyes on what matters in the scene, never posing or looking into the camera. Norma wears clear safety glasses, green earplugs hanging on their blue cord, her orange gas detector on the chest and brown safety boots; no helmet on her head. Indoors nobody wears a helmet on the head; the only gloves in the scene are the red insulating pair. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's version of the uniform: central front zipper, two large flap chest pockets and a waist seam, a wide reflective band over each shoulder, a band on each forearm and lower leg, practical relaxed women's cut, exactly as on her character sheet. Wear: light realistic work wear and dust on Norma. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the container workbench corner (attached plate P15), unchanged. Soft side daylight from the window. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: no safety glasses, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, helmet worn on the head indoors, duplicated gloves.
```
**Notas:** Maestra V01 (opción B).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S51_V##.png`

#### SC06-52 · Toma 52 · Plano detalle · 100mm macro · 5 s
**Locución:** «Cada elemento dieléctrico sirve para una tensión determinada y se ensaya periódicamente.»
**Personajes:** Norma (manos) · **Lugar:** P15 Banco de trabajo del container · ancla D · **Cámara en el clip:** Fijo
**Referencias (en este orden):** hoja Norma · SHEET_BLOQUEO · plate P15 · frame maestro S51
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Macro, 100mm lens. The last attached image is the approved master frame of this sequence: use it only for continuity of place, light and objects; show hands and forearms only, with this shot own action and framing. Norma's hands only, no face: strong brown hands with short plain nails and weathered knuckles, the cuffs of a dark navy matte coverall with a 5 cm silver-grey retro-reflective forearm band. Hands only, no face. Her bare hands stretch open the long cuff of one red insulating glove under the light and turn it to show a small blank test label inside the cuff, thumb pointing at it. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the container workbench corner (attached plate P15), unchanged. Soft side daylight from the window. No readable text, letters or numbers anywhere in the frame. Photographic real-world environment with soft cinematic color grading; the hands are stylized Pixar-quality 3D with soft-clay skin and realistic adult proportions; shallow depth of field. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, faces, a full person.
```
**Notas:** Generada V01 (opción B). La etiqueta salió como tarjeta de bloqueo naranja y se reemplazó localmente por una etiqueta blanca.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S52_V##.png`

#### SC06-53 · Toma 53 · Plano general · 24mm · 4 s
**Locución:** «Ahora, cinco reglas de oro para trabajar sin tensión.»
**Personajes:** Norma, Tomás · **Lugar:** P18B Tablero junto al aparato de bombeo · ancla A · **Cámara en el clip:** Steadicam suave
**Referencias (en este orden):** hoja Norma, hoja Tomás · SHEET_TABLERO, SHEET_BLOQUEO, SHEET_BANCO · plate P18B · frame maestro S02
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Wide shot, 24mm lens, eye level. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Norma walks the last steps toward the closed cabinet while pulling the second red insulating glove up over her coverall cuff, eyes on the cabinet. Two steps behind her, Tomás bends to put the red toolbox down on the gravel, clearly farther from the cabinet. Candid working moment caught mid-action: natural asymmetric posture, weight shifted onto one leg, relaxed shoulders, hands busy with the task, eyes on what they are doing; nobody stands stiffly, poses or looks into the camera. Norma wears, all correct and fully visible: a white vented hard hat seated level, brim forward; green foam earplugs on a blue cord; clear wraparound safety glasses with side shields; on both hands the smooth solid red rubber insulating dielectric gloves with long gauntlet cuffs worn over the coverall sleeves, exactly as on the lockout prop sheet, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields; yellow-gold work gloves with bright lime-green rubber impact pads, five clear fingers each, exactly as on his character sheet; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's version of the uniform: central front zipper, two large flap chest pockets and a waist seam, a wide reflective band over each shoulder, a band on each forearm and lower leg, practical relaxed women's cut, exactly as on her character sheet. Wear: light realistic work wear and dust on Norma; a brand-new clean coverall with bright crisp tape, a little large, on Tomás. The electrical cabinet is the one on the attached prop sheet, door fully closed, with its quarter-turn latch and its yellow warning triangle with a black lightning bolt clearly visible on the door (this pictogram must remain). All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the oil-field well pad with the electrical cabinet next to the pumpjack (attached plate P18B), unchanged. Cold clear early morning light, low sun, long soft shadows, calm clear sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, black gloves on Norma, open cabinet door, a second cabinet, missing warning triangle, hands touching the cabinet.
```
**Notas:** Generada V01 (opción A).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S53_V##.png`

#### SC06-54 · Toma 54 · Plano detalle · 100mm macro · 4 s
**Locución:** «Uno: cortar de forma efectiva todas las fuentes de tensión.»
**Personajes:** Norma (manos) · **Lugar:** P18C El mismo tablero, abierto · ancla B · **Cámara en el clip:** Fijo
**Referencias (en este orden):** hoja Norma · SHEET_TABLERO, SHEET_BLOQUEO · plate P18C
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Detail shot, 100mm lens, at the height of the main switch. Norma's hands only, no face, both inside the smooth solid red rubber insulating dielectric gloves with long gauntlet cuffs over the dark navy matte coverall sleeves with their 5 cm silver-grey retro-reflective forearm bands, exactly as on the lockout prop sheet. Hands only, no face. One gloved hand grips the grey handle of the main rotary switch, still straight vertical exactly as on the location plate, wrist already starting to turn it; the other gloved hand is held back near her body, touching nothing. The switch is not locked yet: there is no padlock and no tag anywhere in the frame. The electrical cabinet is the one on the attached prop sheet with its single door swung fully open, the yellow lightning-bolt triangle on the door, and inside the large main rotary switch, circuit breakers, terminal blocks and tidy cables. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the same well pad and the same electrical cabinet with its door open (attached plate P18C), unchanged. Cold clear early morning light, low sun, calm clear sky. No readable text, letters or numbers anywhere in the frame. Photographic real-world environment with soft cinematic color grading; the hands are stylized Pixar-quality 3D with soft-clay skin and realistic adult proportions; shallow depth of field. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, faces, a full person, black gloves, leather gloves, bare hands, closed cabinet door, sparks, padlock, tag, horizontal switch handle.
```
**Notas:** Generada V01 (opción B, recortada local a plano detalle, 2048 px); la otra mano quedó fuera. Sin la maestra 059 como referencia porque muestra el bloqueo puesto.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S54_V##.png`

#### SC06-55 · Toma 55 · Plano detalle · 100mm macro · 4 s
**Locución:** «Dos: bloquear los aparatos de corte y colocar la etiqueta.»
**Personajes:** Norma (manos) · **Lugar:** P18C El mismo tablero, abierto · ancla B · **Cámara en el clip:** Empuje macro
**Referencias (en este orden):** hoja Norma · SHEET_TABLERO, SHEET_BLOQUEO, SHEET_BLOQUEO-DETALLE · plate P18C · frame maestro S54
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Macro, 100mm lens, push-in angle on the switch. The last attached image is the approved master frame of this sequence: keep the same people, place, light and object positions, but give this shot its own action and framing. Norma's hands only, no face, both inside the smooth solid red rubber insulating dielectric gloves with long gauntlet cuffs over the dark navy matte coverall sleeves with their 5 cm silver-grey retro-reflective forearm bands, exactly as on the lockout prop sheet. Hands only, no face. The switch has now been turned off: unlike in the location plate and the master frame, where it stood upright, its grey handle now lies flat and horizontal, pointing to the right from the round switch base. Gloved fingers of one hand have just passed the open shackle of the red padlock through the slot of the horizontal handle and are pressing it closed; the other gloved hand holds the blank orange tag by its tie, about to hang it on the shackle. The electrical cabinet is the one on the attached prop sheet with its single door swung fully open, the yellow lightning-bolt triangle on the door, and inside the large main rotary switch, circuit breakers, terminal blocks and tidy cables. The main switch handle is HORIZONTAL in the off position and the red padlock shackle passes through the slot at the tip of that handle, exactly as on the lockout detail reference. The handle is never vertical. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the same well pad and the same electrical cabinet with its door open (attached plate P18C), unchanged. Cold clear early morning light, low sun, calm clear sky. No readable text, letters or numbers anywhere in the frame. Photographic real-world environment with soft cinematic color grading; the hands are stylized Pixar-quality 3D with soft-clay skin and realistic adult proportions; shallow depth of field. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, faces, a full person, black gloves, leather gloves, bare hands, vertical switch handle, padlock not through the handle, two padlocks, sparks.
```
**Notas:** Generada V01 (opción B): candado abierto pasando por la manija horizontal. Revisar al animar que el arco no atraviese el metal.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S55_V##.png`

#### SC06-56 · Toma 56 · Primer plano · 85mm · 3 s
**Locución:** «La etiqueta avisa a todos: peligro, no operar.»
**Personajes:** Tomás · **Lugar:** P18C El mismo tablero, abierto · ancla B · **Cámara en el clip:** Rack focus
**Referencias (en este orden):** hoja Tomás · SHEET_TABLERO, SHEET_BLOQUEO, SHEET_BLOQUEO-DETALLE, SHEET_BANCO · plate P18C · frame maestro S55
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Close-up, 85mm lens, rack-focus composition: the hanging orange tag large and sharp in the near foreground. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Behind the tag, well back from the cabinet and outside arm reach, Tomás leans a little sideways to read it, eyes on the tag, still holding the toolbox handle in one hand. Candid moment caught mid-gesture: head slightly tilted, natural asymmetric shoulders, a living expression, eyes on what matters in the scene, never posing or looking into the camera. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields; yellow-gold work gloves with bright lime-green rubber impact pads, five clear fingers each, exactly as on his character sheet; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: a brand-new clean coverall with bright crisp tape, a little large, on Tomás. The electrical cabinet is the one on the attached prop sheet with its single door swung fully open, the yellow lightning-bolt triangle on the door, and inside the large main rotary switch, circuit breakers, terminal blocks and tidy cables. Lockout state, exactly as on the lockout detail reference: the main switch handle is HORIZONTAL in the off position, the closed red padlock passes through the slot at the tip of that handle and hangs below it, and the blank orange tag with black-and-yellow striped border hangs from the padlock shackle. The handle is never vertical. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the same well pad and the same electrical cabinet with its door open (attached plate P18C), unchanged. Cold clear early morning light, low sun, calm clear sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, vertical switch handle, padlock not through the handle, two padlocks, sparks.
```
**Notas:** Generada V01 (opción D). Regenerada con un prompt propio (ver sección 7): las primeras mostraban dos interruptores o dos tarjetas. El suelo del fondo difiere de la plate.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S56_V##.png`

#### SC06-57 · Toma 57 · Plano medio · 50mm · 4 s
**Locución:** «Tres: verificar la ausencia de tensión. Nunca la des por hecha.»
**Personajes:** Norma · **Lugar:** P18C El mismo tablero, abierto · ancla B · **Cámara en el clip:** Fijo
**Referencias (en este orden):** hoja Norma · SHEET_TABLERO, SHEET_BLOQUEO, SHEET_BLOQUEO-DETALLE · plate P18C · frame maestro S55
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Medium shot, 50mm lens, side view. The last attached image is the approved master frame of this sequence: keep the same people, place, light and object positions, but give this shot its own action and framing. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. The red padlock is now fully closed on the horizontal handle with the tag hanging from it. Norma bends toward the open cabinet and applies the two probes of the voltage tester to the terminals below the switch, one probe in each gloved hand, elbows relaxed; the tester instrument hangs on her chest and she glances down at its blank screen, lips pressed in concentration. Candid working moment caught mid-action: natural asymmetric posture, weight shifted onto one leg, relaxed shoulders, hands busy with the task, eyes on what they are doing; nobody stands stiffly, poses or looks into the camera. Norma wears, all correct and fully visible: a white vented hard hat seated level, brim forward; green foam earplugs on a blue cord; clear wraparound safety glasses with side shields; on both hands the smooth solid red rubber insulating dielectric gloves with long gauntlet cuffs worn over the coverall sleeves, exactly as on the lockout prop sheet, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's version of the uniform: central front zipper, two large flap chest pockets and a waist seam, a wide reflective band over each shoulder, a band on each forearm and lower leg, practical relaxed women's cut, exactly as on her character sheet. Wear: light realistic work wear and dust on Norma. The electrical cabinet is the one on the attached prop sheet with its single door swung fully open, the yellow lightning-bolt triangle on the door, and inside the large main rotary switch, circuit breakers, terminal blocks and tidy cables. Lockout state, exactly as on the lockout detail reference: the main switch handle is HORIZONTAL in the off position, the closed red padlock passes through the slot at the tip of that handle and hangs below it, and the blank orange tag with black-and-yellow striped border hangs from the padlock shackle. The handle is never vertical. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the same well pad and the same electrical cabinet with its door open (attached plate P18C), unchanged. Cold clear early morning light, low sun, calm clear sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, black gloves on Norma, vertical switch handle, padlock not through the handle, two padlocks, sparks.
```
**Notas:** Generada V01 (opción B, recortada local a plano medio, 2048 px).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S57_V##.png`

#### SC06-58 · Toma 58 · Plano detalle · 100mm macro · 3 s
**Locución:** «Cuatro: poner a tierra y en cortocircuito.»
**Personajes:** Norma (manos) · **Lugar:** P18C El mismo tablero, abierto · ancla B · **Cámara en el clip:** Fijo
**Referencias (en este orden):** hoja Norma · SHEET_TABLERO, SHEET_BLOQUEO, SHEET_BLOQUEO-DETALLE · plate P18C · frame maestro S55
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Detail macro, 100mm lens. The last attached image is the approved master frame of this sequence: use it only for continuity of place, light and objects; show hands and forearms only, with this shot own action and framing. Norma's hands only, no face, both inside the smooth solid red rubber insulating dielectric gloves with long gauntlet cuffs over the dark navy matte coverall sleeves with their 5 cm silver-grey retro-reflective forearm bands, exactly as on the lockout prop sheet. Hands only, no face. One gloved hand seats a screw earthing clamp onto a conductor terminal while the other turns its spindle; two more clamps with their copper cables in clear yellowish sleeves are already fixed beside it. The locked padlock and tag stay visible in the upper part of the frame. The electrical cabinet is the one on the attached prop sheet with its single door swung fully open, the yellow lightning-bolt triangle on the door, and inside the large main rotary switch, circuit breakers, terminal blocks and tidy cables. Lockout state, exactly as on the lockout detail reference: the main switch handle is HORIZONTAL in the off position, the closed red padlock passes through the slot at the tip of that handle and hangs below it, and the blank orange tag with black-and-yellow striped border hangs from the padlock shackle. The handle is never vertical. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the same well pad and the same electrical cabinet with its door open (attached plate P18C), unchanged. Cold clear early morning light, low sun, calm clear sky. No readable text, letters or numbers anywhere in the frame. Photographic real-world environment with soft cinematic color grading; the hands are stylized Pixar-quality 3D with soft-clay skin and realistic adult proportions; shallow depth of field. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, faces, a full person, black gloves, leather gloves, bare hands, vertical switch handle, padlock not through the handle, two padlocks, sparks.
```
**Notas:** Generada V01 (opción B).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S58_V##.png`

#### SC06-59 · Toma 59 · Plano general · 24mm · 3 s
**Locución:** «Cinco: señalizar la zona de trabajo.»
**Personajes:** Norma, Tomás · **Lugar:** P18B Tablero junto al aparato de bombeo · ancla B · **Cámara en el clip:** Dolly out
**Referencias (en este orden):** hoja Norma, hoja Tomás · SHEET_TABLERO, SHEET_BLOQUEO, SHEET_BLOQUEO-DETALLE · plate P18B y P18C · frame maestro S02
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Wide shot, 24mm lens, eye level, deep focus: whole signposted zone, open cabinet and both characters head to boots. The last attached image is the approved master frame of this sequence: keep the same people, place, light and object positions, but give this shot its own action and framing. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Inside the work zone, Norma bends to hook the red-and-white chain onto the last of the four orange cones, looking at the hook. Outside the chain in the left foreground, clearly away from the cabinet, Tomás stoops to set the blank white warning sign on its stand, looking toward her to check its position. Inside the open cabinet the temporary earthing cables with their clamps are clearly connected below the locked switch. Candid working moment caught mid-action: natural asymmetric posture, weight shifted onto one leg, relaxed shoulders, hands busy with the task, eyes on what they are doing; nobody stands stiffly, poses or looks into the camera. Norma wears, all correct and fully visible: a white vented hard hat seated level, brim forward; green foam earplugs on a blue cord; clear wraparound safety glasses with side shields; on both hands the smooth solid red rubber insulating dielectric gloves with long gauntlet cuffs worn over the coverall sleeves, exactly as on the lockout prop sheet, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields; yellow-gold work gloves with bright lime-green rubber impact pads, five clear fingers each, exactly as on his character sheet; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's version of the uniform: central front zipper, two large flap chest pockets and a waist seam, a wide reflective band over each shoulder, a band on each forearm and lower leg, practical relaxed women's cut, exactly as on her character sheet. Wear: light realistic work wear and dust on Norma; a brand-new clean coverall with bright crisp tape, a little large, on Tomás. The electrical cabinet is the one on the attached prop sheet with its single door swung fully open, the yellow lightning-bolt triangle on the door, and inside the large main rotary switch, circuit breakers, terminal blocks and tidy cables. Lockout state, exactly as on the lockout detail reference: the main switch handle is HORIZONTAL in the off position, the closed red padlock passes through the slot at the tip of that handle and hangs below it, and the blank orange tag with black-and-yellow striped border hangs from the padlock shackle. The handle is never vertical. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the oil-field well pad with the electrical cabinet next to the pumpjack (attached plate P18B), unchanged. Cold clear early morning light, low sun, long soft shadows, calm clear sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, black gloves on Norma, Tomás inside the chain, Tomás touching the cabinet, closed cabinet door, a second cabinet, vertical switch handle, padlock not through the handle, two padlocks, sparks.
```
**Notas:** Vigente V03: edición en Magnific de la maestra V02 que suma la puesta a tierra (3 pinzas, cables y jabalina), con la toma 062 como referencia. La V02 (maestra aprobada, sin puesta a tierra) se conserva; su opción B tenía dos manijas.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S59_V##.png`

#### SC06-60 · Toma 60 · Plano detalle · 100mm macro · 4 s
**Locución:** «El bloqueo y etiquetado sigue su procedimiento y queda registrado.»
**Personajes:** Norma (manos) · **Lugar:** P16 Escritorio cenital · ancla C · **Cámara en el clip:** Cenital
**Referencias (en este orden):** hoja Norma · SHEET_BANCO, SHEET_BLOQUEO · plate P16
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Top-down detail, directly overhead. Norma's hands only, no face: strong brown hands with short plain nails and weathered knuckles, the cuffs of a dark navy matte coverall with a 5 cm silver-grey retro-reflective forearm band. Hands only, no face. Her bare hand writes mid-stroke on an empty row of the open blank register while the other holds the page; a spare red padlock and a spare blank orange tag lie next to the book. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the desk seen from directly above (attached plate P16), unchanged. Soft morning window light. No readable text, letters or numbers anywhere in the frame. Photographic real-world environment with soft cinematic color grading; the hands are stylized Pixar-quality 3D with soft-clay skin and realistic adult proportions; shallow depth of field. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, faces, a full person.
```
**Notas:** Generada V01 (opción B). Recortada local a detalle cenital, 2048 px.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S60_V##.png`

#### SC06-61 · Toma 61 · Primer plano · 85mm · 4 s
**Locución:** «Recién con las cinco reglas cumplidas, Norma empieza a trabajar.»
**Personajes:** Norma · **Lugar:** P18C El mismo tablero, abierto · ancla B · **Cámara en el clip:** Fijo
**Referencias (en este orden):** hoja Norma · SHEET_TABLERO, SHEET_BLOQUEO, SHEET_BLOQUEO-DETALLE, SHEET_BANCO · plate P18C · frame maestro S57
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Close-up, 85mm lens, three-quarter view. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Norma lifts the insulated red-handled pliers to the work area and leans in with calm focus, eyes fixed on the task inside the cabinet, a slight breath out. The locked switch, tag and earthing clamps stay visible. Candid moment caught mid-gesture: head slightly tilted, natural asymmetric shoulders, a living expression, eyes on what matters in the scene, never posing or looking into the camera. Norma wears, all correct and fully visible: a white vented hard hat seated level, brim forward; green foam earplugs on a blue cord; clear wraparound safety glasses with side shields; on both hands the smooth solid red rubber insulating dielectric gloves with long gauntlet cuffs worn over the coverall sleeves, exactly as on the lockout prop sheet, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's version of the uniform: central front zipper, two large flap chest pockets and a waist seam, a wide reflective band over each shoulder, a band on each forearm and lower leg, practical relaxed women's cut, exactly as on her character sheet. Wear: light realistic work wear and dust on Norma. The electrical cabinet is the one on the attached prop sheet with its single door swung fully open, the yellow lightning-bolt triangle on the door, and inside the large main rotary switch, circuit breakers, terminal blocks and tidy cables. Lockout state, exactly as on the lockout detail reference: the main switch handle is HORIZONTAL in the off position, the closed red padlock passes through the slot at the tip of that handle and hangs below it, and the blank orange tag with black-and-yellow striped border hangs from the padlock shackle. The handle is never vertical. All tools and safety objects are exactly the same as on the attached prop sheets. Environment: the same well pad and the same electrical cabinet with its door open (attached plate P18C), unchanged. Cold clear early morning light, low sun, calm clear sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, black gloves on Norma, vertical switch handle, padlock not through the handle, two padlocks, sparks.
```
**Notas:** Generada V01 (opción C). Edición en Magnific para sumar la puesta a tierra y recortada local a primer plano, 2048 px.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S61_V##.png`

#### SC06-62 · Toma 62 · Plano medio · 50mm · 4 s
**Locución:** «Tomás la apoya desde afuera, sin intervenir.»
**Personajes:** Tomás, Norma · **Lugar:** P18B Tablero junto al aparato de bombeo · ancla B · **Cámara en el clip:** Travelling lateral
**Referencias (en este orden):** hoja Tomás, hoja Norma · SHEET_TABLERO, SHEET_BLOQUEO, SHEET_BANCO · plate P18B · frame maestro S59
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Medium wide shot, 35mm lens, eye level. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Outside the chain, Tomás kneels on one knee by the open red toolbox sorting tools in order and looks up toward Norma. Inside the zone, with her back three-quarters to us, Norma works in the open cabinet with the insulated pliers. Tomás never crosses the chain. Candid working moment caught mid-action: natural asymmetric posture, weight shifted onto one leg, relaxed shoulders, hands busy with the task, eyes on what they are doing; nobody stands stiffly, poses or looks into the camera. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields; yellow-gold work gloves with bright lime-green rubber impact pads, five clear fingers each, exactly as on his character sheet; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Norma wears, all correct and fully visible: a white vented hard hat seated level, brim forward; green foam earplugs on a blue cord; clear wraparound safety glasses with side shields; on both hands the smooth solid red rubber insulating dielectric gloves with long gauntlet cuffs worn over the coverall sleeves, exactly as on the lockout prop sheet, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's version of the uniform: central front zipper, two large flap chest pockets and a waist seam, a wide reflective band over each shoulder, a band on each forearm and lower leg, practical relaxed women's cut, exactly as on her character sheet. Wear: a brand-new clean coverall with bright crisp tape, a little large, on Tomás; light realistic work wear and dust on Norma. The electrical cabinet is the one on the attached prop sheet with its single door swung fully open, the yellow lightning-bolt triangle on the door, and inside the large main rotary switch, circuit breakers, terminal blocks and tidy cables. Lockout state, exactly as on the lockout detail reference: the main switch handle is HORIZONTAL in the off position, the closed red padlock passes through the slot at the tip of that handle and hangs below it, and the blank orange tag with black-and-yellow striped border hangs from the padlock shackle. The handle is never vertical. All tools and safety objects are exactly the same as on the attached prop sheets. Environment: the oil-field well pad with the electrical cabinet next to the pumpjack (attached plate P18B), unchanged. Cold clear early morning light, low sun, long soft shadows, calm clear sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, black gloves on Norma, Tomás inside the chain, Tomás touching the cabinet, closed cabinet door, a second cabinet, vertical switch handle, padlock not through the handle, two padlocks, sparks.
```
**Notas:** Generada V01 (opción C). Edición en Magnific para sumar la puesta a tierra.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S62_V##.png`

### SC07 · Errores frecuentes y cierre

#### SC07-63 · Toma 63 · Plano medio · 50mm · 4 s
**Locución:** «Error: sumar adaptadores al tomacorriente. Correcto: evitar la sobrecarga.»
**Personajes:** — · **Lugar:** P10A Comedor, mañana · **Cámara en el clip:** Pantalla dividida
**Referencias (en este orden):** SHEET_BANCO · plate P10A
**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Split screen as one single image with a clean vertical divider, close detail on a wall socket in both halves, same framing. Left half: several plug adapters stacked into one another on one socket with cables hanging in a tangle. Right half: the same socket with a single protected plug, neat and tidy. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: a wood-panel wall of the camp dining room (attached plate P10A), every sign blank. Soft morning light. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: people, characters, faces, hands, readable text, letters, numbers, logos, brand names, garbled signage, sparks, flat 2D cartoon, toy look, watermark, different framing between halves, more than one divider.
```
**Notas:** Generada V01 (opción C). Edición en Magnific: los enchufes habían salido europeos y se cambiaron por argentinos.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S63_V##.png`

#### SC07-64 · Toma 64 · Primer plano · 85mm · 4 s
**Locución:** «Error: emparchar un cable dañado. Correcto: revisarlo y reemplazarlo.»
**Personajes:** — · **Lugar:** P15 Banco de trabajo del container · ancla D · **Cámara en el clip:** Pantalla dividida
**Referencias (en este orden):** SHEET_BANCO · plate P15
**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Split screen as one single image with a clean vertical divider, close detail over the workbench. Left half: the worn disconnected cable repaired with improvised black tape, coming loose. Right half: a new complete cable with intact insulation, neatly coiled. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the container workbench corner (attached plate P15), unchanged. Soft side daylight from the window. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: people, characters, faces, hands, readable text, letters, numbers, logos, brand names, garbled signage, sparks, flat 2D cartoon, toy look, watermark, different framing between halves, more than one divider.
```
**Notas:** Generada V01 (opción A).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S64_V##.png`

#### SC07-65 · Toma 65 · Plano general · 24mm · 5 s
**Locución:** «Error: usar equipos con cables en charcos o estando mojado. Correcto: no usarlos.»
**Personajes:** — · **Lugar:** P21C Playa de maniobras sin vehículos · **Cámara en el clip:** Pantalla dividida
**Referencias (en este orden):** SHEET_BANCO · plate P21C
**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Split screen as one single image with a clean vertical divider, low wide view of the yard ground, same framing in both halves. Left half: an unplugged orange extension cord lies across a rain puddle on the gravel, reflections in the water. Right half: the same cord coiled and unplugged on dry gravel beside a switched-off portable lamp, no water anywhere. No people. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the gravel manoeuvring yard of the camp without vehicles (attached plate P21C), unchanged, sign blank. Low clear morning sun. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: people, characters, faces, hands, readable text, letters, numbers, logos, brand names, garbled signage, sparks, flat 2D cartoon, toy look, watermark, different framing between halves, more than one divider.
```
**Notas:** Generada V01 (opción A).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S65_V##.png`

#### SC07-66 · Toma 66 · Primer plano · 85mm · 4 s
**Locución:** «Error: anular un sistema de seguridad. Correcto: no manipularlo jamás.»
**Personajes:** — · **Lugar:** P15 Banco de trabajo del container · ancla D · **Cámara en el clip:** Pantalla dividida
**Referencias (en este orden):** SHEET_BANCO · plate P15 · frame maestro S39
**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Split screen as one single image with a clean vertical divider, close detail of the demonstration panel on the bench, unpowered. The last attached image is the approved master frame of this sequence: keep the same people, place, light and object positions, but give this shot its own action and framing. Left half: the differential breaker with its protection defeated by a loose improvised wire bridge and its cover set aside. Right half: the same breaker intact with the transparent cover in place. No hands. All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the container workbench corner (attached plate P15), unchanged. Soft side daylight from the window. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: people, characters, faces, hands, readable text, letters, numbers, logos, brand names, garbled signage, sparks, flat 2D cartoon, toy look, watermark, different framing between halves, more than one divider.
```
**Notas:** Generada V01 (opción A).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S66_V##.png`

#### SC07-67 · Toma 67 · Plano medio · 50mm · 4 s
**Locución:** «Sin formación ni autorización, no hagas trabajos en instalaciones eléctricas.»
**Personajes:** Tomás, Norma · **Lugar:** P18B Tablero junto al aparato de bombeo · ancla A · **Cámara en el clip:** Fijo
**Referencias (en este orden):** hoja Tomás, hoja Norma · SHEET_TABLERO, SHEET_BLOQUEO, SHEET_BANCO · plate P18B · frame maestro S02
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Medium wide shot, 35mm lens, eye level. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. With the cabinet closed again behind the cones and chain, Tomás steps back out of the way and opens his hand to give Norma the way in; Norma walks past him toward the zone carrying the toolbox, nodding to him mid-step. Candid working moment caught mid-action: natural asymmetric posture, weight shifted onto one leg, relaxed shoulders, hands busy with the task, eyes on what they are doing; nobody stands stiffly, poses or looks into the camera. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields; yellow-gold work gloves with bright lime-green rubber impact pads, five clear fingers each, exactly as on his character sheet; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Norma wears, all correct and fully visible: a white vented hard hat seated level, brim forward; green foam earplugs on a blue cord; clear wraparound safety glasses with side shields; black leather impact gloves with lime-green pads and long black cuffs exactly as on her character sheet, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's version of the uniform: central front zipper, two large flap chest pockets and a waist seam, a wide reflective band over each shoulder, a band on each forearm and lower leg, practical relaxed women's cut, exactly as on her character sheet. Wear: a brand-new clean coverall with bright crisp tape, a little large, on Tomás; light realistic work wear and dust on Norma. The electrical cabinet is the one on the attached prop sheet, door fully closed, with its quarter-turn latch and its yellow warning triangle with a black lightning bolt clearly visible on the door (this pictogram must remain). All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the oil-field well pad with the electrical cabinet next to the pumpjack (attached plate P18B), unchanged. Cold clear early morning light, low sun, long soft shadows, calm clear sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, open cabinet door, a second cabinet, missing warning triangle, hands touching the cabinet.
```
**Notas:** Generada V01 (opción B).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S67_V##.png`

#### SC07-68 · Toma 68 · Primer plano · 85mm · 4 s
**Locución:** «Antes de empezar, considerá que todo conductor lleva corriente.»
**Personajes:** Tomás · **Lugar:** P18B Tablero junto al aparato de bombeo · ancla A · **Cámara en el clip:** Dolly in lento
**Referencias (en este orden):** hoja Tomás · SHEET_TABLERO · plate P18B · frame maestro S03
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Close-up, 85mm lens, eye level, closed cabinet door edge in frame. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás tugs the cuff of one glove tight with the other hand while his eyes stay on the cabinet, calm, serious and attentive, a different, more careful attitude than before. Candid moment caught mid-gesture: head slightly tilted, natural asymmetric shoulders, a living expression, eyes on what matters in the scene, never posing or looking into the camera. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields; yellow-gold work gloves with bright lime-green rubber impact pads, five clear fingers each, exactly as on his character sheet; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: a brand-new clean coverall with bright crisp tape, a little large, on Tomás. The electrical cabinet is the one on the attached prop sheet, door fully closed, with its quarter-turn latch and its yellow warning triangle with a black lightning bolt clearly visible on the door (this pictogram must remain). Environment: the oil-field well pad with the electrical cabinet next to the pumpjack (attached plate P18B), unchanged. Cold clear early morning light, low sun, long soft shadows, calm clear sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, open cabinet door, a second cabinet, missing warning triangle, hands touching the cabinet.
```
**Notas:** Generada V01 (opción A). Recortada local a primer plano, 2048 px.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S68_V##.png`

#### SC07-69 · Toma 69 · Plano medio · 50mm · 4 s
**Locución:** «Si no lo verificaste, considerá que tiene tensión.»
**Personajes:** Norma, Tomás · **Lugar:** P18B Tablero junto al aparato de bombeo · ancla A · **Cámara en el clip:** Fijo
**Referencias (en este orden):** hoja Norma, hoja Tomás · SHEET_TABLERO, SHEET_BANCO · plate P18B · frame maestro S02
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. Medium shot, 50mm lens, eye level. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. The job done, Norma straightens up with the closed toolbox in one hand and turns toward the camera; Tomás beside her, one hand resting on his belt, turns the same way. Both look into the lens with a calm, confident expression, relaxed and natural, the closed cabinet next to them. Natural relaxed posture with weight on one leg, nobody stiff. Norma wears, all correct and fully visible: a white vented hard hat seated level, brim forward; green foam earplugs on a blue cord; clear wraparound safety glasses with side shields; black leather impact gloves with lime-green pads and long black cuffs exactly as on her character sheet, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields; yellow-gold work gloves with bright lime-green rubber impact pads, five clear fingers each, exactly as on his character sheet; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's version of the uniform: central front zipper, two large flap chest pockets and a waist seam, a wide reflective band over each shoulder, a band on each forearm and lower leg, practical relaxed women's cut, exactly as on her character sheet. Wear: light realistic work wear and dust on Norma; a brand-new clean coverall with bright crisp tape, a little large, on Tomás. The electrical cabinet is the one on the attached prop sheet, door fully closed, with its quarter-turn latch and its yellow warning triangle with a black lightning bolt clearly visible on the door (this pictogram must remain). All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the oil-field well pad with the electrical cabinet next to the pumpjack (attached plate P18B), unchanged. Cold clear early morning light, low sun, long soft shadows, calm clear sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, open cabinet door, a second cabinet, missing warning triangle, hands touching the cabinet.
```
**Notas:** Generada V01 (opción A). Única toma en la que miran a cámara (pedido del guion).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S69_V##.png`

#### SC07-70 · Toma 70 · Plano general · 24mm · 4 s
**Locución:** «Permiso, bloqueo y verificación. Así se trabaja y así se vuelve.»
**Personajes:** Norma, Tomás · **Lugar:** P1B Yacimiento al amanecer, drone, con el tablero reubicado · ancla F · **Cámara en el clip:** Dolly out
**Referencias (en este orden):** hoja Norma, hoja Tomás · SHEET_TABLERO, SHEET_BANCO · plate P1B · frame maestro S01
**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. High aerial wide shot, 24mm lens, rising dolly-out angle. The last attached image is the approved master frame of this sequence: use it for continuity of faces, wardrobe, place, light and object positions, show only the people described in this shot, and give this shot its own action and framing. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Norma and Tomás, small in the frame, walk away side by side along the gravel from the closed cabinet, caught mid-conversation: Tomás carries the red toolbox now, Norma gestures with one open hand as she talks. The pumpjack is working again, its beam tilted mid-stroke. Candid working moment caught mid-action: natural asymmetric posture, weight shifted onto one leg, relaxed shoulders, hands busy with the task, eyes on what they are doing; nobody stands stiffly, poses or looks into the camera. Norma wears, all correct and fully visible: a white vented hard hat seated level, brim forward; green foam earplugs on a blue cord; clear wraparound safety glasses with side shields; black leather impact gloves with lime-green pads and long black cuffs exactly as on her character sheet, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields; yellow-gold work gloves with bright lime-green rubber impact pads, five clear fingers each, exactly as on his character sheet; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Norma's version of the uniform: central front zipper, two large flap chest pockets and a waist seam, a wide reflective band over each shoulder, a band on each forearm and lower leg, practical relaxed women's cut, exactly as on her character sheet. Wear: light realistic work wear and dust on Norma; a brand-new clean coverall with bright crisp tape, a little large, on Tomás. The electrical cabinet is the one on the attached prop sheet, door fully closed, with its quarter-turn latch and its yellow warning triangle with a black lightning bolt clearly visible on the door (this pictogram must remain). All tools and safety objects are exactly the same as on the attached prop sheets. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: high aerial view of the oil-field well pad with the single electrical cabinet standing to the right of the pumpjack (attached plate P1B), unchanged. Cold clear early morning light, low sun, long soft shadows. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:**

```
Avoid: missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, padded or non-branded jackets, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face, flat 2D cartoon, anime, plastic toy look, oversized head, chibi proportions, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic skin, model-like glamorous face, airbrushed skin, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, stiff symmetrical pose, standing at attention, both arms hanging straight down, A-pose, character-sheet pose, mannequin-like posture, posing for a photo, looking into the camera, open cabinet door, a second cabinet, missing warning triangle, hands touching the cabinet.
```
**Notas:** Generada V01 (opción A).
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S70_V##.png`

### Hojas de props

#### SHEET_TABLERO · Tablero cerrado, abierto, seccionador, reja y puesta a tierra
**Se adjunta en:** tomas 001, 002, 003, 004, 005, 006, 012, 023, 027, 035, 036, 037, 053, 054, 055, 059, 062, 067, 068, 069, 070 (21).
**Referencias adjuntas:** P18B V01 y P18C V01.
**Prompt inicial:**

```
Use the attached images as the exact design reference for the electrical control cabinet, its interior, materials and colors. Create a clean prop reference sheet on a seamless light neutral grey studio background, soft even light, every object photographed whole with generous space between them, arranged in two rows. Top row, the same cabinet four times: (1) front view with the single door closed, quarter-turn latch on the left and one plain yellow warning triangle with a black lightning bolt; (2) three-quarter view with the door closed, showing the side, the rain lid, the galvanized steel legs, the grey conduit pipes and the small square concrete base; (3) front view with the door swung fully open to the right, showing the pale metal back plate, one large main rotary disconnect switch with a long grey handle pointing up with a slot for a padlock, generic circuit breakers, terminal blocks and neatly tied cables; (4) close-up of that main rotary disconnect switch with its handle. Bottom row: (5) a low freestanding steel safety guard rail, two horizontal tubes painted safety yellow on two flat feet; (6) close-up of the green-and-yellow grounding cable bolted from the cabinet leg to a copper ground rod set in gravel. Photorealistic product reference with a subtle Pixar-quality CG polish, physically accurate materials, light dust and small scratches on the paint. No people, no hands. No text, no letters, no numbers, no labels, no captions, no logos anywhere. 16:9.
Avoid: people, hands, readable text, letters, numbers, logos, brand names, captions, watermark, different cabinet designs between views, cartoon or toy look.
```
**Notas:** Elegida la primera versión. Marcas diminutas ilegibles en el seccionador.
**Archivo vigente:** `03_AI/00_IMAGENES/Props/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_SHEET_TABLERO_V01.png`.

#### SHEET_BLOQUEO · Guantes dieléctricos, candado, tarjeta, verificador, puesta a tierra y señalización
**Se adjunta en:** tomas 051, 052, 053, 054, 055, 056, 057, 058, 059, 060, 061, 062, 067 (13).
**Referencias adjuntas:** P18C V01.
**Prompt inicial:**

```
Use the attached image only as a design reference for the main rotary disconnect switch with its long grey handle. Create a clean prop reference sheet of lockout and electrical safety equipment on a seamless light neutral grey studio background, soft even light, every object photographed whole with generous space between them, arranged in a tidy grid. (1) One pair of electrical insulating dielectric gloves in smooth glossy solid red rubber, long gauntlet reaching the middle of the forearm, rolled cuff edge, no impact pads, no stripes, shown front, back and as a pair; (2) one safety lockout padlock with a solid red body and a bare steel shackle, shown front and three-quarter; (3) one lockout tag about 15 by 8 centimetres, bright orange with a black-and-yellow diagonal striped border, completely blank fields, a metal eyelet and a plastic zip tie; (4) the same padlock and orange tag fitted through the slot of the rotary switch handle turned to the horizontal off position; (5) one generic handheld voltage tester with two insulated probes on coiled leads, a blank dark screen, dark grey body with red and black probes; (6) one temporary earthing and short-circuiting set: three heavy insulated clamps joined by thick copper cables in clear yellowish sleeves, plus a fourth cable with its own earth clamp; (7) four orange traffic cones with one white reflective band, a red-and-white plastic barrier chain, and one blank white warning sign on a small stand. Photorealistic product reference with a subtle Pixar-quality CG polish, physically accurate materials. No people, no hands. No text, no letters, no numbers, no labels, no captions, no logos anywhere. 16:9.
Avoid: people, hands, readable text, letters, numbers, logos, brand names, captions, watermark, black gloves, leather work gloves, impact pads on gloves, cartoon or toy look.
```
**Edición** (referencias: La hoja BLOQUEO (primera versión) y la hoja TABLERO):

```
Edit the first attached reference sheet. Use the second attached image as the exact design of the main rotary disconnect switch. Keep the gloves, the two padlocks, the single orange tag, the voltage tester, the traffic cones, the red-and-white chain, the blank sign, the grey background, the lighting and the layout exactly as they are, with only these two changes:
1. Top right item: redraw it as a correct lockout on the same switch as in the second image (beige-grey square housing, round dark dial, three screws along the bottom, long grey handle with a slot near its tip). The handle is turned to the horizontal off position. The steel shackle of the red padlock passes directly THROUGH the slot of the handle and is closed, so the padlock itself blocks the handle and hangs just below it. The orange striped tag hangs by its zip tie from that same padlock shackle. No other loop or tie around the handle. No lettering on the switch.
2. Bottom middle item: redraw the temporary earthing and short-circuiting set with professional electrical grounding clamps, not battery jumper clips: three identical heavy cast-aluminium screw clamps with a C-shaped jaw and a screw spindle ending in an eye for an insulating stick, joined at one point by thick bare-looking copper cables in clear yellowish sleeves, plus a fourth cable ending in a bronze screw earth clamp.
Photorealistic product reference with a subtle Pixar-quality CG polish. No people, no hands. No text, no letters, no numbers, no labels, no logos anywhere. 16:9.
Avoid: alligator clips, car jumper cables, plier-style clamps, padlock hanging from a zip tie, readable text, letters, numbers, people, hands, watermark.
```
**Primer plano del bloqueo** (referencias: La hoja TABLERO y la hoja BLOQUEO corregida (4:3)):

```
One single large macro product photograph, not a reference sheet, of a correctly locked-out rotary isolator, on the same seamless light neutral grey studio background as the second image. Use the switch from the close-up in the first image (beige-grey square housing, round dark dial, three screws along the bottom, long grey handle with an elongated slot near its tip) and the red padlock and orange striped tag from the second image. Front view, filling the frame with a comfortable margin. The handle is rotated to the horizontal position, pointing to the right, and its elongated slot near the right tip is clearly visible. One closed red padlock hangs from that slot: its thick steel U-shaped shackle goes into the front of the slot and comes out behind the handle, so the metal loop visibly wraps through the solid handle, and the red padlock body hangs directly underneath the handle tip, upright, resting against nothing else. The orange tag with black-and-yellow striped border, completely blank, hangs below from a short clear zip tie looped around the same steel shackle. Nothing else passes through the handle: no zip tie in the slot, no cord around the dial. Photorealistic with a subtle Pixar-quality CG polish, sharp focus. No people, no hands. No text, no letters, no numbers, no logos anywhere.
Avoid: padlock hanging from a zip tie, shackle not passing through the handle, floating padlock, two padlocks, readable text, letters, numbers, people, hands, watermark.
```
**Notas:** Se corrigieron las pinzas (eran de batería). El candado colgaba del precinto: ni la primera versión ni la edición lo resolvieron, y el recuadro de arriba a la derecha se reemplazó localmente por el primer plano BLOQUEO-DETALLE.
**Archivo vigente:** `03_AI/00_IMAGENES/Props/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_SHEET_BLOQUEO_V01.png` y `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_SHEET_BLOQUEO-DETALLE_V01.png` (adjuntar además en las tomas 055 a 058 y 061).

#### SHEET_BANCO · Cables, alicate, enchufes, adaptadores, diferencial, lámpara, caja, planilla y registro
**Se adjunta en:** tomas 019, 032, 034, 035, 039, 040, 041, 042, 043, 044, 045, 046, 050, 060, 061, 062, 063, 064, 065, 066 (20).
**Referencias adjuntas:** Ninguna.
**Prompt inicial:**

```
Create a clean prop reference sheet of generic workshop electrical objects on a seamless light neutral grey studio background, soft even light, every object photographed whole with generous space between them, arranged in a tidy grid of three rows, nothing plugged into power. Row one, cables: (1) a coil of black power cable with intact plastic insulation; (2) a short piece of cable with a damaged end showing bare copper conductors; (3) a worn cable repaired with improvised black insulating tape; (4) a new complete orange extension cord with plug and single socket. Row two, tools and devices: (5) electrician pliers with thick insulated red handles, each handle with a thin dark petrol-teal band; (6) one three-pin Argentine-style plug with slanted flat pins and its protected wall socket; (7) several multi-plug adapters stacked into each other on one wall socket; (8) one residual-current differential breaker with its lever, mounted on a small display panel on a DIN rail; (9) a portable low-voltage work hand lamp with protective cage and cord, switched off. Row three: (10) a closed red steel toolbox with a dark petrol-teal band; (11) a clipboard holding a work permit form made only of empty boxes and blank ruled lines; (12) an open logbook register with empty ruled rows and a black pen. Photorealistic product reference with a subtle Pixar-quality CG polish, physically accurate materials. No people, no hands. No text, no letters, no numbers, no labels, no captions, no logos anywhere, all forms and screens completely blank.
Avoid: people, hands, readable text, letters, numbers, logos, brand names, handwriting, printed paragraphs, captions, watermark, sparks, smoke, cartoon or toy look. 16:9.
```
**Edición** (referencias: La hoja BANCO (primera versión)):

```
Edit the attached reference sheet. Keep every object, the grey background, the lighting and the layout exactly as they are, with only these two changes:
1. Top right item, the orange extension cord: replace both end connectors with Argentine household connectors: at one end a round three-pin plug with two slanted flat pins and one vertical flat earth pin (the same plug type as the black plug in the middle row), and at the other end a single orange socket with the matching three slanted slots. No computer power connectors.
2. Bottom left item, the red steel toolbox: remove the crossing dark teal stripes and leave one single narrow dark petrol-teal horizontal band around the box just below the lid line. No vertical stripe, no cross shape.
Photorealistic product reference with a subtle Pixar-quality CG polish. No people, no hands. No text, no letters, no numbers, no labels, no logos anywhere, all forms completely blank. 16:9.
Avoid: cross shapes, IEC computer connectors, readable text, letters, numbers, people, hands, watermark.
```
**Notas:** Se corrigieron las fichas del alargue (eran de computadora) y las franjas de la caja (formaban una cruz).
**Archivo vigente:** `03_AI/00_IMAGENES/Props/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_SHEET_BANCO_V01.png`.

#### SHEET_CG · Estilo de las infografías: silueta, órganos, cable, tanques, gabinete y motor
**Se adjunta en:** tomas 007, 009, 010, 011, 013, 014, 015, 016, 017, 018, 019, 020, 021, 022, 024, 025, 026, 028, 029, 030, 031, 033 (22).
**Referencias adjuntas:** Ninguna.
**Prompt inicial:**

```
Create a style reference sheet for a sober 3D medical and engineering infographic series. Every element sits on the same deep dark petrol-teal background, hex color #003745, with a faint soft gradient and generous space between elements, arranged in two rows. Visual language: translucent frosted-glass blue-white forms, electric current always shown as one warm amber-white glowing line with small light particles. Top row: (1) a neutral translucent human silhouette, adult, no face, no features, no clothing, seen from the front, with the amber current line entering one hand, crossing the chest and leaving through one foot; (2) the same silhouette in side view; (3) a close-up of its translucent chest with a simple schematic heart, lungs and kidneys, softly lit, no blood, no gore. Bottom row: (4) a power cable shown in cutaway, copper core with amber particles flowing in one direction; (5) two transparent water tanks at different water levels joined by a pipe with a valve, water flowing; (6) an electrical cabinet shown in cutaway with two bare conductors and a small contained arc flash between them; (7) a generic industrial electric motor with a metal housing, softly glowing from inside. Clean, elegant, readable on a phone, consistent lighting and materials across all elements. No text, no letters, no numbers, no arrows with labels, no captions, no logos anywhere. 16:9.
Avoid: text, letters, numbers, labels, captions, logos, watermark, photographic people, faces, skin, blood, wounds, gore, skeleton horror look, neon rainbow colors, white background.
```
**Edición** (referencias: La hoja CG (primera versión)):

```
Edit the attached infographic style sheet. Keep the dark petrol-teal background, the translucent blue-white material, the warm amber current light, the chest close-up, the cable, the water tanks, the cabinet, the motor and the layout exactly as they are, with only these two changes:
1. Both standing human silhouettes: make the heads completely smooth and featureless, like a mannequin: no eyes, no eyebrows, no nose, no mouth, no ears.
2. Front silhouette: redraw the current as one single continuous glowing line that enters at the hand on the left side of the image, travels up that arm, crosses the chest, runs down the torso and the leg on the right side of the image, and leaves through that foot into the ground. The other arm has no current line.
No text, no letters, no numbers, no labels, no logos anywhere. 16:9.
Avoid: facial features, text, letters, numbers, a broken or branching current line, current in both arms, blood, gore, watermark.
```
**Notas:** Se quitaron los rasgos de la cara y la corriente quedó como una sola línea de mano a pie.
**Archivo vigente:** `03_AI/00_IMAGENES/Props/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_SHEET_CG_V01.png`.









## 5. Checklist

- [ ] Cara, contextura, pelo y piel como la hoja.
- [ ] Casco y guantes correctos; puestos o a la vista según el lugar, sin duplicados.
- [ ] Uniforme azul marino con cinta completa y bandera; pecho liso.
- [ ] Pose natural, en plena tarea, estable para animar.
- [ ] Props iguales a las hojas; manos con 5 dedos.
- [ ] Triángulo de riesgo, manija y candado correctos.
- [ ] Continuidad con la maestra; peligro y persona legibles.
- [ ] Cero texto; lugar libre para las gráficas.
- [x] Aprobación de las hojas de props.
- [x] Aprobación de las maestras.
- [x] Aprobación de las segundas maestras.
- [x] Aprobación de las 55 restantes y de la corrección de la 059.

## 6. Preguntas abiertas

1. **Puesta a tierra:** pinzas a rosca genéricas, sin pértiga de colocación. `[A CONFIRMAR · HSE]`
2. **Verificador:** instrumento de mano con dos puntas; según la tensión puede corresponder otro. `[A CONFIRMAR · HSE]`
3. **Lámpara portátil:** la hoja muestra una ficha común en una lámpara de baja tensión (toma 040). `[A CONFIRMAR · HSE]`
4. **Toma 070:** el equipo vuelve a moverse sin mostrar el retiro del bloqueo. `[A CONFIRMAR · HSE]`
5. **Toma 051:** Norma aprieta el guante para revisarlo; la presentación no describe cómo se inspecciona. `[A CONFIRMAR · HSE]`

## 7. Resultado

| Tanda | Imágenes | Créditos |
|---|---|---|
| Cuatro hojas, primera versión | 4 | 260 |
| Ediciones de BLOQUEO, BANCO y CG | 3 | 195 |
| Primer plano del bloqueo | 1 | 65 |
| **Total props** | **8** | **520** |

| Frames de prueba 002, 015, 042 y 059 (2 opciones cada uno) | 8 | 520 |
| Ediciones de las tomas 042 y 059 | 2 | 130 |
| **Total frames de prueba** | **10** | **650** |

Modelo: Google Nano Banana 2.1 (`imagen-nano-banana-2-1`), 2K, en Magnific, proyecto «Clear Petroleum - Riesgo Electrico».

### Maestras (27/11)

| Tanda | Imágenes | Créditos |
|---|---|---|
| 9 maestras, 2 opciones cada una | 18 | 1.170 |
| Edición de la toma 015 | 1 | 65 |
| **Total maestras** | **19** | **1.235** |

Storyboard: `04_WIP/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_STORYBOARD_FIRST_FRAMES_V01.jpg`.

| Toma | Identificador en Magnific de la maestra |
|---|---|
| 001 | `jUtUlkGLD0` |
| 002 | `8aZahmUIrU` |
| 007 | `aFYFupSfSh` |
| 009 | `jUtUgbRLD0` |
| 013 | `lJvJwjxgv9` |
| 015 | `ovRvaDE829` |
| 042 | `Xmihc6eBfo` (V02 con las letras borradas) |
| 051 | `rg8gsh9xtc` |
| 059 | `rg8gUzFxtc` |

### Segundas maestras (27/11)

| Tanda | Imágenes | Créditos |
|---|---|---|
| 6 tomas, 2 opciones cada una | 12 | 780 |
| Recortes y borrados locales (003, 039, 054, 057) | — | 0 |
| **Total segundas maestras** | **12** | **780** |

Storyboard con las 15 vigentes: `04_WIP/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_STORYBOARD_FIRST_FRAMES_V02.jpg`.

| Toma | Identificador en Magnific de la versión vigente |
|---|---|
| 003 | `WDwpzvdcXe` |
| 039 | `gOayLz4SXO` |
| 043 | `If2CD2vtvE` |
| 054 | `Eb05albuuO` |
| 055 | `s7hJxE1l8e` |
| 057 | `cp7dV6P0eP` |

### Resto de las tomas (27/11)

| Tanda | Imágenes | Créditos |
|---|---|---|
| 55 tomas, 2 opciones cada una | 110 | 7.150 |
| Correcciones: 056 (2), 061, 062 y 063 | 5 | 325 |
| Recortes y borrados locales | — | 0 |
| **Total resto** | **115** | **7.475** |

**Total al cerrar esta tanda:** 11.310 créditos.

Storyboard con las 70 vigentes: `04_WIP/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_STORYBOARD_FIRST_FRAMES_V03.jpg`.

En las tomas de manos se sumó «third hand» al negativo (y «electrical cables, tools» en la 032).

| Toma | Opción | Identificador en Magnific (antes de retoques locales) |
|---|---|---|
| 004 | B | `p89tu6Xehw` |
| 005 | A | `YMUptPkWeC` |
| 006 | B | `xSIwNHfjfW` |
| 008 | B | `MBP8hcXDCm` |
| 010 | B | `xSIw7gSjfW` |
| 011 | B | `p89tmt7ehw` |
| 012 | A | `WDwemz1cXe` |
| 014 | A | `ksBgS7y16B` |
| 016 | A | `YMUpetDWeC` |
| 017 | B | `O6F3RVVynm` |
| 018 | A | `Cqc5KytEEy` |
| 019 | A | `bxeLSqh5Y2` |
| 020 | A | `Cqc5KNaEEy` |
| 021 | A | `eINmhwPdqL` |
| 022 | A | `0eJXBUqTfW` |
| 023 | A | `If2EkaatvE` |
| 024 | A | `gOaP4CUSXO` |
| 025 | B | `xSIw7fCjfW` |
| 026 | B | `LwmJOqyswO` |
| 027 | A | `nVSDtpGYQD` |
| 028 | A | `Cqc5KtyEEy` |
| 029 | A | `UPC9Ng8wny` |
| 030 | A | `LwmJyS7swO` |
| 031 | B | `KLXlSg2kqp` |
| 032 | A | `ovRfF9Y829` |
| 033 | A | `w4ENiZD7EI` |
| 034 | B | `tCAubE2mZJ` |
| 035 | B | `TdOBmtEVNR` |
| 036 | B | `lJvyZiqgv9` |
| 037 | B | `jUt7iRYLD0` |
| 038 | A | `s7hORntl8e` |
| 040 | A | `aFYqwRefSh` |
| 041 | A | `ovRfjiR829` |
| 044 | A | `P3qZeK542C` |
| 045 | A | `0eJXFRHTfW` |
| 046 | B | `vQnHU8Ha47` |
| 047 | A | `iG1n8iW3uK` |
| 048 | B | `w4ENV947EI` |
| 049 | A | `3zrYt0fREY` |
| 050 | B | `gOaPc2YSXO` |
| 052 | B | `tCAubn1mZJ` |
| 053 | A | `Syf4zCYUb8` |
| 056 | D | `yiHR8l3PW9` |
| 058 | B | `jUt74ErLD0` |
| 060 | B | `s7hON5Nl8e` |
| 061 | C | `0eJXkyoTfW` |
| 062 | C | `u5TkiXPQLD` |
| 063 | C | `nVSDqltYQD` |
| 064 | A | `ovRfFrO829` |
| 065 | A | `O6F3GBpynm` |
| 066 | A | `bxeLUYN5Y2` |
| 067 | B | `KLXlN1gkqp` |
| 068 | A | `s7hOAwKl8e` |
| 069 | A | `ovRf1ub829` |
| 070 | A | `nVSDvtcYQD` |

#### Prompts de las correcciones

**Toma 056 (regenerada)**

```
Use the attached references for exact character identity, clothing and style; keep the face, body proportions and uniform identical to the character sheet. Take only identity and clothing from the character sheet, never the pose. Close-up with rack-focus composition, 85mm lens, camera just beside the open electrical cabinet. The right half of the frame is filled by one single main rotary switch seen very close, large and sharp: its grey handle HORIZONTAL, the closed red padlock passing through the slot at the tip of that handle, and the blank orange tag with black-and-yellow striped border hanging from the padlock shackle, mounted on the metal back plate of the cabinet, exactly as on the lockout detail reference and the last attached image. This switch, padlock and tag appear only once in the whole frame; there is no second switch, no second tag and no second cabinet. In the left half, softly out of focus and well back from the cabinet, outside arm reach, Tomás leans a little sideways to read the tag, eyes on it, still holding the red toolbox handle in one hand. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes. Tomás wears: a cobalt-blue vented hard hat seated level; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses; yellow-gold work gloves with bright lime-green rubber impact pads; an orange personal multi-gas detector on the chest; a dark navy-blue long-sleeve work coverall with silver-grey retro-reflective tape and a small Argentine flag patch on the upper left sleeve. Background: the oil-field well pad with the pumpjack under a cold clear early morning sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition. Avoid: second switch, second tag, two padlocks, vertical switch handle, padlock not through the handle, floating tag, bare hands, missing helmet, no safety glasses, extra fingers, deformed hands, readable text, letters, numbers, logos, watermark, Tomás touching the cabinet.
```

**Toma 061 (edición)**

```
Edit the first attached image. Keep the woman, her face, pose, red gloves, pliers, tester, the cabinet, the switch with its horizontal handle, padlock and orange tag, the background, framing and light exactly the same. Add only the temporary earthing set inside the cabinet exactly like on the second attached image: three silver screw earthing clamps fixed on the lower terminals, each with a thick copper cable in a clear yellowish sleeve hanging down and out of the bottom of the cabinet, clearly visible below her hands. No readable text anywhere.
```

**Toma 062 (edición)**

```
Edit the first attached image. Keep both workers, their poses, the toolbox, cones, chain, white sign, the cabinet, switch, padlock and orange tag, the pumpjack, background, framing and light exactly the same. Add only the temporary earthing set of the open cabinet, like on the second attached image: three thick copper cables in clear yellowish sleeves with silver screw clamps fixed on the lower terminals inside the cabinet, hanging down out of the bottom of the cabinet to the copper ground rod in the gravel, clearly visible. No readable text anywhere.
```

**Toma 063 (edición)**

```
Edit the first attached image. Keep the split-screen composition, vertical divider, wood wall, framing, light and cable arrangement exactly the same. Change only the electrical fittings, in both halves: every wall socket, plug and adapter must be the Argentine type shown on the second attached prop sheet: a white square wall plate whose socket has two angled flat slots and one vertical flat slot, and black plugs with three flat pins and the same plug body as on the prop sheet; no round two-pin European plugs or round recessed European sockets. Left half: several adapters stacked on one socket with tangled cables. Right half: one single plug in the same socket, neat. No readable text anywhere.
```

### Frames retocados subidos para el video (27/11)

Reemplazan a los identificadores anteriores al retoque.

| Toma | Identificador |
|---|---|
| 034 | `If2H8VHtvE` |
| 039 | `9Z5Y4SLNYZ` |
| 040 | `aFYkvo2fSh` |
| 044 | `u5TjEvqQLD` |
| 045 | `ksB7KqJ16B` |
| 046 | `w4ERUgM7EI` |
| 047 | `8aZFoBPIrU` |
| 049 | `lJvNssxgv9` |
| 052 | `lJvNlS9gv9` |
| 054 | `xSIyxsFjfW` |
| 060 | `u5TjubLQLD` |

### Frames retocados subidos para las tomas de borde (27/11)

Reemplazan a los identificadores anteriores al retoque.

| Toma | Identificador |
|---|---|
| 003 | `TdOaeWuVNR` |
| 005 | `If2Kao1tvE` |
| 057 | `s7h3wLBl8e` |
| 061 | `huzruaQvqL` |
| 068 | `dt6FtoKXSL` |

### Frames retocados subidos para las últimas tomas (30/11)

| Toma | Identificador |
|---|---|
| 012 | `rg8EMjWxtc` |
| 023 | `5jdvcrAKxe` |
| 027 | `ksBfTsG16B` |

### Recorte de la toma 015 para el video (27/11)

Vigente: `S15_V03`, identificador en Magnific `xSIyQa7jfW`. Es un recorte local de la V02 a la altura de la cintura (sin créditos), porque el modelo de video bloqueaba el encuadre completo como contenido sensible. El storyboard V04 muestra todavía la V02.

### Corrección de la toma 059 (27/11)

| Tanda | Imágenes | Créditos |
|---|---|---|
| Edición de la toma 059 (puesta a tierra) | 1 | 65 |

**Total del proyecto:** 11.375 créditos (plates 650, props 520, pruebas 650, maestras 1.235, segundas maestras 780, resto 7.475, corrección de la 059 65).

Vigente: `S59_V03`, identificador en Magnific `LwmytrpswO`. Storyboard con las 70 vigentes: `04_WIP/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_STORYBOARD_FIRST_FRAMES_V04.jpg`.

**Prompt** (referencias: maestra 059 V02 y toma 062)

```
Edit the first attached image. Keep both workers exactly where they are with the same poses, faces and gloves, and keep the white sign, cones, red-and-white chain, cabinet, open door, switch with its horizontal handle, red padlock and orange tag, the pumpjack, background, framing and light exactly the same. Add only the temporary earthing set of the open cabinet, like on the second attached image: three silver screw earthing clamps fixed on the lower terminals inside the cabinet, below the circuit breakers, each with a thick copper cable in a clear yellowish sleeve hanging down out of the bottom of the cabinet to one copper ground rod standing in the gravel beside the concrete base, clearly visible. The cables pass behind the woman and behind the cones and chain. Do not add any person, toolbox or other object from the second image. No readable text anywhere.
```


### Ronda de cambios 30/11

Tomas 22, 34, 37, 49 y 63 rehechas como edición del frame anterior (Nano Banana 2.1, 10 imágenes, 650 créditos). Vigentes: `S22_V02`, `S34_V02`, `S37_V02`, `S49_V02`, `S63_V02`.


## Ronda de cambios 01/12

Nano Banana 2.1, 2K, 2 opciones por toma, 650 créditos. Vigentes: `S01_V02`, `S02A_V01`, `S02B_V01`, `S16_V02` (opción B reencuadrada para sacar letras), `S18_V02`.
Identificadores en Magnific: S01 `rgI44Z0xtc`, S02A `Do9CCrkpcl`, S02B `yiqYYm6PW9`, S16 `nVU8hoMYQD`, S18 `VXPaaO1MMU`. Las otras opciones están en `01_VIDEOS/CAMBIOS_2026-12-01/IMAGENES/ALTERNATIVAS`.

### Toma 01

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. The last attached image is the approved master frame of this sequence: keep the same place, light, characters, cabinet, pumpjack and the same ground-level camera style, a little wider. Medium-wide shot, 35mm lens, camera at chest height on the gravel, NOT aerial and not from a drone: both workers shown full body and large in the frame, about two thirds of the frame height. At dawn, the completely stopped pumpjack stands large and clearly readable on the left half of the background; the closed white electrical cabinet on its two legs stands in the right third with its yellow warning triangle with a black lightning bolt. Norma, in a white hard hat, carrying the red toolbox, and Tomás, in a cobalt-blue hard hat, are walking toward the cabinet from the left, caught mid-stride a few steps away from it; Norma looks ahead at the cabinet and Tomás, half a step behind, turns his head up toward the stopped pumpjack. Neither touches anything. Natural asymmetric working posture, nobody looks into the camera. Norma wears: white vented hard hat, clear wraparound safety glasses, green earplugs on a blue cord, black impact gloves with lime-green pads and long black cuffs, orange gas detector on the chest, brown steel-toe boots. Tomás wears: cobalt-blue vented hard hat, yellow earmuffs raised on the helmet, clear safety glasses, yellow-gold gloves with lime-green pads, orange gas detector on the chest, brown steel-toe boots. Both wear the Clear uniform: dark navy-blue work coverall with silver-grey reflective tape on shoulders, chest, forearms and lower legs and a small Argentine flag patch on the upper left sleeve, plain left chest. Low warm dawn sun, pink-orange horizon, long shadows. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio. Avoid: aerial view, tiny figures, missing helmet, no safety glasses, missing reflective tape, extra fingers, deformed hands, additional people, a second cabinet, missing warning triangle, open cabinet door, hands touching the cabinet, readable text, letters, numbers, logos, watermark, stiff posed characters.
```

### Toma 02A

```
Use the attached character sheet for exact identity, clothing and style; keep the face and uniform identical to it. The last attached image is the approved master frame of this sequence: same oil-field well pad, same dawn light, same electrical cabinet and pumpjack. Close-up of Tomás alone, 85mm lens, eye level, head and upper chest filling the left-center of the frame, three-quarter view facing right toward the electrical cabinet, whose edge with the yellow warning triangle with a black lightning bolt appears softly out of focus on the right side of the frame, an arm's length and a half away from him. The stopped pumpjack is soft in the background. Tomás, 20, lean with narrow shoulders; brown skin, slightly prominent ears, very short skin-fade black hair, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile, eyes on the cabinet with curiosity. He wears: cobalt-blue vented hard hat seated level, yellow earmuffs raised on the helmet sides, clear wraparound safety glasses, orange gas detector clipped on the chest, dark navy-blue work coverall with silver-grey reflective tape on the shoulders and a small Argentine flag patch on the upper left sleeve, plain left chest. No other person in the frame. No readable text, letters or numbers anywhere. Stylized Pixar-style 3D animated character with soft-clay skin in a PHOTOREALISTIC real-world environment, shallow depth of field, natural film-grade color. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio. Avoid: second person, missing helmet, no safety glasses, deformed face, readable text, letters, numbers, logos, watermark, looking into the camera, open cabinet door, hand touching the cabinet.
```

### Toma 02B

```
Use the attached character sheet for exact identity, clothing and style; keep the face and uniform identical to it. The last attached image is the approved master frame of this sequence: same oil-field well pad, same dawn light, same electrical cabinet and pumpjack. Medium close-up of Norma alone, 75mm lens, eye level, framed from the waist up in the left-center of the frame, three-quarter view facing right, calm focused eyes on the closed electrical cabinet which stands on the right third of the frame, sharp enough to read its quarter-turn latch and its yellow warning triangle with a black lightning bolt. In her left hand she holds the red toolbox, partly visible at the bottom of the frame; her right gloved hand rests relaxed near her chest, not touching the cabinet, one full step away from it. Soft background with the stopped pumpjack and a distant drilling rig. Norma, 47, sturdy and broad-shouldered; brown skin, broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands, steady serious expression, weathered unglamorous face. She wears: white vented hard hat seated level, clear wraparound safety glasses, green earplugs on a blue cord, black leather impact gloves with lime-green pads and long black cuffs, orange gas detector clipped on the chest, dark navy-blue work coverall with two chest flap pockets, silver-grey reflective tape on the shoulders and forearms, small Argentine flag patch on the upper left sleeve, plain left chest. No other person in the frame. No readable text, letters or numbers anywhere. Stylized Pixar-style 3D animated character with soft-clay skin in a PHOTOREALISTIC real-world environment, shallow depth of field, natural film-grade color. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio. Avoid: second person, missing helmet, no safety glasses, bare hands, extra fingers, deformed hands, readable text, letters, numbers, logos, watermark, looking into the camera, open cabinet door, hand touching the cabinet.
```

### Toma 16

```
Photorealistic real-world macro photograph of a short circuit with an electric arc inside an industrial electrical cabinet like the one on the attached prop sheet, door open. Close view of the metal back plate with circuit breakers, copper busbars and insulated power cables. Between two bare copper conductors a violent, bright blue-white electric arc jumps, frozen at its peak, with branching plasma filaments, a burst of orange sparks and molten metal droplets flying toward the viewer, scorch marks starting on the metal, a thin wisp of smoke, and the arc lighting the surrounding metal with a hard blue-white glow against the darker interior. Real materials, real lens, shallow depth of field, cinematic contrast. No people, no hands. No readable text, letters or numbers anywhere in the frame; breaker faces are blank. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio. Avoid: cartoon, 3D infographic, translucent glass material, teal studio background, people, hands, readable text, letters, numbers, labels, logos, watermark, large explosion or fireball covering the frame.
```

### Toma 18

```
Safety training visual that explains an electric shock when touching a real live panel. Photorealistic scene: the industrial electrical cabinet on the attached prop sheet, standing at the oil-field well pad of the attached location plate, its door open, showing real circuit breakers and bare copper busbars. In front of it stands the same featureless translucent frosted blue-white mannequin figure shown on the attached style sheet and on the last attached image (a smooth educational anatomy figure, no face, no clothing), side view, one arm stretched out with its hand touching a live copper busbar inside the real cabinet. At the contact point a bright electric discharge bursts with blue-white arcs and sparks. A clearly visible glowing amber-white current runs from the hand along the arm into the chest, where it pulses around the heart area, and continues down the body and legs to the gravel, with a faint glow on the ground at the feet. The figure's body is tense and arched slightly backward. Waist-up to knees framing, 50mm lens, the panel on the right half and the figure on the left half, dim early morning light so the current reads strongly. Calm uncluttered lower third for a title added later. No blood, no wounds, no burns, no realistic person. No readable text, letters or numbers anywhere in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio. Avoid: realistic human being, face, clothing, gore, wounds, skeleton, readable text, letters, numbers, labels, logos, watermark, extra figures, deformed hands.
```

## Sección de EPP (01/12)

Aprobada por el usuario con este texto. Va entre las tomas 050 y 053, junto a las tomas 051 y 052, que no cambian. Abre con una placa «Elementos de protección personal» (gráfica, sin first frame). Pértiga y banqueta salen de las fotos de la lámina 13 y el texto de la lámina no las nombra: `[A CONFIRMAR con HSE]`. Nano Banana 2.1, 2K, 16:9. Créditos: 1.040. Storyboard: `04_WIP/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_STORYBOARD_FIRST_FRAMES-EPP_V01.jpg`.

### SHEET_AISLANTES · Pértiga y banqueta aislante
**Se adjunta en:** toma 051C. **Archivo:** `03_AI/00_IMAGENES/Props/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_SHEET_AISLANTES_V01.png` (Magnific `kso6Utb16B`).
```
Create a clean prop reference sheet of two pieces of electrical insulating equipment on a seamless light neutral grey studio background, soft even light, every object photographed whole with generous space between them, arranged in a tidy layout. (1) One insulating operating stick (hot stick): a long telescopic fibreglass pole in glossy bright yellow made of a few round sections, a black rubber hand grip at the lower end, one red circular rubber hand guard disc just above the grip, and a small metal hook fitting at the top tip; shown once in full length lying diagonally across the upper part of the sheet, plus a close view of the grip with the red guard and a close view of the hook tip. (2) One insulating stool (insulating platform): a low rectangular one-person platform of molded orange insulating plastic with rounded corners and a non-slip studded top surface, standing on four short slightly splayed orange legs, each leg with one white ribbed insulator collar and a black rubber foot, about 25 centimetres high; shown in three-quarter view, front view and side view. Photorealistic product reference with a subtle Pixar-quality CG polish, physically accurate materials. No people, no hands. No tags, no text, no letters, no numbers, no labels, no captions, no logos anywhere. 16:9. Avoid: people, hands, readable text, letters, numbers, logos, brand names, captions, watermark, red tag, cables, wooden furniture, bathroom step stool, cartoon or toy look.
```

#### SC06-50B · Toma 50B · Plano medio
**Locución:** «Son equipos y accesorios que te protegen de accidentes por contacto con la electricidad.»
**Referencias:** hoja Tomás, hoja Norma · SHEET_BLOQUEO · plate P15 · frame maestro S51
**Prompt:**
```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheets, never their pose. The last attached image is the approved master frame of this sequence: use it only for continuity of place, light and objects. Medium shot, 40mm lens, eye level, the workbench across the lower part of the frame, both people behind it and fully readable from the thighs up. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Laid out neatly on the bench, each clearly separated: one white vented hard hat, one pair of clear wraparound safety glasses, one pair of green foam earplugs on a blue cord, one single pair of smooth red insulating dielectric gloves, one folded dark navy work coverall with reflective tape, and one pair of brown leather safety boots. Norma, on the right, leans slightly over the bench and rests the fingertips of one bare hand beside the red gloves while the other hand gestures toward the whole set, explaining, looking at Tomás. Tomás, on the left, holds his cobalt-blue hard hat under one arm and looks down at the equipment with attention. Candid working moment caught mid-action: natural asymmetric posture, relaxed shoulders, living expressions, nobody poses or looks into the camera. Norma wears clear safety glasses and her orange gas detector on the chest; Tomás wears clear safety glasses and his orange gas detector. Indoors nobody wears a helmet on the head. Both have bare hands; the only gloves in the scene are the one red pair lying on the bench. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest, one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheets, with no lettering or markings, and a small Argentine flag patch on the upper left sleeve. Norma's coverall has the women's cut exactly as on her sheet; Tomás's coverall is brand new and a little large. The red gloves are exactly the ones on the attached prop sheet; do not add padlocks, tags, cones, testers or any other object from that sheet. Keep a calm, uncluttered area in the upper part of the frame for an on-screen title added later. Environment: the container workbench corner (attached plate P15), unchanged. Soft side daylight from the window. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition. Avoid: missing safety glasses, plain black gloves, duplicated gloves, a second pair of gloves, gloves worn on hands, helmet worn on the head, missing reflective tape, cobalt-blue or light-blue coverall, extra or missing fingers, deformed hands, additional people, realistic photographic human face, flat cartoon, anime, plastic toy look, oversized head, chibi proportions, watermark, any readable text, letters, numbers, logos, stiff symmetrical pose, A-pose, looking into the camera.
```
**Notas:** Opción A. Magnific `s7vA6f6l8e`.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S50B_V01.png`

#### SC06-50C · Toma 50C · Plano medio
**Locución:** «Como descargas eléctricas, quemaduras, arcos eléctricos o explosiones.»
**Referencias:** hoja Norma · SHEET_BLOQUEO, SHEET_TABLERO · plate P18B
**Prompt:**
```
Use the attached references for exact character identity, clothing and style; keep the face, body proportions and uniform identical to the character sheet, and use the attached location plate as the environment: same cabinet, gravel, sky and light. Take only identity and clothing from the character sheet, never the pose. Medium shot, 70mm lens, eye level, Norma framed from the knees up in the left half, the closed electrical cabinet in the right third, camera angle chosen so that the pumpjack and wellhead are completely outside the frame; the background shows only sky, distant mesas, the wire fence and trailers, softly out of focus. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. Norma stands one full step away from the closed cabinet, body turned three quarters toward it, tightening the cuff of her left red insulating glove with her right gloved hand, eyes fixed on the cabinet door, calm and alert. She does not touch the cabinet. She wears, all correct and fully visible: a white vented hard hat seated level, green foam earplugs on a blue cord, clear wraparound safety glasses with side shields, the pair of smooth glossy red insulating dielectric gloves with long cuffs to mid forearm exactly as on the prop sheet, an orange gas detector clipped on the chest and brown leather safety boots. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, two large flap chest pockets and a waist seam, silver-grey retro-reflective tape 5 cm wide over each shoulder, across the lower chest, around each forearm and each lower leg, no lettering on the chest, small Argentine flag patch on the upper left sleeve. The cabinet is the one on the attached cabinet prop sheet, door fully closed, with its quarter-turn latch and its yellow warning triangle with a black lightning bolt clearly visible on the door (this pictogram must remain). Do not add padlocks, tags, cones, testers or any other object. Keep a calm, uncluttered area at the top and lower left for on-screen text added later. Cold clear early morning light, low sun, long soft shadows. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated character with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall) placed in a PHOTOREALISTIC real-world environment as if a CGI character were filmed on location; shallow depth of field, natural film-grade color. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition. Avoid: open cabinet door, a second cabinet, missing warning triangle, hands touching the cabinet, electric arcs, sparks, fire, smoke, pumpjack, missing helmet, no safety glasses, leather work gloves, black gloves, missing reflective tape, extra or missing fingers, deformed hands, additional people, realistic photographic human face, flat cartoon, anime, plastic toy look, chibi proportions, watermark, any readable text, letters, numbers, logos, looking into the camera.
```
**Notas:** Opción A (conserva la base de hormigón de la plate). Magnific `5jX97h5Kxe`.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S50C_V01.png`

#### SC06-51B · Toma 51B · Plano entero para diagrama
**Locución:** «Completan el equipo la protección auditiva y la ropa de trabajo.»
**Referencias:** hoja Norma · SHEET_BLOQUEO (sin plate: fondo petróleo liso para los íconos)
**Prompt:**
```
Use the attached references for exact character identity, clothing and style; keep the face, body proportions and uniform identical to the character sheet. Take only identity and clothing from the character sheet, never the pose. Full-body presentation shot of one single person for a personal protective equipment diagram, 50mm lens, eye level. Norma stands in the exact horizontal center of the frame, shown completely from the top of the hard hat to the soles of the boots with a small margin above and below, occupying only the central third of the width, leaving wide empty space on both sides for icons added later. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, confident expression; a weathered, unglamorous face. Natural relaxed standing pose, weight on one leg, body turned very slightly, both red-gloved hands visible: one hand resting loosely at her side, the other adjusting the glove cuff at waist height. She wears, all correct and clearly visible: a white vented hard hat seated level; clear wraparound safety glasses with side shields; green foam earplugs inserted in the ears with the blue cord hanging around the neck, the ear clearly visible; the pair of smooth glossy red insulating dielectric gloves with long cuffs to mid forearm exactly as on the prop sheet; an orange gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, two large flap chest pockets and a waist seam, silver-grey retro-reflective tape 5 cm wide over each shoulder, across the lower chest, around each forearm and each lower leg, no lettering on the chest, small Argentine flag patch on the upper left sleeve. Background: a seamless clean studio backdrop in very deep petrol blue-teal, darker toward the edges, with a soft pool of light behind her and a subtle floor shadow; nothing else in the frame. Use only the red gloves from the prop sheet; no other objects. No readable text, letters or numbers anywhere. Stylized Pixar-style 3D animated character with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural hands and legs, never chibi or caricature), soft cinematic studio lighting. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition. Avoid: cropped head, cropped feet, icons, graphics, lines, arrows, circles, any text, reflective vest, respirator, face shield, earmuffs, leather work gloves, black gloves, missing reflective tape, extra or missing fingers, deformed hands, additional people, props, furniture, realistic photographic human face, flat cartoon, anime, plastic toy look, chibi proportions, watermark, A-pose, mannequin posture.
```
**Notas:** Opción A. Magnific `1l8iyHVr4r`.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S51B_V01.png`

#### SC06-51C · Toma 51C · Plano medio amplio
**Locución:** «También hay elementos aislantes, como la pértiga y la banqueta.»
**Referencias:** hoja Norma · SHEET_BLOQUEO, SHEET_AISLANTES · plate P15 · frame maestro S51
**Prompt 1:**
```
Use the attached references for exact character identity, clothing and style; keep the face, body proportions and uniform identical to the character sheet, and use the attached location plate as the environment: the same corrugated container workshop, window and light. Take only identity and clothing from the character sheet, never the pose. The last attached image is the approved master frame of this sequence: use it only for continuity of place and light. Medium wide shot, 35mm lens, slightly below eye level, framed to show the floor. Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face. In the foreground right, standing on the wooden floor, one orange insulating stool with white insulator collars on its four legs, exactly as on the attached insulating equipment prop sheet, fully visible, knee height of a real object about 25 centimetres high. Norma stands just behind and to the left of the stool, nobody stands on it, and holds the long yellow insulating pole with its red circular hand guard, exactly as on that prop sheet, diagonally across the frame with both red-gloved hands on the black grip below the red guard, the lower end near her hip and the metal hook pointing up toward the upper right corner, checking it with her eyes. The pole is one single continuous straight stick, much longer than her arm span. Norma wears clear safety glasses, green earplugs on their blue cord, the pair of smooth red insulating dielectric gloves exactly as on the gloves prop sheet, an orange gas detector on the chest and brown safety boots; no helmet on her head, indoors her white hard hat rests on the workbench behind. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, two large flap chest pockets and a waist seam, silver-grey retro-reflective tape 5 cm wide over each shoulder, across the lower chest, around each forearm and each lower leg, no lettering on the chest, small Argentine flag patch on the upper left sleeve. Do not add padlocks, tags, cones, testers or a second pair of gloves. Keep a calm, uncluttered area at the lower left for an on-screen title added later. Soft side daylight from the window. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated character with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall) placed in a PHOTOREALISTIC real-world environment as if a CGI character were filmed on location; shallow depth of field, natural film-grade color. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition. Avoid: broken or bent pole, two poles, floating objects, person standing on the stool, red tag, helmet worn on the head, duplicated gloves, black gloves, leather work gloves, missing reflective tape, extra or missing fingers, deformed hands, additional people, electrical cabinet, realistic photographic human face, flat cartoon, anime, plastic toy look, chibi proportions, watermark, any readable text, letters, numbers, logos, looking into the camera.
```
**Prompt 2:**
```
Edit the first attached image. Change only how Norma holds the yellow insulating pole: both red-gloved hands must grip the black handle BELOW the red circular hand guard, one hand just under the guard and the other hand lower on the same black handle, so no hand touches the yellow section above the guard. Make the black handle longer, about half a metre, so that both hands fit comfortably on it. Keep the pole one single straight continuous stick with the same diagonal direction toward the upper right and the metal hook at the tip. Keep everything else exactly identical: her face, hair, body, uniform, glasses, earplugs, gas detector, boots, the orange insulating stool, the bench, the helmets, the workshop, the framing and the light. No readable text, letters or numbers. Avoid: hands above the red guard, hand on the yellow shaft, two poles, broken or bent pole, extra or missing fingers, deformed hands, third hand.
```
**Prompt 3:**
```
Edit the attached image. Change only the insulating pole. Remove the red circular guard disc from where it is now, next to her lower hand, and place exactly one red circular guard disc higher up on the pole, just above her upper hand (the hand toward the right side of the image), between that hand and the yellow section. The whole part of the pole from the bottom end up to the red disc is the black rubber grip, so both of her red-gloved hands hold black grip. Above the red disc the pole is yellow all the way to the metal hook. The pole stays one single straight continuous stick in exactly the same position and direction. Keep everything else identical: her face, hair, body, hands, uniform, the orange stool, bench, helmets, workshop, framing and light. No text. Avoid: two red discs, hand above the red disc, hands on the yellow section, two poles, broken or bent pole, extra fingers, deformed hands.
```
**Notas:** Dos ediciones: las manos quedaban una arriba del protector; se corrió el protector por encima de ambas. Magnific `gOfzc2XSXO`.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S51C_V01.png`

#### SC06-52B · Toma 52B · Primer plano
**Locución:** «Esas pruebas eléctricas verifican que mantiene sus propiedades aislantes.»
**Referencias:** frame maestro S51 · hoja Norma · SHEET_BLOQUEO
**Prompt 1:**
```
Use the attached references for exact character identity, clothing and style; keep the face, body proportions and uniform identical to the character sheet, and use the attached location plate as the environment, unchanged. Take only identity and clothing from the character sheet, never the pose. The last attached image is the approved master frame of this sequence: use it only for continuity of place, light and objects, with this shot's own much closer framing. Tight close-up, 100mm lens, shallow depth of field. In sharp focus in the foreground right of center, Norma's two bare hands stretch apart two fingers of one smooth red insulating dielectric glove against the bright window light to inspect the rubber surface closely. Just behind the glove, on the left, Norma's face in profile three quarters, softly focused but readable, eyes narrowed and fixed on the exact spot she is checking, behind clear safety glasses. Norma, 47; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples; a weathered, unglamorous face. Green earplugs hang on their blue cord; no helmet on her head. Only one glove appears in the frame and nobody wears it. The glove is exactly the one on the attached prop sheet; do not add padlocks, tags, labels, cones or testers. Navy-blue work coverall with a silver-grey retro-reflective band on each forearm, small Argentine flag patch on the left sleeve if visible. Keep a calm, uncluttered area in the lower third for an on-screen title added later. Environment: the container workbench corner (attached plate P15) with its window, softly out of focus. Soft side daylight from the window. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated character with soft-clay skin, realistic adult proportions, five fingers on each hand, placed in a PHOTOREALISTIC real-world environment; natural film-grade color. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition. Avoid: second glove, glove worn on a hand, black gloves, leather work gloves, torn glove, extra or missing fingers, deformed hands, third hand, additional people, helmet worn on the head, realistic photographic human face, flat cartoon, anime, plastic toy look, watermark, any readable text, letters, numbers, logos, looking into the camera.
```
**Prompt 2:**
```
The first attached image is the approved frame of this sequence. Create a much closer shot of the very same woman in the very same place: her face, skin tone, broad face, high cheekbones, thick straight eyebrows, dark brown eyes, nose, mouth, black hair in a low ponytail, safety glasses, green earplugs on a blue cord, navy coverall and window light must be identical to the first image and to her character sheet (second image): a 47-year-old sturdy Argentine woman with warm medium-brown skin and a weathered face. New framing: tight close-up, 100mm lens, shallow depth of field. In sharp focus on the right of center, her two bare hands, and only these two hands, hold one red insulating dielectric glove up toward the window and gently stretch two of its fingers apart to inspect the rubber surface. Behind the glove, on the left, her face in three-quarter view, softly focused but clearly recognisable, eyes narrowed and fixed on the exact spot she is checking. Exactly two hands and exactly one glove in the frame; nobody wears the glove. The glove is the one on the third attached prop sheet; no padlocks, tags, labels or tools. No helmet on her head. Keep a calm, uncluttered area in the lower third for an on-screen title added later. No readable text, letters or numbers anywhere. Stylized Pixar-style 3D animated character with soft-clay skin and realistic adult proportions in a photorealistic real environment. 16:9 aspect ratio. Avoid: different woman, pale skin, smooth young face, grey hair, third hand, second glove, glove worn on a hand, black or leather gloves, extra or missing fingers, deformed hands, additional people, watermark, text.
```
**Notas:** Repetida: en la primera tanda cambiaba la cara o sobraba una mano. Magnific `xStR2NujfW`.
**Archivo:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S52B_V01.png`
