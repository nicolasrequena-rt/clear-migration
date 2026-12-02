# Tres de la mañana · Prompts de video

**Roger That × Clear Petroleum · Salud Ocupacional · Plan de evacuación ante emergencias y accidente in itinere** · Clips: 63 · Duración del montaje: 4:33 · A generar: 277 s en total · Versión: 1.0  
**Basado en:** shot list `claude/roger-that-clear-plan-de-evacuacion-v2-shot-list.md` y first frames `claude/roger-that-clear-plan-de-evacuacion-v2-first-frames.md` (imágenes en `03_AI/00_IMAGENES/FIRST_FRAMES/`).  
**Modelos de destino:** Kling 4.0, Gemini Omni y Seedance 2.5 (el mismo prompt sirve para los tres; ver adaptaciones en la sección 1).  
**Alcance:** solo prompts de imagen a video. **Todavía no se generó ningún video.** La voz y la música se mezclan después.

---

## 1. Cómo usar

1. **Un clip por vez.** Imagen 1 = el first frame indicado en la sección 2 (columna «Archivo de la Imagen 1»). Las hojas de personaje y la plate van como imágenes extra solo si el modelo las acepta; si no, alcanza con el primer frame.
2. **Generar 4 s o más** aunque la toma dure 3 (se recorta en el montaje): el último segundo es siempre un «calm hold» que empalma con el corte. Las tomas de 5 y 6 s se generan a esa duración.
3. **Audio nativo solo ambiente.** Sin voz, sin música, sin lip-sync: la locución y la música se agregan después. Si el modelo mete voz o música, regenerar con otra semilla.
4. **Si un clip falla, regenerar con otra semilla** antes de tocar el prompt. Si falla dos veces, simplificar la acción o partir el clip en dos.
5. **Los clips de estabilidad baja** (12, 27, 33, 34, 41, 57, 58, 59, 60, 61) conviene generarlos 2 o 3 veces.

### Adaptaciones por modelo

| Modelo | Duración | Qué ajustar |
|---|---|---|
| **Seedance 2.5** | 4 a 6 s, 1080p, 16:9, audio nativo solo ambiente | Usá el prompt tal cual. Primer frame = Imagen 1; hoja de personaje y plate como Imágenes 2…n si las acepta. El **Avoid** va como oración final «Avoid: …» si no hay campo aparte. |
| **Kling 4.0** | 5 s (o 10 s): para los clips de 4 s generá 5 s y recortá | Imagen a video con el first frame. Sacá los números de segundo («0-1.5s:») y dejá los tramos en secuencia: «first…, then…, finally…». Pasá el **Avoid** al campo *negative prompt*. Si el modelo no genera audio, ignorá la línea de audio. |
| **Gemini Omni (Google)** | hasta 10 s, 720p | Mismo prompt con el **Avoid** como última oración «Avoid: …». Puede bloquear parecidos con personas reales: si bloquea, regenerá el frame aprobado o cambiá de modelo. Mantené el prompt corto: si se pasa del límite, sacá la línea de estilo y dejá la frase de inicio, la cámara y los tramos. |

**Sobre los nombres:** en el cuerpo de los prompts no figura ningún nombre propio. Se usan etiquetas de la sección 2. Los nombres aparecen solo en la línea «Entradas», para que sepas qué hoja adjuntar.

## 2. Frames elegidos y equivalencia de etiquetas

### Versión elegida de cada first frame

Elegí **V01** salvo donde se indica. Los prompts de video son los mismos para V01 y V02; solo cambia el archivo de la Imagen 1. Si preferís otra versión, cambiá el número de archivo.

| Toma | Archivo de la Imagen 1 | Por qué |
|---|---|---|
| 2 | `..._FIRST_FRAME_S02_V02.png` | V01 salió con el overol colgado sin cinta reflectiva; V02 la lleva. |
| 7 | `..._FIRST_FRAME_S07_V04.png` | V03/V04 son las nuevas con mameluco, sin camperas; V04 camina de perfil hacia la salida y es la más calma. |
| 8 | `..._FIRST_FRAME_S08_V02.png` | V02 deja ver al grupo en fila con Yamila y Silvana al frente. |
| 9 | `..._FIRST_FRAME_S09_V02.png` | V02 con la nota: revisar los guantes de Gabriela (deben quedar en el gancho). |
| 12 | `..._FIRST_FRAME_S12_V01.png` | V02 trae guantes puestos; V01 va con manos limpias. |
| 28 | `..._FIRST_FRAME_S28_V02.png` | V02 muestra la honda bien colocada. |
| 48 | `..._FIRST_FRAME_S48_V04.png` | V04 es el plano medio-largo de costado, con Yamila grande (el pedido del 20/11). |
| Resto | V01 en todas las tomas que no figuran arriba | Cualquiera de las dos versiones sirve; V01 es la primera opción. |

### Equivalencia de etiquetas

| Nombre (solo en «Entradas») | Etiqueta en el prompt | Ancla breve |
|---|---|---|
| Yamila | the young woman with curly hair | about 23, short and sturdy, freckles, curly black hair in a low bun |
| Silvana | the slim woman with loose wisps | about 44, slim and strong, dark hair pulled back with loose wisps at the temples |
| Gabriela | the slim woman with braids | about 31, slim, heavy dark eyebrows, black hair in a low bun with small braids |
| Norma | the broad-shouldered woman | about 47, broad face with high cheekbones, black hair in a low ponytail |
| José | the supervisor | about 40, sturdy, short straight black hair, heavy dark eyebrows, light stubble, stern mouth |
| Sergio | the stocky man | about 47, short and thickset, prominent nose, heavy black eyebrows, thick black hair swept back, five-o'clock shadow |

## 3. Línea Avoid estándar

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech
```

Cada clip repite esta línea con sus específicas al final. En las tomas de campo (34, 35, 37, 39, 40, 41, 62, 63) se suma «helmet falling off or removed, gloves removed, safety glasses missing».

## 4. Prompts por escena

### SC00 · Introducción · Tres de la mañana

#### SC00-01 · Toma 1 · Plano detalle · generar 4 s, recortar a 3 s

«Son las tres de la mañana.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S01_V01.png`; Imagen 2: plate P9 (`Locaciones/P9.png`)  
**Cámara del shot list:** Plano detalle · 100mm macro · Macro casi estático  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Camera: Macro detail, 100mm macro, slightly above, a nearly static locked frame with a barely perceptible slow push-in, very shallow depth of field. Action timeline over 4 seconds: 0-2s: The tiny red indicator light of the smoke detector pulses slowly, growing a little brighter. 2-4s: The light settles back to a soft steady glow in the deep night shadow; calm hold. Environment motion: a few dust motes drift extremely slowly through the dark air; the wall and the detector stay still. Audio: ambient sound only: faint room hum and a distant cold wind against the cabin wall; no alarm yet. Keep the photographic look of the environment exactly as in the first frame, with a gentle Pixar-quality polish on the lighting only. All objects stay blank and unmarked: no readable text, letters or numbers appear anywhere in the clip, and no characters enter the frame.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, smoke thickening, flames, the detector changing shape or gaining text or markings, the indicator turning green or blue
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Alta**.  
**Continuidad:** Corte directo a SC00-02 (P9, Plano medio): mismo lugar y misma luz.  
**Nota:** Generar 4 s y usar 3 s. Es el primer clip del video: la luz roja tiene que ser lo único que se mueve.

#### SC00-02 · Toma 2 · Plano medio · generar 4 s, recortar a 4 s

«Yamila tiene veintitrés años y duerme en el campamento.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S02_V02.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: plate P9 (`Locaciones/P9.png`)  
**Cámara del shot list:** Plano medio · 35mm · Dolly in lento  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun). Camera: Medium shot, 35mm, eye level, a slow dolly-in toward the sleeping woman, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The dolly-in begins and her chest rises and falls slowly under the grey blanket. 1.5-3s: Her relaxed face shifts slightly on the pillow, one curl slipping across her cheek. 3-4s: The dolly-in eases to a stop while she lies peaceful and still; calm hold. Environment motion: the window blind stirs very slightly; the coverall and the hard hat on the wall hooks and the boots below stay still. Audio: ambient sound only: soft room hum, a distant wind and gentle slow breathing. Keep the stylized Pixar-quality 3D character with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. Her plain dark-grey t-shirt and the grey blanket stay exactly as they are, and the navy coverall, the cobalt-blue hard hat and the boots in the room stay in the same places and colors. Her face and hairstyle do not change. Hands and feet stay clean and anatomically correct with five fingers or toes each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, waking up, eyes opening, alarm light appearing, the hard hat on the hook changing color, a coverall appearing on her
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Alta**.  
**Continuidad:** Corte directo a SC00-03 (P9, Primer plano): mismo lugar y misma luz.  
**Nota:** El casco azul del gancho es el único retoque de la plate P9: no debe volverse blanco.

#### SC00-03 · Toma 3 · Primer plano · generar 4 s, recortar a 3 s

«De pronto, suena la alarma.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S03_V01.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: plate P9 (`Locaciones/P9.png`)  
**Cámara del shot list:** Primer plano · 85mm · Fijo  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun). Camera: Close-up, 85mm, eye level at the pillow, locked-off fixed camera, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: Her eyes snap open wide while a pulsing red glow from the edge of the door washes over her cheek and the pillow. 1.5-3s: Her gaze locks on the door off-frame and her breathing quickens slightly, mouth closed in a tense line. 3-4s: She holds the alert stillness as the red light keeps pulsing softly; calm hold. Environment motion: the red glow pulses slowly across the pillow; the room stays still. Audio: ambient sound only: a muffled fire-alarm bell starting far off and building slowly outside the door; no voices. Keep the stylized Pixar-quality 3D character with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. Her plain dark-grey t-shirt and the grey blanket stay exactly as they are, and the navy coverall, the cobalt-blue hard hat and the boots in the room stay in the same places and colors. Her face and hairstyle do not change. Hands and feet stay clean and anatomically correct with five fingers or toes each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, screaming, open mouth shouting, distorted expression, tears, her hand entering the frame, sudden lighting flashes, blood
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-alta**.  
**Continuidad:** Corte directo a SC00-04 (P9, Plano detalle): mismo lugar y misma luz.  
**Nota:** Toma sensible: susto contenido, sin gestos exagerados. Generar 4 s y usar 3 s.

#### SC00-04 · Toma 4 · Plano detalle · generar 4 s, recortar a 4 s

«Por debajo de la puerta entra humo gris.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S04_V01.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: plate P9 (`Locaciones/P9.png`)  
**Cámara del shot list:** Plano detalle · 100mm macro · Rack focus de la rendija a los pies de Yamila  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: a young woman's bare foot only, no face (freckle-dusted brown skin). Camera: Macro detail, 100mm macro, low angle at floor level, a slow rack focus from the door gap in the foreground to the bare foot in the background, very shallow depth of field. Action timeline over 4 seconds: 0-1.5s: Sharp on the gap under the door, a thin wisp of grey smoke curls through and drifts slowly across the floor in the pulsing red light. 1.5-3s: The focus begins to shift softly from the door gap toward the bare foot behind it. 3-4s: The bare foot, now sharp, rests still on the wooden floor beside the bed; calm hold. Environment motion: the red light pulses faintly on the floor; the door and the bed stay still. Audio: ambient sound only: a muffled alarm bell outside the door, a faint low hiss of air under the door. Keep the stylized Pixar-quality 3D character with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. Her plain dark-grey t-shirt and the grey blanket stay exactly as they are, and the navy coverall, the cobalt-blue hard hat and the boots in the room stay in the same places and colors. Her face and hairstyle do not change. Hands and feet stay clean and anatomically correct with five fingers or toes each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, a face or body appearing, flames, thick smoke filling the room, a sock or shoe appearing on the foot, a second foot
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media**.  
**Continuidad:** Corte directo a SC00-05 (P9, Primer plano): mismo lugar y misma luz.  
**Nota:** Humo: wisps finos y breves. Si el humo se espesa, regenerar con otra semilla.

#### SC00-05 · Toma 5 · Primer plano · generar 4 s, recortar a 4 s

«Y Yamila, sentada en la cama, no sabe qué hacer.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S05_V01.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: plate P9 (`Locaciones/P9.png`)  
**Cámara del shot list:** Primer plano · 85mm · Handheld leve  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun). Camera: Close-up, 85mm, eye level, slightly from the side, a subtle handheld sway, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: She sits fully upright in bed with the blanket bunched in her fist at her chest, breathing short. 1.5-3s: Her gaze moves from the door to her own hands and back, lips pressed, uncertain. 3-4s: She freezes with her eyes on the door while the red glow flickers on the side of her face; calm hold. Environment motion: the red glow pulses faintly on her face and the wall; the room stays still. Audio: ambient sound only: a muffled alarm bell outside the door and quick short breaths. Keep the stylized Pixar-quality 3D character with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. Her plain dark-grey t-shirt and the grey blanket stay exactly as they are, and the navy coverall, the cobalt-blue hard hat and the boots in the room stay in the same places and colors. Her face and hairstyle do not change. Hands and feet stay clean and anatomically correct with five fingers or toes each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, screaming, open mouth shouting, exaggerated gesture, tears, standing up, getting out of bed, blood
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-alta**.  
**Continuidad:** Corte directo a SC00-06 (P9, Plano medio): mismo lugar y misma luz.  
**Nota:** Toma sensible: la duda se muestra con la mirada, sin dramatismo.

#### SC00-06 · Toma 6 · Plano medio · generar 4 s, recortar a 4 s

«Pero hace unos días alguien le mostró el plan.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S06_V01.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: plate P9 (`Locaciones/P9.png`)  
**Cámara del shot list:** Plano medio · 35mm · Steadicam siguiendo el giro de Yamila  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun). Camera: Medium shot, 35mm, eye level from behind her shoulder, a smooth steadicam arc following her head turn to the right, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: She sits on the edge of the bed with her feet on the floor and turns her head slowly toward the wall beside the door while the steadicam drifts with her. 1.5-3s: Her eyes find the framed floor-plan diagram lit by the small green emergency light and her expression changes from fear to resolve. 3-4s: She takes a slow breath and sets her jaw, ready to stand; calm hold. Environment motion: the small green emergency light glows steadily on the diagram; the bed and the walls stay still. Audio: ambient sound only: a muffled alarm bell outside the door and a slow breath. Keep the stylized Pixar-quality 3D character with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. Her plain dark-grey t-shirt and the grey blanket stay exactly as they are, and the navy coverall, the cobalt-blue hard hat and the boots in the room stay in the same places and colors. Her face and hairstyle do not change. Hands and feet stay clean and anatomically correct with five fingers or toes each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, text or numbers appearing on the diagram, the diagram lines changing, standing up, running
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Alta**.  
**Continuidad:** Corte a SC00-07 (P23, Plano medio): cambio de lugar (P9 → P23); empalmar con la locución.  
**Nota:** El diagrama es solo líneas grises y flechas verdes: si aparece una letra, regenerar.

#### SC00-07 · Toma 7 · Plano medio · generar 4 s, recortar a 4 s

«Siguió las flechas verdes hasta la salida.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S07_V04.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: hoja de Silvana (turnaround, `Personajes/Silvana.png`); Imagen 4: plate P23 (`Locaciones/P23.png`)  
**Cámara del shot list:** Plano medio · 35mm · Steadicam siguiendo a las dos  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun); the slim woman with loose wisps (about 44, slim and strong, dark hair pulled back with loose wisps at the temples). Camera: Medium shot, 35mm, eye level from behind and slightly to the side, a steadicam following the two women at a walking pace, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The two women walk briskly side by side down the corridor along the glowing green floor arrows while the steadicam follows from behind. 1.5-3s: The slim woman with loose wisps falls into pace beside the young woman with curly hair; both keep their eyes forward, calm and focused, nobody runs. 3-4s: Their pace eases to a steady calm walk toward the closed exit door at the far end as the camera slows; calm hold. Environment motion: the red alarm beacon above a door on the left pulses slowly and thin grey smoke drifts along the ceiling; the doors and the green arrows stay still. Audio: ambient sound only: a fire-alarm bell ringing along the corridor and boots on the floor; no voices. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun. The slim woman with loose wisps keeps the loose wisps at her temples.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, running, jackets or coats appearing, helmets or gloves appearing, thick smoke, flames, the exit door opening
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-alta**.  
**Continuidad:** Corte a SC00-08 (P8C, Plano general): cambio de lugar (P23 → P8C); empalmar con la locución.  
**Nota:** Ambas van en mameluco, sin campera, sin casco ni guantes (pedido del 20/11). Humo solo a la altura del techo.

#### SC00-08 · Toma 8 · Plano general · generar 4 s, recortar a 4 s

«Esta vez, el plan funcionó. Pero casi nadie lo logra.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S08_V02.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: hoja de Silvana (turnaround, `Personajes/Silvana.png`); Imagen 4: plate P8C (`Locaciones/P8C.png`)  
**Cámara del shot list:** Plano general · 24mm · Dolly out lento, ángulo alto  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun); the slim woman with loose wisps (about 44, slim and strong, dark hair pulled back with loose wisps at the temples); anonymous workers in navy coveralls in the background, out of focus, faces not legible. Camera: Wide shot, 24mm, high angle slightly from the left, a slow dolly-out, deep focus. Action timeline over 4 seconds: 0-1.5s: The orderly file of small figures in navy coveralls keeps walking out of the module's open door onto the lit gravel while the camera pulls back slowly. 1.5-3s: The two small figures at the front, the young woman with curly hair and the slim woman with loose wisps, lead the file toward the empty clear area at the lower right. 3-4s: The file stretches across the gravel as the pullback finishes; calm hold. Environment motion: a thin wisp of grey smoke rises from the module's roof edge; the floodlight stays steady and the trailers stay still. Audio: ambient sound only: a distant fire-alarm bell, many soft boots on gravel and a cold night wind; no voices. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun. The slim woman with loose wisps keeps the loose wisps at her temples.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, running, new people entering the frame, flames, close faces, helmets appearing on the figures
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media**.  
**Continuidad:** Corte a SC01-09 (P5, Plano medio): cambio de lugar (P8C → P5); empalmar con la locución.  
**Nota:** Multitud pequeña: la identidad de Yamila y Silvana se sostiene solo por rulos y rodete. Si la fila se desordena, regenerar.

### SC01 · Módulo 1 · Un plan para no improvisar

#### SC01-09 · Toma 9 · Plano medio · generar 4 s, recortar a 4 s

«Gabriela, de HSE, se lo había explicado la primera semana.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S09_V02.png`; Imagen 2: hoja de Gabriela (turnaround, `Personajes/Gabriela.png`); Imagen 3: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 4: plate P5 (`Locaciones/P5.png`)  
**Cámara del shot list:** Plano medio · 35mm · Travelling lateral lento  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with braids (about 31, slim, heavy dark eyebrows, black hair in a low bun with small braids); the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun). Camera: Medium shot, 35mm, eye level, a slow lateral travelling shot gliding from left to right, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The camera glides slowly sideways while the slim woman with braids gestures with one open hand toward the whiteboard sketch. 1.5-3s: The young woman with curly hair listens and gives a small nod, her hard hat held at her side. 3-4s: The slim woman with braids lowers her hand and the two exchange a calm look as the travelling slows; calm hold. Environment motion: warm daylight shifts very slightly through the sliding window; the whiteboard and the furniture stay still. Audio: ambient sound only: soft room tone, a quiet fluorescent hum and a distant breeze. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The slim woman with braids keeps her low bun with small braids. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, text or letters on the whiteboard, the sketch changing, helmet worn on the head indoors, gloves put on
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-alta**.  
**Continuidad:** Corte directo a SC01-10 (P5, Primer plano): mismo lugar y misma luz.  
**Nota:** Escena de recuerdo, luz cálida. Revisar que los guantes de Gabriela sigan colgados del gancho.

#### SC01-10 · Toma 10 · Primer plano · generar 5 s, recortar a 5 s

«Un plan de contingencias controla la emergencia y minimiza sus consecuencias.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S10_V01.png`; Imagen 2: hoja de Gabriela (turnaround, `Personajes/Gabriela.png`); Imagen 3: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 4: plate P5 (`Locaciones/P5.png`)  
**Cámara del shot list:** Primer plano · 85mm · Rack focus de Gabriela a Yamila  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with braids (about 31, slim, heavy dark eyebrows, black hair in a low bun with small braids); the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun). Camera: Close-up, 85mm, eye level, a slow rack focus from the foreground woman to the woman behind her, shallow depth of field. Action timeline over 5 seconds: 0-2s: The slim woman with braids, sharp in the foreground, taps the black marker once on the shield sketch on the whiteboard and keeps her warm half-smile. 2-3.5s: She turns her eyes toward the young woman behind her. 3.5-5s: The focus racks slowly from her face to the attentive face of the young woman with curly hair, who gives a small nod; calm hold. Environment motion: soft daylight from the window; the whiteboard stays still. Audio: ambient sound only: soft room tone and a quiet fluorescent hum. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The slim woman with braids keeps her low bun with small braids. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, text appearing on the whiteboard, a glove on the pointing hand, the shield sketch changing
```

**Ajustes:** imagen a video (primer frame), 5 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-alta**.  
**Continuidad:** Corte directo a SC01-11 (P5, Plano detalle): mismo lugar y misma luz.  

#### SC01-11 · Toma 11 · Plano detalle · generar 4 s, recortar a 4 s

«Tiene una estructura estratégica y operativa para responder.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S11_V01.png`; Imagen 2: hoja de Gabriela (turnaround, `Personajes/Gabriela.png`); Imagen 3: plate P5 (`Locaciones/P5.png`)  
**Cámara del shot list:** Plano detalle · 100mm macro · Macro casi estático  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with braids' hands only, no face (slim olive-tan hands, navy coverall cuff with a silver-grey forearm band). Camera: Macro detail, 100mm macro, slightly high angle over the desk, nearly static with a barely perceptible slow push-in, very shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The two slim olive-tan hands finish setting the two plain folders down on the steel desk and square them gently. 1.5-3s: One finger slides the folder with the compass icon a few centimeters to align it with the one with the gear icon. 3-4s: The hands withdraw slowly out of the frame, leaving the two folders still; calm hold. Environment motion: the mug and the clipboard behind stay still and out of focus. Audio: ambient sound only: soft room tone, a folder landing softly on a metal desk. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, hands passing through the folders, text appearing on the folders, extra or merged fingers, a face appearing, hands passing through the object, the object floating
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media**.  
**Continuidad:** Corte directo a SC01-12 (P5, Primer plano): mismo lugar y misma luz.  
**Nota:** Manos: si se funden los dedos, regenerar con otra semilla.

#### SC01-12 · Toma 12 · Primer plano · generar 4 s, recortar a 4 s

«Ante una emergencia, la gente reacciona con pánico y gritos.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S12_V01.png`; Imagen 2: hoja de Gabriela (turnaround, `Personajes/Gabriela.png`); Imagen 3: plate P5 (`Locaciones/P5.png`)  
**Cámara del shot list:** Primer plano · 85mm · Fijo  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with braids' hands only, no face (slim olive-tan hands, navy coverall cuff with a silver-grey forearm band). Camera: Close-up, 85mm, eye level, locked-off fixed camera, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The tablet held steady by the two hands shows grey faceless silhouettes starting to run in disorder in different directions along a corridor. 1.5-3s: The silhouettes crisscross and bump past each other, frantic but silent and faceless. 3-4s: The hands tilt the tablet a few degrees and hold it still while the silhouettes slow down and freeze mid-run; calm hold. Environment motion: the background stays soft and still. Audio: ambient sound only: soft room tone and a faint rustle of many footsteps from the tablet, no voices. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, screen showing any readable text, faces on the silhouettes, blood, the tablet showing a brand mark, hands passing through the object, the object floating
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-baja**.  
**Continuidad:** Corte a SC01-13 (infografía CG, Infografía CG): cambio de lenguaje (infografía CG ↔ escena); empalmar con la locución.  
**Nota:** Pantalla animada dentro del clip: riesgo de letras. Toma sensible: sin gritos, sin caras.

#### SC01-13 · Toma 13 · Infografía CG · generar 5 s, recortar a 5 s

«En un incendio, el 94% no usa las salidas de emergencia.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S13_V01.png`  
**Cámara del shot list:** Infografía CG · Fijo (animación CG)  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Camera: Flat infographic view, locked-off fixed camera, no camera move. Action timeline over 5 seconds: 0-2s: The bright green progress bar fills smoothly from empty toward about 94 percent of its length while the green exit-door icon glows steadily. 2-3.5s: The few grey faceless silhouettes beside the door stand still and the bar settles at about 94 percent with the dark remainder unfilled. 3.5-5s: A very soft pulse of light passes once along the bar; calm hold. Environment motion: a gentle glow breathes around the icon; the background stays still. Audio: ambient sound only: a quiet low tonal room hum. Keep the clean, sober 3D-rendered infographic exactly as in the first frame: dark navy-charcoal matte background, soft rim lighting and flat rounded icons with subtle depth. No characters, no faces and no readable text, letters, numbers or percent signs appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, numerals, percent signs, letters, extra icons, people with faces
```

**Ajustes:** imagen a video (primer frame), 5 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Alta**.  
**Continuidad:** Corte a SC01-14 (P6, Plano medio): cambio de lenguaje (infografía CG ↔ escena); empalmar con la locución.  
**Nota:** El 94 % entra como texto en posproducción: la barra no lleva números.

#### SC01-14 · Toma 14 · Plano medio · generar 4 s, recortar a 4 s

«Y el 87% ni siquiera intenta usarlas.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S14_V01.png`; Imagen 2: hoja de Gabriela (turnaround, `Personajes/Gabriela.png`); Imagen 3: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 4: plate P6 (`Locaciones/P6.png`)  
**Cámara del shot list:** Plano medio · 35mm · Fijo  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with braids (about 31, slim, heavy dark eyebrows, black hair in a low bun with small braids); the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun). Camera: Medium shot, 35mm, eye level, locked-off fixed camera, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The two women stand side by side looking down at the tablet and the young woman with curly hair swallows, her lips pressing together nervously. 1.5-3s: The slim woman with braids gives one slow serious nod. 3-4s: The young woman looks up toward her and both settle; calm hold. Environment motion: the blank dark wall monitors in the corridor stay dark; warm daylight drifts softly at the far doorway. Audio: ambient sound only: quiet fluorescent hum and a soft swallow. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The slim woman with braids keeps her low bun with small braids. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, the screen becoming visible with text, the wall monitors lighting up, helmets worn on the heads, gloves put on
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-alta**.  
**Continuidad:** Corte directo a SC01-15 (P6, Plano medio): mismo lugar y misma luz.  

#### SC01-15 · Toma 15 · Plano medio · generar 4 s, recortar a 4 s

«Por eso existe el plan: para que no tengas que improvisar.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S15_V01.png`; Imagen 2: hoja de Gabriela (turnaround, `Personajes/Gabriela.png`); Imagen 3: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 4: plate P6 (`Locaciones/P6.png`)  
**Cámara del shot list:** Plano medio · 35mm · Steadicam siguiendo a las dos  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with braids (about 31, slim, heavy dark eyebrows, black hair in a low bun with small braids); the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun). Camera: Medium shot, 35mm, slightly low eye level from the front, a steadicam walking backward ahead of the two women at a slow pace, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The two women walk side by side along the corridor toward the open doorway at the far end while the steadicam retreats ahead of them. 1.5-3s: The slim woman with braids reaches out and touches the green pictogram on the emergency door on the right wall with one finger. 3-4s: The young woman with curly hair nods and the two keep walking at a slow even pace; calm hold. Environment motion: warm daylight at the far doorway shifts slightly; the walls and doors stay still. Audio: ambient sound only: soft footsteps on the floor and a quiet fluorescent hum. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The slim woman with braids keeps her low bun with small braids. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, text or letters on the pictogram, the door opening, helmets worn on the heads, gloves put on
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-alta**.  
**Continuidad:** Corte a SC01-16 (P5, Primer plano): cambio de lugar (P6 → P5); empalmar con la locución.  

#### SC01-16 · Toma 16 · Primer plano · generar 5 s, recortar a 5 s

«Cuidar a visitantes y colaboradores, mejorar la seguridad, proteger los bienes.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S16_V01.png`; Imagen 2: hoja de Gabriela (turnaround, `Personajes/Gabriela.png`); Imagen 3: plate P5 (`Locaciones/P5.png`)  
**Cámara del shot list:** Primer plano · 85mm · Handheld leve  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with braids (about 31, slim, heavy dark eyebrows, black hair in a low bun with small braids). Camera: Close-up, 85mm, eye level, a subtle handheld sway, shallow depth of field. Action timeline over 5 seconds: 0-2s: The slim woman with braids holds the black tablet toward the camera at chest height while the four pictograms on its screen glow in turn from left to right. 2-3.5s: She lifts her eyes to the camera with a warm calm look and a slight tilt of her head. 3.5-5s: She settles, holding the tablet steady with all four pictograms lit; calm hold. Environment motion: soft daylight from the window; the hard hat and gloves on the wall hook stay still. Audio: ambient sound only: soft room tone and a quiet fluorescent hum. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The slim woman with braids keeps her low bun with small braids.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, screen or display showing any readable text, a brand mark on the tablet, helmet worn on the head indoors
```

**Ajustes:** imagen a video (primer frame), 5 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-alta**.  
**Continuidad:** Corte directo a SC01-17 (P5, Plano detalle): mismo lugar y misma luz.  

#### SC01-17 · Toma 17 · Plano detalle · generar 4 s, recortar a 4 s

«Cumplir la ley y analizar las amenazas de cada instalación.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S17_V01.png`; Imagen 2: hoja de Gabriela (turnaround, `Personajes/Gabriela.png`); Imagen 3: plate P5 (`Locaciones/P5.png`)  
**Cámara del shot list:** Plano detalle · 100mm macro · Macro casi estático  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with braids' hands only, no face (slim olive-tan hands, navy coverall cuff with a silver-grey forearm band). Camera: Macro detail, 100mm macro, slightly high angle over the desk, nearly static with a barely perceptible slow push-in, very shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The slim olive-tan hand lifts the cover of the plain folder fully open on the steel desk. 1.5-3s: One finger slides slowly along the yellow tab and then the blue tab, with no text on either. 3-4s: The finger rests on the blue tab and stays still while the white hard hat blurred at the right does not move; calm hold. Environment motion: the white hard hat at the right stays still and out of focus. Audio: ambient sound only: soft room tone and a paper edge brushing the desk. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, hands passing through the folder, text appearing on the tabs, extra fingers, a face appearing, hands passing through the object, the object floating
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media**.  
**Continuidad:** Corte directo a SC01-18 (P5, Plano medio): mismo lugar y misma luz.  

#### SC01-18 · Toma 18 · Plano medio · generar 6 s, recortar a 6 s

«Lo respaldan la Ley 19.587, el Decreto 351/79 y la ISO 45001.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S18_V01.png`; Imagen 2: hoja de Gabriela (turnaround, `Personajes/Gabriela.png`); Imagen 3: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 4: plate P5 (`Locaciones/P5.png`)  
**Cámara del shot list:** Plano medio · 50mm · Dolly in lento  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with braids (about 31, slim, heavy dark eyebrows, black hair in a low bun with small braids); the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun). Camera: Medium shot, 50mm, eye level, a slow dolly-in, shallow depth of field. Action timeline over 6 seconds: 0-1.5s: The slim woman with braids, her hands resting lightly on the closed folder, slides it fully into the hands of the young woman with curly hair. 1.5-3s: The young woman takes it with both hands and holds it against her chest, looking down at it respectfully, while the dolly-in advances. 3-4.5s: The slim woman with braids lets go and gives a small encouraging nod. 4.5-6s: The young woman looks up at her and both settle as the dolly-in slows to a stop; calm hold. Environment motion: the whiteboard and the two hard hats on the desk stay still. Audio: ambient sound only: soft room tone and a quiet fluorescent hum. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The slim woman with braids keeps her low bun with small braids. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, text on the folder, hands overlapping or merging, helmets worn on the heads, objects floating
```

**Ajustes:** imagen a video (primer frame), 6 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-alta**.  
**Continuidad:** Corte directo a SC02-19 (P5, Plano medio): mismo lugar y misma luz.  
**Nota:** Contacto físico descrito en pasos (entrega de la carpeta): sin superposición de manos.

### SC02 · Módulo 2 · Tres palabras clave

#### SC02-19 · Toma 19 · Plano medio · generar 4 s, recortar a 4 s

«Tres palabras para entender el plan: contingencia, emergencia y evacuación.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S19_V01.png`; Imagen 2: hoja de Gabriela (turnaround, `Personajes/Gabriela.png`); Imagen 3: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 4: plate P5 (`Locaciones/P5.png`)  
**Cámara del shot list:** Plano medio · 35mm · Fijo  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with braids (about 31, slim, heavy dark eyebrows, black hair in a low bun with small braids); the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun). Camera: Medium shot, 35mm, eye level, locked-off fixed camera, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The slim woman with braids at the whiteboard taps the marker lightly under the three symbols in turn. 1.5-3s: The young woman with curly hair at the right writes with her pen in the plain notebook, glancing up at the board. 3-4s: She looks up and nods while the slim woman with braids lowers her marker; calm hold. Environment motion: soft daylight shifts slightly through the window; the board and the furniture stay still. Audio: ambient sound only: soft room tone and a pen scratching lightly on paper. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The slim woman with braids keeps her low bun with small braids. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, text or numbers appearing on the whiteboard or the notebook, the symbols changing, helmets worn on the heads
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-alta**.  
**Continuidad:** Corte directo a SC02-20 (P5, Primer plano): mismo lugar y misma luz.  

#### SC02-20 · Toma 20 · Primer plano · generar 4 s, recortar a 4 s

«Contingencia: algo posible, no deseado, con potencial de daño.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S20_V01.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: plate P5 (`Locaciones/P5.png`)  
**Cámara del shot list:** Primer plano · 85mm · Rack focus de Yamila al pizarrón  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun). Camera: Close-up, 85mm, eye level, a slow rack focus from her face to the whiteboard behind her, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The young woman with curly hair listens attentively, looking off-frame to the left, and gives a small nod. 1.5-3s: Her eyes narrow slightly in understanding as the rack focus begins to leave her face. 3-4s: The focus settles on the whiteboard behind her with its three circles joined by thin arrows, while her face softens out of focus; calm hold. Environment motion: soft daylight from the window; the whiteboard stays still. Audio: ambient sound only: soft room tone and a quiet fluorescent hum. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, text appearing on the whiteboard, the circles changing, helmet worn on the head, gloves put on
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Alta**.  
**Continuidad:** Corte a SC02-21 (P23B, Plano detalle): cambio de lugar (P5 → P23B); empalmar con la locución.  

#### SC02-21 · Toma 21 · Plano detalle · generar 4 s, recortar a 4 s

«Emergencia: un suceso súbito que ya ocurrió y produce daño.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S21_V01.png`; Imagen 2: plate P23B (`Locaciones/P23B.png`)  
**Cámara del shot list:** Plano detalle · 100mm macro · Macro casi estático  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Camera: Macro detail, 100mm macro, looking up at an angle at the ceiling, nearly static with a barely perceptible slow push-in, very shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The white smoke detector and the unlit beacon stay perfectly still while dust drifts slowly through the light. 1.5-3s: A soft shimmer of light slides slowly along the steel ceiling beam. 3-4s: The image settles, calm and still; calm hold. Environment motion: dust motes drift slowly in the fluorescent light; everything else stays still. Audio: ambient sound only: a quiet fluorescent hum and a very distant breeze. Keep the photographic look of the environment exactly as in the first frame, with a gentle Pixar-quality polish on the lighting only. All objects stay blank and unmarked: no readable text, letters or numbers appear anywhere in the clip, and no characters enter the frame.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, the detector light turning on, the beacon lighting up, smoke, flames, text or markings appearing
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Alta**.  
**Continuidad:** Corte a SC02-22 (P7, Plano general): cambio de lugar (P23B → P7); empalmar con la locución.  
**Nota:** Eco calmo del clip 1: aquí la alarma está apagada. Nada se enciende.

#### SC02-22 · Toma 22 · Plano general · generar 6 s, recortar a 6 s

«Evacuar: llevar personas de una zona de mayor amenaza a otra de menor peligro.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S22_V01.png`; Imagen 2: plate P7 (`Locaciones/P7.png`)  
**Cámara del shot list:** Plano general · 24mm · Cenital con descenso lento (ángulo alto sobre P7)  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: a small group of anonymous figures in navy coveralls and white hard hats, faces not legible. Camera: Wide shot, 24mm, high angle, a slow descending overhead move over the camp, deep focus. Action timeline over 6 seconds: 0-2s: The small group of figures in navy coveralls and white hard hats walks along the central gravel track away from the red-tinted threat zone while the camera begins its slow descent. 2-4s: A thin glowing route line extends ahead of them toward the green-tinted cleared safe area. 4-6s: The group reaches the edge of the green safe zone and slows as the descent finishes; calm hold. Environment motion: a faint breeze moves the dust along the track; the trailers and the structures stay still. Audio: ambient sound only: wind over the camp and soft boots on gravel; no voices. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, running, flames, figures multiplying, faces becoming legible, the red or green tint changing abruptly
```

**Ajustes:** imagen a video (primer frame), 6 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media**.  
**Continuidad:** Corte a SC03-23 (infografía CG, Infografía CG): cambio de lenguaje (infografía CG ↔ escena); empalmar con la locución.  
**Nota:** Grupo anónimo: sin personajes del elenco. Los tintes rojo y verde se mantienen suaves.

### SC03 · Módulo 3 · Qué puede pasar y qué tan grave es

#### SC03-23 · Toma 23 · Infografía CG · generar 5 s, recortar a 5 s

«Hay once contingencias posibles: incendio, explosión, derrames, fugas de gas.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S23_V01.png`  
**Cámara del shot list:** Infografía CG · Fijo (animación CG)  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Camera: Flat infographic view, locked-off fixed camera, no camera move. Action timeline over 5 seconds: 0-2s: The first card, the flame, glows brighter with a soft pulse. 2-3.5s: The explosion-burst, droplet and gas-cloud cards light up one after another from left to right. 3.5-5s: The four lit cards glow steadily while the other seven stay dim; calm hold. Environment motion: a gentle glow breathes around the lit cards; the background stays still. Audio: ambient sound only: a quiet low tonal room hum. Keep the clean, sober 3D-rendered infographic exactly as in the first frame: dark navy-charcoal matte background, soft rim lighting and flat rounded icons with subtle depth. No characters, no faces and no readable text, letters, numbers or percent signs appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, numerals, text, realistic fire, injured people, extra cards lighting up
```

**Ajustes:** imagen a video (primer frame), 5 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Alta**.  
**Continuidad:** Corte a SC03-24 (P18, Plano general): cambio de lenguaje (infografía CG ↔ escena); empalmar con la locución.  

#### SC03-24 · Toma 24 · Plano general · generar 5 s, recortar a 5 s

«Accidentes de tránsito, emergencia médica, descontrol de pozo, clima extremo.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S24_V01.png`; Imagen 2: plate P18 (`Locaciones/P18.png`)  
**Cámara del shot list:** Plano general · 24mm · Empuje lento  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Camera: Wide shot, 24mm, ground level, a slow push-in toward the pumpjack, deep focus. Action timeline over 5 seconds: 0-2s: The pumpjack nods slowly against the pink-orange sky as the slow push-in begins. 2-3.5s: A thin frost shimmer glints on the gravel in the low sun while the camera advances along the track. 3.5-5s: The pumpjack completes a slow nod and the camera eases to a stop; calm hold. Environment motion: thin high clouds drift very slowly and the frosted grass trembles in the wind; the fences stay still. Audio: ambient sound only: cold wind over the steppe and the slow creak of the pumpjack. Keep the photographic look of the environment exactly as in the first frame, with a gentle Pixar-quality polish on the lighting only. All objects stay blank and unmarked: no readable text, letters or numbers appear anywhere in the clip, and no characters enter the frame.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, people, vehicles, flames, smoke, text, lettering on equipment
```

**Ajustes:** imagen a video (primer frame), 5 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Alta**.  
**Continuidad:** Corte a SC03-25 (P6, Primer plano): cambio de lugar (P18 → P6); empalmar con la locución.  
**Nota:** Dejar el cielo y el centro limpios: los 4 íconos CG entran en posproducción.

#### SC03-25 · Toma 25 · Primer plano · generar 4 s, recortar a 4 s

«Y por último: incidentes especiales, conflictos y sabotaje.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S25_V01.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: plate P6 (`Locaciones/P6.png`)  
**Cámara del shot list:** Primer plano · 85mm · Fijo  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun). Camera: Close-up, 85mm, eye level, locked-off fixed camera, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The young woman with curly hair looks down at the tablet below the frame while its cool glow flickers faintly on her face. 1.5-3s: She tilts her head thoughtfully and her eyes move slowly across the screen. 3-4s: She raises her eyes a little and holds a pensive stare; calm hold. Environment motion: the blank dark wall monitors behind her stay dark and out of focus. Audio: ambient sound only: quiet fluorescent hum and a soft breath. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, the screen visible with text, helmet worn on the head, the wall monitors lighting up
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Alta**.  
**Continuidad:** Corte a SC03-26 (P5, Plano medio): cambio de lugar (P6 → P5); empalmar con la locución.  

#### SC03-26 · Toma 26 · Plano medio · generar 5 s, recortar a 5 s

«Cada contingencia se mide por su magnitud: baja, media o alta.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S26_V01.png`; Imagen 2: hoja de Gabriela (turnaround, `Personajes/Gabriela.png`); Imagen 3: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 4: hoja de Silvana (turnaround, `Personajes/Silvana.png`); Imagen 5: plate P5 (`Locaciones/P5.png`)  
**Cámara del shot list:** Plano medio · 35mm · Dolly in lento  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with braids (about 31, slim, heavy dark eyebrows, black hair in a low bun with small braids); the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun); the slim woman with loose wisps (about 44, slim and strong, dark hair pulled back with loose wisps at the temples). Camera: Medium shot, 35mm, slightly low eye level, a slow dolly-in, shallow depth of field. Action timeline over 5 seconds: 0-2s: The slim woman with braids at the whiteboard points with her open hand to the first green step and slides her hand up to the yellow step. 2-3.5s: She continues up to the red step while the young woman with curly hair and the slim woman with loose wisps watch at the right. 3.5-5s: Both watchers nod once and the slim woman with braids lowers her hand as the dolly-in slows; calm hold. Environment motion: soft daylight from the window; the whiteboard stays still. Audio: ambient sound only: soft room tone and a quiet fluorescent hum. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The slim woman with braids keeps her low bun with small braids. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun. The slim woman with loose wisps keeps the loose wisps at her temples.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, text on the whiteboard, the steps changing color, extra people entering, helmets worn on the heads
```

**Ajustes:** imagen a video (primer frame), 5 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media**.  
**Continuidad:** Corte a SC03-27 (P13, Plano detalle): cambio de lugar (P5 → P13); empalmar con la locución.  

#### SC03-27 · Toma 27 · Plano detalle · generar 4 s, recortar a 4 s

«Baja: sin asistencia médica, y la persona sigue trabajando.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S27_V01.png`; Imagen 2: hoja de Gabriela (turnaround, `Personajes/Gabriela.png`); Imagen 3: hoja de Sergio (turnaround, `Personajes/Sergio.png`); Imagen 4: plate P13 (`Locaciones/P13.png`)  
**Cámara del shot list:** Plano detalle · 100mm macro · Macro casi estático  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with braids' hands only, no face (slim olive-tan hands, navy coverall cuff with a silver-grey forearm band); the stocky man's hand only, no face (broad light-olive hand with dark hair on the back of the fingers, navy coverall cuff with a silver-grey forearm band). Camera: Macro detail, 100mm macro, slightly high angle over the exam desk, nearly static with a barely perceptible slow push-in, very shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The slim olive-tan hand smooths the small beige adhesive bandage around the index finger of the broad light-olive hand resting on the desk. 1.5-3s: The broad hand flexes its thumb once, thumb raised, showing the bandage holds. 3-4s: The slim hand withdraws and the broad hand relaxes flat on the desk; calm hold. Environment motion: the room behind stays soft and still. Audio: ambient sound only: soft room tone and a faint rustle of paper on the exam desk. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, blood, wounds, faces, extra or merged fingers, hands passing through each other, hands passing through the object, the object floating
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-baja**.  
**Continuidad:** Corte directo a SC03-28 (P13, Plano medio): mismo lugar y misma luz.  
**Nota:** Dos pares de manos en contacto: riesgo alto de fusión de dedos. Si falla dos veces, partir en dos clips.

#### SC03-28 · Toma 28 · Plano medio · generar 4 s, recortar a 4 s

«Media: necesita asistencia médica y no puede retomar sus tareas.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S28_V02.png`; Imagen 2: hoja de Silvana (turnaround, `Personajes/Silvana.png`); Imagen 3: plate P13 (`Locaciones/P13.png`)  
**Cámara del shot list:** Plano medio · 35mm · Fijo  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with loose wisps (about 44, slim and strong, dark hair pulled back with loose wisps at the temples); two pairs of anonymous hands in light-blue latex gloves entering from the right edge of the frame, no faces. Camera: Medium shot, 35mm, eye level, locked-off fixed camera, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The two pairs of hands in light-blue latex gloves at the right edge of the frame finish adjusting the navy-blue sling around the seated woman's forearm. 1.5-3s: She looks calmly toward the white hard hat resting on the side desk. 3-4s: The gloved hands release and rest at the edge of the frame while she sits still with her arm resting at her belly; calm hold. Environment motion: the window light stays steady; the room stays still. Audio: ambient sound only: soft room tone and a quiet clinic hum. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The slim woman with loose wisps keeps the loose wisps at her temples.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, blood, wound, pain grimace, faces of the other people, helmet worn on the head indoors
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media**.  
**Continuidad:** Corte a SC03-29 (P12C, Plano general): cambio de lugar (P13 → P12C); empalmar con la locución.  
**Nota:** Toma sensible: sin sangre, sin herida, sin gesto de dolor; el casco queda a la vista.

#### SC03-29 · Toma 29 · Plano general · generar 4 s, recortar a 4 s

«Alta: interviene Emergencias Médicas; no puede valerse por sí misma.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S29_V01.png`; Imagen 2: hoja de José (turnaround, `Personajes/Jose.png`); Imagen 3: plate P12C (`Locaciones/P12C.png`)  
**Cámara del shot list:** Plano general · 24mm · Dolly out lento  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the supervisor, only partly visible at the right edge of the frame and out of focus (about 40, sturdy, short straight black hair, heavy dark eyebrows, light stubble); an anonymous paramedic cropped at the left edge, only gloved hands and a sleeve visible; a generic white ambulance with no logos and no lettering. Camera: Wide shot, 24mm, eye level slightly from the side, a slow dolly-out, deep focus. Action timeline over 4 seconds: 0-1.5s: The red and blue lights of the generic white ambulance pulse softly on the gravel as the slow dolly-out begins. 1.5-3s: The anonymous paramedic cropped at the left edge pushes the empty stretcher a few steps away from the ambulance. 3-4s: The supervisor at the right edge, out of focus, shifts the white hard hat in his hand and stands still as the stretcher stops; calm hold. Environment motion: the warning lights pulse softly on the gravel and the booth; the booth and the gate stay still. Audio: ambient sound only: the low idle of an engine, a cold night wind and the soft roll of stretcher wheels; no siren, no voices. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The supervisor keeps his short light stubble (no full beard).
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, a patient on the stretcher, lettering on the ambulance, blood, a siren, anyone running
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media**.  
**Continuidad:** Corte a SC04-30 (infografía CG, Infografía CG): cambio de lenguaje (infografía CG ↔ escena); empalmar con la locución.  
**Nota:** Toma sensible: camilla vacía, paramédicos sin rostro.

### SC04 · Módulo 4 · El antes: prepararse

#### SC04-30 · Toma 30 · Infografía CG · generar 5 s, recortar a 5 s

«Tres etapas: el antes, el durante y el después.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S30_V01.png`  
**Cámara del shot list:** Infografía CG · Fijo (animación CG)  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Camera: Flat infographic view, locked-off fixed camera, no camera move. Action timeline over 5 seconds: 0-2s: The shield panel on the left glows with a gentle pulse. 2-3.5s: The thin connecting line sends a soft ripple of light toward the middle panel, which stays dim. 3.5-5s: The glow settles on the shield while the other two panels remain dim; calm hold. Environment motion: a gentle glow breathes around the lit panel; the background stays still. Audio: ambient sound only: a quiet low tonal room hum. Keep the clean, sober 3D-rendered infographic exactly as in the first frame: dark navy-charcoal matte background, soft rim lighting and flat rounded icons with subtle depth. No characters, no faces and no readable text, letters, numbers or percent signs appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, numerals, text, extra panels lighting up, faces
```

**Ajustes:** imagen a video (primer frame), 5 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Alta**.  
**Continuidad:** Corte a SC04-31 (P6, Plano medio): cambio de lenguaje (infografía CG ↔ escena); empalmar con la locución.  

#### SC04-31 · Toma 31 · Plano medio · generar 4 s, recortar a 4 s

«El antes es el escudo, cuando todo está en calma.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S31_V01.png`; Imagen 2: hoja de Gabriela (turnaround, `Personajes/Gabriela.png`); Imagen 3: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 4: hoja de Silvana (turnaround, `Personajes/Silvana.png`); Imagen 5: hoja de Sergio (turnaround, `Personajes/Sergio.png`); Imagen 6: plate P6 (`Locaciones/P6.png`)  
**Cámara del shot list:** Plano medio · 35mm · Dolly in lento  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with braids (about 31, slim, heavy dark eyebrows, black hair in a low bun with small braids); the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun); the slim woman with loose wisps (about 44, slim and strong, dark hair pulled back with loose wisps at the temples); the stocky man, far in the background and out of focus (short and thickset, prominent nose, heavy black eyebrows). Camera: Medium shot, 35mm, eye level, a slow dolly-in, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The three women stand close together looking at the floor plan projected on the wall screen while the dolly-in begins. 1.5-3s: The slim woman with braids points a finger toward one block of the plan and the others lean slightly in. 3-4s: At the far end the stocky man, out of focus, nods and the three settle; calm hold. Environment motion: the projected plan glows steadily; the hard hats on the bench stay still. Audio: ambient sound only: quiet fluorescent hum and a soft murmur of ventilation. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The slim woman with braids keeps her low bun with small braids. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun. The slim woman with loose wisps keeps the loose wisps at her temples. The stocky man keeps his five-o'clock stubble and his thick black hair swept back.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, text on the plan, helmets worn on the heads, the plan changing, extra people entering
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media**.  
**Continuidad:** Corte directo a SC04-32 (P6, Primer plano): mismo lugar y misma luz.  

#### SC04-32 · Toma 32 · Primer plano · generar 4 s, recortar a 4 s

«Primero: identificar qué puede fallar, como un incendio.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S32_V01.png`; Imagen 2: hoja de Silvana (turnaround, `Personajes/Silvana.png`); Imagen 3: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 4: plate P6 (`Locaciones/P6.png`)  
**Cámara del shot list:** Primer plano · 85mm · Fijo  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with loose wisps (about 44, slim and strong, dark hair pulled back with loose wisps at the temples); the young woman with curly hair, softly out of focus in the background (freckles, curly black hair in a low bun). Camera: Close-up, 85mm, eye level, three-quarter, locked-off fixed camera, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The slim woman with loose wisps touches the pencil tip to the small rectangle on the floor plan on the wall screen. 1.5-3s: She taps it once, marking the electrical panel. 3-4s: She lowers the pencil slowly while the young woman with curly hair watches behind her, out of focus; calm hold. Environment motion: the plan glows steadily on the wall screen; the corridor stays still. Audio: ambient sound only: quiet fluorescent hum and a soft pencil tap. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The slim woman with loose wisps keeps the loose wisps at her temples. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, text or numbers on the plan, the plan changing, helmet worn on the head indoors
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-alta**.  
**Continuidad:** Corte a SC04-33 (P5, Plano medio): cambio de lugar (P6 → P5); empalmar con la locución.  

#### SC04-33 · Toma 33 · Plano medio · generar 5 s, recortar a 5 s

«Luego, asignar roles claros: quién lidera, quién llama, quién comunica.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S33_V01.png`; Imagen 2: hoja de José (turnaround, `Personajes/Jose.png`); Imagen 3: hoja de Norma (turnaround, `Personajes/Norma.png`); Imagen 4: hoja de Sergio (turnaround, `Personajes/Sergio.png`); Imagen 5: hoja de Gabriela (turnaround, `Personajes/Gabriela.png`); Imagen 6: plate P5 (`Locaciones/P5.png`)  
**Cámara del shot list:** Plano medio · 35mm · Travelling lateral  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the supervisor (about 40, sturdy, short straight black hair, heavy dark eyebrows, light stubble, stern mouth); the broad-shouldered woman (about 47, broad face with high cheekbones, black hair in a low ponytail); the stocky man (about 47, short and thickset, prominent nose, heavy black eyebrows, thick black hair swept back, five-o'clock shadow); the slim woman with braids' hands only, no face (slim olive-tan hands, navy coverall cuff with a silver-grey forearm band). Camera: Medium shot, 35mm, eye level, slightly from the side, a slow lateral travelling shot gliding from left to right, shallow depth of field. Action timeline over 5 seconds: 0-2s: At the left edge the slim woman's hands hold out three blank role cards of different colors toward the three people while the camera begins gliding slowly sideways. 2-3.5s: The supervisor, the broad-shouldered woman and the stocky man each take one card in turn. 3.5-5s: Each looks at the blank card and gives a small nod while the hands withdraw; calm hold. Environment motion: soft daylight through the window; the wall hooks and the equipment stay still. Audio: ambient sound only: soft room tone and cards brushing lightly against fingers. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The supervisor keeps his short light stubble (no full beard). The broad-shouldered woman keeps her low ponytail and, when visible, the green foam earplugs on the blue cord, never earmuffs. The stocky man keeps his five-o'clock stubble and his thick black hair swept back.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, text on the cards, hands passing through the cards, cards floating, helmets worn on the heads, hands passing through the object, the object floating
```

**Ajustes:** imagen a video (primer frame), 5 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-baja**.  
**Continuidad:** Corte a SC04-34 (P23B, Plano general): cambio de lugar (P5 → P23B); empalmar con la locución.  
**Nota:** Tres personajes + manos + tarjetas: es el clip con más riesgo del módulo. Si falla, partir en dos.

#### SC04-34 · Toma 34 · Plano general · generar 5 s, recortar a 5 s

«Y simulacros: practicar de verdad cada escenario posible y mejorarlo.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S34_V01.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: hoja de Silvana (turnaround, `Personajes/Silvana.png`); Imagen 4: hoja de Sergio (turnaround, `Personajes/Sergio.png`); Imagen 5: hoja de José (turnaround, `Personajes/Jose.png`); Imagen 6: hoja de Gabriela (turnaround, `Personajes/Gabriela.png`); Imagen 7: plate P23B (`Locaciones/P23B.png`)  
**Cámara del shot list:** Plano general · 24mm · Fijo  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: five small figures in navy coveralls walking in single file, faces not legible (the first one wears a cobalt-blue hard hat, the other four are bare-headed). Camera: Wide shot, 24mm, eye level, locked-off fixed camera, deep focus. Action timeline over 5 seconds: 0-2s: The five small figures walk in single file down the daylit corridor along the green floor arrows toward the far exit, the first one wearing a cobalt-blue hard hat. 2-3.5s: The red alarm beacon above a door pulses softly while the file keeps an orderly calm pace. 3.5-5s: The last figure, holding a tablet in one hand, follows and the file keeps walking small and steady; calm hold. Environment motion: the red alarm beacon above a door pulses softly; the corridor stays still. Audio: ambient sound only: a fire-alarm bell ringing evenly along the corridor and soft footsteps in single file; no voices. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, running, smoke, flames, extra people, helmets changing color on anyone, faces becoming large
```

**Ajustes:** imagen a video (primer frame), 5 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-baja**.  
**Continuidad:** Corte directo a SC04-35 (P23B, Primer plano): mismo lugar y misma luz.  
**Nota:** Simulacro de día: solo la primera de la fila lleva casco (decisión HSE pendiente).

#### SC04-35 · Toma 35 · Primer plano · generar 4 s, recortar a 4 s

«Yamila lo practicó. Y su cuerpo lo recordó.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S35_V01.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: plate P23B (`Locaciones/P23B.png`)  
**Cámara del shot list:** Primer plano · 85mm · Steadicam, avance muy lento  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun). Camera: Close-up, 85mm, eye level, a very slow steadicam advance, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The steadicam begins to advance very slowly while the young woman with curly hair, in her cobalt-blue hard hat and clear safety glasses, walks calmly with her eyes following the green arrows on the floor. 1.5-3s: Her gaze moves forward and slightly down with calm focus as the arrows and the corridor drift softly out of focus behind her. 3-4s: She keeps the same easy pace as the camera slows; calm hold. Environment motion: the corridor behind her stays still; the green floor arrows glow steadily. Audio: ambient sound only: quiet fluorescent hum, soft footsteps and a slow steady breath. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, running, the helmet falling off, the glasses missing, the gloves removed
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Alta**.  
**Continuidad:** Corte a SC05-36 (P23, Plano detalle): cambio de lugar (P23B → P23); empalmar con la locución.  
**Nota:** Eco de la toma 7 (mismo ángulo, de día): ambos clips deberían empalmar en el montaje.

### SC05 · Módulo 5 · El durante: la respuesta

#### SC05-36 · Toma 36 · Plano detalle · generar 4 s, recortar a 4 s

«Durante: apenas se detecta algo anormal, se activa la alarma.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S36_V01.png`; Imagen 2: hoja de Silvana (turnaround, `Personajes/Silvana.png`); Imagen 3: plate P23 (`Locaciones/P23.png`)  
**Cámara del shot list:** Plano detalle · 100mm macro · Macro casi estático  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with loose wisps' hand only, no face (olive-skinned slim strong hand with fine lines, navy coverall cuff with a silver-grey forearm band). Camera: Macro detail, 100mm macro, eye level at the wall, nearly static with a barely perceptible slow push-in, very shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The bare olive hand reaches the red pull station on the wall and presses the round push button firmly. 1.5-3s: The alarm beacon at the far end of the corridor behind it begins to glow and pulse red, softly out of focus. 3-4s: The hand stays pressed and then eases back a few centimeters and rests; calm hold. Environment motion: the beacon pulses red on the green-lit walls behind; the pull station stays still. Audio: ambient sound only: a click of the button followed by a fire-alarm bell starting and a low corridor hum. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, lettering on the box, a face, a glove on the hand, extra or merged fingers, flames
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media**.  
**Continuidad:** Corte a SC05-37 (P8C, Primer plano): cambio de lugar (P23 → P8C); empalmar con la locución.  
**Nota:** El pulsador rojo es genérico y sin letras. La baliza se enciende dentro del clip.

#### SC05-37 · Toma 37 · Primer plano · generar 4 s, recortar a 4 s

«Se evalúa la gravedad: protocolo leve, moderado o severo.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S37_V01.png`; Imagen 2: hoja de José (turnaround, `Personajes/Jose.png`); Imagen 3: plate P8C (`Locaciones/P8C.png`)  
**Cámara del shot list:** Primer plano · 85mm · Rack focus de su cara al handy  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the supervisor (about 40, sturdy, short straight black hair, heavy dark eyebrows, light stubble, stern mouth). Camera: Close-up, 85mm, eye level, a slow rack focus from his face to the radio in his hand, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The supervisor looks off-frame to the left toward the cabin module in the cold floodlight while the plain black radio in his raised hand is blurred. 1.5-3s: He lifts the radio a few centimeters toward his chest, his jaw set. 3-4s: The focus racks gently from his stern face to the plain black radio, now sharp; calm hold. Environment motion: a little warm light from the window flickers softly behind him; the night sky stays still. Audio: ambient sound only: a cold night wind, a distant fire-alarm bell and a faint radio static hiss; no voices. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The supervisor keeps his short light stubble (no full beard).
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, him speaking or lip-sync, text on the radio, the helmet falling off, the gloves removed
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Alta**.  
**Continuidad:** Corte directo a SC05-38 (P8C, Plano general): mismo lugar y misma luz.  

#### SC05-38 · Toma 38 · Plano general · generar 4 s, recortar a 4 s

«Se contiene, y lo primero es evacuar a todos.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S38_V01.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: hoja de Silvana (turnaround, `Personajes/Silvana.png`); Imagen 4: plate P8C (`Locaciones/P8C.png`)  
**Cámara del shot list:** Plano general · 24mm · Dolly out lento  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun); the slim woman with loose wisps (about 44, slim and strong, dark hair pulled back with loose wisps at the temples); anonymous workers in navy coveralls in the background, out of focus, faces not legible. Camera: Wide shot, 24mm, high angle, a slow dolly-out, deep focus. Action timeline over 4 seconds: 0-1.5s: The orderly file of small figures in navy coveralls with no helmets keeps leaving the cabin module and walks across the gravel. 1.5-3s: They gather calmly at the lit safe zone at the right, nobody running or shouting. 3-4s: The group stands together waiting as the camera finishes pulling back; calm hold. Environment motion: the floodlight stays steady and the shadows lie still; the trailers stay still. Audio: ambient sound only: a distant fire-alarm bell and many soft boots on gravel; no voices. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun. The slim woman with loose wisps keeps the loose wisps at her temples.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, running, flames, extra people appearing, jackets or coats appearing, close faces
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media**.  
**Continuidad:** Corte directo a SC05-39 (P8C, Plano medio): mismo lugar y misma luz.  

#### SC05-39 · Toma 39 · Plano medio · generar 4 s, recortar a 4 s

«Y también: usar extintores y cortar el gas.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S39_V01.png`; Imagen 2: hoja de Sergio (turnaround, `Personajes/Sergio.png`); Imagen 3: hoja de José (turnaround, `Personajes/Jose.png`); Imagen 4: plate P8C (`Locaciones/P8C.png`)  
**Cámara del shot list:** Plano medio · 35mm · Travelling lateral  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the stocky man (about 47, short and thickset, prominent nose, heavy black eyebrows, thick black hair swept back, five-o'clock shadow); the supervisor (about 40, sturdy, short straight black hair, heavy dark eyebrows, light stubble, stern mouth). Camera: Medium shot, 35mm, eye level, slightly from the side, a slow lateral travelling shot gliding from left to right, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The stocky man at the left grips the handle of the red wheeled fire extinguisher and tilts it back to roll it while the camera glides sideways. 1.5-3s: In the background the supervisor turns the yellow handle of the generic valve a quarter turn, looking at it. 3-4s: The stocky man pulls the extinguisher a short step and the supervisor lets go of the valve, both pausing; calm hold. Environment motion: the floodlight stays steady; the trailer and the pipe stand stay still. Audio: ambient sound only: wheels rolling on gravel, a valve handle creaking and a cold night wind; no voices. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The stocky man keeps his five-o'clock stubble and his thick black hair swept back. The supervisor keeps his short light stubble (no full beard).
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, big flames, the extinguisher spraying, a gas cloud, lettering on the extinguisher, helmets removed
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media**.  
**Continuidad:** Corte directo a SC05-40 (P8C, Primer plano): mismo lugar y misma luz.  

#### SC05-40 · Toma 40 · Primer plano · generar 4 s, recortar a 4 s

«Se comunica a los equipos, para evitar rumores y pánico.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S40_V01.png`; Imagen 2: hoja de Norma (turnaround, `Personajes/Norma.png`); Imagen 3: plate P8C (`Locaciones/P8C.png`)  
**Cámara del shot list:** Primer plano · 85mm · Handheld leve  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the broad-shouldered woman (about 47, broad face with high cheekbones, black hair in a low ponytail); anonymous workers in navy coveralls in the background, out of focus, faces not legible. Camera: Close-up, 85mm, eye level, a subtle handheld sway, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The broad-shouldered woman, serene and firm, brings the radio near her mouth and gives a brief calm message with her mouth barely moving. 1.5-3s: Behind her the blurred group of anonymous people in navy coveralls listens, a few small nods. 3-4s: She lowers the radio slowly and gives a firm nod; calm hold. Environment motion: the floodlight stays steady and the group stays softly out of focus. Audio: ambient sound only: a cold night wind and a faint radio static hiss; no voices. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The broad-shouldered woman keeps her low ponytail and, when visible, the green foam earplugs on the blue cord, never earmuffs.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, lip-sync to speech, text on the radio, the helmet falling off, the earplugs replaced by earmuffs
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-alta**.  
**Continuidad:** Corte a SC05-41 (P12C, Plano general): cambio de lugar (P8C → P12C); empalmar con la locución.  

#### SC05-41 · Toma 41 · Plano general · generar 5 s, recortar a 5 s

«Si supera la capacidad interna, se da acceso a los servicios públicos.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S41_V01.png`; Imagen 2: hoja de Norma (turnaround, `Personajes/Norma.png`); Imagen 3: hoja de José (turnaround, `Personajes/Jose.png`); Imagen 4: plate P12C (`Locaciones/P12C.png`)  
**Cámara del shot list:** Plano general · 24mm · Dolly out lento  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the broad-shouldered woman (about 47, broad face with high cheekbones, black hair in a low ponytail); the supervisor (about 40, sturdy, short straight black hair, heavy dark eyebrows, light stubble, stern mouth); a generic white ambulance and a generic red fire truck, no logos, no lettering, no plates. Camera: Wide shot, 24mm, eye level, slightly from the side, a slow dolly-out, deep focus. Action timeline over 5 seconds: 0-2s: The red and blue warning lights of the generic white ambulance and the red fire truck pulse softly on the road while the dolly-out begins. 2-3.5s: The supervisor at center-right extends one open hand toward the gate and the two vehicles roll forward very slowly toward the raised barrier. 3.5-5s: They stop at the gate with their lights pulsing while the broad-shouldered woman holds the barrier arm up; calm hold. Environment motion: the warning lights pulse softly on the gravel and the booth; the floodlight and the booth stay still. Audio: ambient sound only: low idling engines, tires crunching slowly on gravel and a cold night wind; no siren, no voices. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The broad-shouldered woman keeps her low ponytail and, when visible, the green foam earplugs on the blue cord, never earmuffs. The supervisor keeps his short light stubble (no full beard).
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, the vehicles moving fast, a collision, lettering on the vehicles, firefighters or paramedics with faces, the barrier arm dropping
```

**Ajustes:** imagen a video (primer frame), 5 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-baja**.  
**Continuidad:** Corte a SC06-42 (P23C, Plano medio): cambio de lugar (P12C → P23C); empalmar con la locución.  
**Nota:** Dos vehículos genéricos en movimiento lento: vigilar que no se deformen ni ganen letras.

### SC06 · Módulo 6 · El después: recuperación

#### SC06-42 · Toma 42 · Plano medio · generar 4 s, recortar a 4 s

«Pasado el peligro, empieza el regreso a la normalidad.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S42_V01.png`; Imagen 2: hoja de José (turnaround, `Personajes/Jose.png`); Imagen 3: hoja de Sergio (turnaround, `Personajes/Sergio.png`); Imagen 4: plate P23C (`Locaciones/P23C.png`)  
**Cámara del shot list:** Plano medio · 35mm · Steadicam siguiendo a los dos  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the supervisor (about 40, sturdy, short straight black hair, heavy dark eyebrows, light stubble, stern mouth); the stocky man (about 47, short and thickset, prominent nose, heavy black eyebrows, thick black hair swept back, five-o'clock shadow). Camera: Medium shot, 35mm, eye level, from the front, a steadicam walking backward ahead of the two men, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The supervisor and the stocky man walk side by side down the corridor in the calm dawn light while the steadicam retreats ahead of them. 1.5-3s: The supervisor shifts the closed folder under his arm and glances at the wall with the small flashlight while the stocky man scans the walls as he walks. 3-4s: They slow their pace, both calm, as the camera slows; calm hold. Environment motion: soft dawn light glows along the floor and the far wall; the emergency lights stay off. Audio: ambient sound only: soft footsteps and a quiet early-morning hush. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The supervisor keeps his short light stubble (no full beard). The stocky man keeps his five-o'clock stubble and his thick black hair swept back.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, smoke, the emergency lights turning on, running, helmets worn on the heads
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-alta**.  
**Continuidad:** Corte directo a SC06-43 (P23C, Primer plano): mismo lugar y misma luz.  

#### SC06-43 · Toma 43 · Primer plano · generar 4 s, recortar a 4 s

«Se evalúan los daños: infraestructura, equipos, datos.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S43_V01.png`; Imagen 2: hoja de José (turnaround, `Personajes/Jose.png`); Imagen 3: plate P23C (`Locaciones/P23C.png`)  
**Cámara del shot list:** Primer plano · 85mm · Handheld leve  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the supervisor (about 40, sturdy, short straight black hair, heavy dark eyebrows, light stubble, stern mouth). Camera: Close-up, 85mm, eye level, from the side, a subtle handheld sway, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The supervisor sweeps the beam of the small flashlight slowly across the plain breakers inside the open grey electrical panel. 1.5-3s: He lowers the light and writes a short line with the pen on the closed folder. 3-4s: He looks back at the panel with calm focus and stops; calm hold. Environment motion: soft dawn light from the left; the panel and the corridor stay still. Audio: ambient sound only: soft footsteps echo and a pen scratches lightly on the folder; a quiet early-morning hush. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The supervisor keeps his short light stubble (no full beard).
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, sparks, smoke, text appearing on the folder or the panel, the helmet worn on the head
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-alta**.  
**Continuidad:** Corte directo a SC06-44 (P23C, Plano detalle): mismo lugar y misma luz.  

#### SC06-44 · Toma 44 · Plano detalle · generar 4 s, recortar a 4 s

«Se restauran primero los servicios críticos, y luego los demás.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S44_V01.png`; Imagen 2: hoja de Sergio (turnaround, `Personajes/Sergio.png`); Imagen 3: plate P23C (`Locaciones/P23C.png`)  
**Cámara del shot list:** Plano detalle · 100mm macro · Macro casi estático  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the stocky man's hand only, no face (broad light-olive hand with dark hair on the back of the fingers, navy coverall cuff with a silver-grey forearm band). Camera: Macro detail, 100mm macro, eye level at the panel, nearly static with a barely perceptible slow push-in, very shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The broad light-olive hand with dark hair on the back of the fingers reaches the plain breaker switch on the small panel and grips it. 1.5-3s: It raises the switch slowly and the small green LED glows brighter in the soft background. 3-4s: The hand lets go and rests beside the panel; calm hold. Environment motion: the green LED glows steadily; the panel and the corridor stay still. Audio: ambient sound only: a soft click of a switch and an electrical hum starting softly. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, sparks, flames, smoke, extra or merged fingers, a face appearing, hands passing through the object, the object floating
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media**.  
**Continuidad:** Corte a SC06-45 (P5, Plano medio): cambio de lugar (P23C → P5); empalmar con la locución.  

#### SC06-45 · Toma 45 · Plano medio · generar 5 s, recortar a 4 s

«Los roles de emergencia se desactivan: vuelve el mando habitual.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S45_V01.png`; Imagen 2: hoja de José (turnaround, `Personajes/Jose.png`); Imagen 3: hoja de Gabriela (turnaround, `Personajes/Gabriela.png`); Imagen 4: hoja de Norma (turnaround, `Personajes/Norma.png`); Imagen 5: plate P5 (`Locaciones/P5.png`)  
**Cámara del shot list:** Plano medio · 35mm · Fijo  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the supervisor (about 40, sturdy, short straight black hair, heavy dark eyebrows, light stubble, stern mouth); the slim woman with braids (about 31, slim, heavy dark eyebrows, black hair in a low bun with small braids); the broad-shouldered woman (about 47, broad face with high cheekbones, black hair in a low ponytail). Camera: Medium shot, 35mm, eye level, locked-off fixed camera, shallow depth of field. Action timeline over 5 seconds: 0-2s: The supervisor at the left hands the plain blank role cards across the steel desk to the slim woman with braids and the broad-shouldered woman. 2-3.5s: They take the cards and place them into the plain folder on the desk, one after the other. 3.5-5s: The three exchange a calm nod and settle; calm hold. Environment motion: fresh morning light shifts slightly through the sliding window; the room stays still. Audio: ambient sound only: soft room tone and cards sliding on a steel desk. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The supervisor keeps his short light stubble (no full beard). The slim woman with braids keeps her low bun with small braids. The broad-shouldered woman keeps her low ponytail and, when visible, the green foam earplugs on the blue cord, never earmuffs.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, text on the cards, cards floating, hands passing through the cards, helmets worn on the heads
```

**Ajustes:** imagen a video (primer frame), 5 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media**.  
**Continuidad:** Corte directo a SC06-46 (P5, Primer plano): mismo lugar y misma luz.  

#### SC06-46 · Toma 46 · Primer plano · generar 5 s, recortar a 5 s

«Se reúne al equipo: ¿qué funcionó y qué falló?»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S46_V01.png`; Imagen 2: hoja de Gabriela (turnaround, `Personajes/Gabriela.png`); Imagen 3: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 4: hoja de Silvana (turnaround, `Personajes/Silvana.png`); Imagen 5: plate P5 (`Locaciones/P5.png`)  
**Cámara del shot list:** Primer plano · 85mm · Handheld leve  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with braids (about 31, slim, heavy dark eyebrows, black hair in a low bun with small braids); the young woman with curly hair, softly out of focus in the background (freckles, curly black hair in a low bun); the slim woman with loose wisps, softly out of focus in the background. Camera: Close-up, 85mm, eye level, a subtle handheld sway, shallow depth of field. Action timeline over 5 seconds: 0-2s: The slim woman with braids raises her eyes from the table with a calm attentive look. 2-3.5s: Behind her, out of focus, the young woman with curly hair gives a small shy nod while the slim woman with loose wisps writes in her plain notebook. 3.5-5s: The slim woman with braids holds her gaze forward, attentive; calm hold. Environment motion: fresh morning light from the window; the hard hats on the table stay still. Audio: ambient sound only: soft room tone and a pen scratching lightly on paper. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The slim woman with braids keeps her low bun with small braids. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun. The slim woman with loose wisps keeps the loose wisps at her temples.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, text on the notebook, helmets worn on the heads, extra people entering
```

**Ajustes:** imagen a video (primer frame), 5 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-alta**.  
**Continuidad:** Corte directo a SC06-47 (P5, Plano detalle): mismo lugar y misma luz.  

#### SC06-47 · Toma 47 · Plano detalle · generar 4 s, recortar a 4 s

«Se actualiza el plan, y el ciclo vuelve a empezar.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S47_V01.png`; Imagen 2: hoja de Gabriela (turnaround, `Personajes/Gabriela.png`); Imagen 3: plate P5 (`Locaciones/P5.png`)  
**Cámara del shot list:** Plano detalle · 100mm macro · Macro casi estático  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the slim woman with braids' hands only, no face (slim olive-tan hands, navy coverall cuff with a silver-grey forearm band). Camera: Macro detail, 100mm macro, slightly high angle at the board, nearly static with a barely perceptible slow push-in, very shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The slim olive-tan hand draws a green line with the marker across the old route on the whiteboard floor plan, crossing it out. 1.5-3s: It draws a new route beside it with the green marker. 3-4s: The hand lifts the marker away and rests while the yellow note with the circular-arrow icon stays still; calm hold. Environment motion: the row of hard hats behind stays still and out of focus. Audio: ambient sound only: the squeak of a marker on a whiteboard and a quiet room tone. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, text on the plan or the note, extra or merged fingers, a face appearing, hands passing through the object, the object floating
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media**.  
**Continuidad:** Corte a SC07-48 (P22, Plano general): cambio de lugar (P5 → P22); empalmar con la locución.  

### SC07 · Módulo 7 · Accidente in itinere

#### SC07-48 · Toma 48 · Plano general · generar 5 s, recortar a 5 s

«Yamila vuelve a casa. El camino también se cuida.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S48_V04.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: plate P22 (`Locaciones/P22.png`); Imagen 4: A1, atrezo de camino (`Locaciones/A1.png`)  
**Cámara del shot list:** Plano general · 24mm · Travelling lateral lento siguiendo la moto  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun). Camera: Medium-wide shot, 85mm telephoto, camera at handlebar height from the side, a slow lateral tracking shot following the motorcycle from right to left, shallow depth of field. Action timeline over 5 seconds: 0-2s: The black motorcycle rides slowly along the gravel road from right to left, the young woman upright and relaxed with both hands on the handlebars, while the camera tracks beside her at the same speed. 2-3.5s: The headlight glows steadily and the low golden sun rim-lights her helmet and vest while the small camp and the pumpjack drift softly in the blurred background. 3.5-5s: She keeps the same easy pace with her eyes on the road as the tracking slows; calm hold. Environment motion: dust drifts lightly behind the rear wheel and the golden light glints on the gravel; the horizon stays still. Audio: ambient sound only: wind over the steppe, a low motorcycle engine and tires on gravel; no voices. Keep the stylized Pixar-quality 3D character with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The plain dark-grey padded jacket, the lime-green reflective vest with silver bands, the white open-face motorcycle helmet and the black motorcycle stay exactly as they are, with no lettering, logos or markings on them, and the headlight keeps its glow. Her face and hairstyle do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, speeding, a wheelie, a crash, a fall, a license plate with characters, text on the vest or the helmet
```

**Ajustes:** imagen a video (primer frame), 5 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-alta**.  
**Continuidad:** Corte a SC07-49 (infografía CG, Infografía CG): cambio de lenguaje (infografía CG ↔ escena); empalmar con la locución.  
**Nota:** Plano nuevo del 20/11 (jinete grande, de costado, 85 mm). Antes: plano general con jinete chico, descartado.

#### SC07-49 · Toma 49 · Infografía CG · generar 5 s, recortar a 5 s

«Un accidente in itínere es un hecho súbito y violento, en el trayecto directo entre tu casa y el trabajo.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S49_V01.png`  
**Cámara del shot list:** Infografía CG · Fijo (animación CG)  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Camera: Flat infographic view, locked-off fixed camera, no camera move. Action timeline over 5 seconds: 0-2s: The small house icon and the workplace tower icon sit still while the single glowing line between them pulses with a slow steady wave of light from the house to the tower. 2-3.5s: The wave passes again, calm and steady. 3.5-5s: The line holds a steady glow; calm hold. Environment motion: the soft rim light breathes slowly; the dark map stays still. Audio: ambient sound only: a quiet low tonal room hum. Keep the clean, sober 3D-rendered infographic exactly as in the first frame: dark navy-charcoal matte background, soft rim lighting and flat rounded icons with subtle depth. No characters, no faces and no readable text, letters, numbers or percent signs appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, crash imagery, street names, text, numerals, extra icons
```

**Ajustes:** imagen a video (primer frame), 5 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Alta**.  
**Continuidad:** Corte a SC07-50 (P22, Plano general): cambio de lenguaje (infografía CG ↔ escena); empalmar con la locución.  

#### SC07-50 · Toma 50 · Plano general · generar 5 s, recortar a 5 s

«Primero: el recorrido debe ser el normal y habitual, sin pausas largas por intereses personales.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S50_V01.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: plate P22 (`Locaciones/P22.png`); Imagen 4: A1, atrezo de camino (`Locaciones/A1.png`)  
**Cámara del shot list:** Plano general · 24mm · Dolly out lento, ángulo alto  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun). Camera: Wide-medium shot, 35mm, high angle, a slow dolly-out, deep focus. Action timeline over 5 seconds: 0-2s: The black motorcycle rides slowly along the gravel road in side profile in the left third of the frame, the young woman upright and relaxed, while the high-angle camera pulls back slowly. 2-3.5s: The long shadow of the motorcycle glides across the gravel and the narrow dirt side track forking off to the right stays empty. 3.5-5s: She continues along the usual road without turning into the side track as the pullback slows; calm hold. Environment motion: dust drifts lightly behind the rear wheel and the low sun glints on the gravel; the fences and the horizon stay still. Audio: ambient sound only: wind over the steppe, a low motorcycle engine and tires on gravel; no voices. Keep the stylized Pixar-quality 3D character with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The plain dark-grey padded jacket, the lime-green reflective vest with silver bands, the white open-face motorcycle helmet and the black motorcycle stay exactly as they are, with no lettering, logos or markings on them, and the headlight keeps its glow. Her face and hairstyle do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, turning into the side track, speeding, a crash, a fall, a license plate with characters
```

**Ajustes:** imagen a video (primer frame), 5 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-alta**.  
**Continuidad:** Corte a SC07-51 (P12B, Plano medio): cambio de lugar (P22 → P12B); empalmar con la locución.  
**Nota:** Se achicó la distancia del plano original para que Yamila no quede diminuta. El desvío queda vacío.

#### SC07-51 · Toma 51 · Plano medio · generar 4 s, recortar a 4 s

«Segundo: el trayecto va de tu casa al trabajo, o del trabajo a tu casa.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S51_V01.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: hoja de Norma (turnaround, `Personajes/Norma.png`); Imagen 4: plate P12B (`Locaciones/P12B.png`); Imagen 5: A1, atrezo de camino (`Locaciones/A1.png`)  
**Cámara del shot list:** Plano medio · 35mm · Dolly in lento  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun); the broad-shouldered woman (about 47, broad face with high cheekbones, black hair in a low ponytail). Camera: Medium shot, 35mm, eye level slightly low, a slow dolly-in, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The motorcycle rolls slowly forward through the checkpoint under the raised barrier arm while the camera moves in gently. 1.5-3s: The broad-shouldered woman at the right by the booth waves with one hand with a calm friendly look and the young woman with curly hair gives a small nod back. 3-4s: The motorcycle slows to a near stop beyond the barrier; calm hold. Environment motion: warm golden light glints on the gravel and the barrier stripes; the booth and the cones stay still. Audio: ambient sound only: a low motorcycle engine, tires crunching slowly on gravel and a light evening wind; no voices. Keep the stylized Pixar-quality 3D character with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The plain dark-grey padded jacket, the lime-green reflective vest with silver bands, the white open-face motorcycle helmet and the black motorcycle stay exactly as they are, with no lettering, logos or markings on them, and the headlight keeps its glow. Her face and hairstyle do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun. The broad-shouldered woman keeps her low ponytail and, when visible, the green foam earplugs on the blue cord, never earmuffs.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, the barrier arm dropping, a collision, text on the booth, speeding
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media**.  
**Continuidad:** Corte a SC07-52 (infografía CG, Infografía CG): cambio de lenguaje (infografía CG ↔ escena); empalmar con la locución.  

#### SC07-52 · Toma 52 · Infografía CG · generar 5 s, recortar a 5 s

«Tercero: solo se aceptan tres desvíos. Estudio, otro trabajo, o un familiar directo enfermo.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S52_V01.png`  
**Cámara del shot list:** Infografía CG · Fijo (animación CG)  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Camera: Flat infographic view, locked-off fixed camera, no camera move. Action timeline over 5 seconds: 0-2s: The main glowing line between the house and the tower holds a steady glow. 2-3.5s: The three dim branches light up softly one after another, the book first, then the briefcase, then the person with the medical cross. 3.5-5s: All three icons hold their soft glow; calm hold. Environment motion: the soft rim light breathes slowly; the dark background stays still. Audio: ambient sound only: a quiet low tonal room hum. Keep the clean, sober 3D-rendered infographic exactly as in the first frame: dark navy-charcoal matte background, soft rim lighting and flat rounded icons with subtle depth. No characters, no faces and no readable text, letters, numbers or percent signs appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, numerals, text, labels, faces, realistic people
```

**Ajustes:** imagen a video (primer frame), 5 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Alta**.  
**Continuidad:** Corte a SC07-53 (P12B, Primer plano): cambio de lenguaje (infografía CG ↔ escena); empalmar con la locución.  

#### SC07-53 · Toma 53 · Primer plano · generar 4 s, recortar a 4 s

«Y todo desvío se avisa antes y por escrito al empleador.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S53_V01.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: hoja de Norma (turnaround, `Personajes/Norma.png`); Imagen 4: plate P12B (`Locaciones/P12B.png`); Imagen 5: A1, atrezo de camino (`Locaciones/A1.png`)  
**Cámara del shot list:** Primer plano · 85mm · Fijo  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun); the broad-shouldered woman, only partly visible at the right edge of the frame (black hair in a low ponytail). Camera: Close-up, 85mm, eye level, locked-off fixed camera, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The young woman in her jacket and reflective vest hands the folded blank sheet of paper toward the edge of the frame. 1.5-3s: The broad-shouldered woman, only partly visible at the right edge, takes it with a slight smile. 3-4s: The young woman lowers her hand and gives a small relieved nod while the helmet and the hard hat on the table stay still; calm hold. Environment motion: warm golden dusk light shifts slightly; the table and the booth stay still. Audio: ambient sound only: a light evening wind and a paper rustle; no voices. Keep the stylized Pixar-quality 3D character with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The plain dark-grey padded jacket, the lime-green reflective vest with silver bands, the white open-face motorcycle helmet and the black motorcycle stay exactly as they are, with no lettering, logos or markings on them, and the headlight keeps its glow. Her face and hairstyle do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun. The broad-shouldered woman keeps her low ponytail and, when visible, the green foam earplugs on the blue cord, never earmuffs.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, text on the paper, hands passing through the paper, the helmet or the hard hat moving on the table
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-alta**.  
**Continuidad:** Corte a SC07-54 (P22, Plano medio): cambio de lugar (P12B → P22); empalmar con la locución.  

#### SC07-54 · Toma 54 · Plano medio · generar 5 s, recortar a 5 s

«Las causas de estos accidentes pueden ser técnicas: el vehículo, la ruta o la señalización.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S54_V01.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: plate P22 (`Locaciones/P22.png`); Imagen 4: A1, atrezo de camino (`Locaciones/A1.png`)  
**Cámara del shot list:** Plano medio · 35mm · Travelling lateral  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun). Camera: Medium shot, 35mm, eye level from the side, a slow lateral travelling shot gliding with the motorcycle, shallow depth of field. Action timeline over 5 seconds: 0-2s: The black motorcycle slows over a stretch of gravel with a few potholes, the young woman riding calmly with steady hands, while the camera travels alongside. 2-3.5s: The front wheel rolls carefully across a shallow pothole with only a small gentle bounce. 3.5-5s: She passes the sun-faded blank triangular warning sign on its post and continues at a slow even pace; calm hold. Environment motion: a little dust rises from the gravel and the grass sways; the sign and the post stay still. Audio: ambient sound only: wind over the steppe, a low motorcycle engine and tires on gravel; no voices. Keep the stylized Pixar-quality 3D character with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The plain dark-grey padded jacket, the lime-green reflective vest with silver bands, the white open-face motorcycle helmet and the black motorcycle stay exactly as they are, with no lettering, logos or markings on them, and the headlight keeps its glow. Her face and hairstyle do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, a fall, a skid, a crash, speeding, symbols or text on the warning sign
```

**Ajustes:** imagen a video (primer frame), 5 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-alta**.  
**Continuidad:** Corte directo a SC07-55 (P22, Plano detalle): mismo lugar y misma luz.  

#### SC07-55 · Toma 55 · Plano detalle · generar 4 s, recortar a 4 s

«O pueden ser humanas: el celular, el apuro, el cansancio o el exceso de confianza.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S55_V01.png`; Imagen 2: plate P22 (`Locaciones/P22.png`)  
**Cámara del shot list:** Plano detalle · 100mm macro · Macro casi estático  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Camera: Macro detail, 100mm macro, slightly high angle at the seat, nearly static with a barely perceptible slow push-in, very shallow depth of field. Action timeline over 4 seconds: 0-1.5s: The plain smartphone lies face up on the seat of the parked motorcycle with its screen dark and blank in the low warm sun. 1.5-3s: A soft glint of sunlight slides slowly across the glass of the phone. 3-4s: The handlebar behind drifts gently in focus while the phone stays still; calm hold. Environment motion: the grass sways softly in the background; the phone and the seat stay still. Audio: ambient sound only: a light evening wind and a faint distant engine idle. Keep the photographic look of the environment exactly as in the first frame, with a gentle Pixar-quality polish on the lighting only. All objects stay blank and unmarked: no readable text, letters or numbers appear anywhere in the clip, and no characters enter the frame.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, the screen lighting up, notification text, the phone being touched, hands appearing, people
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Alta**.  
**Continuidad:** Corte directo a SC07-56 (P22, Plano medio): mismo lugar y misma luz.  
**Nota:** Nadie toca el celular. La pantalla queda negra todo el clip.

#### SC07-56 · Toma 56 · Plano medio · generar 5 s, recortar a 4 s

«Por eso, respetá las normas de tránsito y tu rol en la vía.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S56_V01.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: plate P22 (`Locaciones/P22.png`); Imagen 4: A1, atrezo de camino (`Locaciones/A1.png`)  
**Cámara del shot list:** Plano medio · 35mm · Dolly in lento  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun); a generic plain white truck with no logos. Camera: Medium shot, 35mm, eye level, from the front, a slow dolly-in, shallow depth of field. Action timeline over 5 seconds: 0-2s: The young woman with curly hair sits on the stopped motorcycle at the junction with one boot on the ground and turns her head carefully to look to her left. 2-3.5s: The generic plain white truck with no logos rolls slowly across the junction behind her in the middle ground, raising a little dust. 3.5-5s: After it passes she turns her head forward again with a calm nod while the dolly-in slows; calm hold. Environment motion: a little dust drifts across the junction; the road signs and the fences stay still. Audio: ambient sound only: wind over the steppe, a truck engine passing slowly and a low motorcycle idle; no voices. Keep the stylized Pixar-quality 3D character with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The plain dark-grey padded jacket, the lime-green reflective vest with silver bands, the white open-face motorcycle helmet and the black motorcycle stay exactly as they are, with no lettering, logos or markings on them, and the headlight keeps its glow. Her face and hairstyle do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, a collision, the truck moving fast, lettering on the truck, her riding off
```

**Ajustes:** imagen a video (primer frame), 5 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media**.  
**Continuidad:** Corte a SC07-57 (P12B, Primer plano): cambio de lugar (P22 → P12B); empalmar con la locución.  

#### SC07-57 · Toma 57 · Primer plano · generar 4 s, recortar a 4 s

«Usá siempre casco, luces y chaleco reflectivo.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S57_V01.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: plate P12B (`Locaciones/P12B.png`); Imagen 4: A1, atrezo de camino (`Locaciones/A1.png`)  
**Cámara del shot list:** Primer plano · 85mm · Fijo  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun). Camera: Close-up, 85mm, eye level, locked-off fixed camera, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: Both hands pull the chin strap of the white open-face helmet snug under her chin. 1.5-3s: She fastens the buckle with a small click motion and gives the strap a gentle tug. 3-4s: She lowers her hands and looks forward, calm, while the vest glows at the frame edge; calm hold. Environment motion: the headlight glows steadily and softly out of focus behind her; the dusk light stays steady. Audio: ambient sound only: a buckle click, a light evening wind and a low motorcycle idle. Keep the stylized Pixar-quality 3D character with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The plain dark-grey padded jacket, the lime-green reflective vest with silver bands, the white open-face motorcycle helmet and the black motorcycle stay exactly as they are, with no lettering, logos or markings on them, and the headlight keeps its glow. Her face and hairstyle do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, extra or merged fingers, the helmet falling off, text on the helmet or the vest, the strap passing through her chin, hands passing through the object, the object floating
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-baja**.  
**Continuidad:** Corte directo a SC07-58 (P12B, Plano medio): mismo lugar y misma luz.  
**Nota:** Manos y correa: riesgo de dedos. Si falla, regenerar con otra semilla antes de tocar el prompt.

#### SC07-58 · Toma 58 · Plano medio · generar 4 s, recortar a 4 s

«Y antes de salir, informate del tránsito y del transporte.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S58_V01.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: plate P12B (`Locaciones/P12B.png`); Imagen 4: A1, atrezo de camino (`Locaciones/A1.png`)  
**Cámara del shot list:** Plano medio · 35mm · Fijo, sobre el hombro  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young woman with curly hair, seen from behind over the shoulder (curly black hair in a low bun under the white open-face helmet). Camera: Medium shot, 35mm, over the shoulder, eye level, locked-off fixed camera, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: Over her shoulder the smartphone held at chest height shows the simple map and the green route line draws slowly along the grey roads while the small traffic icon glows. 1.5-3s: Her thumb scrolls the map one small step to the side. 3-4s: She holds the phone steady while the checkpoint stays soft behind her; calm hold. Environment motion: warm golden light stays steady; the checkpoint behind her stays out of focus. Audio: ambient sound only: a light evening wind and a low motorcycle idle. Keep the stylized Pixar-quality 3D character with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The plain dark-grey padded jacket, the lime-green reflective vest with silver bands, the white open-face motorcycle helmet and the black motorcycle stay exactly as they are, with no lettering, logos or markings on them, and the headlight keeps its glow. Her face and hairstyle do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, street names, text, app logos, numerals on the map, extra fingers
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-baja**.  
**Continuidad:** Corte directo a SC07-59 (P12B, Primer plano): mismo lugar y misma luz.  
**Nota:** Pantalla con mapa animado: la línea verde puede generar letras. Si aparece texto, regenerar.

#### SC07-59 · Toma 59 · Primer plano · generar 4 s, recortar a 4 s

«Mientras manejás, evitá las distracciones: guardá el celular.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S59_V01.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: plate P12B (`Locaciones/P12B.png`); Imagen 4: A1, atrezo de camino (`Locaciones/A1.png`)  
**Cámara del shot list:** Primer plano · 85mm · Rack focus de la mano a la moto  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun). Camera: Close-up, 85mm, eye level at chest height, a slow rack focus from her hand to the motorcycle behind her, shallow depth of field. Action timeline over 4 seconds: 0-1.5s: Her hand slides the smartphone into the inner pocket of her jacket. 1.5-3s: Her fingers pull the zipper closed over the pocket. 3-4s: Her hand drops away and rests while the focus racks slowly to the black motorcycle waiting behind her; calm hold. Environment motion: the golden dusk light stays steady; the motorcycle behind her stays still. Audio: ambient sound only: a zipper sliding and a light evening wind. Keep the stylized Pixar-quality 3D character with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The plain dark-grey padded jacket, the lime-green reflective vest with silver bands, the white open-face motorcycle helmet and the black motorcycle stay exactly as they are, with no lettering, logos or markings on them, and the headlight keeps its glow. Her face and hairstyle do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, extra or merged fingers, the phone floating, her face appearing larger, text on the phone, hands passing through the object, the object floating
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-baja**.  
**Continuidad:** Corte a SC08-60 (P9, Plano medio): cambio de lugar (P12B → P9); empalmar con la locución.  
**Nota:** Manos + objeto pequeño + cierre: el más inestable del módulo. Generar 2 semillas.

### SC08 · Módulo 8 · Errores frecuentes y cierre

#### SC08-60 · Toma 60 · Plano medio · generar 5 s, recortar a 5 s

«Error: quedarte paralizado. Correcto: seguir la salida y el plan.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S60_V01.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: plate P9 (`Locaciones/P9.png`)  
**Cámara del shot list:** Plano medio · 35mm · Pantalla dividida (una sola imagen)  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun). Camera: Medium shot, 35mm, eye level slightly from above, locked-off fixed camera; the vertical dividing line stays fixed. Action timeline over 5 seconds: 0-2s: On the left half the young woman lies still under the blanket while a thin wisp of grey smoke curls slowly under the door; on the right half the same woman stands calmly beside the bed in her navy coverall. 2-3.5s: On the right half she turns her head toward the glowing green arrow on the floor and takes a small step toward the door while on the left half she stays frozen. 3.5-5s: Both halves settle, she in bed motionless and she standing ready; calm hold. Environment motion: the smoke curls slowly on the left half and the green arrow glows on the right half; the dividing line and the room stay still. Audio: ambient sound only: a muffled alarm bell outside the door and slow breathing. Keep the stylized Pixar-quality 3D character with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. On the left half her plain dark-grey t-shirt and the grey blanket stay exactly as they are; on the right half her navy coverall and boots stay exactly as they are, with the silver-grey reflective tape in the same places; the cobalt-blue hard hat stays on its hook. Her face and hairstyle do not change. Hands and feet stay clean and anatomically correct with five fingers or toes each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. Both halves keep the same room framing and the thin vertical dividing line stays fixed. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, the dividing line moving, a red cross or green tick appearing, a jacket appearing, thick smoke, text
```

**Ajustes:** imagen a video (primer frame), 5 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Baja**.  
**Continuidad:** Corte a SC08-61 (P12B, Plano medio): cambio de lugar (P9 → P12B); empalmar con la locución.  
**Nota:** Pantalla dividida en una sola imagen. La cruz y el tilde se agregan en posproducción.

#### SC08-61 · Toma 61 · Plano medio · generar 5 s, recortar a 5 s

«Error: sin casco y con celular. Correcto: casco puesto y celular guardado.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S61_V01.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: plate P12B (`Locaciones/P12B.png`); Imagen 4: A1, atrezo de camino (`Locaciones/A1.png`)  
**Cámara del shot list:** Plano medio · 35mm · Pantalla dividida (una sola imagen)  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun). Camera: Medium shot, 35mm, eye level, locked-off fixed camera; the vertical dividing line stays fixed. Action timeline over 5 seconds: 0-2s: On the left half the young woman sits bare-headed on the motorcycle with no vest and looks down at the smartphone while her thumb scrolls; on the right half the same woman, helmet strapped on and vest on, looks up and ahead. 2-3.5s: On the right half the headlight glows steadily and she rests both hands on the handlebars while on the left half she stays hunched over the phone. 3.5-5s: Both halves settle; calm hold. Environment motion: the golden dusk light stays steady on both halves; the dividing line and the checkpoint stay still. Audio: ambient sound only: a light evening wind and a low motorcycle idle. Keep the stylized Pixar-quality 3D character with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The plain dark-grey padded jacket and the black motorcycle stay identical in both halves; the lime-green reflective vest with silver bands and the white open-face motorcycle helmet appear only in the right half and stay exactly as they are, with no lettering, logos or markings on them, and the headlight keeps its glow. Her face and hairstyle do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The thin vertical dividing line stays fixed. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, the dividing line moving, a red cross or green tick appearing, text on the phone, the helmet or vest appearing in the left half
```

**Ajustes:** imagen a video (primer frame), 5 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Baja**.  
**Continuidad:** Corte a SC08-62 (P8, Primer plano): cambio de lugar (P12B → P8); empalmar con la locución.  
**Nota:** Pantalla dividida: misma cámara en ambas mitades. Cruz y tilde en posproducción.

#### SC08-62 · Toma 62 · Primer plano · generar 5 s, recortar a 5 s

«Cuando suena la alarma, no se improvisa: se ejecuta el plan.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S62_V01.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: hoja de Silvana (turnaround, `Personajes/Silvana.png`); Imagen 4: plate P8 (`Locaciones/P8.png`)  
**Cámara del shot list:** Primer plano · 85mm · Steadicam, avance muy lento  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young woman with curly hair (about 23, short and sturdy, freckles, curly black hair in a low bun); the slim woman with loose wisps, only her hand, arm and part of her profile visible at the right edge of the frame. Camera: Close-up, 85mm, eye level, a very slow steadicam advance, shallow depth of field. Action timeline over 5 seconds: 0-2s: The young woman with curly hair, calm in her cobalt-blue hard hat, keeps her steady gaze on the unlit amber beacon softly out of focus at the left while the steadicam advances very slowly. 2-3.5s: From the right edge of the frame a hand and arm of the slim woman with loose wisps reaches in and gives a gentle pat on her shoulder. 3.5-5s: The young woman nods once, resolved, as the hand withdraws; calm hold. Environment motion: the cold dawn light stays steady; the beacon on its pole stays unlit. Audio: ambient sound only: a cold wind and a soft pat on a coverall sleeve; no voices. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip. The young woman with curly hair keeps her freckles and her curly black hair in the tight low bun.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, the beacon lighting up, an alarm sound, the helmet falling off, the gloves removed
```

**Ajustes:** imagen a video (primer frame), 5 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media-alta**.  
**Continuidad:** Corte a SC08-63 (P18, Plano general): cambio de lugar (P8 → P18); empalmar con la locución.  
**Nota:** El pat en el hombro es contacto simple: la mano de Silvana entra por el borde derecho.

#### SC08-63 · Toma 63 · Plano general · generar 4 s, recortar a 4 s

«Conocé el plan hoy, para no improvisar mañana.»

**Entradas:** Imagen 1 (primer frame): `RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_FIRST_FRAME_S63_V01.png`; Imagen 2: hoja de Yamila (turnaround, `Personajes/Yamila.png`); Imagen 3: hoja de Silvana (turnaround, `Personajes/Silvana.png`); Imagen 4: hoja de Sergio (turnaround, `Personajes/Sergio.png`); Imagen 5: hoja de Gabriela (turnaround, `Personajes/Gabriela.png`); Imagen 6: hoja de José (turnaround, `Personajes/Jose.png`); Imagen 7: hoja de Norma (turnaround, `Personajes/Norma.png`); Imagen 8: plate P18 (`Locaciones/P18.png`)  
**Cámara del shot list:** Plano general · 24mm · Dolly out lento  

**Prompt:**

```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: six small figures in navy coveralls and hard hats, faces not legible (the first one wears a cobalt-blue hard hat, the other five wear white hard hats). Camera: Wide shot, 24mm, ground level, a slow dolly-out, deep focus. Action timeline over 4 seconds: 0-1.5s: The six small figures in navy coveralls and hard hats walk together in a loose line along the gravel track toward their work while the camera pulls back slowly. 1.5-3s: The pumpjack nods slowly against the low sun behind them and a thin frost shimmer glints on the gravel. 3-4s: The group keeps walking with the middle of the frame open as the pullback finishes; calm hold. Environment motion: thin high clouds drift slowly and the frosted grass trembles in the wind; the fences stay still. Audio: ambient sound only: wind over the steppe, soft boots on gravel and the slow creak of the pumpjack; no voices. Keep the stylized Pixar-quality 3D characters with soft-clay skin and realistic adult proportions inside the photorealistic environment, exactly as in the first frame. The coverall stays dark navy with the silver-grey reflective tape in exactly the same places, the Argentine flag patch on the upper left sleeve and a plain left chest with no lettering or markings; helmets, gloves and safety glasses keep their exact color and position. Faces and hairstyles do not change. Hands stay clean and anatomically correct with five fingers each, no melting, no extra fingers, no morphing. Screens, signs and objects stay blank: no readable text, letters or numbers appear anywhere in the clip.
```

**Avoid:**

```
character morphing, face change, different character, uniform change, coverall color change, reflective tape disappearing or moving, helmet or gloves changing color, extra people, new characters entering, people disappearing, extra or missing fingers, melting hands, deformed hands, text changing or garbling, added lettering or markings on the clothing, scene cut, fast camera shake, whip pan, zoom glitch, flicker, warping background, abrupt lighting jump, realistic photographic human face, flat 2D cartoon, anime, oversized head, exaggerated cartoon expressions, villain sneer, subtitles, captions, watermark, music, voice-over, lip-sync to speech, helmet falling off or removed, gloves removed, safety glasses missing, running, extra people entering, faces becoming large, flames, text
```

**Ajustes:** imagen a video (primer frame), 4 s, 16:9, 1080p, audio nativo solo ambiente. Estabilidad: **Media**.  
**Continuidad:** Último clip: cierre del video (la frase final y el título entran en posproducción).  
**Nota:** Cierre: seis figuras chicas, identidad por colores de casco. El centro queda limpio para el texto final.

## 5. Resumen de duración

| Toma | Versión | Generar | Recortar a | Estabilidad |
|---|---|---|---|---|
| 1 · SC00-01 | V01 | 4 s | 3 s | Alta |
| 2 · SC00-02 | V02 | 4 s | 4 s | Alta |
| 3 · SC00-03 | V01 | 4 s | 3 s | Media-alta |
| 4 · SC00-04 | V01 | 4 s | 4 s | Media |
| 5 · SC00-05 | V01 | 4 s | 4 s | Media-alta |
| 6 · SC00-06 | V01 | 4 s | 4 s | Alta |
| 7 · SC00-07 | V04 | 4 s | 4 s | Media-alta |
| 8 · SC00-08 | V02 | 4 s | 4 s | Media |
| 9 · SC01-09 | V02 | 4 s | 4 s | Media-alta |
| 10 · SC01-10 | V01 | 5 s | 5 s | Media-alta |
| 11 · SC01-11 | V01 | 4 s | 4 s | Media |
| 12 · SC01-12 | V01 | 4 s | 4 s | Media-baja |
| 13 · SC01-13 | V01 | 5 s | 5 s | Alta |
| 14 · SC01-14 | V01 | 4 s | 4 s | Media-alta |
| 15 · SC01-15 | V01 | 4 s | 4 s | Media-alta |
| 16 · SC01-16 | V01 | 5 s | 5 s | Media-alta |
| 17 · SC01-17 | V01 | 4 s | 4 s | Media |
| 18 · SC01-18 | V01 | 6 s | 6 s | Media-alta |
| 19 · SC02-19 | V01 | 4 s | 4 s | Media-alta |
| 20 · SC02-20 | V01 | 4 s | 4 s | Alta |
| 21 · SC02-21 | V01 | 4 s | 4 s | Alta |
| 22 · SC02-22 | V01 | 6 s | 6 s | Media |
| 23 · SC03-23 | V01 | 5 s | 5 s | Alta |
| 24 · SC03-24 | V01 | 5 s | 5 s | Alta |
| 25 · SC03-25 | V01 | 4 s | 4 s | Alta |
| 26 · SC03-26 | V01 | 5 s | 5 s | Media |
| 27 · SC03-27 | V01 | 4 s | 4 s | Media-baja |
| 28 · SC03-28 | V02 | 4 s | 4 s | Media |
| 29 · SC03-29 | V01 | 4 s | 4 s | Media |
| 30 · SC04-30 | V01 | 5 s | 5 s | Alta |
| 31 · SC04-31 | V01 | 4 s | 4 s | Media |
| 32 · SC04-32 | V01 | 4 s | 4 s | Media-alta |
| 33 · SC04-33 | V01 | 5 s | 5 s | Media-baja |
| 34 · SC04-34 | V01 | 5 s | 5 s | Media-baja |
| 35 · SC04-35 | V01 | 4 s | 4 s | Alta |
| 36 · SC05-36 | V01 | 4 s | 4 s | Media |
| 37 · SC05-37 | V01 | 4 s | 4 s | Alta |
| 38 · SC05-38 | V01 | 4 s | 4 s | Media |
| 39 · SC05-39 | V01 | 4 s | 4 s | Media |
| 40 · SC05-40 | V01 | 4 s | 4 s | Media-alta |
| 41 · SC05-41 | V01 | 5 s | 5 s | Media-baja |
| 42 · SC06-42 | V01 | 4 s | 4 s | Media-alta |
| 43 · SC06-43 | V01 | 4 s | 4 s | Media-alta |
| 44 · SC06-44 | V01 | 4 s | 4 s | Media |
| 45 · SC06-45 | V01 | 5 s | 4 s | Media |
| 46 · SC06-46 | V01 | 5 s | 5 s | Media-alta |
| 47 · SC06-47 | V01 | 4 s | 4 s | Media |
| 48 · SC07-48 | V04 | 5 s | 5 s | Media-alta |
| 49 · SC07-49 | V01 | 5 s | 5 s | Alta |
| 50 · SC07-50 | V01 | 5 s | 5 s | Media-alta |
| 51 · SC07-51 | V01 | 4 s | 4 s | Media |
| 52 · SC07-52 | V01 | 5 s | 5 s | Alta |
| 53 · SC07-53 | V01 | 4 s | 4 s | Media-alta |
| 54 · SC07-54 | V01 | 5 s | 5 s | Media-alta |
| 55 · SC07-55 | V01 | 4 s | 4 s | Alta |
| 56 · SC07-56 | V01 | 5 s | 4 s | Media |
| 57 · SC07-57 | V01 | 4 s | 4 s | Media-baja |
| 58 · SC07-58 | V01 | 4 s | 4 s | Media-baja |
| 59 · SC07-59 | V01 | 4 s | 4 s | Media-baja |
| 60 · SC08-60 | V01 | 5 s | 5 s | Baja |
| 61 · SC08-61 | V01 | 5 s | 5 s | Baja |
| 62 · SC08-62 | V01 | 5 s | 5 s | Media-alta |
| 63 · SC08-63 | V01 | 4 s | 4 s | Media |

**Total del montaje:** 273 s (4:33). **Total a generar:** 277 s por pasada (sin contar reintentos).

**Estabilidad:** Alta: 15 · Media-alta: 20 · Media: 18 · Media-baja: 8 · Baja: 2.

## 6. Checklist por clip

- [x] El prompt arranca con la frase de inicio y no describe la apariencia más allá del ancla
- [x] Ningún nombre propio en el cuerpo del prompt
- [x] Un solo movimiento de cámara, lento; sin whip pan ni corte
- [x] Timeline con 2 a 4 tramos que suman la duración generada; termina en «calm hold»
- [x] Máximo 3 personajes con acción simultánea; contacto físico descrito paso a paso
- [x] Audio solo ambiente; sin voz, sin música, sin lip-sync
- [x] Avoid estándar + específicas del clip
- [x] Sin texto legible en pantallas ni objetos; pecho izquierdo liso
- [x] Sensibles (3, 5, 12, 28, 29): sin gore, sin dolor, camilla vacía, casco a la vista
- [x] Generar 4 s o más y recortar; ajuste y modelo indicados
- [x] Continuidad con el clip siguiente anotada

**Al revisar cada clip generado:** (1) las caras no cambian, (2) el uniforme y la cinta no se mueven, (3) cascos y guantes del mismo color, (4) manos con 5 dedos, (5) la plate no se deforma, (6) no aparece texto, (7) el último segundo está quieto, (8) la luz no salta.

## 7. Preguntas abiertas

1. **Cascos y guantes de Yamila, Silvana y Sergio** `[A CONFIRMAR con HSE]`: sus hojas no muestran casco ni guantes; los frames usan los colores definidos en el archivo de first frames. Los clips heredan esa decisión.
2. **Casco puesto en el simulacro (tomas 34 y 35)** `[A CONFIRMAR con HSE]`: hoy Yamila lleva el casco azul en el pasillo, el resto va sin casco.
3. **Guantes de Gabriela en la toma 9** `[A CONFIRMAR]`: el frame V02 los muestra puestos; en el clip deben estar colgados del gancho. Si no se corrige, generar con V01 como respaldo.
4. **Humo, baliza y campana (tomas 3 a 8 y 36 a 38):** el modelo puede espesar el humo. Se pidió humo fino a la altura del techo; si el clip lo engrosa, regenerar.
5. **Pantallas animadas (12, 31, 32, 58):** son las que más riesgo tienen de generar letras. Si aparece texto dos veces, congelar la pantalla (cámara fija, sin animación interna).
6. **Clips de manos en contacto (27, 33, 44, 47, 57, 59):** si fallan dos veces, partir en dos clips más cortos.
7. **Pantallas divididas (60 y 61):** el modelo puede mover la línea divisoria. Si pasa, generar cada mitad por separado y componer en edición.
8. **Plano de la moto (48 y 50):** son los planos que se rehicieron el 20/11. Si Yamila pierde escala en el clip, regenerar o pasar a V03.
9. **Elección de modelo por clip:** Seedance 2.5 es el default; si Kling 4.0 o Gemini Omni resuelven mejor las manos o las multitudes, usarlos solo para esos clips.
