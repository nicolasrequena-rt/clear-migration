# Seguridad en Izaje · Prompts de first frames

**Roger That × Clear Petroleum · Salud Ocupacional · Seguridad en Izaje** · **Tomas:** 35 · **Frames:** 35 · **Versión:** 1.0 · `[logo:off]` · `[text:off]`  
**Basado en:** `roger-that-clear-seguridad-en-izaje-shot-list.md` y `roger-that-clear-seguridad-en-izaje-location-plates.md`

## 1. Orden de trabajo

1. Generar y aprobar P24 desde el prompt del Paso 3, porque su archivo de imagen no apareció en la biblioteca consultada. Generar P24B como variante aprobada de P24.
2. Adjuntar primero la plate correspondiente, luego la hoja aprobada de cada personaje. No se localizaron S1/S2 separados; usar las hojas aprobadas y estas especificaciones como guía, con EPP de campo conservador.
3. Generar un first frame por toma, 16:9. No generar clips ni agregar texto dentro del frame.
4. Revisar cara, cabello, guantes, casco, detector, cinta reflectiva, manos, área libre y continuidad de la plate antes de animar.

## 2. Reglas de consistencia

- `[logo:off]`: pecho izquierdo liso, sin letras ni logos. `[text:off]`: pantallas, documentos y carteles vacíos; títulos se agregan en posproducción.
- Aplicar P24 a todas las tomas exteriores 01–06, 09–14, 16–20, 22–34; P24B solo a la toma 35. La plate adjunta manda y permanece sin cambios.
- Todas las apariciones de campo usan casco, protección ocular, guantes de color correcto, detector de gases naranja en el pecho, botas y uniforme Clear descritos en los bloques. Poses estáticas, punto inicial limpio para animación.
- Máximo tres anclas completas. Tomás en segundo plano se referencia como figura secundaria pequeña, con la hoja G2 adjunta.
- Los planos divididos 29 y 33 son una sola imagen, con el mismo encuadre y posición de la escena en ambas mitades. Cruces, tildes y palabras se agregan en posproducción.
- P24 no está disponible como imagen al preparar estos prompts. Los prompts quedan listos para ejecutarse cuando producción adjunte la plate recreada/aprobada.

## 3. Referencias a tener a mano

| Referencia | Qué adjuntar | Tomas |
|---|---|---|
| Plate P24 | Zona de izaje con grúa móvil, una vez generada/aprobada | 01–06, 09–14, 16–20, 22–34 |
| Plate P24B | Variante cálida derivada de P24 aprobada | 35 |
| Beatriz · FG4 | Turnaround aprobado `Beatriz.png` | 03, 05–06, 09, 20, 22, 26, 28, 30, 34–35 |
| José · G5 | Turnaround aprobado `Jose.png` | 02, 05–06, 09, 13, 20, 22, 34–35 |
| Silvana · FG1 | Turnaround aprobado `Silvana.png` | 02, 06, 09, 22, 26–27, 30, 32, 34–35 |
| Tomás · G2 | Turnaround aprobado `Tomas.png` | 02, 06, 30–31, 35 |
| S1 / S2 | No se localizaron como archivos separados | No adjuntar; validación pendiente de uniforme/EPP por Clear |

Los codes de personaje corresponden a las hojas de `02_CHARACTER_SHEETS`. Para tomas solo con manos se usa una persona anónima sin rostro y con guantes de campo. Para infografías se adjunta solo el arte descrito; esas tomas no llevan plate.

## 4. Negative prompts

Aplicá el siguiente negativo base a cada toma. En cada frame se indican términos adicionales cuando corresponden.

```text
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

## 5. Prompts por escena

### SC00 · Introducción · Antes de mover

#### SC00-001 · Toma 1 · Plano general · 4 s
**Locución:** «Una carga suspendida no admite improvisación.»  
**Personajes:** —  
**Lugar:** P24 · zona de izaje (plate pendiente de generar/aprobar)  
**Referencias a adjuntar:** P24.  
**Prompt:**

```text
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Wide establishing shot, 24mm lens, eye-level. A single strapped industrial load hangs completely still from the centered crane hook, low inside the marked operating quadrant; the sling lines are taut, the crane and load are motionless, the gravel area around the load is empty, with all barriers and support pads visible. No people, no moving vehicle, no wind-blown debris. Environment: mobile-crane lifting zone at a Clear Petroleum oilfield in Chubut, Patagonia (attached plate P24), unchanged. Cool clear morning light, soft natural shadows. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `people, workers, characters, hands, faces`.  
**Texto sobre el video:** «ALTO RIESGO»  
**Notas:** P24 no está disponible aún: adjuntá la plate una vez generada. Verificá que la carga aparezca inmóvil, centrada en el área delimitada y sin pasar sobre personas.

#### SC00-002 · Toma 2 · Plano medio · 4 s
**Locución:** «Peso, fuerza y coordinación entran en juego a la vez.»  
**Personajes:** José, Silvana y Tomás  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24; hoja G5 José; hoja FG1 Silvana; hoja G2 Tomás.

**Prompt:**

```text
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 50mm lens, eye-level, three-quarter view. José, about 40, robust, short straight black hair, dense eyebrows, incipient beard and a severe mouth, stands at frame left with both hands resting at his sides, looking toward the crane. Silvana, 44, medium height, slim and strong; olive skin with fine lines around the eyes and mouth, dark brown eyes, thin straight eyebrows, dark brown hair pulled back under the helmet with a few loose wisps at the temples, a calm closed-lip half-smile; a weathered, unglamorous face, stands in the middle holding a blank planning sheet low at her side, eyes on José. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile, stands smaller behind the marked boundary, looking toward the load. José wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Silvana wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; black woven-and-leather gloves with grey cuffs and yellow pads on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow gloves with lime-green impact pads on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by José, Silvana and Tomás: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: José and Silvana have light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty; Tomás has a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: mobile-crane lifting zone at a Clear Petroleum oilfield in Chubut, Patagonia (attached plate P24), unchanged. Cool clear morning light. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4.  
**Texto sobre el video:** ninguno.  
**Notas:** no añadas personajes extra ni texto a la hoja de planificación. Tomás permanece claramente al otro lado del límite.

#### SC00-003 · Toma 3 · Primer plano · 4 s
**Locución:** «Beatriz espera una señal clara antes de mover la grúa.»  
**Personajes:** Beatriz  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24; hoja FG4 Beatriz (turnaround y rostro).

**Prompt:**

```text
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye-level, three-quarter profile from inside the cab. Beatriz, 53, tall, heavy-set and strong with broad shoulders and hips, a full round face with a double chin, sun-weathered olive-brown skin, short grey-streaked dark hair cropped at the neck, small lively dark eyes with crow's feet, a big warm laugh; the coverall fits comfortably over her frame in a practical relaxed women's cut, sits upright with her hands still and relaxed on the controls, looking out through the cab window toward the signaler; no switch is being pressed and no control is moving. Beatriz wears, all correct and fully visible: a white vented hard hat seated level, brim forward; black clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; black chemical gauntlet gloves with long red cuffs on both hands, the red cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty, practical relaxed women's cut. Environment: mobile-crane lifting zone at a Clear Petroleum oilfield in Chubut, Patagonia (attached plate P24), unchanged. Cool morning light reaches her face through the cab window, natural soft shadows. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4.  
**Texto sobre el video:** ninguno.  
**Notas:** regenerar si la cara se embellece, si cambia la contextura de Beatriz o si aparecen controles con letras o números.

#### SC00-004 · Toma 4 · Plano detalle · 4 s
**Locución:** «La primera decisión ocurre antes del primer movimiento.»  
**Personajes:** —  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24.

**Prompt:**

```text
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Macro detail, 100mm lens, level with the still hook assembly. The hook hangs motionless with a blank, unmarked planning sheet clipped to a plain board in the foreground; no writing, numbers, labels or logos are visible, all equipment is still, no hands or people enter the crop. Environment: mobile-crane lifting zone in Chubut, Patagonia (attached plate P24), unchanged. Cool morning light, soft shadow falloff. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `people, characters, hands, faces, marks on paper`.  
**Texto sobre el video:** ninguno.  
**Notas:** el papel debe permanecer completamente vacío.

### SC01 · Plan y responsabilidades

#### SC01-005 · Toma 5 · Plano medio · 4 s
**Locución:** «El plan ordena equipo, sujeción, peso y comunicación.»  
**Personajes:** José y Beatriz  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24; hoja G5 José; hoja FG4 Beatriz.

**Prompt:**

```text
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, eye-level two-shot. José, about 40, robust, short straight black hair, dense eyebrows, incipient beard and a severe mouth, holds an open blank planning sheet with both gloved hands; Beatriz, 53, tall, heavy-set and strong with broad shoulders and hips, a full round face with a double chin, sun-weathered olive-brown skin, short grey-streaked dark hair cropped at the neck, small lively dark eyes with crow's feet, a big warm laugh; the coverall fits comfortably over her frame in a practical relaxed women's cut, studies the blank diagram without touching the controls. Both are in a stationary pre-lift briefing, calm and attentive. José wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Beatriz wears, all correct and fully visible: a white vented hard hat seated level, brim forward; black clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; black chemical gauntlet gloves with long red cuffs on both hands, the red cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by José and Beatriz: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: José has light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty; Beatriz has light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty, practical relaxed women's cut. Environment: mobile-crane lifting zone at a Clear Petroleum oilfield in Chubut, Patagonia (attached plate P24), unchanged. Cool clear morning light. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `readable writing on the sheet`.  
**Texto sobre el video:** «PLAN DE IZAJE»  
**Notas:** mantener la hoja en blanco; los conceptos se agregan después como texto en pantalla.

#### SC01-006 · Toma 6 · Plano medio · 4 s
**Locución:** «Supervisor, operador y señalero deben estar calificados y entrenados.»  
**Personajes:** José, Beatriz y Silvana; Tomás pequeño al fondo  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24; hojas G5 José, FG4 Beatriz, FG1 Silvana y G2 Tomás.

**Prompt:**

```text
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 50mm lens, eye-level lateral three-shot. José, about 40, robust, short straight black hair, dense eyebrows, incipient beard and a severe mouth, stands at left in a calm supervisory posture; Beatriz, 53, tall, heavy-set and strong with broad shoulders and hips, a full round face with a double chin, sun-weathered olive-brown skin, short grey-streaked dark hair cropped at the neck, small lively dark eyes with crow's feet, a big warm laugh; the coverall fits comfortably over her frame in a practical relaxed women's cut, stands beside the stationary crane; Silvana, 44, medium height, slim and strong; olive skin with fine lines around the eyes and mouth, dark brown eyes, thin straight eyebrows, dark brown hair pulled back under the helmet with a few loose wisps at the temples, a calm closed-lip half-smile; a weathered, unglamorous face, stands at right with hands relaxed. Their gaze lines show a quiet role check; no one is speaking. Secondary figure, only as described in the action, with the identity of the attached sheet and in the same coverall: Tomás, a small distant figure in a cobalt-blue helmet, standing beyond the marked boundary, face not prominent. José wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Beatriz wears, all correct and fully visible: a white vented hard hat seated level, brim forward; black clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; black chemical gauntlet gloves with long red cuffs on both hands, the red cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Silvana wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; black woven-and-leather gloves with grey cuffs and yellow pads on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by José, Beatriz and Silvana: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: José and Silvana have light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty; Beatriz has light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty, practical relaxed women's cut. Environment: mobile-crane lifting zone at a Clear Petroleum oilfield in Chubut, Patagonia (attached plate P24), unchanged. Cool morning light, restrained cinematic contrast. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `extra foreground people, Tomás large or interacting, text on planning sheet`.  
**Texto sobre el video:** «SUPERVISOR» · «OPERADOR» · «SEÑALERO»  
**Notas:** máximo tres personajes en foco. Tomás debe ser pequeño, quieto y claramente fuera del cuadrante.

#### SC01-007 · Toma 7 · Infografía CG · 4 s
**Locución:** «Conocé la capacidad bruta y neta del equipo.»  
**Personajes:** —  
**Lugar:** Sin plate · infografía CG  
**Referencias a adjuntar:** ninguna.

**Prompt:**

```text
Use no location plate. Clean premium 3D infographic on a neutral pale-grey background, two simple side-by-side silhouettes of the same generic mobile crane lifting hook: the left diagram shows crane capacity alone; the right diagram adds a hook block and connected lifting devices as separate visible components. Keep diagrams balanced and physically simple, no load ratings, no scales, no labels, no arrows containing words, no logos and no people. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `people, faces, hands, labels, numbers, text, logos, misleading load values`.  
**Texto sobre el video:** «BRUTA» · «NETA»  
**Notas:** regenerar si aparece una cifra o una etiqueta generada por el modelo.

#### SC01-008 · Toma 8 · Infografía CG · 4 s
**Locución:** «Por encima del ochenta por ciento, el izaje es crítico.»  
**Personajes:** —  
**Lugar:** Sin plate · infografía CG  
**Referencias a adjuntar:** ninguna.

**Prompt:**

```text
Use no location plate. Minimal 3D infographic on a neutral pale-grey background: a clean circular capacity gauge with a single unlabelled pointer just beyond four-fifths of its arc, plus a small generic crane-hook icon. Keep the gauge abstract with no ticks, numbers, letters, labels, logos or human figures; the exact threshold wording will be added in post-production. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `people, faces, hands, numbers, scale labels, letters, logos`.  
**Texto sobre el video:** «> 80 % · IZAJE CRÍTICO»  
**Notas:** mantener el indicador apenas sobre cuatro quintos; no mostrar valores de capacidad inventados.

#### SC01-009 · Toma 9 · Plano general · 4 s
**Locución:** «Beatriz, José y Silvana confirman quién hace cada tarea.»  
**Personajes:** Beatriz, José y Silvana  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24; hojas FG4 Beatriz, G5 José y FG1 Silvana.

**Prompt:**

```text
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Wide shot, 24mm lens, eye-level. Beatriz, 53, tall, heavy-set and strong with broad shoulders and hips, a full round face with a double chin, sun-weathered olive-brown skin, short grey-streaked dark hair cropped at the neck, small lively dark eyes with crow's feet, a big warm laugh; the coverall fits comfortably over her frame in a practical relaxed women's cut, stands beside the stationary crane; José, about 40, robust, short straight black hair, dense eyebrows, incipient beard and a severe mouth, faces her from the marked safe side; Silvana, 44, medium height, slim and strong; olive skin with fine lines around the eyes and mouth, dark brown eyes, thin straight eyebrows, dark brown hair pulled back under the helmet with a few loose wisps at the temples, a calm closed-lip half-smile; a weathered, unglamorous face, stands by the signal point. Their posture is a quiet confirmation, hands still and at their sides, with no visible gesture or speech. Beatriz wears, all correct and fully visible: a white vented hard hat seated level, brim forward; black clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; black chemical gauntlet gloves with long red cuffs on both hands, the red cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. José wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Silvana wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; black woven-and-leather gloves with grey cuffs and yellow pads on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by Beatriz, José and Silvana: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Beatriz has light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty, practical relaxed women's cut; José and Silvana have light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: mobile-crane lifting zone at a Clear Petroleum oilfield in Chubut, Patagonia (attached plate P24), unchanged. Cool clear morning light. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4.  
**Texto sobre el video:** ninguno.  
**Notas:** tres personajes en cuadro, todos quietos; la grúa permanece sin movimiento.

#### SC01-010 · Toma 10 · Plano medio · 4 s
**Locución:** «Un inspector habilitado revisa el equipo cada año.»  
**Personajes:** manos anónimas, sin rostro  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24.

**Prompt:**

```text
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Medium close detail, 50mm lens, eye-level. Anonymous worker's hands only, no face: a qualified inspector's gloved hands hold a blank inspection tag beside the stationary crane's lifting assembly, with the tag surface completely empty for post-production. Both hands wear yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs, five clear fingers each; navy coverall sleeves with silver-grey reflective forearm bands. No other body part or person visible. Environment: mobile-crane lifting zone (attached plate P24), unchanged. Soft cool daylight. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `faces, extra hands, bare skin, extra fingers, writing on tag`.  
**Texto sobre el video:** «INSPECCIÓN ANUAL · PERSONAL HABILITADO»  
**Notas:** validar dedos y guantes; la etiqueta se completa en post.

#### SC01-011 · Toma 11 · Plano medio · 4 s
**Locución:** «Y una revisión semestral del equipo de izaje.»  
**Personajes:** manos anónimas, sin rostro  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24.

**Prompt:**

```text
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Medium detail, 50mm lens, eye-level. Anonymous worker's hands only, no face: gloved hands inspect a stationary lifting accessory on a clean work surface, placing a second blank inspection tag beside it; both tags are completely empty. Yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs, five clear fingers each; navy sleeves with silver-grey reflective forearm bands. No other body part visible. Environment: mobile-crane lifting zone (attached plate P24), unchanged. Cool neutral daylight. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `faces, extra hands, bare skin, extra fingers, writing on tag`.  
**Texto sobre el video:** «REVISIÓN SEMESTRAL»  
**Notas:** no sugerir que el inspector repara el accesorio.

#### SC01-012 · Toma 12 · Plano detalle · 4 s
**Locución:** «Antes de usar, comprobá estado e identificación.»  
**Personajes:** manos anónimas, sin rostro  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24.

**Prompt:**

```text
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Tight macro detail, 100mm macro lens, slightly elevated angle. Anonymous worker's hands only, no face: gloved fingertips check the edge and blank identification area of an undamaged synthetic sling laid flat, without lifting it. Yellow-gold leather impact gloves with orange pads and long grey-paneled cuffs, five clear fingers per hand; navy sleeves with reflective forearm bands. No writing on the sling tag. Environment: lifting zone (attached plate P24), unchanged. Natural cool daylight, crisp material texture and shallow focus. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `face, bare hands, extra fingers, cut sling, illegible pseudo-writing`.  
**Texto sobre el video:** «ESTADO + IDENTIFICACIÓN»  
**Notas:** solo inspección visual; no mostrar daño en el elemento aprobado.

#### SC01-013 · Toma 13 · Plano medio · 4 s
**Locución:** «El responsable deja registro en el formulario RO-103.»  
**Personajes:** José  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24; hoja G5 José.

**Prompt:**

```text
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 50mm lens, eye-level. José, about 40, robust, short straight black hair, dense eyebrows, incipient beard and a severe mouth, stands at a stable clipboard and holds a pen poised over a completely blank inspection form; his gloved hand is still, not writing. José wears a level white vented hard hat, yellow clip-on earmuffs raised on the helmet sides, clear wraparound safety glasses, yellow-gold leather impact gloves with orange pads and long grey-paneled cuffs, orange chest gas detector and brown steel-toe boots. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: light realistic work wear and dust on thighs, knees and cuffs, tape slightly dusty. Environment: lifting zone (attached plate P24), unchanged. Cool morning light. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `readable form, malformed pen grip`.  
**Texto sobre el video:** «REGISTRO · RO-103»  
**Notas:** RO-103 solo aparece como overlay de edición, nunca generado en el papel.

#### SC01-014 · Toma 14 · Primer plano · 4 s
**Locución:** «Cable, acoples y terminales: inspección visual completa.»  
**Personajes:** manos anónimas, sin rostro  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24.

**Prompt:**

```text
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Tight close-up, 85mm lens, side angle. Anonymous worker's hands only, no face: gloved hands visually examine a stationary wire-rope cable termination and coupling, fingertips held beside the assembly without touching pinch points. Yellow-gold leather impact gloves with orange pads and long grey-paneled cuffs, five clear fingers each; navy sleeves with reflective forearm bands. Cable appears intact; do not imply a repair. Environment: lifting zone (attached plate P24), unchanged. Cool raking daylight reveals the strands. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `face, bare hands, fingers touching cable, damaged cable, extra fingers`.  
**Texto sobre el video:** ninguno.  
**Notas:** cuarto plano de manos; revisar anatomía y separación segura.

#### SC01-015 · Toma 15 · Infografía CG · 4 s
**Locución:** «Si está dañado o no se identifica, queda fuera de servicio.»  
**Personajes:** —  
**Lugar:** sin plate · infografía CG  
**Referencias a adjuntar:** ninguna.

**Prompt:**

```text
Use no location plate. Clean photorealistic tabletop infographic with three isolated objects: an unmarked sling with visibly frayed fibers, a wire rope with one clearly distorted section, and a lifting accessory with a hairline crack. Place each in its own simple neutral-grey panel with generous empty space; no humans, hands, labels, symbols or text. This is a static reject-condition illustration, not an instruction to handle or repair the items. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `people, hands, brands, labels, repair tools, extra damage`.  
**Texto sobre el video:** «DAÑADO O SIN IDENTIFICACIÓN · FUERA DE SERVICIO»  
**Notas:** defecto inequívoco pero sin marcas comerciales.

#### SC01-016 · Toma 16 · Primer plano · 4 s
**Locución:** «Eslingas, estrobos y cables requieren controles propios.»  
**Personajes:** —  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24.

**Prompt:**

```text
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Close-up, 85mm lens, low three-quarter angle. Three distinct, undamaged lifting components arranged separately on a clean surface: a synthetic sling, a wire-rope sling and a short steel cable assembly, each with a blank identification tag. No people or hands. Environment: lifting zone (attached plate P24), unchanged. Soft cool daylight, realistic fibers and metal detail. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `people, hands, brands, writing, tangled components`.  
**Texto sobre el video:** «ESLINGAS · ESTROBOS · CABLES»  
**Notas:** tags vacíos; no inventar especificaciones.

#### SC01-017 · Toma 17 · Primer plano · 4 s
**Locución:** «El gancho debe tener traba de seguridad funcional.»  
**Personajes:** —  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24.

**Prompt:**

```text
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Close-up, 85mm lens, slightly low angle. A single clean crane hook hangs stationary above a supported, unloaded sling; its safety latch is visibly present and closed, with no load attached and no hands nearby. Environment: lifting zone (attached plate P24), unchanged. Natural cool daylight, detailed steel surface and shallow focus. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `people, hands, open latch, suspended load, branded hook`.  
**Texto sobre el video:** «GANCHO CON TRABA DE SEGURIDAD»  
**Notas:** no mostrar carga colgando en esta toma.

#### SC01-018 · Toma 18 · Plano detalle · 4 s
**Locución:** «Grilletes y cáncamos deben ser compatibles y estar sanos.»  
**Personajes:** —  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24.

**Prompt:**

```text
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Macro detail, 100mm lens, slightly elevated angle. A sound steel shackle and a compatible eyebolt rest side by side on a neutral inspection surface, separated and clearly visible; no load, no hands, no markings or writing. Environment: lifting zone (attached plate P24), unchanged. Cool soft daylight, crisp metal texture. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `people, hands, damaged metal, incompatible size, labels`.  
**Texto sobre el video:** ninguno.  
**Notas:** evitar marcas o números grabados legibles.

#### SC01-019 · Toma 19 · Plano detalle · 4 s
**Locución:** «Tensor, guardacabo y mordazas: cada pieza cuenta.»  
**Personajes:** —  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24.

**Prompt:**

```text
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Macro detail, 100mm lens, side angle. A turnbuckle, a wire-rope thimble and a small set of rope clips are laid out individually in a neat row, clean and undamaged; no assembly demonstration, hands or people. Environment: lifting zone (attached plate P24), unchanged. Neutral daylight with realistic steel highlights and shallow depth of field. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `people, hands, brands, writing, tangled assembly`.  
**Texto sobre el video:** «TENSOR · GUARDACABO · MORDAZAS»  
**Notas:** disposición ilustrativa; no presentar un armado como procedimiento.

#### SC01-020 · Toma 20 · Plano general · 4 s
**Locución:** «El equipo confirma el plan antes de iniciar la maniobra.»  
**Personajes:** José y Beatriz  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24; hojas G5 José y FG4 Beatriz.

**Prompt:**

```text
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Wide two-shot, 35mm lens, eye-level. José, about 40, robust, short straight black hair, dense eyebrows, incipient beard and a severe mouth, stands beside Beatriz, 53, tall, heavy-set and strong with broad shoulders and hips, a full round face with a double chin, sun-weathered olive-brown skin, short grey-streaked dark hair cropped at the neck, small lively dark eyes with crow's feet, a big warm laugh; practical relaxed women's cut. They review a blank plan sheet on a clipboard, looking down calmly; hands still, no pointing. Both wear white hard hats, safety glasses, chest gas detectors, steel-toe boots and their sheet-matched gloves (José yellow-gold/orange, Beatriz black gauntlets with red cuffs). Clear uniform worn identically by both: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: light realistic work wear and dust on thighs, knees and cuffs, tape slightly dusty. Environment: lifting zone (attached plate P24), unchanged. Cool morning daylight. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `readable plan, extra people, incorrect gloves`.  
**Texto sobre el video:** ninguno.  
**Notas:** hoja siempre vacía; ambos permanecen en zona segura.

#### SC01-021 · Toma 21 · Infografía CG · 4 s
**Locución:** «Con viento sobre cuarenta kilómetros por hora, se suspende.»  
**Personajes:** —  
**Lugar:** sin plate · infografía CG  
**Referencias a adjuntar:** ninguna.

**Prompt:**

```text
Use no location plate. Minimal photorealistic infographic of a generic handheld anemometer standing upright against a neutral pale-grey background. Its display is blank and unlit; show no digits, labels, buttons with writing, people or hands. Leave clear negative space for an editorial threshold overlay. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `people, hands, numbers, screen text, fake symbols`.  
**Texto sobre el video:** «> 40 km/h · SUSPENDER»  
**Notas:** cifra únicamente en postproducción.

#### SC01-022 · Toma 22 · Plano medio · 4 s
**Locución:** «Revisá terreno, accesorios y comunicación entre roles.»  
**Personajes:** Beatriz, Silvana y José  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24; hojas FG4 Beatriz, FG1 Silvana y G5 José.

**Prompt:**

```text
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium-wide shot, 35mm lens, eye-level. Beatriz, 53, tall, heavy-set and strong, broad shoulders and hips, full round face, sun-weathered olive-brown skin, short grey-streaked dark hair; practical relaxed women's cut; José, about 40, robust, short straight black hair, dense eyebrows and incipient beard; Silvana, 44, medium height, slim and strong, olive skin, dark brown eyes, hair pulled back beneath helmet. They stand apart in a safe triangle: Beatriz observes the ground, José checks a blank accessory tag, Silvana faces both with a calm ready posture. No overlapping gestures. All wear white hard hats, clear safety glasses, orange chest gas detectors, brown steel-toe boots and correct sheet-matched gloves: Beatriz black gauntlets/red cuffs, José yellow-gold/orange pads/grey cuffs, Silvana black woven-leather/yellow pads/grey cuffs. Clear uniform worn identically by all three: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: light realistic field wear and dust, tape slightly dusty; Beatriz in practical relaxed women's cut. Environment: lifting zone (attached plate P24), unchanged. Cool natural daylight. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `extra people, readable tag, crossed gestures, wrong gloves`.  
**Texto sobre el video:** ninguno.  
**Notas:** mantener las tres tareas visualmente separadas y legibles.

#### SC01-023 · Toma 23 · Plano detalle · 4 s
**Locución:** «Estabilizadores extendidos y apoyados sobre bases firmes.»  
**Personajes:** —  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24.

**Prompt:**

```text
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Low close detail, 50mm lens. One crane outrigger is fully extended and its foot rests squarely on a broad stable support pad on firm gravel; show clear contact, level geometry and no people. Environment: lifting zone (attached plate P24), unchanged. Cool daylight, realistic gravel and steel. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `people, hands, partially extended outrigger, sinking pad, tilted crane`.  
**Texto sobre el video:** ninguno.  
**Notas:** apoyo completamente visible y asentado.

#### SC01-024 · Toma 24 · Plano detalle · 4 s
**Locución:** «Centramos el gancho sobre el centro de gravedad.»  
**Personajes:** —  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24.

**Prompt:**

```text
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Tight overhead detail, 50mm lens. The stationary crane hook is vertically centered above the center mark of a stable load resting on the ground; hook, cable and load share one straight vertical line. Add no drawn mark, label, person or hand; the center mark is a clean geometric paint dot with no text. Environment: lifting zone (attached plate P24), unchanged. Soft daylight and precise alignment. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `people, hands, diagonal cable, off-center hook, suspended load`.  
**Texto sobre el video:** «GANCHO SOBRE CENTRO DE GRAVEDAD»  
**Notas:** el texto va en post; carga aún apoyada.

#### SC01-025 · Toma 25 · Plano general · 4 s
**Locución:** «Aislá el cuadrante y mantené despejado el recorrido.»  
**Personajes:** —  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24.

**Prompt:**

```text
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. Wide establishing shot, 24mm lens, slightly elevated angle. Show the complete clear lifting quadrant around the stationary mobile crane, with existing barriers and an unobstructed load path; no people, no load in motion, and no overhead power lines. Preserve the plate exactly. Environment: lifting zone (attached plate P24), unchanged. Clear cool daylight. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `people, power lines, numeric distance, extra barriers, altered layout`.  
**Texto sobre el video:** líneas de recorrido y rótulo «CUADRANTE AISLADO» agregados en post.  
**Notas:** no inventar distancias de seguridad.

#### SC01-026 · Toma 26 · Plano medio · 4 s
**Locución:** «Acordá señales visibles y una comunicación constante.»  
**Personajes:** Beatriz y Silvana  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24; hojas FG4 Beatriz y FG1 Silvana.

**Prompt:**

```text
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium two-shot, 50mm lens, eye-level. Beatriz, 53, tall, heavy-set and strong, sun-weathered olive-brown skin, short grey-streaked dark hair, practical relaxed women's cut, stands facing Silvana; Silvana, 44, medium height, slim and strong, olive skin, dark brown eyes, dark hair tied back beneath her helmet, faces Beatriz. They hold attentive eye contact in a calm pre-lift briefing; hands relaxed and clearly visible, no signal gesture yet. Both wear white hard hats, clear wraparound safety glasses, orange gas detectors, brown steel-toe boots; Beatriz's black gauntlet gloves with long red cuffs and Silvana's black woven-leather gloves with grey cuffs and yellow pads. Clear uniform worn identically by both: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: light realistic work wear and dust, tape slightly dusty; practical relaxed women's cut. Environment: lifting zone (attached plate P24), unchanged. Natural cool daylight. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `extra people, wrong gloves, exaggerated hand signal`.  
**Texto sobre el video:** ninguno.  
**Notas:** cuadro sereno, previo a la señal.

#### SC01-027 · Toma 27 · Primer plano · 4 s
**Locución:** «La guía controla el giro con una cuerda guía.»  
**Personajes:** Silvana  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24; hoja FG1 Silvana.

**Prompt:**

```text
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, eye-level. Silvana, 44, medium height, slim and strong; olive skin with fine lines around the eyes and mouth, dark brown eyes, thin straight eyebrows, dark brown hair pulled back under the helmet with a few loose wisps at the temples, calm closed-lip half-smile, weathered unglamorous face. She stands well outside the suspended-load footprint and holds a guide rope lightly with both hands, rope taut enough to guide but not wrapped around her body; hands and rope fully visible. She wears white hard hat, raised yellow earmuffs, clear safety glasses, black woven-and-leather gloves with grey cuffs and yellow pads, orange chest gas detector and brown steel-toe boots. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: light realistic work wear and dust, tape slightly dusty. Environment: lifting zone (attached plate P24), unchanged. Cool daylight. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `rope wrapped around body, hands near pinch point, extra fingers`.  
**Texto sobre el video:** ninguno.  
**Notas:** controlar anatomía de dedos y recorrido libre de cuerda.

#### SC01-028 · Toma 28 · Primer plano · 4 s
**Locución:** «Levantá verticalmente y sin tirones.»  
**Personajes:** Beatriz  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24; hoja FG4 Beatriz.

**Prompt:**

```text
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close shot, 85mm lens, slight low angle from a safe distance. Beatriz, 53, tall, heavy-set and strong with broad shoulders and hips, full round face, double chin, sun-weathered olive-brown skin, short grey-streaked dark hair cropped at the neck, lively dark eyes and crow's feet, practical relaxed women's cut. She is seated upright in the cab, watching the vertical hoist line through the window; controls and hands are still. Outside, the load has just cleared the ground by a small visible gap and hangs level directly beneath the hook, with no swing or lateral movement. Beatriz wears white vented hard hat, raised black earmuffs, clear wraparound glasses, black chemical gauntlet gloves with long red cuffs, orange chest gas detector and brown steel-toe boots. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: light realistic work wear and dust, tape slightly dusty, practical relaxed women's cut. Environment: lifting zone (attached plate P24), unchanged. Cool morning light. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `swinging load, tilted load, lateral pull, moving hands, extra people`.  
**Texto sobre el video:** ninguno.  
**Notas:** punto inicial quieto; carga baja, nivelada y bajo el gancho.

#### SC01-029 · Toma 29 · Primer plano · 4 s
**Locución:** «Nunca arrastres lateralmente una carga suspendida.»  
**Personajes:** —  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24.

**Prompt:**

```text
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. One single split-screen composition, identical camera position and scale on both halves, 50mm lens. Left half: a generic hook and load shown with a clearly diagonal cable to illustrate an unsafe sideways pull; load remains close to the ground and no person is nearby. Right half: the same generic hook and load aligned vertically, load resting safely on the ground beneath the hook. No people, no text, no icons, no cross or check symbol; editorial symbols added later. Environment in both halves: the same lifting zone (attached plate P24), unchanged. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `people, hands, labels, checkmark, cross, inconsistent split-screen framing`.  
**Texto sobre el video:** «NO ARRASTRAR» y símbolos agregados en post.  
**Notas:** comparar la geometría con encuadre y escala idénticos; split screen en una imagen.

#### SC01-030 · Toma 30 · Plano medio · 4 s
**Locución:** «Nadie entra bajo la carga: cada rol mantiene distancia.»  
**Personajes:** Beatriz, Silvana; Tomás secundario  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24; hojas FG4 Beatriz, FG1 Silvana y G2 Tomás.

**Prompt:**

```text
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium-wide shot, 35mm lens, eye-level. Beatriz, 53, tall and strong with a broad heavy-set frame, olive-brown weathered skin and short grey-streaked dark hair, practical relaxed women's cut, remains visibly seated in the crane cab; Silvana, 44, slim and strong with olive skin, dark eyes and tied-back dark hair, stands outside the marked lifting perimeter at the signal point. A small distant secondary figure, only as described in the action, with the identity of the attached sheet and in the same coverall: Tomás, 20, lean and slightly lanky, brown skin, short black skin-fade, slightly prominent ears, stands beyond the boundary. The suspended load and its entire footprint are empty of people. All field workers wear helmets, safety glasses, orange detectors, steel-toe boots and sheet-matched gloves; navy Clear coveralls with complete silver reflective tape and Argentine sleeve flag. Tomás has a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him; the others show light realistic work dust. Environment: lifting zone (attached plate P24), unchanged. Cool daylight. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `person under load, person inside drop zone, extra people`.  
**Texto sobre el video:** ninguno.  
**Notas:** Tomás queda pequeño y fuera del perímetro; la operadora permanece visible.

#### SC01-031 · Toma 31 · Plano general · 4 s
**Locución:** «El recorrido debe estar libre de personas y obstáculos.»  
**Personajes:** Tomás  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24; hoja G2 Tomás.

**Prompt:**

```text
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Wide shot, 24mm lens, eye-level. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, very short black skin-fade, thin patchy moustache fuzz, small acne scars, wide-set dark brown eyes, eager slightly nervous crooked smile. He stands alone beyond the marked safe boundary, well away from the clear load path; no vehicle or suspended load crosses the route. He wears a level cobalt-blue hard hat, yellow earmuffs, clear safety glasses, yellow work gloves with lime pads, orange chest gas detector and brown steel-toe boots. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: lifting zone (attached plate P24), unchanged. Natural clear daylight. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `people in travel path, vehicle crossing path, older worn Tomás uniform`.  
**Texto sobre el video:** ninguno.  
**Notas:** un solo personaje; corredor libre visible.

#### SC01-032 · Toma 32 · Plano medio · 4 s
**Locución:** «La señalera guía desde una posición segura y visible.»  
**Personajes:** Silvana  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24; hoja FG1 Silvana.

**Prompt:**

```text
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 50mm lens, eye-level. Silvana, 44, medium height, slim and strong; olive skin with fine lines, dark brown eyes, thin straight brows, dark brown hair pulled back under helmet with a few temple wisps, calm closed-lip half-smile and weathered unglamorous face. She stands at a clear line of sight outside the marked hazard area, body turned toward the crane operator, one arm raised in a simple clear stop-free directional signal, fingers together and visible. No person rides or stands on the load or hook. She wears white hard hat, raised yellow earmuffs, clear safety glasses, black woven-and-leather gloves with grey cuffs and yellow pads, orange gas detector and brown steel-toe boots. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: light realistic work wear and dust, tape slightly dusty. Environment: lifting zone (attached plate P24), unchanged. Cool clear daylight. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `person on load, person on hook, obscured signaler, extra fingers`.  
**Texto sobre el video:** ninguno.  
**Notas:** mano legible, posición despejada y contacto visual con operadora.

#### SC01-033 · Toma 33 · Primer plano · 4 s
**Locución:** «Jamás pases ni permanezcas bajo una carga suspendida.»  
**Personajes:** siluetas esquemáticas sin identidad  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24.

**Prompt:**

```text
Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical. One single split-screen safety illustration, identical camera angle and scale in both halves, 35mm wide view. Left half: a generic small suspended load and hook, with two simple distant worker silhouettes visibly behind a safe boundary and nobody beneath the load. Right half: the same crane/load arrangement and same boundary, with the area directly below the suspended load conspicuously empty; silhouettes remain behind the boundary. Do not show a real person beneath a load. No labels, text, arrows, check marks or crosses; editorial graphics added later. Environment in both halves: lifting zone (attached plate P24), unchanged. No readable text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `real person under load, contact with load, labels, arrows, checkmark, cross`.  
**Texto sobre el video:** «NUNCA BAJO LA CARGA» en postproducción.  
**Notas:** las dos mitades tienen la misma escena; siluetas abstractas, no personajes nombrados.

#### SC01-034 · Toma 34 · Plano medio · 4 s
**Locución:** «Ante cualquier duda, detené la maniobra y consultá.»  
**Personajes:** Silvana, Beatriz y José  
**Lugar:** P24 · zona de izaje  
**Referencias a adjuntar:** P24; hojas FG1 Silvana, FG4 Beatriz y G5 José.

**Prompt:**

```text
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 50mm lens, eye-level. Silvana, 44, medium height, slim and strong, olive skin, dark brown eyes and tied-back dark hair, stands in the foreground with one gloved arm raised in a clear stop signal; all five fingers naturally separated and visible. Beatriz, 53, tall, heavy-set and strong with broad shoulders, olive-brown weathered skin and short grey-streaked hair, remains seated visibly in the stationary crane cab. José, about 40, robust, short straight black hair, dense eyebrows and incipient beard, stands safely beside the boundary facing Silvana. All three are still; hook and load are stationary. White hard hats, clear safety glasses, orange gas detectors, brown steel-toe boots; correct gloves: Silvana black woven-leather/yellow pads, Beatriz black gauntlets/red cuffs, José yellow-gold/orange pads. Clear uniform worn identically by all: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: light realistic field wear and dust, tape slightly dusty. Environment: lifting zone (attached plate P24), unchanged. Cool daylight. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `moving crane, moving load, extra fingers, missing operator`.  
**Texto sobre el video:** ninguno.  
**Notas:** validar mano de stop y que se vea la operadora.

#### SC01-035 · Toma 35 · Plano general · 4 s
**Locución:** «Planificar, verificar y comunicar: así izamos seguros.»  
**Personajes:** Beatriz, José, Silvana; Tomás secundario  
**Lugar:** P24B · zona de izaje al cierre  
**Referencias a adjuntar:** P24B; hojas FG4 Beatriz, G5 José, FG1 Silvana y G2 Tomás.

**Prompt:**

```text
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Wide closing shot, 24mm lens, eye-level. Beatriz, 53, tall, heavy-set and strong, sun-weathered olive-brown skin, short grey-streaked dark hair, stands beside José, about 40, robust, short straight black hair, dense eyebrows and incipient beard; Silvana, 44, medium height, slim and strong, olive skin, dark eyes and tied-back dark hair stands with them. Their posture is calm and confident, all outside the lifting quadrant; no load is suspended. A small distant secondary figure, only as described in the action, with the identity of the attached sheet and in the same coverall: Tomás, 20, lean and lanky, brown skin, very short black hair, stands well behind the safe boundary. All have their correct sheet-matched hard hats, safety glasses, gloves, orange gas detectors and brown steel-toe boots. Clear uniform worn identically by Beatriz, José and Silvana: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: light realistic work wear and dust on the three adults; Tomás has a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: mobile-crane lifting zone at the oilfield (attached plate P24B), unchanged. Warm late-afternoon light, gentle and realistic. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```
**Negativo:** base común de la sección 4 + `extra people, suspended load, people inside lifting quadrant, altered plate`.  
**Texto sobre el video:** cierre de marca agregado en postproducción.  
**Notas:** P24B debe derivar de P24 conservando disposición y materiales; solo cambia a luz cálida.
