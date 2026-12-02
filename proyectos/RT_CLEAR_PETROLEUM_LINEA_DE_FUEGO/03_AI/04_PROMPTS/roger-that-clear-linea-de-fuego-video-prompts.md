# Un paso de distancia · Prompts de video

**Roger That × Clear Petroleum · Salud Ocupacional · Línea de Fuego** · Clips: 45 (tomas 8 a 52) · Montaje de estas tomas: 3:29 · A generar: 360 s · Versión: 1.0 (25/11)
**Basado en:** shot list `roger-that-clear-linea-de-fuego-shot-list.md` y los first frames de `03_AI/00_IMAGENES/FIRST_FRAMES/`, revisados uno por uno.
**Alcance:** solo prompts de imagen a video. **La apertura (tomas 1 a 7) quedó afuera** por pedido. Todavía no se generó ningún video.

---

## 1. Cómo usar

1. **Un clip por vez.** Imagen 1 = el archivo indicado en cada toma. Las hojas de personaje van como imágenes extra solo si el modelo las acepta junto con el primer frame.
2. **Generar 8 s en 720p** y recortar a la duración de la toma. La acción está puesta al principio y el resto es un «calm hold».
3. **Audio solo ambiente.** La voz y la música se mezclan después. Kling 4.0 no genera audio.
4. **Si un clip falla, regenerar con otra semilla** antes de tocar el prompt. Si falla dos veces, simplificar la acción.
5. **Estabilidad baja o media-baja** (tomas 14, 24, 25, 28, 29, 30, 33, 48, 49, 51): conviene generarlas dos o tres veces.

| Modelo | Qué ajustar | Costo aproximado por clip de 8 s |
|---|---|---|
| **Kling 4.0** | Imagen a video con el primer frame. Si no acepta los segundos, leer los tramos como «first…, then…, finally…». El **Avoid** va en *negative prompt*. Suele abrir un poco el encuadre. | 1.520 créditos |
| **Seedance 2.5** | Usar el prompt tal cual y agregar el **Avoid** al final como «Avoid: …». | 3.520 créditos |

**Modelo sugerido:** 29 tomas con Kling 4.0 y 16 con Seedance 2.5 (manos, contacto, pantalla dividida y el espejo). En un solo intento: unos 100.400 créditos. **Para gastar menos:** generar las 45 con Kling 4.0 (unos 68.400 créditos) y repetir con Seedance 2.5 solo las que salgan mal (3.520 cada una).

## 2. Equivalencia de etiquetas

| Nombre (solo en «Entradas») | Etiqueta y ancla en el prompt |
|---|---|
| Tomás | the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz) |
| Aníbal | the heavy-set man (about 54, barrel-chested, round belly, clean-shaven, short grey-and-black hair) |
| José | the supervisor (about 40, sturdy, short straight black hair, heavy dark eyebrows, light stubble, stern mouth) |
| Gabriela | the slim woman with braids (about 31, slim, heavy dark eyebrows, black hair in a low bun with small braids) |
| Silvana | the slim woman with loose wisps (about 44, slim and strong, dark hair pulled back with loose wisps at the temples) |

## 3. Línea Avoid estándar

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech
```

## 4. Prompts por escena

### SC01 · Qué es la línea de fuego

#### SC01-08 · Toma 8 · Plano medio · 35mm · Travelling lateral · generar 8 s, recortar a 6 s

«La línea de fuego es donde una persona, o parte de su cuerpo, puede ser impactada.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S08_V03.png`; Imagen 2 (referencia): G2 Tomás; Imagen 3 (referencia): FO1 Gabriela

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz); the slim woman with braids (about 31, slim, heavy dark eyebrows, black hair in a low bun with small braids). Camera: Medium shot, 35mm, eye level, a slow lateral dolly to the right, natural shallow depth of field. Action timeline over 8 seconds: 0-2.5s: The slim woman with braids, standing at the whiteboard, draws one short extra stroke beside the simple outline figure with the black marker while the young man, seated, watches. 2.5-5s: She lowers the marker a little and turns her head toward him, and he gives a small attentive nod. 5-8s: calm hold, only subtle environment motion; both keep their positions. Environment motion: light through the window shifts very slightly; the lockers, desks and wall objects stay still. Audio: ambient only, quiet room tone, faint wind outside; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, the drawing turning into words or letters, the seated man standing up
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC01-09. Texto sobre el video: «IMPACTADA»
**Nota:** estabilidad media-alta. Vigilar que el dibujo del pizarrón no se convierta en letras.

#### SC01-09 · Toma 9 · Infografía CG · Fijo · generar 8 s, recortar a 6 s

«También golpeada o atrapada por objetos, materiales o energía que se libera de golpe.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S09_V02.png`

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Camera: Frontal 3D infographic composition, locked-off camera, no movement at all. Action timeline over 8 seconds: 0-2s: The red-handled adjustable wrench above the figure drops a short distance with its red motion streaks and stops just above the head without touching it. 2-4s: The two flat steel plates at the left close together toward the figure’s hand and stop just short of it, while the small red arrows pulse once. 4-6s: A soft white pressure burst puffs out of the pipe joint at the right and fades near the figure. 6-8s: calm hold, only subtle environment motion. Environment motion: a very subtle breathing of the soft studio light; the background and floor reflection stay still. Audio: ambient only, soft whoosh, a muted metallic clank and a short hiss; no voice, no music, no dialogue, no lip-sync. Keep the clean 3D motion-graphics look exactly as in the first frame: same dark teal background, same matte white pictogram figure with no face and no anatomy, same objects and red accents. No readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, the figure moving or walking, the figure gaining a face or body detail, objects hitting or entering the figure, blood
```

**Ajustes:** Seedance 2.5 (sugerido), imagen a video, 8 s, 16:9, 720p, audio solo ambiente.
**Continuidad:** corte a SC01-10. Texto sobre el video: «GOLPEADA» «ATRAPADA»
**Nota:** estabilidad media. Los tres peligros se activan de a uno, en el orden de la locución.

#### SC01-10 · Toma 10 · Plano medio · 35mm · Travelling lateral en ángulo alto · generar 8 s, recortar a 5 s

«Mantené distancia del radio de acción de cargas, herramientas, equipos y energías.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S10_V01.png`; Imagen 2 (referencia): G2 Tomás

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz). Camera: Medium shot, 35mm, high angle looking down, a slow lateral travelling to the right, natural shallow depth of field. Action timeline over 8 seconds: 0-2s: The young man, standing outside the yellow painted line, looks at the winch inside the marked zone while the winch drum turns slowly. 2-4.5s: He takes one small step back, away from the line, keeping his eyes on the winch. 4.5-8s: calm hold, only subtle environment motion; the drum slows to a stop. Environment motion: a light wind barely moves the sleeves, faint dust drifts, the shadows stay put; pipes, racks, platform and derrick stay still. Audio: ambient only, winch motor humming, light wind, a boot on gravel; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, the young man crossing the yellow line, the winch moving across the ground, the yellow line moving
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC01-11. Texto sobre el video: «MANTENÉ DISTANCIA»
**Nota:** estabilidad alta. Nadie entra en la zona marcada.

#### SC01-11 · Toma 11 · Plano detalle · 100mm macro · Macro casi estático, cenital · generar 8 s, recortar a 5 s

«Para evitarlo hay controles: bloqueo, barreras de protección y buena ubicación.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S11_V01.png`; Imagen 2 (opcional, solo para guantes y piel): FO1 Gabriela

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Camera: Macro detail shot, 100mm macro, top-down macro, a very slow push-in, natural shallow depth of field. Action timeline over 8 seconds: 0-2s: The left hand slides the red padlock with its striped tag a few centimeters into line with the miniature orange cone. 2-4.5s: The right hand sets the round wooden token level with the cone and releases it slowly. 4.5-8s: calm hold, only subtle environment motion; both hands rest beside the three objects. Environment motion: dust motes drift in the overhead light; the walls, bench and window stay still. Audio: ambient only, quiet room tone, faint wind outside; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D hands inside the photorealistic environment, exactly as in the first frame. The sleeves stay dark navy with the silver-grey reflective band in exactly the same place; gloves or skin keep their exact color. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing, and no face enters the frame. Objects keep their exact shape, color and number. No readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, a fourth object appearing, the token figure changing, hands passing through the objects
```

**Ajustes:** Seedance 2.5 (sugerido), imagen a video, 8 s, 16:9, 720p, audio solo ambiente.
**Continuidad:** corte a SC02-12. Texto sobre el video: «BLOQUEO» «BARRERAS» «UBICACIÓN»
**Nota:** estabilidad media. Solo manos: revisar cinco dedos y que sigan siendo tres objetos.

### SC02 · Antes de empezar

#### SC02-12 · Toma 12 · Plano general · 24mm · Cenital con descenso · generar 8 s, recortar a 5 s

«Antes de cada tarea, identificá y analizá las líneas de fuego.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S12_V02.png`; Imagen 2 (referencia): G5 José; Imagen 3 (referencia): G1 Aníbal; Imagen 4 (referencia): G2 Tomás

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the supervisor (about 40, sturdy, short straight black hair, heavy dark eyebrows, light stubble, stern mouth); the heavy-set man (about 54, barrel-chested, round belly, clean-shaven, short grey-and-black hair); the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz). Camera: Wide shot, 24mm, high angle, a slow descending move toward the group, natural shallow depth of field. Action timeline over 8 seconds: 0-2.5s: The supervisor, in the middle, points toward the winch with his raised arm and slowly sweeps it from high up toward the side. 2.5-5s: The other two follow his gesture with their heads, looking up and then to the side. 5-8s: calm hold, only subtle environment motion; all three stay outside the yellow line. Environment motion: a light wind barely moves the sleeves, faint dust drifts, the shadows stay put; pipes, racks, platform and derrick stay still. Audio: ambient only, light wind, boots on gravel, distant machinery; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The heavy-set man stays clean-shaven. The supervisor keeps his short light stubble (no full beard).
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, anyone walking toward or crossing the yellow line, the men turning to face the camera
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC02-13. Texto sobre el video: «ANTES DE CADA TAREA»
**Nota:** estabilidad media. Los tres de espaldas o de costado, afuera de la línea.

#### SC02-13 · Toma 13 · Plano detalle · 100mm macro · Macro casi estático, cenital · generar 8 s, recortar a 4 s

«Usá el análisis de trabajo seguro, el ATS.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S13_V01.png`; Imagen 2 (opcional, solo para guantes y piel): G5 José

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Camera: Macro detail shot, 100mm macro, top-down macro, almost static, natural shallow depth of field. Action timeline over 8 seconds: 0-2.5s: The right hand draws a single check mark inside the next empty box with the pen while the left hand holds the sheet flat. 2.5-4s: The pen lifts and moves a little down toward the following box. 4-8s: calm hold, only subtle environment motion. Environment motion: the light stays soft and even; the desk stays still. Audio: ambient only, pen scratching on paper, quiet room tone; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D hands inside the photorealistic environment, exactly as in the first frame. The sleeves stay dark navy with the silver-grey reflective band in exactly the same place; gloves or skin keep their exact color. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing, and no face enters the frame. Objects keep their exact shape, color and number. No readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, letters, words or numbers appearing on the paper, new lines or boxes appearing
```

**Ajustes:** Seedance 2.5 (sugerido), imagen a video, 8 s, 16:9, 720p, audio solo ambiente.
**Continuidad:** corte a SC02-14. Texto sobre el video: «ATS»
**Nota:** estabilidad media. Si aparece escritura, regenerar.

#### SC02-14 · Toma 14 · Primer plano · 85mm · Rack focus de la planilla a Gabriela · generar 8 s, recortar a 3 s

«Sumá el permiso de trabajo RO-100.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S14_V01.png`; Imagen 2 (referencia): FO1 Gabriela; Imagen 3 (referencia): G5 José

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with braids (about 31, slim, heavy dark eyebrows, black hair in a low bun with small braids); the supervisor (about 40, sturdy, short straight black hair, heavy dark eyebrows, light stubble, stern mouth). Camera: Close-up, 85mm, eye level, locked camera with a slow rack focus from the sheet of paper to the woman’s face, natural shallow depth of field. Action timeline over 8 seconds: 0-1.5s: The slim woman with braids extends the blank sheet toward the open gloveless hand reaching in from the right. 1.5-3s: The hand takes the sheet by its edge and she lets go slowly, while the focus moves to her face. 3-8s: calm hold, only subtle environment motion; she looks toward him calmly. Environment motion: light through the window shifts very slightly; furniture and wall objects stay still. Audio: ambient only, quiet room tone, faint wind outside; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The supervisor keeps his short light stubble (no full beard).
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, the man at the right edge moving into the frame or showing more of his face, writing on the paper, two sheets
```

**Ajustes:** Seedance 2.5 (sugerido), imagen a video, 8 s, 16:9, 720p, audio solo ambiente.
**Continuidad:** corte a SC02-15. Texto sobre el video: «PERMISO RO-100»
**Nota:** estabilidad media-baja. Entrega de la hoja: contacto delicado. El perfil que asoma a la derecha queda quieto; se puede reencuadrar levemente en edición.

#### SC02-15 · Toma 15 · Plano medio · 35mm · Handheld leve · generar 8 s, recortar a 5 s

«El sistema de observación preventiva, SOP, ayuda a detectar peligros y riesgos.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S15_V01.png`; Imagen 2 (referencia): FO1 Gabriela

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with braids (about 31, slim, heavy dark eyebrows, black hair in a low bun with small braids). Camera: Medium shot, 35mm, eye level, very subtle handheld, natural shallow depth of field. Action timeline over 8 seconds: 0-2.5s: The slim woman with braids watches the operation off frame to the left, holding the tablet with both gloved hands. 2.5-5s: She glances down at the dark tablet, taps it once with a finger and looks back to the left with a small nod. 5-8s: calm hold, only subtle environment motion. Environment motion: a light wind barely moves the sleeves, faint dust drifts, the shadows stay put; pipes, racks, platform and derrick stay still. Audio: ambient only, light wind, boots on gravel, distant machinery; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, text or icons appearing on the tablet, her walking away
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC02-16. Texto sobre el video: «SOP»
**Nota:** estabilidad alta. 

#### SC02-16 · Toma 16 · Plano medio · 35mm · Dolly in hacia el perímetro · generar 8 s, recortar a 5 s

«En cada tarea operativa se aplica un concepto: el dueño de área.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S16_V01.png`; Imagen 2 (referencia): G5 José; Imagen 3 (referencia): G2 Tomás

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the supervisor (about 40, sturdy, short straight black hair, heavy dark eyebrows, light stubble, stern mouth); the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz). Camera: Medium shot, 35mm, eye level, a slow dolly-in toward the two men, natural shallow depth of field. Action timeline over 8 seconds: 0-2.5s: The supervisor sweeps his open hand along the line of cones and tape behind them. 2.5-5s: The young man in the blue helmet turns his head to follow the gesture and then looks back at him with a short nod. 5-8s: calm hold, only subtle environment motion. Environment motion: a light wind barely moves the sleeves, faint dust drifts, the shadows stay put; pipes, racks, platform and derrick stay still. Audio: ambient only, light wind, boots on gravel, distant machinery; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The supervisor keeps his short light stubble (no full beard).
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, cones or tape moving or multiplying, anyone stepping over the tape
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC02-17. Texto sobre el video: «DUEÑO DE ÁREA»
**Nota:** estabilidad media-alta. 

#### SC02-17 · Toma 17 · Primer plano · 85mm · Empuje lento · generar 8 s, recortar a 5 s

«El trabajo no comienza hasta que todos conozcan la línea de fuego.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S17_V01.png`; Imagen 2 (referencia): G5 José

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the supervisor (about 40, sturdy, short straight black hair, heavy dark eyebrows, light stubble, stern mouth). Camera: Close-up, 85mm, eye level, a slow push-in, natural shallow depth of field. Action timeline over 8 seconds: 0-2s: The supervisor moves only his eyes and then his head slightly from the left toward the center, checking each teammate off frame. 2-4.5s: He waits a beat, then gives one short firm nod. 4.5-8s: calm hold, only subtle environment motion; steady gaze. Environment motion: a light wind barely moves the sleeves, faint dust drifts, the shadows stay put; pipes, racks, platform and derrick stay still. Audio: ambient only, light wind, boots on gravel, distant machinery; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The supervisor keeps his short light stubble (no full beard).
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, smiling broadly, mouth speaking
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC02-18. Texto sobre el video: «TODOS LA CONOCEN»
**Nota:** estabilidad alta. Sin mover la boca.

#### SC02-18 · Toma 18 · Plano detalle · 100mm macro · Macro casi estático · generar 8 s, recortar a 4 s

«Verificá que cada peligro tenga sus protecciones, en condiciones óptimas.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S18_V01.png`; Imagen 2 (opcional, solo para guantes y piel): G1 Aníbal

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Camera: Macro detail shot, 100mm macro, macro, almost static with a very slight push-in, natural shallow depth of field. Action timeline over 8 seconds: 0-2.5s: The fingers of the upper gloved hand turn the small nut on top of the yellow guard a quarter turn while the lower hand holds the guard firmly. 2.5-4s: Both hands give the guard one gentle press to check that it is secure. 4-8s: calm hold, only subtle environment motion. Environment motion: dust motes drift in the window light; the walls, bench and window stay still. Audio: ambient only, a faint metal click, quiet workshop room tone; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D hands inside the photorealistic environment, exactly as in the first frame. The sleeves stay dark navy with the silver-grey reflective band in exactly the same place; gloves or skin keep their exact color. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing, and no face enters the frame. Objects keep their exact shape, color and number. No readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, the pump shaft rotating, the guard detaching or bending, hands passing through metal
```

**Ajustes:** Seedance 2.5 (sugerido), imagen a video, 8 s, 16:9, 720p, audio solo ambiente.
**Continuidad:** corte a SC02-19. Texto sobre el video: «PROTECCIONES»
**Nota:** estabilidad media. La protección no se suelta ni gira el eje.

#### SC02-19 · Toma 19 · Plano detalle · 100mm macro · Travelling lateral corto en macro · generar 8 s, recortar a 5 s

«Revisá estado y certificación de eslingas, guinches, elevadores y herramientas.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S19_V01.png`; Imagen 2 (opcional, solo para guantes y piel): FO1 Gabriela

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Camera: Macro detail shot, 100mm macro, macro, a short slow lateral slide to the right, natural shallow depth of field. Action timeline over 8 seconds: 0-3s: The two gloved hands rotate the steel shackle slowly to inspect its screw pin. 3-5s: One thumb checks the pin end and the hands tilt the shackle back to its first position. 5-8s: calm hold, only subtle environment motion; the yellow sling lies still. Environment motion: dust motes drift in the window light; the walls, bench and window stay still. Audio: ambient only, soft metal clinks, quiet workshop room tone; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D hands inside the photorealistic environment, exactly as in the first frame. The sleeves stay dark navy with the silver-grey reflective band in exactly the same place; gloves or skin keep their exact color. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing, and no face enters the frame. Objects keep their exact shape, color and number. No readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, the shackle changing shape, the pin coming out, lettering on the sling label
```

**Ajustes:** Seedance 2.5 (sugerido), imagen a video, 8 s, 16:9, 720p, audio solo ambiente.
**Continuidad:** corte a SC02-20. Texto sobre el video: «CERTIFICACIÓN»
**Nota:** estabilidad media. 

#### SC02-20 · Toma 20 · Plano medio · 35mm · Steadicam siguiendo a los dos · generar 8 s, recortar a 5 s

«Equipos, protecciones y barreras se inspeccionan según plan y check list.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S20_V01.png`; Imagen 2 (referencia): G1 Aníbal; Imagen 3 (referencia): G2 Tomás

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the heavy-set man (about 54, barrel-chested, round belly, clean-shaven, short grey-and-black hair); the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz). Camera: Medium shot, 35mm, eye level, steadicam moving slowly backward as they walk toward it, natural shallow depth of field. Action timeline over 8 seconds: 0-2.5s: The heavy-set man walks two slow steps forward along the pipe rack, reading the clipboard, and the young man follows one step behind. 2.5-5s: The heavy-set man lifts his eyes from the clipboard to the pipes at his side and points his gaze at them while still walking slowly. 5-8s: Both stop; calm hold, only subtle environment motion. Environment motion: a light wind barely moves the sleeves, faint dust drifts, the shadows stay put; pipes, racks, platform and derrick stay still. Audio: ambient only, light wind, boots on gravel, distant machinery; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The heavy-set man stays clean-shaven.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, writing on the clipboard, legs sliding or crossing unnaturally
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC03-21. Texto sobre el video: «CHECK LIST»
**Nota:** estabilidad media. Caminata corta para que no se deformen las piernas.

### SC03 · Dónde pararte

#### SC03-21 · Toma 21 · Plano general · 24mm · Cenital con descenso · generar 8 s, recortar a 5 s

«Instalá y respetá barreras y zonas de exclusión en las áreas inseguras.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S21_V01.png`; Imagen 2 (referencia): G2 Tomás; Imagen 3 (referencia): G1 Aníbal

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz); the heavy-set man (about 54, barrel-chested, round belly, clean-shaven, short grey-and-black hair). Camera: Wide shot, 24mm, high angle, a slow descending crane move, natural shallow depth of field. Action timeline over 8 seconds: 0-2.5s: The young man in the blue helmet sets the orange cone down on the gravel and straightens up. 2.5-5s: The heavy-set man in the white helmet unrolls a little more red-and-white tape toward the next cone. 5-8s: calm hold, only subtle environment motion. Environment motion: the windsock moves lightly, faint dust drifts; the crane base, outriggers, pipe racks and trailers stay still. Audio: ambient only, light wind, an idling diesel engine, a faint creak of the slings, boots on gravel; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The heavy-set man stays clean-shaven.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, crane deforming, crane changing shape or color, extra crane, load falling, load passing over a person, pipes multiplying, slings breaking, cones multiplying, tape floating loose
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC03-22. Texto sobre el video: «BARRERAS» «ZONA DE EXCLUSIÓN»
**Nota:** estabilidad media. No hay carga suspendida en esta toma.

#### SC03-22 · Toma 22 · Plano medio · 35mm · Fijo · generar 8 s, recortar a 5 s

«Si no sos imprescindible, quedate fuera de la línea de fuego.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S22_V01.png`; Imagen 2 (referencia): FG1 Silvana; Imagen 3 (referencia): G2 Tomás; Imagen 4 (referencia): G1 Aníbal

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with loose wisps (about 44, slim and strong, dark hair pulled back with loose wisps at the temples); the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz); the heavy-set man (about 54, barrel-chested, round belly, clean-shaven, short grey-and-black hair). Camera: Medium shot, 35mm, eye level, locked-off camera, natural shallow depth of field. Action timeline over 8 seconds: 0-2.5s: Inside the perimeter, the heavy-set man in the distance raises his arm in a slow hand signal toward the crane. 2.5-5s: The pipe bundle rises only a few centimeters and stays level, while the woman and the young man in the foreground watch without moving their feet. 5-8s: calm hold, only subtle environment motion. Environment motion: the windsock moves lightly, faint dust drifts; the crane base, outriggers, pipe racks and trailers stay still. Audio: ambient only, light wind, an idling diesel engine, a faint creak of the slings, boots on gravel; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The heavy-set man stays clean-shaven.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, crane deforming, crane changing shape or color, extra crane, load falling, load passing over a person, pipes multiplying, slings breaking, the two people in the foreground stepping inside the tape
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC03-23. Texto sobre el video: «SOLO IMPRESCINDIBLES»
**Nota:** estabilidad media. Tres personajes: acción mínima.

#### SC03-23 · Toma 23 · Primer plano · 85mm · Rack focus de la carga a la cara · generar 8 s, recortar a 4 s

«Buscá una posición que evite la caída de objetos.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S23_V01.png`; Imagen 2 (referencia): G2 Tomás

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz). Camera: Close-up, 85mm, low-eye level, locked camera with a slow rack focus from the suspended load to the young man’s face, natural shallow depth of field. Action timeline over 8 seconds: 0-1.5s: Focus on the distant pipe bundle, which sways very slightly. 1.5-3.5s: Focus moves to the young man’s face as he looks up toward the load and takes one small step farther to the side, away from it. 3.5-8s: calm hold, only subtle environment motion; his eyes stay on the load. Environment motion: the windsock moves lightly, faint dust drifts; the crane base, outriggers, pipe racks and trailers stay still. Audio: ambient only, light wind, an idling diesel engine, a faint creak of the slings, boots on gravel; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, crane deforming, crane changing shape or color, extra crane, load falling, load passing over a person, pipes multiplying, slings breaking, the load moving toward him
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC03-24. Texto sobre el video: «OBJETOS QUE CAEN»
**Nota:** estabilidad media-alta. La carga nunca queda sobre su cabeza.

#### SC03-24 · Toma 24 · Plano general · 24mm · Travelling lateral · generar 8 s, recortar a 4 s

«También los objetos que se mueven.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S24_V01.png`; Imagen 2 (referencia): G2 Tomás

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz). Camera: Wide shot, 24mm, eye level, a slow lateral travelling to the left, natural shallow depth of field. Action timeline over 8 seconds: 0-2.5s: The yellow forklift drives very slowly forward toward the left with its pallet low and level, keeping the same size and proportions. 2.5-4s: The young man on the right follows it with his eyes without moving from his place. 4-8s: The forklift keeps creeping away; calm hold, only subtle environment motion. Environment motion: a light wind, low sun, the distant pumpjack nodding slowly; trailer, poles, cones and fence stay still. Audio: ambient only, forklift engine at low speed, light wind; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, the vehicle moving fast, turning toward the person, changing size, a collision, anyone riding on the forks, the beacon pole bending
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC03-25. Texto sobre el video: «OBJETOS EN MOVIMIENTO»
**Nota:** estabilidad media-baja. Riesgo de escala del vehículo (pasó en Evacuación): generar dos veces y elegir.

#### SC03-25 · Toma 25 · Plano medio · 35mm · Fijo · generar 8 s, recortar a 4 s

«Y los vehículos: nunca te pares donde puedan alcanzarte.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S25_V01.png`; Imagen 2 (referencia): FG1 Silvana

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with loose wisps (about 44, slim and strong, dark hair pulled back with loose wisps at the temples). Camera: Medium shot, 35mm, eye level, locked-off camera, natural shallow depth of field. Action timeline over 8 seconds: 0-2s: The slim woman with loose wisps keeps her raised hand firm as a stop signal. 2-4s: Behind her the white tanker truck creeps forward less than a meter and comes to a complete stop, well apart from her. 4-8s: calm hold, only subtle environment motion; the truck stays stopped and she lowers her hand slightly. Environment motion: a light wind, low sun; trailer, poles, cones and fence stay still. Audio: ambient only, truck diesel engine idling, a short air-brake hiss, light wind; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, the truck approaching her closely, driving past, changing size, license plate or lettering appearing, driver faces becoming detailed, a collision
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC03-26. Texto sobre el video: «VEHÍCULOS»
**Nota:** estabilidad media-baja. El camión apenas avanza y frena. Generar dos veces.

#### SC03-26 · Toma 26 · Plano detalle · 100mm macro · Macro casi estático · generar 8 s, recortar a 5 s

«Frente a la presión, ubicate donde una liberación repentina no te alcance.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S26_V01.png`; Imagen 2 (opcional, solo para guantes y piel): FG1 Silvana

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Camera: Macro detail shot, 100mm macro, macro, almost static, natural shallow depth of field. Action timeline over 8 seconds: 0-2.5s: The gloved hand, open and flat near the pressure gauge, moves slowly a little farther to the side, away from the fittings, without touching them. 2.5-4.5s: It points toward the safe side with a short firm gesture. 4.5-8s: calm hold, only subtle environment motion; the gauge stays unchanged. Environment motion: a light wind, the distant pumpjack nodding slowly, warm haze; the platform, guardrails and wellhead stay still. Audio: ambient only, wind on the open platform, distant pumpjack, faint metal creaks; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D hands inside the photorealistic environment, exactly as in the first frame. The sleeves stay dark navy with the silver-grey reflective band in exactly the same place; gloves or skin keep their exact color. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing, and no face enters the frame. Objects keep their exact shape, color and number. No readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, steam, leak, sparks, numbers or a needle appearing on the gauge, the hand touching the pipes
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC03-27. Texto sobre el video: «LIBERACIÓN DE PRESIÓN»
**Nota:** estabilidad media-alta. 

#### SC03-27 · Toma 27 · Primer plano · 85mm · Fijo en contrapicado suave · generar 8 s, recortar a 4 s

«Nunca trabajes debajo de una carga suspendida.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S27_V01.png`; Imagen 2 (referencia): G1 Aníbal

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the heavy-set man (about 54, barrel-chested, round belly, clean-shaven, short grey-and-black hair). Camera: Close-up, 85mm, locked low angle, natural shallow depth of field. Action timeline over 8 seconds: 0-2s: The heavy-set man shakes his head slowly from side to side with a firm calm expression. 2-3.5s: He moves his pointing finger down toward the ground under the distant load. 3.5-8s: calm hold, only subtle environment motion; he keeps looking forward. Environment motion: the windsock moves lightly, faint dust drifts; the crane base, outriggers, pipe racks and trailers stay still. Audio: ambient only, light wind, an idling diesel engine, a faint creak of the slings, boots on gravel; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The heavy-set man stays clean-shaven.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, crane deforming, crane changing shape or color, extra crane, load falling, load passing over a person, pipes multiplying, slings breaking, shouting, angry face, mouth speaking
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC03-28. Texto sobre el video: «NUNCA BAJO LA CARGA»
**Nota:** estabilidad alta. 

#### SC03-28 · Toma 28 · Plano general · 24mm · Fijo, plano abierto · generar 8 s, recortar a 4 s

«Ni dentro del radio de giro de una maquinaria.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S28_V02.png`; Imagen 2 (referencia): G5 José; Imagen 3 (referencia): G1 Aníbal; Imagen 4 (referencia): G2 Tomás

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the supervisor (about 40, sturdy, short straight black hair, heavy dark eyebrows, light stubble, stern mouth); the heavy-set man (about 54, barrel-chested, round belly, clean-shaven, short grey-and-black hair); the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz). Camera: Wide shot, 24mm, eye level, locked-off wide camera, natural shallow depth of field. Action timeline over 8 seconds: 0-2.5s: The crane boom swings only a few degrees, carrying the pipe bundle slowly inside the taped area. 2.5-4s: The three men standing outside the tape turn their heads to follow the load without moving their feet. 4-8s: The boom comes to rest; calm hold, only subtle environment motion. Environment motion: the windsock moves lightly, faint dust drifts; the crane base, outriggers, pipe racks and trailers stay still. Audio: ambient only, light wind, an idling diesel engine, a faint creak of the slings, boots on gravel; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The heavy-set man stays clean-shaven. The supervisor keeps his short light stubble (no full beard).
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, crane deforming, crane changing shape or color, extra crane, load falling, load passing over a person, pipes multiplying, slings breaking, large boom rotation, the men crossing the tape
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC03-29. Texto sobre el video: «RADIO DE GIRO»
**Nota:** estabilidad baja. El giro es mínimo para que la grúa no se deforme. Si falla, dejar la grúa quieta y que solo se balancee la carga.

#### SC03-29 · Toma 29 · Plano medio · 35mm · POV desde el asiento, fijo · generar 8 s, recortar a 5 s

«Jamás te expongas en los puntos ciegos de vehículos o equipos móviles.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S29_V01.png`; Imagen 2 (referencia): G2 Tomás

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz). Camera: Medium shot, 35mm, first-person view from the driver seat, locked camera, natural shallow depth of field. Action timeline over 8 seconds: 0-2.5s: In the side mirror outside the passenger window, the small reflection of the young man takes one short step sideways into a clearer view. 2.5-4.5s: In the mirror he raises his open hand toward the cab. 4.5-8s: calm hold, only subtle environment motion; the cab interior stays completely still. Environment motion: a very slight shift of daylight on the dashboard; the cab, steering wheel, thermos and landscape stay still. Audio: ambient only, quiet cab interior, an idling engine, wind outside; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, a driver appearing, the person appearing outside the mirror, the mirror changing size, an emblem appearing on the steering wheel, the truck moving
```

**Ajustes:** Seedance 2.5 (sugerido), imagen a video, 8 s, 16:9, 720p, audio solo ambiente.
**Continuidad:** corte a SC03-30. Texto sobre el video: «PUNTO CIEGO»
**Nota:** estabilidad baja. Todo el movimiento pasa dentro de un espejo muy chico: generar varias veces. En edición se puede acercar al espejo.

#### SC03-30 · Toma 30 · Plano medio · 35mm · Travelling lateral · generar 8 s, recortar a 5 s

«Manipulá cargas y herramientas con sogas, pértigas o extractores.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S30_V01.png`; Imagen 2 (referencia): G2 Tomás; Imagen 3 (referencia): G1 Aníbal

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz); the heavy-set man (about 54, barrel-chested, round belly, clean-shaven, short grey-and-black hair). Camera: Medium shot, 35mm, eye level, a slow lateral travelling to the right, natural shallow depth of field. Action timeline over 8 seconds: 0-2.5s: The young man holding the blue tagline rope with both hands keeps gentle tension and the pipe bundle turns very slowly. 2.5-5s: He takes one small side step away from the load while the heavy-set man at the right moves his raised hand in a calm signal. 5-8s: calm hold, only subtle environment motion; the load hangs steady. Environment motion: the windsock moves lightly, faint dust drifts; the crane base, outriggers, pipe racks and trailers stay still. Audio: ambient only, light wind, an idling diesel engine, a faint creak of the slings, boots on gravel; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The heavy-set man stays clean-shaven.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, crane deforming, crane changing shape or color, extra crane, load falling, load passing over a person, pipes multiplying, slings breaking, the rope disconnecting, floating or crossing through people, anyone entering the taped area
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC03-31. Texto sobre el video: «SOGAS» «PÉRTIGAS» «EXTRACTORES»
**Nota:** estabilidad media-baja. Cuidar que la soga siga unida a las manos y a la carga.

#### SC03-31 · Toma 31 · Plano detalle · 100mm macro · Macro casi estático · generar 8 s, recortar a 5 s

«Tomá cada herramienta por su zona de agarre seguro.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S31_V01.png`; Imagen 2 (opcional, solo para guantes y piel): G2 Tomás

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Camera: Macro detail shot, 100mm macro, macro, almost static, natural shallow depth of field. Action timeline over 8 seconds: 0-2s: The gloved hand closes its fingers firmly around the red grip sleeve of the adjustable wrench. 2-4.5s: It lifts the wrench a few centimeters off the bench, level, holding it only by the grip. 4.5-8s: calm hold, only subtle environment motion; the wrench stays steady in the hand. Environment motion: dust motes drift in the window light; the walls, bench and window stay still. Audio: ambient only, a soft metal scrape, quiet workshop room tone; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D hands inside the photorealistic environment, exactly as in the first frame. The sleeves stay dark navy with the silver-grey reflective band in exactly the same place; gloves or skin keep their exact color. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing, and no face enters the frame. Objects keep their exact shape, color and number. No readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, the wrench changing shape or color, two wrenches, the hand moving to the metal head, fingers passing through the handle
```

**Ajustes:** Seedance 2.5 (sugerido), imagen a video, 8 s, 16:9, 720p, audio solo ambiente.
**Continuidad:** corte a SC04-32. Texto sobre el video: «AGARRE SEGURO»
**Nota:** estabilidad media. La locución dice «verde» y el agarre es rojo: resolver antes del montaje.

### SC04 · Energías y objetos sueltos

#### SC04-32 · Toma 32 · Plano medio · 35mm · Empuje lento · generar 8 s, recortar a 5 s

«Antes de intervenir un equipo, Silvana aplica el aislamiento de energías.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S32_V03.png`; Imagen 2 (referencia): FG1 Silvana; Imagen 3 (referencia): G2 Tomás

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with loose wisps (about 44, slim and strong, dark hair pulled back with loose wisps at the temples); the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz). Camera: Medium shot, 35mm, eye level, a slow push-in, natural shallow depth of field. Action timeline over 8 seconds: 0-3s: The slim woman with loose wisps turns the red valve wheel slowly about a quarter turn, keeping her eyes on the gauge. 3-5s: She stops, holds the wheel and checks the gauge, while the young man behind her watches without moving closer. 5-8s: calm hold, only subtle environment motion. Environment motion: a light wind, the distant pumpjack nodding slowly, warm haze; the platform, guardrails and wellhead stay still. Audio: ambient only, wind on the open platform, distant pumpjack, faint metal creaks; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, steam, leak, sparks, numbers on the gauge, the wellhead deforming
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC04-33. Texto sobre el video: «AISLAMIENTO DE ENERGÍAS»
**Nota:** estabilidad media-alta. 

#### SC04-33 · Toma 33 · Plano detalle · 100mm macro · Macro casi estático · generar 8 s, recortar a 4 s

«Bloqueá y etiquetá como si tu vida dependiera de eso.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S33_V01.png`; Imagen 2 (opcional, solo para guantes y piel): FG1 Silvana

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Camera: Macro detail shot, 100mm macro, macro, almost static, natural shallow depth of field. Action timeline over 8 seconds: 0-1.5s: The two gloved hands bring the open shackle of the red padlock through the valve wheel. 1.5-2.5s: They press the padlock closed with one small firm movement. 2.5-4s: The hands let go and the red-and-white striped tag swings gently once. 4-8s: calm hold, only subtle environment motion. Environment motion: a light wind, the distant pumpjack nodding slowly, warm haze; the platform, guardrails and wellhead stay still. Audio: ambient only, a clear padlock click, wind on the platform; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D hands inside the photorealistic environment, exactly as in the first frame. The sleeves stay dark navy with the silver-grey reflective band in exactly the same place; gloves or skin keep their exact color. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing, and no face enters the frame. Objects keep their exact shape, color and number. No readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, the padlock passing through metal, a second padlock, writing on the tag, the wheel turning
```

**Ajustes:** Seedance 2.5 (sugerido), imagen a video, 8 s, 16:9, 720p, audio solo ambiente.
**Continuidad:** corte a SC04-34. Texto sobre el video: «BLOQUEÁ Y ETIQUETÁ»
**Nota:** estabilidad media-baja. Manos y candado: si falla dos veces, partir en cerrar y soltar.

#### SC04-34 · Toma 34 · Primer plano · 85mm · Fijo · generar 8 s, recortar a 3 s

«Lo que está suelto, se asegura.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S34_V01.png`; Imagen 2 (referencia): G2 Tomás

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz). Camera: Close-up, 85mm, eye level, locked-off camera, natural shallow depth of field. Action timeline over 8 seconds: 0-1.5s: The young man closes the carabiner of the black lanyard with his left gloved hand while the right hand holds the wrench. 1.5-3s: He gives the lanyard one gentle tug to test it. 3-8s: calm hold, only subtle environment motion; he looks at the secured wrench with a small nod. Environment motion: a light wind, the distant pumpjack nodding slowly, warm haze; the platform, guardrails and wellhead stay still. Audio: ambient only, a carabiner click, wind on the platform; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, the wrench falling, the lanyard breaking or multiplying, two wrenches
```

**Ajustes:** Seedance 2.5 (sugerido), imagen a video, 8 s, 16:9, 720p, audio solo ambiente.
**Continuidad:** corte a SC04-35. Texto sobre el video: «ASEGURAR»
**Nota:** estabilidad media. 

#### SC04-35 · Toma 35 · Plano medio · 35mm · Handheld leve · generar 8 s, recortar a 5 s

«Y se informa: avisá sobre cualquier objeto que pueda caer.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S35_V01.png`; Imagen 2 (referencia): G2 Tomás; Imagen 3 (referencia): G1 Aníbal

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz); the heavy-set man (about 54, barrel-chested, round belly, clean-shaven, short grey-and-black hair). Camera: Medium shot, 35mm, slightly high angle, very subtle handheld, natural shallow depth of field. Action timeline over 8 seconds: 0-2.5s: The young man holds the black radio close to his mouth and points down over the guardrail with his other arm, his lips barely moving. 2.5-4.5s: Far below, the small figure in the white helmet looks up and raises one hand in reply. 4.5-8s: The young man lowers the radio a little; calm hold, only subtle environment motion. Environment motion: a light wind, the distant pumpjack nodding slowly, warm haze; the platform, guardrails and wellhead stay still. Audio: ambient only, a short radio static click, wind on the platform; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The heavy-set man stays clean-shaven.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, visible talking, the young man leaning over the rail, the distant figure climbing or growing
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC05-36. Texto sobre el video: «INFORMAR»
**Nota:** estabilidad media. Sin lip-sync.

### SC05 · La autoridad para parar

#### SC05-36 · Toma 36 · Plano general · 24mm · Fijo · generar 8 s, recortar a 4 s

«De repente cambia el viento y la carga se balancea.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S36_V01.png`; Imagen 2 (referencia): G5 José; Imagen 3 (referencia): G1 Aníbal; Imagen 4 (referencia): G2 Tomás

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the supervisor (about 40, sturdy, short straight black hair, heavy dark eyebrows, light stubble, stern mouth); the heavy-set man (about 54, barrel-chested, round belly, clean-shaven, short grey-and-black hair); the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz). Camera: Wide shot, 24mm, eye level, locked-off wide camera, natural shallow depth of field. Action timeline over 8 seconds: 0-2s: A gust fills the orange-and-white windsock, which snaps out horizontal and flutters. 2-4s: The pipe bundle sways slightly on its yellow slings and the three men outside the tape turn their heads toward the windsock. 4-8s: The sway slows down; calm hold, only subtle environment motion. Environment motion: gusting wind, a little dust blowing across the gravel; the crane base, racks and trailers stay still. Audio: ambient only, a rising gust of wind, creaking slings, flapping fabric; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The heavy-set man stays clean-shaven. The supervisor keeps his short light stubble (no full beard).
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, crane deforming, crane changing shape or color, extra crane, load falling, load passing over a person, pipes multiplying, slings breaking, the men walking toward the load, storm clouds, flying debris
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC05-37. Texto sobre el video: —
**Nota:** estabilidad media. 

#### SC05-37 · Toma 37 · Primer plano · 85mm · Dolly in · generar 8 s, recortar a 4 s

«Tomás tiene una duda. Y no se la guarda.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S37_V01.png`; Imagen 2 (referencia): G2 Tomás

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz). Camera: Close-up, 85mm, eye level, a slow dolly-in, natural shallow depth of field. Action timeline over 8 seconds: 0-1.5s: The young man swallows, his eyes fixed on someone just off camera. 1.5-3s: He raises his open gloved hand a little higher and holds it firm, his expression becoming determined. 3-8s: calm hold, only subtle environment motion. Environment motion: the windsock moves lightly, faint dust drifts; the crane base, outriggers, pipe racks and trailers stay still. Audio: ambient only, light wind, an idling diesel engine, a faint creak of the slings, boots on gravel; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, mouth speaking, waving the hand, tears
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC05-38. Texto sobre el video: —
**Nota:** estabilidad alta. 

#### SC05-38 · Toma 38 · Plano medio · 35mm · Empuje lento · generar 8 s, recortar a 6 s

«Es la PL-05: ante la duda, parar, informar y tomar acción.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S38_V01.png`; Imagen 2 (referencia): G2 Tomás; Imagen 3 (referencia): G5 José

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz); the supervisor (about 40, sturdy, short straight black hair, heavy dark eyebrows, light stubble, stern mouth). Camera: Medium shot, 35mm, eye level, a slow push-in, natural shallow depth of field. Action timeline over 8 seconds: 0-2.5s: The young man in the blue helmet points at the windsock, which flutters in the wind. 2.5-4.5s: The supervisor turns his head to look at it, then raises his open hand a little higher toward the crane to hold the maneuver. 4.5-8s: calm hold, only subtle environment motion; the load rests still. Environment motion: the windsock moves lightly, faint dust drifts; the crane base, outriggers, pipe racks and trailers stay still. Audio: ambient only, light wind, an idling diesel engine, a faint creak of the slings, boots on gravel; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The supervisor keeps his short light stubble (no full beard).
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, crane deforming, crane changing shape or color, extra crane, load falling, load passing over a person, pipes multiplying, slings breaking, visible talking, the load moving toward them
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC05-39. Texto sobre el video: «PARAR» «INFORMAR» «ACTUAR»
**Nota:** estabilidad media-alta. 

#### SC05-39 · Toma 39 · Plano medio · 35mm · Travelling lateral · generar 8 s, recortar a 5 s

«Si las condiciones cambian, se para y se vuelve a evaluar.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S39_V01.png`; Imagen 2 (referencia): G5 José; Imagen 3 (referencia): G2 Tomás; Imagen 4 (referencia): G1 Aníbal

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the supervisor (about 40, sturdy, short straight black hair, heavy dark eyebrows, light stubble, stern mouth); the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz); the heavy-set man (about 54, barrel-chested, round belly, clean-shaven, short grey-and-black hair). Camera: Medium shot, 35mm, eye level, a slow lateral travelling to the right, natural shallow depth of field. Action timeline over 8 seconds: 0-2.5s: The three lean their heads over the clipboard held by the supervisor, who points at the blank sheet. 2.5-5s: The young man nods and the heavy-set man looks from the sheet toward the load and back. 5-8s: calm hold, only subtle environment motion. Environment motion: the windsock moves lightly, faint dust drifts; the crane base, outriggers, pipe racks and trailers stay still. Audio: ambient only, light wind, an idling diesel engine, a faint creak of the slings, boots on gravel; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The heavy-set man stays clean-shaven. The supervisor keeps his short light stubble (no full beard).
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, crane deforming, crane changing shape or color, extra crane, load falling, load passing over a person, pipes multiplying, slings breaking, writing on the clipboard, mouths speaking
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC05-40. Texto sobre el video: «VOLVER A EVALUAR»
**Nota:** estabilidad media. Tres personajes: gestos chicos.

#### SC05-40 · Toma 40 · Primer plano · 85mm · Fijo · generar 8 s, recortar a 5 s

«Todos están autorizados a detener una tarea insegura. Vos también.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S40_V01.png`; Imagen 2 (referencia): G5 José; Imagen 3 (referencia): G2 Tomás

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the supervisor (about 40, sturdy, short straight black hair, heavy dark eyebrows, light stubble, stern mouth); the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz). Camera: Close-up, 85mm, eye level, locked-off camera, natural shallow depth of field. Action timeline over 8 seconds: 0-2s: The supervisor nods slowly with a warm half-smile, his hand resting on the young man’s shoulder. 2-4s: He gives the shoulder one gentle pat and the young man smiles back and nods. 4-8s: calm hold, only subtle environment motion; the hand stays on the shoulder. Environment motion: the windsock moves lightly, faint dust drifts; the crane base, outriggers, pipe racks and trailers stay still. Audio: ambient only, light wind, distant machinery; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The supervisor keeps his short light stubble (no full beard).
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, the hand passing through the shoulder, an extra hand, mouths speaking
```

**Ajustes:** Seedance 2.5 (sugerido), imagen a video, 8 s, 16:9, 720p, audio solo ambiente.
**Continuidad:** corte a SC06-41. Texto sobre el video: «VOS TAMBIÉN»
**Nota:** estabilidad media. Contacto en el hombro: movimiento mínimo.

### SC06 · Autocuidado

#### SC06-41 · Toma 41 · Primer plano · 85mm · Dolly in suave · generar 8 s, recortar a 5 s

«Autocuidado es todo lo que razonablemente podés hacer para no accidentarte.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S41_V01.png`; Imagen 2 (referencia): G1 Aníbal

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the heavy-set man (about 54, barrel-chested, round belly, clean-shaven, short grey-and-black hair). Camera: Close-up, 85mm, eye level, a gentle slow dolly-in, natural shallow depth of field. Action timeline over 8 seconds: 0-2.5s: The heavy-set man adjusts the brim of his white helmet with his gloved hand. 2.5-4.5s: He lowers the hand slowly and looks just past the camera with a calm thoughtful smile. 4.5-8s: calm hold, only subtle environment motion. Environment motion: a light wind moves the dry grass; the trailer, extinguisher cart and fence stay still. Audio: ambient only, light wind, distant machinery; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The heavy-set man stays clean-shaven.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, the helmet coming off
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC06-42. Texto sobre el video: «AUTOCUIDADO»
**Nota:** estabilidad alta. 

#### SC06-42 · Toma 42 · Plano general · 24mm · Steadicam siguiendo a Tomás · generar 8 s, recortar a 4 s

«Estate siempre alerta: mirá el área por donde te movés.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S42_V01.png`; Imagen 2 (referencia): G2 Tomás

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz). Camera: Wide shot, 24mm, eye level, steadicam following slowly forward, natural shallow depth of field. Action timeline over 8 seconds: 0-1.5s: The young man, standing at the start of the gravel lane, turns his head to one side and then to the other, checking. 1.5-2.5s: He glances up toward the platform. 2.5-4s: He takes one slow careful step forward. 4-8s: calm hold, only subtle environment motion. Environment motion: a light wind barely moves the sleeves, faint dust drifts, the shadows stay put; pipes, racks, platform and derrick stay still. Audio: ambient only, light wind, boots on gravel, distant machinery; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, legs sliding, running
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC06-43. Texto sobre el video: «SIEMPRE ALERTA»
**Nota:** estabilidad alta. 

#### SC06-43 · Toma 43 · Plano detalle · 100mm macro · Macro casi estático · generar 8 s, recortar a 3 s

«Mantené el orden y la limpieza.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S43_V01.png`; Imagen 2 (opcional, solo para guantes y piel): G1 Aníbal

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Camera: Macro detail shot, 100mm macro, macro, almost static, natural shallow depth of field. Action timeline over 8 seconds: 0-2s: The two gloved hands lay one more loop of the black hose neatly onto the coil. 2-3s: They straighten the coil and rest on it. 3-8s: calm hold, only subtle environment motion; the tools lined up beside it do not move. Environment motion: dust motes drift in the window light; the walls, bench and window stay still. Audio: ambient only, rubber hose rubbing, quiet workshop room tone; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D hands inside the photorealistic environment, exactly as in the first frame. The sleeves stay dark navy with the silver-grey reflective band in exactly the same place; gloves or skin keep their exact color. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing, and no face enters the frame. Objects keep their exact shape, color and number. No readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, tools moving or multiplying, the hose stretching or behaving like a snake
```

**Ajustes:** Seedance 2.5 (sugerido), imagen a video, 8 s, 16:9, 720p, audio solo ambiente.
**Continuidad:** corte a SC06-44. Texto sobre el video: «ORDEN Y LIMPIEZA»
**Nota:** estabilidad media. 

#### SC06-44 · Toma 44 · Plano medio · 35mm · Fijo, de perfil · generar 8 s, recortar a 4 s

«Adoptá una postura segura para tu cuerpo.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S44_V01.png`; Imagen 2 (referencia): G2 Tomás

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz). Camera: Medium shot, 35mm, eye level, locked exact side profile, natural shallow depth of field. Action timeline over 8 seconds: 0-3s: The young man rises slowly from the squat, back straight and the box held close to his body, pushing with his legs. 3-4s: He stands upright holding the box. 4-8s: calm hold, only subtle environment motion. Environment motion: a light wind, warm low sun; the trailer, bench, hose and extinguisher stay still. Audio: ambient only, light wind, a soft grunt of effort without words, gravel under boots; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, bending or rounding the back, the box changing size or floating
```

**Ajustes:** Seedance 2.5 (sugerido), imagen a video, 8 s, 16:9, 720p, audio solo ambiente.
**Continuidad:** corte a SC06-45. Texto sobre el video: «POSTURA SEGURA»
**Nota:** estabilidad media-alta. La espalda recta durante todo el levantamiento.

#### SC06-45 · Toma 45 · Plano detalle · 100mm macro · Macro casi estático · generar 8 s, recortar a 4 s

«Identificá los peligros y usá el EPP adecuado.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S45_V01.png`; Imagen 2 (opcional, solo para guantes y piel): G2 Tomás

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Camera: Macro detail shot, 100mm macro, macro, a very slight push-in, natural shallow depth of field. Action timeline over 8 seconds: 0-2.5s: The two bare hands smooth and align the pair of yellow gloves side by side on the wooden bench. 2.5-4s: One hand slides to the clear safety glasses beside the blue helmet and sets them straight. 4-8s: calm hold, only subtle environment motion. Environment motion: soft window light; the lockers, bench and helmet stay still. Audio: ambient only, quiet locker-room tone, a soft rustle of gloves; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D hands inside the photorealistic environment, exactly as in the first frame. The sleeves stay dark navy with the silver-grey reflective band in exactly the same place; gloves or skin keep their exact color. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing, and no face enters the frame. Objects keep their exact shape, color and number. No readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, gloves moving by themselves, the helmet moving, hands putting on the gloves
```

**Ajustes:** Seedance 2.5 (sugerido), imagen a video, 8 s, 16:9, 720p, audio solo ambiente.
**Continuidad:** corte a SC06-46. Texto sobre el video: «EPP»
**Nota:** estabilidad media. 

#### SC06-46 · Toma 46 · Plano medio · 35mm · Fijo · generar 8 s, recortar a 5 s

«Si la tarea no sale como estaba planeada, detenete, pensá y recién actuá.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S46_V01.png`; Imagen 2 (referencia): G1 Aníbal

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the heavy-set man (about 54, barrel-chested, round belly, clean-shaven, short grey-and-black hair). Camera: Medium shot, 35mm, eye level, locked-off camera, natural shallow depth of field. Action timeline over 8 seconds: 0-2.5s: The heavy-set man, hands on his hips, turns his head slowly from one side of the work area to the other. 2.5-4.5s: He takes a breath, looks down once at the wrench lying on the pipe rack and nods to himself. 4.5-8s: calm hold, only subtle environment motion. Environment motion: a light wind barely moves the sleeves, faint dust drifts, the shadows stay put; pipes, racks, platform and derrick stay still. Audio: ambient only, light wind, boots on gravel, distant machinery; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The heavy-set man stays clean-shaven.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, the wrench moving, him walking away
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC06-47. Texto sobre el video: «DETENETE · PENSÁ · ACTUÁ»
**Nota:** estabilidad alta. 

#### SC06-47 · Toma 47 · Primer plano · 85mm · Rack focus del diagrama a Silvana · generar 8 s, recortar a 4 s

«Y sabé qué hacer en caso de emergencia.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S47_V01.png`; Imagen 2 (referencia): FG1 Silvana

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with loose wisps (about 44, slim and strong, dark hair pulled back with loose wisps at the temples). Camera: Close-up, 85mm, eye level, locked camera with a slow rack focus from the wall panel to the woman’s face, natural shallow depth of field. Action timeline over 8 seconds: 0-2s: Focus on the panel as her index finger traces along one white arrow of the simple diagram. 2-4s: Focus moves to her face as she looks toward the camera side with calm confidence, the finger still on the panel. 4-8s: calm hold, only subtle environment motion; the helmet stays under her arm. Environment motion: a steady fluorescent light; the corridor, panels and doors stay still. Audio: ambient only, quiet corridor tone, a faint hum; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, the diagram turning into text, other panels lighting up, the helmet falling, mouth speaking
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC07-48. Texto sobre el video: «EMERGENCIAS»
**Nota:** estabilidad media. El diagrama debe quedar igual.

### SC07 · Errores frecuentes y cierre

#### SC07-48 · Toma 48 · Plano general · 24mm · Pantalla dividida, fija · generar 8 s, recortar a 6 s

«Error: pararte bajo la carga. Correcto: quedarte afuera y guiarla con soga.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S48_V02.png`; Imagen 2 (referencia): G2 Tomás

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz). Camera: Wide shot, 24mm, vertical split-screen, locked-off camera, the white dividing line stays fixed, natural shallow depth of field. Action timeline over 8 seconds: 0-2.5s: Left half: the young man stands under the hanging pipe bundle looking down at his gloves and adjusting them, unaware, while the bundle sways very slightly. Right half: the same young man, outside the taped area, keeps gentle tension on the blue rope. 2.5-5s: Left half: nothing else changes. Right half: he draws the rope a little toward himself and the distant bundle turns slowly. 5-8s: calm hold, only subtle environment motion in both halves. Environment motion: subtle wind in both halves, in sync; crane, racks and cones stay still. Audio: ambient only, light wind, an idling diesel engine, a faint creak of the slings, boots on gravel; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, crane deforming, crane changing shape or color, extra crane, load falling, load passing over a person, pipes multiplying, slings breaking, the dividing line moving, the halves merging, an accident, icons, crosses or check marks
```

**Ajustes:** Seedance 2.5 (sugerido), imagen a video, 8 s, 16:9, 720p, audio solo ambiente.
**Continuidad:** corte a SC07-49. Texto sobre el video: «INCORRECTO» «CORRECTO»
**Nota:** estabilidad baja. Pantalla dividida con una persona bajo la carga detenida: generar varias veces; la cruz y el tilde van en edición.

#### SC07-49 · Toma 49 · Primer plano · 85mm · Pantalla dividida, fija · generar 8 s, recortar a 5 s

«Error: callar la duda. Correcto: parar, informar y actuar.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S49_V01.png`; Imagen 2 (referencia): G2 Tomás

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz). Camera: Close-up, 85mm, vertical split-screen, locked-off camera, the white dividing line stays fixed, natural shallow depth of field. Action timeline over 8 seconds: 0-2s: Left half: the young man keeps his eyes down and his mouth closed, shifting his weight, hesitating. Right half: the same young man holds his open gloved hand raised beside his face. 2-4s: Left half: he presses his lips and looks further down. Right half: he lifts the hand slightly higher and looks straight ahead with determination. 4-8s: calm hold, only subtle environment motion in both halves. Environment motion: subtle wind in both halves, in sync; the crane stays still. Audio: ambient only, light wind, an idling diesel engine, a faint creak of the slings, boots on gravel; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, the dividing line moving, the halves merging, one half copying the other, icons, crosses or check marks
```

**Ajustes:** Seedance 2.5 (sugerido), imagen a video, 8 s, 16:9, 720p, audio solo ambiente.
**Continuidad:** corte a SC07-50. Texto sobre el video: «INCORRECTO» «CORRECTO»
**Nota:** estabilidad media-baja. Las dos mitades hacen cosas distintas: revisar que no se copien.

#### SC07-50 · Toma 50 · Primer plano · 85mm · Dolly out lento · generar 8 s, recortar a 5 s

«Compartí estas reglas: todo el equipo las tiene que conocer y cumplir.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S50_V01.png`; Imagen 2 (referencia): FG1 Silvana; Imagen 3 (referencia): G1 Aníbal; Imagen 4 (referencia): G5 José

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with loose wisps (about 44, slim and strong, dark hair pulled back with loose wisps at the temples); the heavy-set man (about 54, barrel-chested, round belly, clean-shaven, short grey-and-black hair); the supervisor (about 40, sturdy, short straight black hair, heavy dark eyebrows, light stubble, stern mouth). Camera: Close-up, 85mm, eye level, a slow dolly-out, natural shallow depth of field. Action timeline over 8 seconds: 0-2.5s: The slim woman with loose wisps makes a calm open gesture with both gloved hands, explaining with her expression only. 2.5-5s: The two men listening behind her nod once, one after the other. 5-8s: calm hold, only subtle environment motion. Environment motion: a light wind, warm low sun; the trailer, bench and extinguisher cart stay still. Audio: ambient only, light wind, distant machinery; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The heavy-set man stays clean-shaven. The supervisor keeps his short light stubble (no full beard).
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, visible talking with detailed lip movements, the men coming closer
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC07-51. Texto sobre el video: «COMUNICÁ LA REGLA»
**Nota:** estabilidad media. Sin lip-sync.

#### SC07-51 · Toma 51 · Plano general · 24mm · Dolly out lento en plano abierto · generar 8 s, recortar a 6 s

«Cumplir las reglas inquebrantables es volver a casa sano y salvo.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S51_V01.png`; Imagen 2 (referencia): G1 Aníbal; Imagen 3 (referencia): FG1 Silvana; Imagen 4 (referencia): G5 José; Imagen 5 (referencia): G2 Tomás

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the heavy-set man (about 54, barrel-chested, round belly, clean-shaven, short grey-and-black hair); the slim woman with loose wisps (about 44, slim and strong, dark hair pulled back with loose wisps at the temples); the supervisor (about 40, sturdy, short straight black hair, heavy dark eyebrows, light stubble, stern mouth); the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz). Camera: Wide shot, 24mm, high wide view, a slow dolly-out, natural shallow depth of field. Action timeline over 8 seconds: 0-5s: The four small figures walk slowly and steadily along the gravel track toward the camp trailers, keeping their spacing and size consistent with the perspective. 5-8s: They keep walking at the same pace while the view settles; calm hold. Environment motion: the pumpjack nods slowly, thin clouds drift, the evening light stays warm; the derrick, trailers, wellhead and fences stay still. Audio: ambient only, open-steppe wind, distant pumpjack; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The heavy-set man stays clean-shaven. The supervisor keeps his short light stubble (no full beard).
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, figures multiplying or merging, sliding feet, the pumpjack deforming, a vehicle appearing, aerial drone rise
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** corte a SC07-52. Texto sobre el video: «SANO Y SALVO A CASA»
**Nota:** estabilidad media-baja. Cuatro figuras chicas caminando: revisar que sigan siendo cuatro.

#### SC07-52 · Toma 52 · Primer plano · 85mm · Fijo, cierre · generar 8 s, recortar a 4 s

«Antes de moverte, mirá: ¿estás en la línea de fuego?»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_FIRST_FRAME_S52_V01.png`; Imagen 2 (referencia): G2 Tomás

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, thin moustache fuzz). Camera: Close-up, 85mm, slightly low angle, locked-off camera, natural shallow depth of field. Action timeline over 8 seconds: 0-2s: The young man looks up, checking above him. 2-4s: A small confident smile appears and he takes one calm step to the side, out of the way. 4-8s: calm hold, only subtle environment motion; he keeps looking up and the open sky stays clear for the closing text. Environment motion: a light wind, warm low sun; the trailer, bench and water dispenser stay still. Audio: ambient only, light wind, one step on gravel; no voice, no music, no dialogue, no lip-sync. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, walking out of frame
```

**Ajustes:** Kling 4.0 (sugerido), imagen a video, 8 s, 16:9, 720p.
**Continuidad:** cierre del video; título y logo en posproducción. Texto sobre el video: «¿ESTÁS EN LA LÍNEA DE FUEGO?»
**Nota:** estabilidad alta. Dejar el cielo limpio para el cierre y el logo.

## 5. Resumen de duración

| Toma | Modelo sugerido | Generar | Recortar a | Estabilidad |
|---|---|---|---|---|
| 8 | Kling 4.0 | 8 s | 6 s | Media-alta |
| 9 | Seedance 2.5 | 8 s | 6 s | Media |
| 10 | Kling 4.0 | 8 s | 5 s | Alta |
| 11 | Seedance 2.5 | 8 s | 5 s | Media |
| 12 | Kling 4.0 | 8 s | 5 s | Media |
| 13 | Seedance 2.5 | 8 s | 4 s | Media |
| 14 | Seedance 2.5 | 8 s | 3 s | Media-baja |
| 15 | Kling 4.0 | 8 s | 5 s | Alta |
| 16 | Kling 4.0 | 8 s | 5 s | Media-alta |
| 17 | Kling 4.0 | 8 s | 5 s | Alta |
| 18 | Seedance 2.5 | 8 s | 4 s | Media |
| 19 | Seedance 2.5 | 8 s | 5 s | Media |
| 20 | Kling 4.0 | 8 s | 5 s | Media |
| 21 | Kling 4.0 | 8 s | 5 s | Media |
| 22 | Kling 4.0 | 8 s | 5 s | Media |
| 23 | Kling 4.0 | 8 s | 4 s | Media-alta |
| 24 | Kling 4.0 | 8 s | 4 s | Media-baja |
| 25 | Kling 4.0 | 8 s | 4 s | Media-baja |
| 26 | Kling 4.0 | 8 s | 5 s | Media-alta |
| 27 | Kling 4.0 | 8 s | 4 s | Alta |
| 28 | Kling 4.0 | 8 s | 4 s | Baja |
| 29 | Seedance 2.5 | 8 s | 5 s | Baja |
| 30 | Kling 4.0 | 8 s | 5 s | Media-baja |
| 31 | Seedance 2.5 | 8 s | 5 s | Media |
| 32 | Kling 4.0 | 8 s | 5 s | Media-alta |
| 33 | Seedance 2.5 | 8 s | 4 s | Media-baja |
| 34 | Seedance 2.5 | 8 s | 3 s | Media |
| 35 | Kling 4.0 | 8 s | 5 s | Media |
| 36 | Kling 4.0 | 8 s | 4 s | Media |
| 37 | Kling 4.0 | 8 s | 4 s | Alta |
| 38 | Kling 4.0 | 8 s | 6 s | Media-alta |
| 39 | Kling 4.0 | 8 s | 5 s | Media |
| 40 | Seedance 2.5 | 8 s | 5 s | Media |
| 41 | Kling 4.0 | 8 s | 5 s | Alta |
| 42 | Kling 4.0 | 8 s | 4 s | Alta |
| 43 | Seedance 2.5 | 8 s | 3 s | Media |
| 44 | Seedance 2.5 | 8 s | 4 s | Media-alta |
| 45 | Seedance 2.5 | 8 s | 4 s | Media |
| 46 | Kling 4.0 | 8 s | 5 s | Alta |
| 47 | Kling 4.0 | 8 s | 4 s | Media |
| 48 | Seedance 2.5 | 8 s | 6 s | Baja |
| 49 | Seedance 2.5 | 8 s | 5 s | Media-baja |
| 50 | Kling 4.0 | 8 s | 5 s | Media |
| 51 | Kling 4.0 | 8 s | 6 s | Media-baja |
| 52 | Kling 4.0 | 8 s | 4 s | Alta |

## 6. Checklist por clip

- [ ] Las caras, el uniforme y la cinta no cambian; cascos y guantes del mismo color
- [ ] Cinco dedos por mano
- [ ] La grúa, los vehículos y la plataforma no se deforman ni cambian de tamaño
- [ ] Nadie entra en una zona marcada ni queda bajo la carga (salvo la mitad «incorrecta» de la 48, detenida)
- [ ] No aparece texto
- [ ] Sin voz ni música; nadie habla
- [ ] El tramo útil (primeros segundos) muestra la acción completa

## 7. Preguntas abiertas

1. **Toma 31:** la locución y el texto dicen «verde» y el agarre de la llave es rojo. Hay que decidirlo antes de generar la voz. `[A CONFIRMAR]`
2. **Toma 48:** persona bajo la carga en la mitad incorrecta. `[A CONFIRMAR · HSE]`
3. **Toma 14:** en el borde derecho asoma el perfil del supervisor. Si molesta, se corrige el frame o se reencuadra en edición.

## Prueba de 5 clips (25/11)

Guardados en `03_AI/01_VIDEOS/` (carpetas `KLING40_720p_8s` y `SEEDANCE25_720p_8s`). Costo: 11.600 créditos. Revisados sobre cuadros; el audio no se escuchó.

| Toma | Modelo | Resultado | Recorte sugerido |
|---|---|---|---|
| 8 | Kling 4.0 | Sirve. El trazo nuevo sobre la silueta queda como una raya suelta, sin letras. | 6 s |
| 22 | Kling 4.0 | **Repetir.** La carga sube alto y queda sobre el señalero (se pidió subirla unos centímetros). Pedir la carga quieta. | sin recorte |
| 24 | Kling 4.0 | Sirve. Desde los 4 s gira y se aleja, sin acercarse a la persona. | 0 a 4 s |
| 33 | Seedance 2.5 | Sirve. No se ve bien el gesto de cerrar: las manos sostienen y sueltan. | 1,5 a 5,5 s |
| 48 | Seedance 2.5 | Sirve. Falta aprobación de HSE (persona bajo la carga). | 6 s |

Los mp4 de Seedance guardados son la vista previa liviana (unos 0,5 Mb/s); el original `.mov` se baja desde Magnific.

## Clips finales de las tomas 8 a 52 (25/11)

Desde esta tanda no se usa más Kling ni Seedance: los videos se generan con **MiniMax H3 Max Turbo** (768p, 6 s, 240 créditos). Los prompts cortos que se usaron están en `roger-that-clear-linea-de-fuego-video-prompts-minimax.md`. En la prueba, MiniMax Hailuo 2.3 Fast (150 créditos) falló en las dos tomas probadas.

Los 4 clips de Kling y Seedance de la primera prueba que servían (8, 24, 33 y 48) se mantienen. Los descartados de MiniMax están en `MINIMAXH3TURBO_768p_6s/DESCARTADOS/`. Los clips de MiniMax vienen en 1344x768: en una secuencia 16:9 hay que escalarlos para llenar el cuadro. En varias tomas de exterior aparece un velo de polvo que crece hacia el final. Revisados sobre cuadros sueltos; el audio no se escuchó.

| Toma | Archivo (en `03_AI/01_VIDEOS/`) | Usar | Nota |
|---|---|---|---|
| 8 | `KLING40_720p_8s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S08_KLING40_V01.mp4` | 6 s |  |
| 9 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S09_MINIMAXH3TURBO_V01.mp4` | 6 s | El vapor envuelve la figura alrededor de los segundos 1 y 2. |
| 10 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S10_MINIMAXH3TURBO_V01.mp4` | 5 s | El paso hacia atrás casi no se ve. |
| 11 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S11_MINIMAXH3TURBO_V01.mp4` | 5 s |  |
| 12 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S12_MINIMAXH3TURBO_V01.mp4` | 5 s |  |
| 13 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S13_MINIMAXH3TURBO_V01.mp4` | 4 s |  |
| 14 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S14_MINIMAXH3TURBO_V02.mp4` | 0 a 3 s | Desde los 3 s aparece una mancha rara en la ventana. |
| 15 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S15_MINIMAXH3TURBO_V01.mp4` | 5 s |  |
| 16 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S16_MINIMAXH3TURBO_V01.mp4` | 5 s |  |
| 17 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S17_MINIMAXH3TURBO_V01.mp4` | 5 s |  |
| 18 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S18_MINIMAXH3TURBO_V01.mp4` | 4 s |  |
| 19 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S19_MINIMAXH3TURBO_V01.mp4` | 5 s |  |
| 20 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S20_MINIMAXH3TURBO_V01.mp4` | 5 s |  |
| 21 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S21_MINIMAXH3TURBO_V01.mp4` | 5 s |  |
| 22 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S22_MINIMAXH3TURBO_V01.mp4` | 5 s | Primer cuadro V02 (sin la manga de viento junto a la cara). Reemplaza al clip de Kling. |
| 23 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S23_MINIMAXH3TURBO_V01.mp4` | 4 s | Primer cuadro V02 (sin la manga de viento). |
| 24 | `KLING40_720p_8s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S24_KLING40_V01.mp4` | 0 a 4 s |  |
| 25 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S25_MINIMAXH3TURBO_V01.mp4` | 4 s |  |
| 26 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S26_MINIMAXH3TURBO_V02.mp4` | 5 s | Manómetro en blanco. |
| 27 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S27_MINIMAXH3TURBO_V01.mp4` | 4 s |  |
| 28 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S28_MINIMAXH3TURBO_V01.mp4` | 4 s |  |
| 29 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S29_MINIMAXH3TURBO_V02.mp4` | 5 s | Sin personas fuera del espejo. |
| 30 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S30_MINIMAXH3TURBO_V01.mp4` | 0 a 3,5 s | A los 4 s el señalero se lleva la mano a la cara. |
| 31 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S31_MINIMAXH3TURBO_V01.mp4` | 5 s |  |
| 32 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S32_MINIMAXH3TURBO_V01.mp4` | 5 s |  |
| 33 | `SEEDANCE25_720p_8s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S33_SEEDANCE25_V01.mp4` | 1,5 a 5,5 s |  |
| 34 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S34_MINIMAXH3TURBO_V01.mp4` | 3 s | La eslinga tiene una marquita impresa. |
| 35 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S35_MINIMAXH3TURBO_V01.mp4` | 5 s |  |
| 36 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S36_MINIMAXH3TURBO_V01.mp4` | 4 s |  |
| 37 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S37_MINIMAXH3TURBO_V01.mp4` | 0 a 4 s | Después de los 4 s la pluma de la grúa cambia. |
| 38 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S38_MINIMAXH3TURBO_V01.mp4` | 6 s |  |
| 39 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S39_MINIMAXH3TURBO_V02.mp4` | 5 s | Primer cuadro V02 y carga quieta. |
| 40 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S40_MINIMAXH3TURBO_V01.mp4` | 5 s |  |
| 41 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S41_MINIMAXH3TURBO_V01.mp4` | 5 s | El parche blanco del pecho ya está en el primer cuadro. |
| 42 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S42_MINIMAXH3TURBO_V01.mp4` | 4 s | El paso hacia adelante casi no se ve. |
| 43 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S43_MINIMAXH3TURBO_V01.mp4` | 3 s |  |
| 44 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S44_MINIMAXH3TURBO_V01.mp4` | 4 s |  |
| 45 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S45_MINIMAXH3TURBO_V01.mp4` | 4 s |  |
| 46 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S46_MINIMAXH3TURBO_V01.mp4` | 5 s |  |
| 47 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S47_MINIMAXH3TURBO_V01.mp4` | 4 s |  |
| 48 | `SEEDANCE25_720p_8s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S48_SEEDANCE25_V01.mp4` | 6 s | Falta aprobación de HSE (persona bajo la carga). |
| 49 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S49_MINIMAXH3TURBO_V01.mp4` | 5 s |  |
| 50 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S50_MINIMAXH3TURBO_V01.mp4` | 5 s |  |
| 51 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S51_MINIMAXH3TURBO_V01.mp4` | 6 s |  |
| 52 | `MINIMAXH3TURBO_768p_6s/RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_S52_MINIMAXH3TURBO_V01.mp4` | 4 s |  |
