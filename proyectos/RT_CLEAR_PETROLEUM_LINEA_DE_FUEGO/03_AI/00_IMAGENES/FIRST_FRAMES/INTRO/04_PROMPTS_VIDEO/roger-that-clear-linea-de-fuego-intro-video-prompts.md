# Un paso de distancia · Intro · Prompts de video

**Roger That × Clear Petroleum · Línea de Fuego · Intro de Tomás** · 11 clips · 25/11/2026
**Frames:** `..\01_FIRST_FRAMES\` · **Clips:** guardar en `..\05_VIDEOS\` · **Estado:** los 11 clips están generados; la versión elegida de cada uno está en la **sección 12**.

El first frame es la fuente de verdad: los prompts describen solo movimiento. Todos van en 16:9, 6 s, con audio ambiente. La voz y la música se mezclan en el edit.

## 1. Orden, voz y modelo

| Clip | Frame | Locución (duración medida) | Usar | Texto sobre el video | Modelo | Créditos |
|---|---|---|---|---|---|---|
| 01 | `INTRO_01.png` | «Son las ocho de la mañana en la playa de tubos.» (3,4 s) | 4,5 s | LÍNEA DE FUEGO | MiniMax H3 Max Turbo | 240 |
| 02 | `INTRO_02.png` | «Tomás tiene veinte años y está aprendiendo el oficio.» (4,0 s) | 4,5 s | | MiniMax H3 Max Turbo | 240 |
| 03 | `INTRO_03.png` | «Arriba, una herramienta quedó sin asegurar.» (3,2 s) | 4 s | OBJETO SUELTO | MiniMax H3 Max Turbo | 240 |
| 04 | `INTRO_04_V02.png` | sin voz | 3 s | | Gemini Omni 1.2 Flash | 840 |
| 05 | `INTRO_05.png` | sin voz | 2,5 s | | MiniMax H3 Max Turbo | 240 |
| 06 | `INTRO_06.png` | sin voz | 2,5 s | | MiniMax H3 Max Turbo | 240 |
| 07 | `INTRO_07.png` | «La llave empieza a caer, justo sobre su camino.» (3,6 s) | 4 s | | MiniMax H3 Max Turbo | 240 |
| 08 | `INTRO_08.png` | «Aníbal lo ve,» (arranca la frase de 3,6 s) | 2 s | | MiniMax H3 Max Turbo | 240 |
| 08B | `INTRO_08B.png` | «no duda y detiene a Tomás.» | 3 s | ¡PARÁ! | Gemini Omni 1.2 Flash | 840 |
| 09 | `INTRO_09.png` | «La llave golpea el piso, donde Tomás iba a pisar.» (4,0 s) | 4,5 s | | MiniMax H3 Max Turbo | 240 |
| 10 | `INTRO_10.png` | «Ese lugar se llama línea de fuego. Y estuvo a un paso.» (5,2 s) | 6 s | LÍNEA DE FUEGO | MiniMax H3 Max Turbo | 240 |

- **Costo de una pasada:** 3.840 créditos con esta combinación (9 clips MiniMax × 240 + 2 clips Omni × 840). Todo en MiniMax: 11 × 240 = 2.640. Costos consultados en Magnific el 25/11.
- **Duración de la intro:** 40,5 s. El guion preveía 30 s. Sacando los clips 05 y 06 queda en 35,5 s.
- **Prueba antes de la tanda:** clips 01, 04, 07, 08B y 09 (2.400 créditos con los modelos de la tabla).
- **Si un clip sale mal:** probar una vez el otro modelo del nivel 1; después Kling 4.0; después Seedance 2.5. Avisar el costo antes de saltar.

## 2. Ajustes

| Modelo | `slug` en Magnific | Ajustes |
|---|---|---|
| MiniMax H3 Max Turbo | `minimax-video-3_0-max-turbo` | 768p · 6 s · `soundEffects: true` · frame en `keyframes.start` |
| Gemini Omni 1.2 Flash | `gemini-omni-1_2-flash` | 720p · 6 s · frame en `keyframes.start` |

Nombre de archivo: `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_INTRO_<clip>_<MODELO>_V01.mp4`.

## 3. Prompts

### Clip 01 · Playa de tubos · MiniMax
```
Start exactly from the first frame. Camera: wide shot, 24mm, low eye level, one very slow dolly-in along the gravel aisle toward the yellow platform. Timeline: 0-2s: the empty yard in the clear morning light, the camera begins to advance. 2-4.5s: it keeps advancing smoothly, the pipe racks slide gently past both edges. 4.5-6s: calm hold, only subtle environment motion. Environment motion: light wind in the dry grass, a faint trace of dust near the ground, the derrick cables barely moving; platform, stairs, pipe racks, fence and trailers stay perfectly still. Audio: ambient only, steady wind, distant machinery, no voice, no music. Keep every structure and object exactly as in the first frame. Avoid: any person appearing, animals, birds, vehicles, morphing, extra objects, any text, scene cut, flicker, fast zoom, dust cloud.
```

### Clip 02 · El joven camina por el pasillo · MiniMax
```
Start exactly from the first frame. Camera: medium-wide shot, 35mm, eye level, one slow steady pull-back that matches the pace of the young man walking toward the camera. Timeline: 0-2s: the young man with the cobalt-blue hard hat takes two relaxed natural steps forward, arms swinging gently, and glances to his side with a small smile. 2-4.5s: he keeps walking at the same calm pace and looks ahead; behind him the heavy-set man with the white hard hat keeps checking the pipes on the rack with one hand, bent slightly, never turning to the camera. 4.5-6s: the young man slows down, calm hold. Environment motion: light wind, faint dust under the boots; platform, derrick, racks, fence and trailers stay still. Audio: ambient only, boots on gravel, wind, distant machinery, no voice, no music. Keep faces, uniforms, helmets, earmuffs, gloves, glasses, gas detector and flag patches exactly as in the first frame. Avoid: morphing, face change, extra people, sliding feet, deformed hands, the heavy man walking away or turning, any text, scene cut, flicker.
```

### Clip 03 · La llave en el borde · MiniMax
```
Start exactly from the first frame. Camera: close-up, 85mm, slightly low three-quarter angle, one barely perceptible push-in toward the wrench, shallow depth of field. Timeline: 0-2s: the bare grey adjustable wrench rests on the edge of the steel deck, its jaw hanging over the void. 2-4.5s: a gust makes it shift a few millimetres outward with a tiny scrape, it rocks once and settles again, still on the edge. 4.5-6s: calm hold, it does not fall. Environment motion: the background chain sways very slightly, soft heat shimmer far away; deck, guardrail, wellhead and posts stay still. Audio: ambient only, wind, one small metallic scrape, no voice, no music. Keep the wrench exactly as in the first frame: bare grey steel, same shape and size. Avoid: the wrench falling, floating, bending or changing shape, a second tool, a hand or person entering, colour on the wrench, any text, scene cut, flicker.
```

### Clip 04 · Camina hacia la escalera · Omni
```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the young man (about 20, lean and lanky, very short skin-fade hair, slightly prominent ears, cobalt-blue hard hat); the heavy-set man (about 54, barrel-chested, round belly, clean-shaven, white hard hat). Camera: medium shot, 35mm, slightly low angle, one slow lateral tracking move to the right following the young man, deep focus. Action timeline over 6 seconds: 0-2.5s: the young man takes two calm steps toward the foot of the yellow stairs, looking ahead; behind him the heavy-set man steadies the top pipe on the rack with both gloved hands. 2.5-4.5s: the young man reaches the first step and slows; the heavy-set man keeps working without looking up. 4.5-6s: calm hold. High above them the grey wrench rests across the edge of the upper deck and trembles only very slightly. Environment motion: soft wind, the chains between the guardrails sway a little; platform, stairs and derrick stay still. Audio: ambient only, boots on gravel, a pipe touching a pipe, wind. Keep the stylized Pixar-quality 3D characters with soft-clay skin inside the photorealistic environment, exactly as in the first frame. Coveralls dark navy with silver-grey reflective tape in the same places, flag patches as in the first frame; helmets, gloves and glasses keep their colour; five fingers per hand. The wrench stays bare grey steel. Avoid: character morphing, face change, uniform change, extra people, the wrench falling or disappearing, a red grip, either man looking up, the young man climbing, deformed hands, text, scene cut, fast shake, whip pan, flicker, warping background, subtitles, watermark, music, voice-over, lip-sync.
```

### Clip 05 · Vista desde arriba · MiniMax
```
Start exactly from the first frame. Camera: high angle from the deck, 28mm, one very slow push-in toward the wrench, deep focus. Timeline: 0-2s: far below, the crouching young man lifts one grey pipe a few centimetres off the low pile and turns it, looking only at the pipes. 2-4.5s: he sets it down and reaches along the next pipe, still searching; the grey wrench on the yellow edge board rocks very slightly. 4.5-6s: calm hold. Environment motion: soft wind, faint dust on the gravel; deck grating, guardrails and pipe racks stay still. Audio: ambient only, pipes clinking, wind, no voice, no music. Keep face, uniform, helmet, gloves and the bare grey wrench exactly as in the first frame. Avoid: the young man looking up or standing, the wrench falling or moving off its place, a second person, a second wrench, deformed hands, pipes merging or passing through the hands, any text, scene cut, flicker.
```

### Clip 06 · Contrapicado, agachado · MiniMax
```
Start exactly from the first frame. Camera: low angle, 24mm, one slow gentle tilt up that keeps both the kneeling young man and the wrench above in frame. Timeline: 0-2s: the kneeling young man slides the grey pipe a little out of the rack with both gloved hands, eyes on the pipe. 2-4.5s: he adjusts his grip and keeps pulling slowly; above him the grey wrench slips two centimetres outward on the yellow edge and stops. 4.5-6s: calm hold, he has not noticed. Environment motion: soft wind, chains sway slightly; both platforms, stairs, derrick and pipe rack stay completely still. Audio: ambient only, pipe scraping, a faint metallic tick from above, wind, no voice, no music. Keep face, uniform, helmet, earmuffs, gloves, glasses and objects exactly as in the first frame. Avoid: the young man looking up or standing, the wrench falling, platforms moving or merging, extra people, deformed hands, any text, scene cut, flicker.
```

### Clip 07 · La llave empieza a caer · MiniMax
```
Start exactly from the first frame. Camera: low angle from behind the young man, 28mm, almost static with a very slow push-in toward the wrench, focus on the wrench. Timeline: 0-2s: the young man, seen from behind and soft in the foreground, takes one slow step forward, head level, unaware. 2-4s: the grey wrench on the deck edge tips further and further outward, its handle dipping. 4-6s: it slips off the edge and starts to drop in front of the platform, ahead of him, still high above his helmet. Environment motion: soft wind, the two chains sway slightly; derrick, guardrails and platform stay still. Audio: ambient only, wind, a metallic scrape as the wrench slides off, no voice, no music. Keep helmet, earmuffs, coverall and the bare grey wrench exactly as in the first frame. Avoid: the young man looking up or turning around, the wrench touching him, the wrench rising or floating, a second wrench, platform deforming, any text, scene cut, flicker.
```
Rango útil: hasta que la llave sale del borde. Si cae demasiado rápido, recortar el final.

### Clip 08 · El veterano la ve · MiniMax
```
Start exactly from the first frame. Camera: medium close-up, 85mm, low angle, light handheld. Timeline: 0-1.5s: the heavy-set man's eyes widen and his head follows the falling grey wrench; the wrench keeps dropping, turning slowly, always clear of him. 1.5-3s: he shouts and lunges toward the right with both gloved hands forward; the wrench passes out of the bottom of the frame. 3-6s: he keeps moving forward with focused urgency. Environment motion: soft wind, the chains and the hook barely move; platform, stairs and derrick stay still. Audio: ambient only, wind, a quick sharp breath, no voice, no music. Keep face, clean-shaven skin, white helmet, yellow earmuffs, glasses, golden gloves with orange pads, gas detector and flag patch exactly as in the first frame. Avoid: the wrench going up, hitting or touching him, a second wrench, extra or missing fingers, face change, moustache or beard, extra people, any text on the gas detector, scene cut, flicker.
```
Usar solo el primer tramo (0 a 2 s).

### Clip 08B · Lo detiene · Omni
```
Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting. Characters in the clip: the heavy-set man (about 54, barrel-chested, round belly, clean-shaven, white hard hat), on the left; the young man (about 20, lean and lanky, slightly prominent ears, cobalt-blue hard hat), beside him. Camera: medium shot, 35mm, slightly low angle, one slow push-in toward the outstretched hand. Action timeline over 6 seconds: 0-1.5s: the heavy-set man presses his open gloved hand firmly against the young man's upper chest and pushes him back; the young man stops and takes one step backward. 1.5-3s: the grey wrench drops in front of the stairs, more than one metre away from both of them, and hits the gravel with a small puff of dust. 3-6s: both stay still, looking at the wrench on the ground; the arm stays across; calm hold. Environment motion: soft wind, chains and hook barely move; stairs, platform and derrick stay still. Audio: ambient only, boots scraping on gravel, one metallic hit, wind. Keep the stylized Pixar-quality 3D characters with soft-clay skin inside the photorealistic environment, exactly as in the first frame. Coveralls dark navy with silver-grey reflective tape in the same places, flag patches as in the first frame; helmets, gloves and glasses keep their colour; five fingers per hand. The wrench stays bare grey steel. Avoid: character morphing, face change, swapped helmets, merged bodies, hands passing through the coverall, the wrench hitting or touching anyone, either man stepping toward the wrench, a second wrench, extra people, deformed hands, text, scene cut, fast shake, whip pan, flicker, warping background, subtitles, watermark, music, voice-over, lip-sync.
```

### Clip 09 · Golpea el piso · MiniMax
```
Start exactly from the first frame. Camera: ground-level detail shot, 85mm, completely static, shallow depth of field. Timeline: 0-1s: the grey wrench finishes its fall, the jaw strikes the gravel and a few small stones and a puff of dust jump. 1-2.5s: it bounces once, very low, and lands flat on the gravel, away from the boots. 2.5-6s: it lies completely still while the dust settles; the two brown boots stay planted; calm hold. Environment motion: settling dust, soft wind; stairs, pipes and steel frame stay still. Audio: ambient only, one heavy metallic clank on gravel, small stones, wind, no voice, no music. Keep the boots, coverall legs, reflective bands and the bare grey wrench exactly as in the first frame. Avoid: the wrench touching the boots, the wrench rising or floating at the end, a second wrench, boots moving or walking, shape change, large dust cloud, any text, scene cut, flicker.
```

### Clip 10 · A un paso · MiniMax
```
Start exactly from the first frame. Camera: medium close-up, 50mm, low angle, one slow gentle dolly-in toward the young man's face. Timeline: 0-2s: he stares up at the empty edge of the deck, lips slightly open, his chest rising with a deep breath, gloved hand resting near his chest. 2-4.5s: he slowly lowers his eyes toward the ground in front of him and swallows. 4.5-6s: he exhales and closes his mouth, relieved but serious; calm hold. Environment motion: soft wind, the chains sway slightly; derrick, hook, guardrails and platform stay still. Audio: ambient only, one deep breath, wind, distant machinery, no voice, no music. Keep face, uniform, blue helmet, earmuffs, glasses, glove, gas detector and flag patch exactly as in the first frame. Avoid: a wrench or any object appearing on the deck or falling, exaggerated expression, smiling, talking, face change, deformed hand, text on the gas detector, extra people, scene cut, flicker.
```

## 4. Qué revisar en cada clip

Rechazar si cambian caras, contextura, uniforme, cascos o guantes; aparecen o desaparecen personas; hay manos deformes u objetos que se atraviesan; aparece texto; la llave toca a alguien, cambia de forma o de color; la plataforma o la torre se deforman; o la acción no ocurre.

## 5. Continuidad: a tener en cuenta en el edit

- **Luz:** 01, 02, 03 y 05 son de mañana celeste; 04, 06, 07, 08, 08B, 09 y 10 tienen cielo rosado. Unificar con color en el edit.
- **INTRO_06** muestra dos plataformas (la de primer plano y la del pozo). Se usa porque fue la elegida; vigilar que no se muevan ni se fundan.
- **Posición de la llave:** acostada en el borde (03, 05), colgando (06, 07), en el aire (08, 08B), en el piso (09) y ausente (10). Respetar ese orden.
- **Cambio respecto del shot list:** estas tomas reemplazan a las 1 a 7 originales (ahora son 11). El shot list, el XML y las gráficas de la intro todavía no se actualizaron.

## 6. Frames

| Archivo | Origen |
|---|---|
| `INTRO_01`, `02`, `03`, `05`, `06`, `07`, `08`, `09`, `10` | Elegidos por vos (`INTRO_010` pasó a llamarse `INTRO_10`) |
| `INTRO_04_V02` | Nuevo: el `INTRO_04` con la llave gris en lugar de la roja (Nano Banana 2.1) |
| `INTRO_08B` | Nuevo: el veterano detiene al joven (Nano Banana 2.1) |
| `..\02_ALTERNATIVAS\` | Versiones descartadas y opciones extra |

Créditos gastados: 260 en frames (4 imágenes) y 2.400 en la prueba de video.

## 7. Resultado de la prueba (25/11)

Revisado por cuadros; **el audio no se revisó**.

| Clip | Archivo (en `..\05_VIDEOS\`) | Usar | Nota |
|---|---|---|---|
| 01 | `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_INTRO_01_MINIMAXH3TURBO_V01.mp4` | 0 a 4,5 s | Avance correcto; velo de polvo muy leve. |
| 04 | `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_INTRO_04_OMNI12FLASH_V01.mp4` | 0 a 3 s | Llega al pie de la escalera y se queda quieto. |
| 07 | `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_INTRO_07_MINIMAXH3TURBO_V01.mp4` | 1 a 5 s | Después de los 5,2 s la llave se agranda junto al casco: cortar antes. |
| 09 | `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_INTRO_09_MINIMAXH3TURBO_V01.mp4` | 0 a 4,5 s | Golpe, polvo y llave quieta; botas inmóviles. |
| 08B | `DESCARTADOS\..._08B_OMNI12FLASH_V01.mp4` | **No usar** | La llave cae, se vuelve a parar sola y desaparece cerca de los 2,9 s. |

### 08B · segundo intento (MiniMax, 240 créditos)
```
Start exactly from the first frame. Camera: medium shot, 35mm, slightly low angle, one slow push-in toward the outstretched hand. Timeline: 0-1.5s: the heavy-set man presses his open gloved hand against the young man's upper chest and holds him back; the young man stops and leans back; the grey wrench keeps falling straight down, well to the right of both men. 1.5-2.5s: the wrench lands once, flat on the gravel in front of the stairs, with a small puff of dust and no bounce. 2.5-6s: the wrench stays lying flat in exactly the same spot, clearly visible until the last frame; both men hold still and look at it; calm hold. Environment motion: soft wind, chains and hook barely move; stairs, platform and derrick stay still. Audio: ambient only, boots scraping on gravel, one metallic hit, wind, no voice, no music. Keep faces, uniforms, helmets, gloves, glasses and the bare grey wrench exactly as in the first frame. Avoid: the wrench disappearing, bouncing, standing upright or rising, a second wrench, the wrench touching anyone, swapped helmets, merged bodies, extra people, deformed hands, any text, scene cut, flicker.
```

## 8. Segunda prueba: Kling 4.0 Omni (25/11)

`kling-40-omni` · 720p · 6 s · 1.140 créditos por clip (5.700 en total). No acepta frame de partida: el frame va como primera referencia («Image 1 is the first frame of the video») junto con las hojas de personaje y la llave. El primer cuadro respetó los originales; en el 07 el joven arranca algo más grande. Los prompts quedaron guardados en cada creación de Magnific. Revisado por cuadros; **el audio no se revisó**.

| Clip | Elegido (en `..\05_VIDEOS\`) | Usar | Por qué |
|---|---|---|---|
| 01 | `..._01_KLING40OMNI_V01.mp4` | 0 a 4,5 s | Sin el velo de polvo de MiniMax. |
| 04 | `..._04_OMNI12FLASH_V01.mp4` | 0 a 3 s | En Kling (descartado) el joven gira y posa mirando a cámara desde 1,5 s. |
| 07 | `..._07_MINIMAXH3TURBO_V01.mp4` | 1 a 5 s | Casi igual que Kling; Kling duplica la llave cerca de los 5,5 s. |
| 08B | `..._08B_KLING40OMNI_V01.mp4` | 0 a 3,5 s | La llave cae una vez y queda en el piso; hacia los 5 s se corta el casco del veterano. |
| 09 | `..._09_KLING40OMNI_V01.mp4` | 0 a 4,5 s | La llave conserva mejor la forma y queda visible. |

Gasto total de la intro hasta acá: 260 en frames + 2.400 + 5.700 = **8.360 créditos**.

## 9. Tercera prueba: Seedance 2.5 y selección vigente (25/11)

`bytedance-seedance-pro-2.5` · 720p · 5 s · `keyframes.start` · 2.200 créditos por clip (11.000). Arranca exactamente desde el frame. Originales (H.264 4:4:4) en `..\05_VIDEOS\MASTERS\`; los `.mp4` de `..\05_VIDEOS\` son copias 4:2:0 de alta calidad para Premiere. Revisado por cuadros; **el audio no se revisó**.

| Clip | Elegido (en `..\05_VIDEOS\`) | Usar | Por qué |
|---|---|---|---|
| 01 | `..._01_SEEDANCE25_V01.mp4` | 0 a 4,5 s | Empata con Kling. |
| 04 | `..._04_SEEDANCE25_V01.mp4` | 0 a 3 s (limpio hasta 5 s) | La mejor: camina de perfil, apoya la mano en la baranda y quedan los dos en cuadro. |
| 07 | `..._07_SEEDANCE25_V01.mp4` | 0,6 a 4,6 s | La llave gira hasta quedar vertical y cae; sin duplicados. Cortar antes de que pase junto al casco. |
| 08B | `..._08B_KLING40OMNI_V01.mp4` | 0 a 3,5 s | En Seedance la llave queda de canto y se lee poco (sirve como alternativa, cascos siempre en cuadro). |
| 09 | `..._09_KLING40OMNI_V01.mp4` | 0 a 4,5 s | En Seedance la llave se afina al quedar en el piso. |

Esta tabla reemplaza las selecciones de las secciones 7 y 8. Gasto total de la intro: **19.360 créditos**.

## 10. Clips 04 y 07 con frames nuevos (25/11, noche)

El usuario cambió `INTRO_04_V02.png` (ahora **sin llave** en la plataforma) e `INTRO_07.png` (la llave ahora está **acostada** sobre el borde). Se regeneraron con Seedance 2.5 (720p, 5 s, 4.400 créditos). Revisado por cuadros; **el audio no se revisó**.

| Clip | Vigente (en `..\05_VIDEOS\`) | Usar | Nota |
|---|---|---|---|
| 04 | `..._04_SEEDANCE25_V02.mp4` | 0 a 3 s | Camina de perfil y apoya la mano en la baranda. Desde los 3 s sube un escalón. |
| 07 | `..._07_SEEDANCE25_V02.mp4` | 0,7 a 4,4 s | La llave se desliza, se vuelca y cae. Cerca de 2,5 s se ve de canto; desde 4,5 s pasa pegada al casco. |

Reemplazan a los 04 y 07 anteriores, que corresponden a los frames viejos. Los prompts quedaron en cada creación de Magnific. Gasto total de la intro: **23.760 créditos**.

## 11. Clips restantes (25/11, noche)

MiniMax H3 Max Turbo (768p, 6 s, 720 créditos en total). Revisado por cuadros; **el audio no se revisó**.

| Clip | Vigente (en `..\05_VIDEOS\`) | Usar | Nota |
|---|---|---|---|
| 03 | `..._03_MINIMAXH3TURBO_V01.mp4` | 2,7 a 6,5 s | Antes hay un velo claro a la izquierda. |
| 05 | `..._05_MINIMAXH3TURBO_V01.mp4` | 0 a 1,9 s | Desde los 2 s aparece un velo de polvo. Para llegar a 2,5 s hay que regenerarlo. |
| 06 | `..._06_MINIMAXH3TURBO_V01.mp4` | 0 a 3 s | La llave baja un poco sobre el borde; plataformas quietas. |

Después se generaron 02 (5 s), 08 (5 s) y 10 (6 s) en Seedance 2.5 (7.040 créditos). Gasto total de la intro: **31.520 créditos**.

## 12. Clips elegidos de la intro (tabla vigente)

Carpeta `..\05_VIDEOS\`; nombre completo: `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_INTRO_<archivo>.mp4`. Revisado por cuadros; **el audio no se revisó**. Esta tabla reemplaza a todas las anteriores.

| Clip | Archivo | Usar | Duración en el edit | Locución | Nota |
|---|---|---|---|---|---|
| 01 | `01_SEEDANCE25_V01` | 0 a 4,5 s | 4,5 s | 1 | Kling empata. |
| 02 | `02_SEEDANCE25_V01` | 0 a 4 s | 4 s | 2 | Desde los 3,5 s se detiene mirando a cámara. |
| 03 | `03_MINIMAXH3TURBO_V01` | 2,7 a 6,5 s | 3,8 s | 3 | Antes hay un velo claro. |
| 04 | `04_SEEDANCE25_V02` | 0 a 3 s | 3 s | | Después sube un escalón. |
| 05 | `05_MINIMAXH3TURBO_V01` | 0 a 1,9 s | 1,9 s | | Desde los 2 s, velo de polvo. |
| 06 | `06_MINIMAXH3TURBO_V01` | 0 a 3 s | 2,5 s | | |
| 07 | `07_SEEDANCE25_V02` | 0,7 a 4,4 s | 3,7 s | 4 | Desde los 4,5 s la llave pasa pegada al casco. |
| 08 | `08_SEEDANCE25_V01` | 0,5 a 3,3 s | 2 s | 5 (inicio) | Se lanza hacia adelante con las manos. |
| 08B | `08B_KLING40OMNI_V01` | 0 a 3,5 s | 3 s | 5 (final) | |
| 09 | `09_KLING40OMNI_V01` | 0 a 4,5 s | 4,5 s | 6 | |
| 10 | `10_SEEDANCE25_V01` | 0 a 6 s | 6 s | 7 | Al final queda serio, casi con el ceño fruncido, más que aliviado. |

**Duración estimada de la intro:** 38,9 s.

## 13. 08B alternativo desde `..\02_ALTERNATIVAS\INTRO_08B_ALT.png` (26/11)

Pedido por el usuario. Seedance 2.5, 720p, 5 s, 2.200 créditos. Archivo: `..\05_VIDEOS\RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_INTRO_08B_SEEDANCE25_V02.mp4` (original en `MASTERS`). La llave cae frente a la plataforma sin tocar a nadie y sale por abajo del cuadro hacia 1,9 s; los dos miran hacia abajo. Usar 0 a 3 s (limpio hasta 5 s). Revisado por cuadros; el audio no se revisó. La selección de la sección 12 no se cambió. Gasto total de la intro: **33.720 créditos**.

## 14. Primer plano de Aníbal mirando al costado, clip 07B (26/11)

- **Frame:** `..\01_FIRST_FRAMES\INTRO_07B.png` (alternativa en `..\02_ALTERNATIVAS\INTRO_07B_ALT.png`). Nano Banana 2.1, 130 créditos.
- **Video:** `..\05_VIDEOS\RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_INTRO_07B_SEEDANCE25_V01.mp4` (original en `MASTERS`). Seedance 2.5, 720p, 5 s, 2.200 créditos.
- **Usar solo 0 a 1,8 s.** Desde los 2 s gira la cabeza hacia la cámara, contra lo pedido. Tiene dos parpadeos lentos (0,7 y 1,9 s).
- Para un segundo intento: «his head stays in the same three-quarter profile for the whole clip and never turns toward the camera; his eyes keep looking off to screen right».
- Gasto total de la intro: **36.050 créditos**.

## 15. 07B vigente: mira a la derecha, preocupado (26/11)

- **Frame:** `..\01_FIRST_FRAMES\INTRO_07B_V02.png` (el anterior pasó a `..\02_ALTERNATIVAS\INTRO_07B_V01.png`). 130 créditos.
- **Video:** `..\05_VIDEOS\RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO_CLIP_INTRO_07B_SEEDANCE25_V02.mp4` (original en `MASTERS`). Seedance 2.5, 720p, 5 s, 2.200 créditos.
- **Usar 0 a 5 s.** Mantiene la mirada a la derecha; la preocupación crece y al final abre la boca. Hacia los 3,5 s aprieta la boca; el casco roza el borde superior desde ahí. Reemplaza al V01 de la sección 14. Revisado por cuadros; el audio no se revisó.
- Ubicación sugerida: entre el 07 y el 08.
- Gasto total de la intro: **38.380 créditos**.
