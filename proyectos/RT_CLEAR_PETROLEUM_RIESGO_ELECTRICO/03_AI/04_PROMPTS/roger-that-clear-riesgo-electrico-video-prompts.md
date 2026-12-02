# Riesgo Eléctrico · Prompts de video

**Estado:** las 70 tomas tienen clip. Ronda de cambios del 30/11 aplicada en 18 (ver abajo). Pendientes: 23, 37 y 51.
**Modelo:** MiniMax H3 Max (`minimax-video-3_0-max`), 16:9, 768p, primer frame, sonido ambiente (el modelo lo genera siempre).

## 1. Criterios

- El prompt describe solo movimiento: el first frame es la fuente de verdad.
- Duración: 8 s para las tomas de 5 s del shot list; 6 s para las de 3 y 4 s.
- Una cámara con un movimiento lento, una acción por tramo y final quieto.
- El equipo de bombeo se mueve solo en la toma 070. El tablero sigue cerrado en 001–053 y 067–070.
- En la 054 la manija pasa de vertical a horizontal; desde la 055 queda horizontal.
- La 059 y la 062 mantienen a Tomás fuera de la cadena.
- Audio solo ambiente: la voz y la música van en el edit.

**Si un clip sale mal:** otro intento con MiniMax H3 Max; después Google Omni 1.2 Flash, Kling 4.0 y Seedance 2.5, avisando el costo.

## 2. Plan y costo (créditos)

| Tanda | Clips | Créditos |
|---|---|---|
| Maestras | 9 | 5.280 |
| Resto | 61 | 32.160 |
| **Video completo, una versión por toma** | **70** | **37.440** |

| Toma | Shot list | Clip | Créditos | Maestra |
|---|---|---|---|---|
| 001 | 4 s | 6 s | 480 | sí |
| 002 | 5 s | 8 s | 640 | sí |
| 003 | 4 s | 6 s | 480 |  |
| 004 | 4 s | 6 s | 480 |  |
| 005 | 3 s | 6 s | 480 |  |
| 006 | 5 s | 8 s | 640 |  |
| 007 | 5 s | 8 s | 640 | sí |
| 008 | 4 s | 6 s | 480 |  |
| 009 | 4 s | 6 s | 480 | sí |
| 010 | 5 s | 8 s | 640 |  |
| 011 | 4 s | 6 s | 480 |  |
| 012 | 5 s | 8 s | 640 |  |
| 013 | 5 s | 8 s | 640 | sí |
| 014 | 5 s | 8 s | 640 |  |
| 015 | 5 s | 8 s | 640 | sí |
| 016 | 4 s | 6 s | 480 |  |
| 017 | 5 s | 8 s | 640 |  |
| 018 | 4 s | 6 s | 480 |  |
| 019 | 4 s | 6 s | 480 |  |
| 020 | 5 s | 8 s | 640 |  |
| 021 | 4 s | 6 s | 480 |  |
| 022 | 4 s | 6 s | 480 |  |
| 023 | 4 s | 6 s | 480 |  |
| 024 | 4 s | 6 s | 480 |  |
| 025 | 4 s | 6 s | 480 |  |
| 026 | 4 s | 6 s | 480 |  |
| 027 | 3 s | 6 s | 480 |  |
| 028 | 4 s | 6 s | 480 |  |
| 029 | 5 s | 8 s | 640 |  |
| 030 | 5 s | 8 s | 640 |  |
| 031 | 5 s | 8 s | 640 |  |
| 032 | 5 s | 8 s | 640 |  |
| 033 | 5 s | 8 s | 640 |  |
| 034 | 4 s | 6 s | 480 |  |
| 035 | 5 s | 8 s | 640 |  |
| 036 | 4 s | 6 s | 480 |  |
| 037 | 5 s | 8 s | 640 |  |
| 038 | 5 s | 8 s | 640 |  |
| 039 | 4 s | 6 s | 480 |  |
| 040 | 5 s | 8 s | 640 |  |
| 041 | 4 s | 6 s | 480 |  |
| 042 | 5 s | 8 s | 640 | sí |
| 043 | 4 s | 6 s | 480 |  |
| 044 | 4 s | 6 s | 480 |  |
| 045 | 4 s | 6 s | 480 |  |
| 046 | 4 s | 6 s | 480 |  |
| 047 | 4 s | 6 s | 480 |  |
| 048 | 4 s | 6 s | 480 |  |
| 049 | 5 s | 8 s | 640 |  |
| 050 | 4 s | 6 s | 480 |  |
| 051 | 5 s | 8 s | 640 | sí |
| 052 | 5 s | 8 s | 640 |  |
| 053 | 4 s | 6 s | 480 |  |
| 054 | 4 s | 6 s | 480 |  |
| 055 | 4 s | 6 s | 480 |  |
| 056 | 3 s | 6 s | 480 |  |
| 057 | 4 s | 6 s | 480 |  |
| 058 | 3 s | 6 s | 480 |  |
| 059 | 3 s | 6 s | 480 | sí |
| 060 | 4 s | 6 s | 480 |  |
| 061 | 4 s | 6 s | 480 |  |
| 062 | 4 s | 6 s | 480 |  |
| 063 | 4 s | 6 s | 480 |  |
| 064 | 4 s | 6 s | 480 |  |
| 065 | 5 s | 8 s | 640 |  |
| 066 | 4 s | 6 s | 480 |  |
| 067 | 4 s | 6 s | 480 |  |
| 068 | 4 s | 6 s | 480 |  |
| 069 | 4 s | 6 s | 480 |  |
| 070 | 4 s | 6 s | 480 |  |

## 3. Prompts

#### SC00-01 · Toma 1 · 8 s
**Locución:** «Amanece en el yacimiento, y un aparato de bombeo está detenido.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S01_V01.png`
**Cámara (shot list):** Drone, descenso lento

```
Start exactly from the first frame. Camera: high aerial wide shot, 24mm, locked-off camera hovering perfectly still, the framing never changes. Timeline: 0-3s: The woman in the white helmet, carrying the red toolbox, and the young man in the blue helmet take two or three slow steps side by side across the gravel, still small in the frame, staying in the open area to the left. 3-5s: They slow down and look toward the electrical cabinet; he lowers his raised arm. 5-8s: Both stand still. Environment motion: only the clouds drift very slowly; the whole site is shut down, a still photographic backdrop, motionless from the first frame to the last. Audio: ambient only, light wind over the open plateau, gravel under boots, no voice, no music. Keep the people, uniforms, helmets, toolbox and every object exactly as in the first frame. Avoid: morphing, extra people or objects, moving machinery, any text, letters or numbers, scene cut, flicker, camera movement, vehicles moving, the two people changing size, walking behind or in front of the machinery.
```

#### SC00-02 · Toma 2 · 8 s
**Locución:** «Tomás tiene veinte años. Norma, electricista autorizada, viene a revisar el tablero.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S02_V02.png`
**Cámara (shot list):** Steadicam suave

```
Start exactly from the first frame and end on exactly the same frame. Camera: medium shot, 50mm, slightly below eye level, locked-off tripod camera, the framing never changes. Timeline: 0-3s: The woman in the white helmet lowers the red toolbox a little toward the gravel, eyes on the cabinet; the young man in the blue helmet lowers his raised thumb and turns his eyes to the cabinet. 3-5s: Both stay calm, looking at the cabinet. 5-8s: They ease slowly back to exactly the starting pose and hold still. Environment motion: only the clouds drift very slowly; the whole site behind the two people is shut down, a still photographic backdrop, motionless from the first frame to the last. Audio: ambient only, light wind over the open plateau, gravel under boots, no voice, no music. Keep faces, uniforms, reflective tape, helmets, gloves, glasses, the toolbox and every object exactly as in the first frame. Avoid: morphing, extra people or objects, moving machinery, any text, letters or numbers, scene cut, flicker, camera movement, deformed hands, extra fingers, talking mouths, looking into the camera, the cabinet door opening, anyone touching the cabinet.
```

#### SC00-03 · Toma 3 · 6 s
**Locución:** «A simple vista, ese tablero parece apagado y tranquilo.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S03_V01.png`
**Cámara (shot list):** Dolly in lento

```
Start exactly from the first frame. Camera: close-up, 85mm, eye level, very slow dolly in toward the cabinet door. Timeline: 0-2s: The young man in the blue helmet leans his head a little closer to the cabinet from a step away, thumbs on the edges of his chest pockets, eyebrows rising with curiosity. 2-4.5s: He tilts his head slightly and keeps the relaxed half-smile. 4.5-6s: Calm hold. Environment motion: only the clouds drift very slowly; everything else behind him is a still photographic backdrop, motionless from the first frame to the last. Audio: ambient only, light wind over the open plateau, gravel under boots, no voice, no music. Keep the face, uniform, reflective tape, helmet, gloves, glasses and every object exactly as in the first frame. Avoid: morphing, extra people or objects, moving machinery, any text, letters or numbers, scene cut, flicker, fast camera movement, deformed hands, extra fingers, talking mouth, looking into the camera, the cabinet door opening, anyone touching the cabinet.
```

#### SC00-04 · Toma 4 · 8 s
**Locución:** «No hace ruido, no huele, no se mueve nada.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S04_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame and end on exactly the same frame. Camera: macro detail, 100mm, locked-off tripod camera, the framing and focus never change. Timeline: 0-3s: In the soft-focus foreground the young man in the blue helmet blinks and turns his eyes toward the latch, his gloved finger resting near his chin; his head stays in the same place. 3-5s: He holds still, thinking; nothing on the cabinet moves. 5-8s: He returns to exactly the starting expression. Environment motion: everything behind him is shut down, a still photographic backdrop, motionless from the first frame to the last. Audio: ambient only, light wind over the open plateau, no voice, no music. Keep the face, uniform, reflective tape, helmet, glove, glasses, latch, warning triangle and every object exactly as in the first frame. Avoid: morphing, extra people or objects, moving machinery, any text, letters or numbers, scene cut, flicker, camera movement, deformed hands, extra fingers, talking mouth, visible breath or vapor, the latch turning, lights or sparks, the cabinet door opening.
```

#### SC00-05 · Toma 5 · 6 s
**Locución:** «Pero puede tener tensión. Y puede matarte.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S05_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. Camera: close-up, 85mm, eye level, locked-off camera, the framing never changes. Timeline: 0-2s: The woman in the white helmet gently pushes her raised gloved palm a few centimetres forward in a calm wait gesture, her lips close. 2-4.5s: She keeps her eyes on the same point toward the right of the frame, serene and firm. 4.5-6s: Calm hold. Environment motion: only the clouds drift very slowly; everything else behind her is a still photographic backdrop, motionless from the first frame to the last. Audio: ambient only, light wind over the open plateau, gravel under boots, no voice, no music. Keep the face, uniform, reflective tape, helmet, gloves, glasses and every object exactly as in the first frame. Avoid: morphing, extra people or objects, moving machinery, any text, letters or numbers, scene cut, flicker, camera movement, deformed hands, extra fingers, talking mouth, looking into the camera, the cabinet door opening, anyone touching the cabinet.
```

#### SC00-06 · Toma 6 · 8 s
**Locución:** «Antes de tocar, los dos se detienen. Hay mucho que no se ve.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S06_V01.png`
**Cámara (shot list):** Travelling lateral

```
Start exactly from the first frame and end on exactly the same frame. Camera: medium shot, 50mm, locked-off tripod camera, the framing never changes. Timeline: 0-3s: The woman in the white helmet keeps her crouch and moves her pointing finger a little along the cabinet door from a clear distance, turning her eyes to the young man in the blue helmet. 3-6s: He nods once, hands on his thighs, and looks where she points; his feet and body stay in the same place. 6-8s: Both ease back to exactly the starting pose. Environment motion: only the clouds drift very slowly; the whole site behind the two people is shut down, a still photographic backdrop, motionless from the first frame to the last. Audio: ambient only, light wind over the open plateau, gravel under boots, no voice, no music. Keep faces, uniforms, reflective tape, helmets, gloves, glasses, the toolbox, the cabinet and every object exactly as in the first frame. Avoid: morphing, extra people or objects, moving machinery, any text, letters or numbers, scene cut, flicker, camera movement, deformed hands, extra fingers, talking mouths, visible breath or vapor, looking into the camera, the cabinet door opening, her finger touching the door.
```

#### SC01-07 · Toma 7 · 8 s
**Locución:** «La electricidad es el movimiento de cargas a través de un conductor.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S07_V01.png`
**Cámara (shot list):** Travelling por el cable

```
Start exactly from the first frame. Camera: clean 3D infographic, slow travelling that glides along the cable following the diagonal. Timeline: 0-3s: The amber points of light flow steadily in one single direction along the copper core with short motion trails. 3-6s: The flow continues at the same speed while the camera keeps gliding. 6-8s: Calm hold, only subtle environment motion. Environment motion: a few tiny floating particles; the dark teal background stays smooth and uniform. Audio: ambient only, soft low electric hum, no voice, no music. Keep the shapes, colours, translucent material and composition exactly as in the first frame. Avoid: morphing, extra people or objects, any text, letters or numbers, scene cut, flicker, fast camera movement, a realistic face, extra silhouettes, labels, arrows, points flowing backwards, sparks outside the cable, the cable bending.
```

#### SC01-08 · Toma 8 · 6 s
**Locución:** «En un rayo, millones de voltios cruzan el aire en milisegundos.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S08_V01.png`
**Cámara (shot list):** Fijo (cámara lenta en edit)

```
Start exactly from the first frame. Camera: very wide shot, 24mm, locked-off camera. Timeline: 0-2s: The distant lightning bolt flashes under the storm cell and lights the rain curtain with a faint violet glow. 2-4.5s: The flash fades, a second smaller flicker appears in the same place and the rain curtain drifts slowly. 4.5-6s: Calm hold, only subtle environment motion. Environment motion: light wind moves the dry grass and shrubs and the storm clouds drift very slowly, no dust cloud; the landscape stays empty. Audio: ambient only, wind over the open plateau, one distant low thunder, no voice, no music. Keep every shape and the composition exactly as in the first frame. Avoid: morphing, new objects, people, animals, birds, buildings, any text, letters or numbers, scene cut, fast camera movement, lightning striking the foreground, daylight jumps.
```

#### SC01-09 · Toma 9 · 6 s
**Locución:** «Imaginá agua entre dos tanques: la corriente es como el caudal.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S09_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. Camera: clean 3D infographic, front view, locked-off camera. Timeline: 0-2s: Water flows from the fuller left tank through the pipe into the right tank, with moving highlights and bubbles. 2-4.5s: The left water level sinks a little and the right level rises a little while the flow continues. 4.5-6s: Calm hold, only subtle environment motion. Environment motion: a few tiny floating particles; the dark teal background stays smooth and uniform. Audio: ambient only, soft low electric hum, no voice, no music. Keep the shapes, colours, translucent material and composition exactly as in the first frame. Avoid: morphing, extra people or objects, any text, letters or numbers, scene cut, flicker, fast camera movement, a realistic face, extra silhouettes, labels, arrows, the tanks or pipe changing shape, the valve moving, water spilling.
```

#### SC01-10 · Toma 10 · 8 s
**Locución:** «La resistencia es como un caño angosto que le dificulta el paso.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S10_V01.png`
**Cámara (shot list):** Empuje lento

```
Start exactly from the first frame. Camera: clean 3D infographic, close view, slow push in toward the narrow throat. Timeline: 0-3s: Water pushes into the narrow throat, crowding and swirling before it. 3-6s: Only a thin steady stream comes out on the other side. 6-8s: Calm hold. Environment: the dark teal background stays smooth, uniform and empty. Audio: ambient only, soft water flow and low electric hum, no voice, no music. Keep the shapes, colours, translucent glass material and composition exactly as in the first frame. Avoid: morphing, extra objects, any text, letters or numbers, scene cut, flicker, fast camera movement, labels, arrows, the pipe changing shape or bursting.
```

#### SC01-11 · Toma 11 · 6 s
**Locución:** «La intensidad se mide en amperios: más corriente, más electrones.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S11_V01.png`
**Cámara (shot list):** Travelling

```
Start exactly from the first frame. Camera: clean 3D infographic, medium view, slow travelling along the pipe toward the cable. Timeline: 0-2s: Water in the left section moves toward the cable and turns into amber points of light entering the conductor. 2-4.5s: More and more amber points crowd the conductor and move to the right. 4.5-6s: Calm hold. Environment: the dark teal background stays smooth, uniform and empty. Audio: ambient only, soft water flow and low electric hum, no voice, no music. Keep the shapes, colours, translucent glass material and composition exactly as in the first frame. Avoid: morphing, extra objects, any text, letters or numbers, scene cut, flicker, fast camera movement, labels, arrows, points flowing backwards, an explosion.
```

#### SC01-12 · Toma 12 · 8 s
**Locución:** «Y tus sentidos no te avisan: no la ves ni la escuchás.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S12_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame and end on exactly the same frame. Camera: close-up, 85mm, eye level, locked-off tripod camera, the framing never changes. Timeline: 0-3s: The young man in the blue helmet tilts his head a little further toward the cabinet with his gloved hand cupped behind his ear, eyes narrowing. 3-5s: Hearing nothing, he moves his eyes sideways and slightly raises his eyebrows. 5-8s: He eases slowly back to exactly the starting pose and holds still. Environment motion: only the clouds drift very slowly; the whole site behind him is shut down, a still photographic backdrop, motionless from the first frame to the last. Audio: ambient only, light wind over the open plateau, no voice, no music. Keep the face, uniform, reflective tape, helmet, gloves, glasses and every object exactly as in the first frame. Avoid: morphing, extra people or objects, moving machinery, any text, letters or numbers, scene cut, flicker, camera movement, deformed hands, extra fingers, talking mouth, looking into the camera, the cabinet door opening, anyone touching the cabinet.
```

#### SC01-13 · Toma 13 · 8 s
**Locución:** «No tiene olor: solo en un cortocircuito el aire se descompone y aparece ozono.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S13_V01.png`
**Cámara (shot list):** Empuje macro

```
Start exactly from the first frame. Camera: clean 3D infographic, macro, very slow push in toward the spark. Timeline: 0-3s: The small contained spark crackles between the two bare conductors. 3-6s: A faint pale haze spreads around the spark and drifts slowly upward inside the cabinet. 6-8s: Calm hold, only subtle environment motion. Environment motion: a few tiny floating particles; the dark teal background stays smooth and uniform. Audio: ambient only, soft low electric hum, no voice, no music. Keep the shapes, colours, translucent material and composition exactly as in the first frame. Avoid: morphing, extra people or objects, any text, letters or numbers, scene cut, flicker, fast camera movement, a realistic face, extra silhouettes, labels, arrows, flames, an explosion, thick dark smoke, the cabinet moving.
```

#### SC01-14 · Toma 14 · 8 s
**Locución:** «Y tu cuerpo puede actuar como circuito entre dos puntos con distinta tensión.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S14_V01.png`
**Cámara (shot list):** Dolly in

```
Start exactly from the first frame. This is an educational electrical safety animation: an abstract diagram with a smooth faceless glass mannequin, like a science museum model. Camera: medium view, slow dolly in. Timeline: 0-3s: Amber light pulses travel along the existing line from the left hand through the arm, across the glass chest and down the other arm to the second contact. 3-6s: The same pulses keep flowing along that single line while the mannequin stays still; no new lines appear. 6-8s: Calm hold. Environment: the dark teal background stays smooth, uniform and empty. Audio: ambient only, soft low electric hum, no voice, no music. Keep the shapes, colours, translucent glass material and composition exactly as in the first frame. Avoid: morphing, extra objects, any text, letters or numbers, scene cut, flicker, fast camera movement, a face, labels, arrows, bubbles, the mannequin walking, falling or letting go.
```

#### SC02-15 · Toma 15 · 8 s
**Locución:** «Riesgo eléctrico es la posibilidad de que la corriente atraviese tu cuerpo.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S15_V03.png` (recorte de la V02 a la cintura: el modelo bloqueaba el encuadre completo)
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. This is an educational electrical safety animation: an abstract diagram with a smooth faceless glass mannequin, like a science museum model, framed from the waist up. Camera: locked-off camera, side view of the diagram. Timeline: 0-3s: A thin amber light appears at the hand next to the small metal contact and enters the glass mannequin through its open palm. 3-6s: The amber light travels along the line up the arm and down through the glass chest, continuing out of the bottom of the frame, then gently repeats once. 6-8s: Calm hold. The mannequin and the metal contact stay still. Environment motion: a few tiny floating particles; the dark teal background stays smooth and uniform. Audio: ambient only, soft low electric hum, no voice, no music. Keep the shapes, colours, translucent glass material and composition exactly as in the first frame. Avoid: morphing, extra objects, any text, letters or numbers, scene cut, flicker, fast camera movement, zoom, a face, labels, arrows, sparks covering the mannequin.
```

#### SC02-16 · Toma 16 · 6 s
**Locución:** «También es riesgo un cortocircuito o un arco eléctrico.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S16_V01.png`
**Cámara (shot list):** Fijo (cámara lenta en edit)

```
Start exactly from the first frame. Camera: clean 3D infographic, macro, locked-off camera, slow motion feeling. Timeline: 0-2s: The bright arc between the two conductors crackles and wavers while molten particles float slowly outward. 2-4.5s: The arc thins and flickers, the particles keep drifting. 4.5-6s: Calm hold. Environment: the dark teal background stays smooth and uniform. Audio: ambient only, soft electric crackle and low hum, no voice, no music. Keep the shapes, colours, translucent glass material and composition exactly as in the first frame. Avoid: morphing, extra objects, any text, letters or numbers, scene cut, fast camera movement, labels, arrows, flames, an explosion, white flash filling the screen.
```

#### SC02-17 · Toma 17 · 8 s
**Locución:** «Pasa si sos conductor, formás parte del circuito y hay diferencia de potencial.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S17_V01.png`
**Cámara (shot list):** Travelling lateral

```
Start exactly from the first frame. This is an educational electrical safety animation: an abstract diagram with a smooth faceless glass mannequin, like a science museum model. Camera: wide view, slow lateral travelling. Timeline: 0-3s: Amber light pulses travel along the existing line from the upper contact into the raised hand and down through the glass body. 3-6s: The pulses leave by the supporting foot and run along the ground line, with soft halos at entry and exit; no new lines appear. 6-8s: Calm hold. The mannequin stays still. Environment: the dark teal background stays smooth, uniform and empty. Audio: ambient only, soft low electric hum, no voice, no music. Keep the shapes, colours, translucent glass material and composition exactly as in the first frame. Avoid: morphing, extra objects, any text, letters or numbers, scene cut, flicker, fast camera movement, a face, labels, arrows, bubbles, the mannequin walking or falling.
```

#### SC02-18 · Toma 18 · 6 s
**Locución:** «Si recibís una descarga, es electrización. Si te mata, es electrocución.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S18_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. This is an educational electrical safety animation: an abstract diagram with a smooth faceless glass mannequin, like a science museum model, framed from the waist up. Camera: close view, locked-off camera. Timeline: 0-2s: A single amber light pulse travels along the existing line across the glass chest and dims toward the lower right. 2-4.5s: The light fades gently while the mannequin keeps its head tilted down, calm and still. 4.5-6s: Calm hold. Environment: the dark teal background stays smooth, uniform and empty. Audio: ambient only, soft low electric hum, no voice, no music. Keep the shapes, colours, translucent glass material and composition exactly as in the first frame. Avoid: morphing, extra objects, any text, letters or numbers, scene cut, flicker, fast camera movement, a face, labels, arrows, bubbles, new lines.
```

#### SC02-19 · Toma 19 · 6 s
**Locución:** «Contacto directo: tocar una parte conductora desnuda o sin aislar.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S19_V01.png`
**Cámara (shot list):** Empuje lento

```
Start exactly from the first frame. Camera: macro detail, 100mm, slow push in. Timeline: 0-2s: The translucent glowing infographic hand moves its fingertips a little closer to the bare copper of the disconnected cable. 2-4.5s: A small amber light blooms at the contact point and the hand holds still. 4.5-6s: Calm hold. Environment motion: soft daylight from the window; the cable, pliers, orange coils and every object stay completely still. Audio: ambient only, quiet workshop room tone, no voice, no music. Keep every object, material and the composition exactly as in the first frame. Avoid: morphing, extra objects, a real human hand, a second hand, extra fingers, any text, letters or numbers, scene cut, flicker, fast camera movement, the cable moving by itself, flames.
```

#### SC02-20 · Toma 20 · 8 s
**Locución:** «Contacto indirecto: tocar un equipo que quedó con tensión por una falla.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S20_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. This is an educational electrical safety animation: an abstract diagram with a smooth faceless glass mannequin, like a science museum model. Camera: medium view, locked-off camera. Timeline: 0-3s: The glass motor glows from inside and the amber light runs from its housing along the existing line into the arm of the mannequin. 3-6s: Pulses continue along that same line down to the ground; the mannequin stays leaning and still; no new lines appear. 6-8s: Calm hold. Environment: the dark teal background stays smooth, uniform and empty. Audio: ambient only, soft low electric hum, no voice, no music. Keep the shapes, colours, translucent glass material and composition exactly as in the first frame. Avoid: morphing, extra objects, any text, letters or numbers, scene cut, flicker, fast camera movement, a face, labels, arrows, bubbles, the motor shaft spinning fast, the mannequin falling.
```

#### SC02-21 · Toma 21 · 8 s
**Locución:** «Arco eléctrico: una descarga que salta a través del aire.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S21_V01.png`
**Cámara (shot list):** Fijo (cámara lenta en edit)

```
Start exactly from the first frame and end on exactly the same frame. A science museum diagram about electricity, animated only with light. Camera: locked-off camera, the framing never changes. Timeline: 0-3s: Only the amber light arc between the two metal electrodes flickers and shimmers, with tiny sparks of light. 3-5s: The arc glows softer and dimmer. 5-8s: The arc returns to how it was at the start. Everything else, including the translucent glass statue on the right, is a completely still image. Environment: the dark teal background stays smooth, uniform and empty. Audio: ambient only, soft electric crackle and low hum, no voice, no music. Keep the shapes, colours, materials and composition exactly as in the first frame. Avoid: morphing, extra objects, any text, letters or numbers, scene cut, camera movement, the statue moving or turning, a face, labels, arrows, bubbles.
```

#### SC02-22 · Toma 22 · 6 s
**Locución:** «Y las sobrecargas pueden provocar un incendio o una explosión.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S22_V01.png`
**Cámara (shot list):** Dolly in

```
Start exactly from the first frame. Camera: clean 3D infographic, close view, slow dolly in. Timeline: 0-2s: The overloaded glass socket glows hotter from inside and thin smoke rises. 2-4.5s: A first small ember light appears and flickers. 4.5-6s: Calm hold. Environment: the dark teal background stays smooth and uniform. Audio: ambient only, soft electric buzz and crackle, no voice, no music. Keep the shapes, colours, translucent glass material and composition exactly as in the first frame. Avoid: morphing, extra objects, people, any text, letters or numbers, scene cut, fast camera movement, labels, arrows, large flames, an explosion, plugs moving by themselves.
```

#### SC02-23 · Toma 23 · 8 s
**Locución:** «Directo, indirecto, arco o incendio: reconocé el riesgo antes de acercarte.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S23_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame and end on exactly the same frame. Camera: close-up, 85mm, eye level, locked-off tripod camera, the framing never changes. Timeline: 0-3s: The young man in the blue helmet turns his head a little from the cabinet door toward someone off-frame, his gloved hand lifted at chest height. 3-5s: He presses his lips and gives one small thoughtful nod. 5-8s: He eases back to exactly the starting pose. Environment motion: only the clouds drift very slowly; the whole site behind him is shut down, a still photographic backdrop, motionless from the first frame to the last. Audio: ambient only, light wind over the open plateau, no voice, no music. Keep the face, uniform, reflective tape, helmet, gloves, glasses and every object exactly as in the first frame. Avoid: morphing, extra people or objects, moving machinery, any text, letters or numbers, scene cut, flicker, camera movement, deformed hands, extra fingers, talking mouth, visible breath or vapor, looking into the camera, the cabinet door opening, anyone touching the cabinet.
```

#### SC03-24 · Toma 24 · 6 s
**Locución:** «Con siete miliamperios, el cuerpo ya puede reaccionar por reflejo.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S24_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. This is an educational electrical safety animation: an abstract diagram of a smooth translucent glass hand and forearm, like a science museum model. Camera: macro view, locked-off camera. Timeline: 0-2s: The glass hand jerks back a short distance from the small metal contact as an amber light pulse runs along the existing line up the forearm. 2-4.5s: The hand stops, fingers spread, and the pulse fades gently. 4.5-6s: Calm hold. Environment: the dark teal background stays smooth, uniform and empty. Audio: ambient only, one soft electric snap and low hum, no voice, no music. Keep the shapes, colours, translucent glass material and composition exactly as in the first frame, with five fingers. Avoid: morphing, a second hand, extra fingers, any text, letters or numbers, scene cut, flicker, fast camera movement, labels, arrows, bubbles, the contact moving.
```

#### SC03-25 · Toma 25 · 6 s
**Locución:** «Entre diez y quince, los músculos se agarrotan y te inmovilizan.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S25_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. This is an educational electrical safety animation: an abstract diagram with a smooth faceless glass mannequin, like a science museum model, framed from the waist up. Camera: medium close view, locked-off camera. Timeline: 0-2s: The fibres inside the glass arm light up rigid and the closed hand keeps holding the vertical bar. 2-4.5s: The amber glow pulses with a very slight tremor; the hand stays closed on the bar. 4.5-6s: Calm hold. Environment: the dark teal background stays smooth, uniform and empty. Audio: ambient only, soft low electric hum, no voice, no music. Keep the shapes, colours, translucent glass material and composition exactly as in the first frame. Avoid: morphing, extra objects, any text, letters or numbers, scene cut, flicker, fast camera movement, a face, labels, arrows, bubbles, the hand opening, violent shaking, extra fingers.
```

#### SC03-26 · Toma 26 · 6 s
**Locución:** «A treinta miliamperios aparece la fibrilación ventricular, en décimas de segundo.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S26_V01.png`
**Cámara (shot list):** Empuje lento

```
Start exactly from the first frame. This is an educational electrical safety animation: an abstract medical diagram on a smooth glass mannequin torso, like a science museum model. Camera: close view, slow push in toward the schematic glass heart. Timeline: 0-2s: The schematic heart beats softly while the amber trace runs left to right, regular on the left side. 2-4.5s: On the right side the trace turns irregular and the beat of the heart becomes uneven. 4.5-6s: Calm hold. Environment: the dark teal background stays smooth, uniform and empty. Audio: ambient only, soft heartbeat pulses and low hum, no voice, no music. Keep the shapes, colours, translucent glass material and composition exactly as in the first frame. Avoid: morphing, extra objects, any text, letters or numbers, scene cut, flicker, fast camera movement, a face, labels, arrows, bubbles, a realistic bloody organ.
```

#### SC03-27 · Toma 27 · 8 s
**Locución:** «Es la principal causa de muerte.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S27_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame and end on exactly the same frame. Camera: close-up, 85mm, eye level, locked-off tripod camera, the framing never changes. Timeline: 0-3s: The woman in the white helmet keeps crouching with her hand on the toolbox lid and holds a steady serious gaze off-frame. 3-5s: She blinks once and lifts her chin very slightly. 5-8s: She eases back to exactly the starting pose. Environment motion: only the clouds drift very slowly; the whole site behind her is shut down, a still photographic backdrop, motionless from the first frame to the last. Audio: ambient only, light wind over the open plateau, no voice, no music. Keep the face, uniform, reflective tape, helmet, gloves, glasses, toolbox and every object exactly as in the first frame. Avoid: morphing, extra people or objects, moving machinery, any text, letters or numbers, scene cut, flicker, camera movement, deformed hands, extra fingers, talking mouth, smiling, visible breath or vapor, looking into the camera, the cabinet door opening, anyone touching the cabinet.
```

#### SC03-28 · Toma 28 · 8 s
**Locución:** «Según su recorrido, puede causar asfixia o paro cardiorrespiratorio.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S28_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame and end on exactly the same frame. This is a calm educational science animation: a smooth abstract glass sculpture of a figure, with no face, like a museum anatomy model, showing how a current travels as a thin line of light. Camera: medium view, locked-off camera, the framing never changes. Timeline: 0-3s: A soft pulse of amber light travels along the existing thin line from one arm across the upper body. 3-5s: The two faint schematic shapes inside the glass dim gently. 5-8s: The light returns softly to how it was at the start. The sculpture stays still in the same pose. Environment: the dark teal background stays smooth, uniform and empty, and no new lines appear. Audio: ambient only, soft low electric hum, no voice, no music. Keep the shapes, colours, translucent glass material and composition exactly as in the first frame. Avoid: morphing, extra objects, any text, letters or numbers, scene cut, flicker, camera movement, the sculpture turning, a face, labels, arrows, bubbles.
```

#### SC03-29 · Toma 29 · 8 s
**Locución:** «Después pueden aparecer quemaduras internas o superficiales y problemas cardíacos o renales.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S29_V01.png`
**Cámara (shot list):** Travelling vertical

```
Start exactly from the first frame and end on exactly the same frame. This is an educational electrical safety animation: an abstract medical diagram with a smooth faceless glass mannequin, like a science museum model. Camera: locked-off camera, the framing never changes. Timeline: 0-3s: The soft patch of light on the forearm glows, then the schematic heart glows. 3-6s: Then the two schematic kidneys light up gently one after another. 6-8s: The glow settles back to how it was at the start. The mannequin is a motionless statue: same side view, head tilted down toward its wrist, it never turns or moves from the first frame to the last. Environment: the dark teal background stays smooth, uniform and empty. Audio: ambient only, soft low electric hum, no voice, no music. Keep the shapes, colours, translucent glass material and composition exactly as in the first frame. Avoid: morphing, extra objects, any text, letters or numbers, scene cut, flicker, camera movement, the mannequin rotating or walking, a face, labels, arrows, bubbles, wounds.
```

#### SC03-30 · Toma 30 · 8 s
**Locución:** «Y la reacción involuntaria puede causar caídas, golpes o proyección de partículas.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S30_V01.png`
**Cámara (shot list):** Fijo (cámara lenta en edit)

```
Start exactly from the first frame. This is a calm educational workplace safety animation: a smooth abstract glass sculpture of a figure, with no face, on a glass ladder, like a museum model frozen in mid motion. Camera: wide view, locked-off camera, the framing never changes. Timeline: 0-3s: The thin amber line of light along the raised arm pulses softly and the small light particles float slowly outward. 3-6s: The small tool drifts a little farther away in extreme slow motion; the sculpture stays almost frozen in the same side view. 6-8s: Calm hold. Environment: the dark teal background stays smooth, uniform and empty. Audio: ambient only, soft low electric hum, no voice, no music. Keep the shapes, colours, translucent glass material and composition exactly as in the first frame. Avoid: morphing, extra objects, any text, letters or numbers, scene cut, flicker, camera movement, the sculpture turning, a face, labels, arrows, bubbles, the ladder bending.
```

#### SC03-31 · Toma 31 · 8 s
**Locución:** «Cuánto daño hace depende de la intensidad y del tiempo de contacto.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S31_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. This is an educational electrical safety animation: an abstract diagram with a smooth faceless glass mannequin, like a science museum model, next to two vertical glass gauge bars. Camera: medium view, locked-off camera. Timeline: 0-3s: An amber light pulse runs from the held contact along the existing line through the glass arm while the two vertical bars start filling. 3-6s: Both bars rise smoothly to different heights and hold. 6-8s: Calm hold. The mannequin keeps the same side view and never turns. Environment: the dark teal background stays smooth, uniform and empty. Audio: ambient only, soft low electric hum, no voice, no music. Keep the shapes, colours, translucent glass material and composition exactly as in the first frame. Avoid: morphing, extra objects, any text, letters or numbers, scene cut, flicker, fast camera movement, a face, labels, arrows, bubbles, marks on the bars.
```

#### SC03-32 · Toma 32 · 8 s
**Locución:** «La piel húmeda o lastimada resiste menos, así que el peligro crece.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S32_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. Camera: macro close-up, 85mm, locked-off camera. Timeline: 0-3s: The bare wet hand slides its fingers a little onto the crumpled towel and starts to gather it. 3-6s: Water drops glisten on the skin; the hand rests. 6-8s: Calm hold. Environment motion: soft daylight from the window; the walls, table and every object nobody holds stay completely still. Audio: ambient only, quiet workshop room tone, soft cloth sound, no voice, no music. Keep the hand with five fingers, the sleeve and every object exactly as in the first frame. Avoid: morphing, extra objects, deformed hands, extra fingers, a second hand, faces, cables, tools or electrical objects appearing, any text, scene cut, flicker, fast camera movement.
```

#### SC03-33 · Toma 33 · 8 s
**Locución:** «Y del recorrido: más órganos vitales en el camino, más peligro.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S33_V01.png`
**Cámara (shot list):** Travelling lateral

```
Start exactly from the first frame. This is an educational electrical safety animation: an abstract diagram with three smooth faceless glass mannequins, like science museum models. Camera: wide view, very slow lateral travelling. Timeline: 0-3s: Amber light pulses travel along each of the three existing lines, a different path in each mannequin. 3-6s: The central path through heart and head glows brightest. 6-8s: Calm hold. All three mannequins keep their exact poses and never turn or move. Environment: the dark teal background stays smooth, uniform and empty. Audio: ambient only, soft low electric hum, no voice, no music. Keep the shapes, colours, translucent glass material and composition exactly as in the first frame. Avoid: morphing, extra objects, any text, letters or numbers, scene cut, flicker, fast camera movement, faces, labels, arrows, bubbles, mannequins walking or merging.
```

#### SC04-34 · Toma 34 · 6 s
**Locución:** «Primera barrera, el aislamiento: cables recubiertos, herramientas aisladas y enchufes protegidos.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S34_V01.png`
**Cámara (shot list):** Travelling corto

```
Start exactly from the first frame. Camera: detail shot, 100mm, short slow travelling along the workbench. Timeline: 0-2s: The camera glides past the coil of intact cable and the pliers with insulated red handles. 2-4.5s: It settles on the protected plug and its socket. 4.5-6s: Calm hold. Environment motion: soft daylight; the walls, chains and every object stay completely still. Audio: ambient only, quiet workshop room tone, no voice, no music. Keep every object, material and the composition exactly as in the first frame. Avoid: morphing, extra objects, people, hands, animals, objects moving by themselves, the plug going into the socket, sparks, any text, scene cut, flicker, fast camera movement.
```

#### SC04-35 · Toma 35 · 8 s
**Locución:** «La puesta a tierra deriva la corriente de falla desde las partes metálicas.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S35_V01.png`
**Cámara (shot list):** Travelling vertical hacia abajo

```
Start exactly from the first frame and end on exactly the same frame. Camera: macro detail, 100mm, low angle, locked-off tripod camera, the framing and focus never change. Timeline: 0-3s: A soft warm glint of sunlight slides along the green and yellow grounding cable, from the bolted terminal toward the copper ground rod. 3-5s: The glint reaches the rod in the gravel and fades. 5-8s: Calm hold. Environment motion: dry grass stirs very slightly; everything else is shut down, a still photographic backdrop, motionless from the first frame to the last. Audio: ambient only, light wind over gravel, no voice, no music. Keep every object, material and the composition exactly as in the first frame. Avoid: morphing, extra objects, moving machinery, people, hands, animals, any text, letters or numbers, scene cut, flicker, camera movement, the cable moving, sparks, electric arcs.
```

#### SC04-36 · Toma 36 · 8 s
**Locución:** «La equipotencialidad une esas partes y evita diferencias peligrosas.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S36_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. Camera: medium shot, 50mm, eye level, locked-off tripod camera, the framing never changes. Timeline: 0-3s: The woman in the white helmet, staying in her crouch, traces the metal legs with her index finger from a clear distance, attention on the cabinet. 3-6s: Thin glowing amber infographic lines appear along the metal parts and join them; she holds her finger still. 6-8s: Calm hold, the amber lines stay lit. Environment motion: only the clouds drift very slowly; the whole site behind her is shut down, a still photographic backdrop, motionless from the first frame to the last. Audio: ambient only, light wind over the open plateau, a soft electronic glow tone, no voice, no music. Keep the face, uniform, reflective tape, helmet, gloves, glasses, cabinet and every object exactly as in the first frame. Avoid: morphing, extra people or objects, moving machinery, any text, letters or numbers, scene cut, flicker, camera movement, deformed hands, extra fingers, talking mouth, visible breath or vapor, looking into the camera, the cabinet door opening, her finger touching the cabinet.
```

#### SC04-37 · Toma 37 · 8 s
**Locución:** «Tapas, gabinetes cerrados y rejas ponen una barrera entre vos y la tensión.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S37_V01.png`
**Cámara (shot list):** Steadicam suave

```
Start exactly from the first frame. Camera: medium wide shot, 35mm, locked-off tripod camera, the framing never changes. Timeline: 0-3s: The young man in the blue helmet settles the yellow guard rail onto the gravel with both hands; the woman in the white helmet keeps her place and points to the spot with a small movement. 3-6s: He lets the rail rest and straightens a little, staying where he is; she checks the closed door with a glance. 6-8s: Calm hold. Environment motion: only the clouds drift very slowly; the whole site behind the two people is shut down, a still photographic backdrop, motionless from the first frame to the last. Audio: ambient only, light wind over the open plateau, a soft metal tap on gravel, no voice, no music. Keep faces, uniforms, reflective tape, helmets, gloves, glasses, the rail, cabinet and every object exactly as in the first frame. Avoid: morphing, extra people or objects, moving machinery, any text, letters or numbers, scene cut, flicker, camera movement, deformed hands, extra fingers, talking mouths, visible breath or vapor, looking into the camera, the cabinet door opening, anyone touching the cabinet, the rail bending.
```

#### SC04-38 · Toma 38 · 8 s
**Locución:** «La instalación va alta o fuera de alcance. Respetá las distancias de seguridad.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S38_V01.png`
**Cámara (shot list):** Dolly out

```
Start exactly from the first frame and end on exactly the same frame. Camera: very wide shot, 24mm, low angle, locked-off tripod camera, the framing never changes. Timeline: 0-3s: Far to the side, the woman in the white helmet keeps pointing up at the overhead wires and the young man in the blue helmet shades his eyes to look. 3-5s: She lowers her arm a little and both keep looking from the same safe spot. 5-8s: They ease back to exactly the starting pose. Environment motion: only the clouds drift very slowly; poles, wires and the whole site are shut down, a still photographic backdrop, motionless from the first frame to the last. Audio: ambient only, wind over the open plateau, a faint electric hum, no voice, no music. Keep the people, uniforms, helmets, poles, wires and every object exactly as in the first frame. Avoid: morphing, extra people or objects, moving machinery, any text, letters or numbers, scene cut, flicker, camera movement, wires or poles swinging, the people growing, walking or going under the line.
```

#### SC04-39 · Toma 39 · 6 s
**Locución:** «El interruptor diferencial corta la corriente automáticamente cuando detecta una fuga.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S39_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. Camera: macro detail, 100mm, locked-off camera with a very slight push in. Timeline: 0-2s: The small black lever of the circuit breaker on the rail snaps down to the off position in one clean movement. 2-4.5s: Everything holds still. 4.5-6s: Calm hold. Environment motion: soft daylight; the walls, chains, toolbox, cables, lamp and clipboard stay completely still. Audio: ambient only, one crisp mechanical click, quiet workshop room tone, no voice, no music. Keep every object, material and the composition exactly as in the first frame. Avoid: morphing, extra objects, people, hands, animals, sparks, the breaker changing shape, the lamp switching on, any text, scene cut, flicker, fast camera movement.
```

#### SC04-40 · Toma 40 · 8 s
**Locución:** «Otra opción es la baja tensión de seguridad: doce o veinticuatro voltios.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S40_V01.png`
**Cámara (shot list):** Handheld leve

```
Start exactly from the first frame. Camera: close-up, 85mm, eye level, slight handheld. Timeline: 0-3s: The woman slowly turns the switched-off portable lamp in her bare hands, tilting its cage toward someone off-frame. 3-6s: She gives a slight smile and a small nod, still holding the lamp. 6-8s: Calm hold. Environment motion: soft daylight; the walls, chains and every object nobody holds stay completely still. Audio: ambient only, quiet workshop room tone, no voice, no music. Keep her face, hair, glasses, earplug cord, uniform, reflective tape, the lamp and the white helmet on the bench exactly as in the first frame. Avoid: morphing, extra people or objects, deformed hands, extra fingers, talking mouth, looking into the camera, the lamp switching on or changing shape, any text, scene cut, flicker, fast camera movement.
```

#### SC04-41 · Toma 41 · 6 s
**Locución:** «Y todo se revisa periódicamente, para detectar fallas a tiempo.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S41_V01.png`
**Cámara (shot list):** Travelling lateral

```
Start exactly from the first frame. Camera: medium shot, 35mm, slow lateral travelling. Timeline: 0-2s: The woman slides the unplugged cable slowly through her fingers, looking closely at the insulation; the young man feeds her the coil. 2-4.5s: He leans in a little to the same spot and both keep their eyes on it. 4.5-6s: Calm hold. Environment motion: soft daylight; the walls, chains, the helmets, gloves, notebook and tools on the bench and shelf stay completely still. Audio: ambient only, quiet workshop room tone, no voice, no music. Keep faces, hair, glasses, uniforms, reflective tape, hands and objects exactly as in the first frame. Avoid: morphing, extra people or objects, deformed hands, extra fingers, talking mouths, looking into the camera, the cable stretching, merging or multiplying, helmets moving, any text, scene cut, flicker, fast camera movement.
```

#### SC05-42 · Toma 42 · 8 s
**Locución:** «Antes de intervenir, el trabajo necesita un permiso: una barrera de control.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S42_V02.png`
**Cámara (shot list):** Dolly in

```
Start exactly from the first frame. Camera: wide shot, 24mm, eye level, very slow dolly in. Timeline: 0-3s: The man leaning on the table writes on the blank form and looks up; the woman across points at a line with her index finger. 3-6s: The young man between them leans a little forward to read and nods once; the man looks back at the paper. 6-8s: Calm hold, only subtle environment motion. Environment motion: soft steady daylight; furniture, wall objects, the whiteboard and the window view stay completely still. Audio: ambient only, quiet room tone, no voice, no music. Keep faces, uniforms, reflective tape, helmets, gloves, glasses and objects exactly as in the first frame. Avoid: morphing, extra people or objects, any text, letters or numbers, scene cut, flicker, fast camera movement, deformed hands, extra fingers, exaggerated lip movement, looking into the camera, anyone putting on gloves or a helmet, people leaving or entering, text on the paper or the wall signs.
```

#### SC05-43 · Toma 43 · 6 s
**Locución:** «Ahí se define la tarea y se identifican sus peligros.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S43_V01.png`
**Cámara (shot list):** Cenital

```
Start exactly from the first frame. Camera: top-down detail, locked-off camera. Timeline: 0-2s: The pen ticks one empty box with a short stroke while the other hand holds the sheet flat. 2-4.5s: The pen moves down to the next row and stops. 4.5-6s: Calm hold. Environment motion: soft daylight; the pliers, tape, mate gourd and clipboard stay completely still. Audio: ambient only, pen scratching paper, quiet room tone, no voice, no music. Keep both hands with five fingers each, the sleeves and every object exactly as in the first frame. Avoid: morphing, extra objects, deformed hands, extra fingers, a third hand, faces, handwriting, words, letters or numbers appearing, scene cut, flicker, fast camera movement.
```

#### SC05-44 · Toma 44 · 6 s
**Locución:** «También las medidas de seguridad y quién responde por cada cosa.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S44_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. Camera: close-up, 85mm, eye level, locked-off camera. Timeline: 0-2s: The man glances up from the paper, head tilted, the pen still touching it. 2-4.5s: He gives a small explanatory nod and looks back down. 4.5-6s: Calm hold. Environment motion: soft daylight from the window; furniture, lockers, whiteboard, hanging helmet and gloves stay completely still. Audio: ambient only, quiet site office room tone, no voice, no music. Keep his face, hair, glasses, uniform, reflective tape, hands and every object exactly as in the first frame. Avoid: morphing, extra people or objects, deformed hands, extra fingers, talking mouth, looking into the camera, any text, letters or numbers, scene cut, flicker, fast camera movement.
```

#### SC05-45 · Toma 45 · 6 s
**Locución:** «José es el solicitante: coordina los trabajos y pide el permiso.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S45_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. Camera: medium shot, 35mm, eye level, locked-off camera. Timeline: 0-2s: The man slides the clipboard a little forward across the table toward someone off-frame, pen between his fingers. 2-4.5s: He keeps a direct open look at that person and waits. 4.5-6s: Calm hold. Environment motion: soft daylight from the window; furniture, chairs, lockers, extinguisher, hanging helmet and gloves stay completely still. Audio: ambient only, quiet site office room tone, clipboard sliding, no voice, no music. Keep his face, hair, glasses, uniform, reflective tape, hands and every object exactly as in the first frame. Avoid: morphing, extra people or objects, deformed hands, extra fingers, talking mouth, looking into the camera, a second person entering, any text, letters or numbers, scene cut, flicker, fast camera movement.
```

#### SC05-46 · Toma 46 · 6 s
**Locución:** «Beatriz autoriza: responde por la instalación y comprueba las condiciones.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S46_V01.png`
**Cámara (shot list):** Travelling lateral

```
Start exactly from the first frame. Camera: medium shot, 35mm, slow lateral travelling. Timeline: 0-2s: The older woman runs her finger down the form on the clipboard while the man beside her points at a section. 2-4.5s: She nods slightly, still reading. 4.5-6s: Calm hold. Environment motion: soft daylight from the window; furniture, lockers, wall cabinets, extinguisher and the objects on the table stay completely still. Audio: ambient only, quiet site office room tone, paper rustle, no voice, no music. Keep faces, hair, glasses, uniforms, reflective tape, hands and every object exactly as in the first frame. Avoid: morphing, extra people or objects, deformed hands, extra fingers, talking mouths, looking into the camera, anyone putting on gloves or a helmet, any text, letters or numbers, scene cut, flicker, fast camera movement.
```

#### SC05-47 · Toma 47 · 6 s
**Locución:** «Norma es la ejecutante: la empleada autorizada responsable de la tarea.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S47_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. Camera: close-up, 85mm, eye level, locked-off camera. Timeline: 0-2s: The woman adjusts the arm of her safety glasses with two fingers. 2-4.5s: She lowers her hand a little and nods once toward someone off-frame, keeping the white helmet under her other arm. 4.5-6s: Calm hold. Environment motion: soft daylight from the window; furniture, wall cabinets, extinguisher and table objects stay completely still. Audio: ambient only, quiet site office room tone, no voice, no music. Keep her face, hair, glasses, earplug cord, uniform, reflective tape, helmet, hands and every object exactly as in the first frame. Avoid: morphing, extra people or objects, deformed hands, extra fingers, talking mouth, looking into the camera, the glasses passing through the face, the helmet vanishing, any text, scene cut, flicker, fast camera movement.
```

#### SC05-48 · Toma 48 · 6 s
**Locución:** «Y Tomás participa: apoya a Norma, bajo su responsabilidad.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S48_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. Camera: close-up, 85mm, eye level, locked-off camera. Timeline: 0-2s: The young man shifts the blue helmet a little higher under his arm and leans in to listen. 2-4.5s: He raises his eyebrows and gives a small attentive nod. 4.5-6s: Calm hold. Environment motion: soft daylight from the window; lockers, board and table objects stay completely still. Audio: ambient only, quiet site office room tone, no voice, no music. Keep his face, hair, glasses, uniform, reflective tape, helmet, hands and every object exactly as in the first frame. Avoid: morphing, extra people or objects, deformed hands, extra fingers, talking mouth, looking into the camera, the helmet going on his head, any text, scene cut, flicker, fast camera movement.
```

#### SC05-49 · Toma 49 · 8 s
**Locución:** «Hay permisos en frío, en altura, eléctricos, radiactivos y de espacios confinados.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S49_V01.png`
**Cámara (shot list):** Dolly out

```
Start exactly from the first frame. Camera: medium shot, 35mm, slow dolly out. Timeline: 0-3s: The man presses the blank square card under his finger onto the whiteboard and keeps his fingers on it. 3-6s: He looks back over his shoulder toward the others; every card stays completely blank. 6-8s: Calm hold. Environment motion: soft daylight from the window; furniture, lockers, hanging helmet and gloves stay completely still. Audio: ambient only, quiet site office room tone, no voice, no music. Keep his face, hair, glasses, uniform, reflective tape, hands, the five cards and every object exactly as in the first frame. Avoid: morphing, extra people or objects, deformed hands, extra fingers, talking mouth, looking into the camera, new cards appearing, writing on the cards or board, any text, scene cut, flicker, fast camera movement.
```

#### SC05-50 · Toma 50 · 6 s
**Locución:** «Recién con la aprobación de Beatriz, el trabajo puede ejecutarse.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S50_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. Camera: medium shot, 35mm, side view, locked-off camera. Timeline: 0-2s: The woman with grey hair passes the clipboard across the table and the other woman takes it with both hands. 2-4.5s: They exchange a confirming look and a small nod, the single clipboard held steady. 4.5-6s: Calm hold. Environment motion: soft daylight from the window; furniture, chairs, lockers, extinguisher and table objects stay completely still. Audio: ambient only, quiet site office room tone, paper rustle, no voice, no music. Keep faces, hair, glasses, uniforms, reflective tape, hands and every object exactly as in the first frame. Avoid: morphing, extra people or objects, deformed hands, extra fingers, talking mouths, looking into the camera, the clipboard duplicating or floating, any text, scene cut, flicker, fast camera movement.
```

#### SC06-51 · Toma 51 · 8 s
**Locución:** «Para esta tarea, Norma revisa casco, anteojos, calzado y guantes dieléctricos.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S51_V01.png`
**Cámara (shot list):** Handheld leve

```
Start exactly from the first frame. Camera: close-up to medium close, 85mm, eye level, slight handheld. Timeline: 0-3s: The woman turns the red insulating glove slowly toward the window light with both bare hands, checking its surface. 3-6s: She gently squeezes the glove near the fingers and looks closely, head tilted. 6-8s: Calm hold, only subtle environment motion. Environment motion: soft daylight from the window; the walls, chains, shelves and every object nobody holds stay completely still. Audio: ambient only, quiet workshop room tone, no voice, no music. Keep faces, uniforms, reflective tape, helmets, gloves, glasses and objects exactly as in the first frame. Avoid: morphing, extra people or objects, any text, letters or numbers, scene cut, flicker, fast camera movement, deformed hands, extra fingers, talking mouths, looking into the camera, her putting the glove on, the glove changing colour, the helmet, boots or second glove moving.
```

#### SC06-52 · Toma 52 · 8 s
**Locución:** «Cada elemento dieléctrico sirve para una tensión determinada y se ensaya periódicamente.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S52_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. Camera: macro, 100mm, locked-off camera. Timeline: 0-3s: The two bare hands stretch the cuff of the red rubber glove open a little more and turn it slightly toward the light. 3-6s: The thumb taps beside the small label, which stays completely blank and white. 6-8s: Calm hold. Environment motion: soft daylight from the window; the walls, table, white helmet, second glove and boots stay completely still. Audio: ambient only, soft rubber creak, quiet workshop room tone, no voice, no music. Keep both hands with five fingers each, the sleeves, gloves and every object exactly as in the first frame. Avoid: morphing, extra objects, deformed hands, extra fingers, a third hand, faces, any text or letters on the label, the glove tearing, scene cut, flicker, fast camera movement.
```

#### SC06-53 · Toma 53 · 8 s
**Locución:** «Ahora, cinco reglas de oro para trabajar sin tensión.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S53_V01.png`
**Cámara (shot list):** Steadicam suave

```
Start exactly from the first frame. Camera: wide shot, 24mm, eye level, locked-off tripod camera, the framing never changes. Timeline: 0-3s: The woman in the white helmet takes the last small step toward the closed cabinet while pulling the red glove up over her sleeve; the young man in the blue helmet, behind and farther away, lowers the red toolbox to the gravel. 3-5s: She stops one step from the door; he stays well back. 5-8s: Both hold still. Environment motion: only the clouds drift very slowly; the whole site behind the two people is shut down, a still photographic backdrop, motionless from the first frame to the last. Audio: ambient only, light wind over the open plateau, gravel under boots, no voice, no music. Keep faces, uniforms, reflective tape, helmets, gloves, glasses, toolbox, cabinet and every object exactly as in the first frame. Avoid: morphing, extra people or objects, moving machinery, any text, letters or numbers, scene cut, flicker, camera movement, deformed hands, extra fingers, talking mouths, visible breath or vapor, looking into the camera, the cabinet door opening, anyone touching the cabinet.
```

#### SC06-54 · Toma 54 · 6 s
**Locución:** «Uno: cortar de forma efectiva todas las fuentes de tensión.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S54_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. Camera: detail shot, 100mm, locked-off camera. Timeline: 0-2s: The hand in the red glove turns the grey switch handle a quarter turn, from pointing straight up to lying horizontal, in one firm smooth movement. 2-4.5s: The hand holds the handle in the horizontal position. 4.5-6s: Calm hold. Environment motion: soft daylight; the cabinet, wiring, breakers, open door and warning triangle stay completely still. Audio: ambient only, one heavy mechanical switch clack, light wind, no voice, no music. Keep the glove with five fingers, the sleeve, the switch shape and every object exactly as in the first frame. Avoid: morphing, extra objects, deformed hands, extra fingers, a second hand, faces, a padlock or tag appearing, sparks, the switch changing shape or multiplying, any text, scene cut, flicker, camera movement.
```

#### SC06-55 · Toma 55 · 6 s
**Locución:** «Dos: bloquear los aparatos de corte y colocar la etiqueta.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S55_V01.png`
**Cámara (shot list):** Empuje macro

```
Start exactly from the first frame. Camera: macro, 100mm, very slow push in toward the switch. Timeline: 0-2s: The red gloved fingers press the single red padlock closed through the horizontal switch handle until it clicks. 2-4.5s: The other gloved hand brings the blank orange tag with its striped border a little closer and holds it by its tie; the handle stays horizontal. 4.5-6s: Calm hold. Environment motion: soft daylight; the cabinet, wiring, door and warning triangle stay completely still. Audio: ambient only, a padlock click, light wind, no voice, no music. Keep both gloved hands with five fingers each, the sleeves, the one padlock, the one flat rigid tag, the switch and every object exactly as in the first frame. Avoid: morphing, deformed hands, extra fingers, a third hand, faces, the handle moving, a second padlock or tag, any text on the tag, scene cut, flicker.
```

#### SC06-56 · Toma 56 · 8 s
**Locución:** «La etiqueta avisa a todos: peligro, no operar.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S56_V01.png`
**Cámara (shot list):** Rack focus

```
Start exactly from the first frame and end on exactly the same frame. Camera: close-up, 85mm, locked-off tripod camera, the framing and focus never change. Timeline: 0-3s: The hanging orange tag with its striped border sways very slightly in sharp focus. 3-5s: Behind it, the young man in the blue helmet blinks and leans his head a very little toward the tag; his body stays in the same place. 5-8s: He eases back to exactly the starting pose and the tag settles. Environment motion: everything behind him is shut down, a still photographic backdrop, motionless from the first frame to the last. Audio: ambient only, light wind, a faint tag tap, no voice, no music. Keep the face, uniform, helmet, gloves, toolbox, the single padlock, the single blank tag, the switch and every object exactly as in the first frame. Avoid: morphing, extra people or objects, moving machinery, any text, letters or numbers, scene cut, flicker, camera movement, a second tag or padlock, text on the tag, deformed hands, extra fingers, talking mouth, visible breath or vapor, looking into the camera, him touching the cabinet.
```

#### SC06-57 · Toma 57 · 6 s
**Locución:** «Tres: verificar la ausencia de tensión. Nunca la des por hecha.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S57_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. Camera: medium shot, 50mm, side view, locked-off camera, the framing never changes. Timeline: 0-2s: The woman holds the two test probes steady against the terminals below the locked switch, one in each red gloved hand. 2-4.5s: She lowers her eyes briefly toward the tester hanging at her hip and holds still. 4.5-6s: Calm hold. Environment motion: only the clouds drift very slowly; everything else behind her is a still photographic backdrop, motionless from the first frame to the last. Audio: ambient only, light wind over the open plateau, gravel under boots, no voice, no music. Keep the face, uniform, reflective tape, helmet, gloves, glasses, the switch handle, the orange tag, the cables and every object exactly as in the first frame. Avoid: morphing, extra people or objects, moving machinery, any text, letters or numbers, scene cut, flicker, camera movement, deformed hands, extra fingers, talking mouth, looking into the camera, the switch handle changing position, sparks, numbers on the tester screen.
```

#### SC06-58 · Toma 58 · 6 s
**Locución:** «Cuatro: poner a tierra y en cortocircuito.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S58_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. Camera: detail macro, 100mm, locked-off camera. Timeline: 0-2s: One red gloved hand holds the metal earthing clamp on its terminal while the other turns the spindle half a turn. 2-4.5s: Both hands hold; the other two clamps and the cables stay still. 4.5-6s: Calm hold. Environment motion: soft daylight; the cabinet, switch with its padlock and orange tag, wiring and door stay completely still. Audio: ambient only, a metallic ratchet creak, light wind, no voice, no music. Keep both gloved hands with five fingers each, the sleeves, the three clamps, cables, padlock, tag and every object exactly as in the first frame. Avoid: morphing, extra objects, deformed hands, extra fingers, a third hand, faces, the switch handle moving, sparks, clamps detaching, any text, scene cut, flicker, camera movement.
```

#### SC06-59 · Toma 59 · 8 s
**Locución:** «Cinco: señalizar la zona de trabajo.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S59_V03.png`
**Cámara (shot list):** Dolly out

```
Start exactly from the first frame. Camera: wide shot, 24mm, eye level, deep focus, locked-off tripod camera, the framing never changes. Timeline: 0-3s: The woman in the white helmet hooks the red and white chain onto the orange cone with her red gloves; the young man in the blue helmet, outside the chain, steadies the blank white sign on its stand. 3-5s: He checks its position and looks toward her, staying where he is; she holds her hands on the cone. 5-8s: Calm hold. Environment motion: only the clouds drift very slowly; the whole site behind the two people is shut down, a still photographic backdrop, motionless from the first frame to the last. Audio: ambient only, light wind over the open plateau, a soft plastic chain click, no voice, no music. Keep faces, uniforms, reflective tape, helmets, gloves, glasses, cones, chain, sign, cables, open cabinet and every object exactly as in the first frame. Avoid: morphing, extra people or objects, moving machinery, a second orange tag, floating objects, any text, letters or numbers, scene cut, flicker, camera movement, deformed hands, extra fingers, talking mouths, visible breath or vapor, looking into the camera, the young man crossing the chain or touching the cabinet, cones sliding, earthing cables moving.
```

#### SC06-60 · Toma 60 · 6 s
**Locución:** «El bloqueo y etiquetado sigue su procedimiento y queda registrado.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S60_V01.png`
**Cámara (shot list):** Cenital

```
Start exactly from the first frame. Camera: top-down detail, locked-off camera. Timeline: 0-2s: The bare hand with the pen draws one short straight line on an empty row of the register while the other hand holds the page. 2-4.5s: The pen moves to the end of the row and stops. 4.5-6s: Calm hold. Environment motion: soft warm light; the red padlock and the orange tag on the table stay completely still. Audio: ambient only, pen scratching paper, quiet room tone, no voice, no music. Keep both hands with five fingers each, the sleeves, the register and every object exactly as in the first frame. Avoid: morphing, extra objects, deformed hands, extra fingers, a third hand, faces, handwriting, words, letters or numbers appearing, the padlock or tag moving, scene cut, flicker, camera movement.
```

#### SC06-61 · Toma 61 · 6 s
**Locución:** «Recién con las cinco reglas cumplidas, Norma empieza a trabajar.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S61_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. Camera: close-up, 85mm, three-quarter view, locked-off camera, the framing never changes. Timeline: 0-2s: The woman brings the insulated red-handled pliers a little deeper into the work area, leaning in, eyes on the task. 2-4.5s: She closes the pliers gently and breathes out calmly. 4.5-6s: Calm hold. Environment motion: only the clouds drift very slowly; everything else behind her is a still photographic backdrop, motionless from the first frame to the last. Audio: ambient only, light wind over the open plateau, a soft metallic click, no voice, no music. Keep the face, uniform, reflective tape, helmet, gloves, glasses, the pliers, the clamps, the switch handle, the orange tag and every object exactly as in the first frame. Avoid: morphing, extra people or objects, moving machinery, any text, letters or numbers, scene cut, flicker, camera movement, deformed hands, extra fingers, talking mouth, looking into the camera, the switch handle changing position, sparks, the clamps or tag moving.
```

#### SC06-62 · Toma 62 · 8 s
**Locución:** «Tomás la apoya desde afuera, sin intervenir.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S62_V01.png`
**Cámara (shot list):** Travelling lateral

```
Start exactly from the first frame and end on exactly the same frame. Camera: medium wide shot, 35mm, locked-off tripod camera, the framing never changes. Timeline: 0-3s: The young man in the blue helmet, kneeling outside the chain, moves one hand a little over the open red toolbox; the woman keeps working inside the cabinet with her back to us, small hand movements only. 3-5s: He looks up toward her and stays kneeling exactly where he is. 5-8s: Both ease back to exactly the starting pose. Environment motion: only the clouds drift very slowly; the whole site behind them is shut down, a still photographic backdrop, motionless from the first frame to the last. Audio: ambient only, light wind over the open plateau, soft metal tool sounds, no voice, no music. Keep faces, uniforms, reflective tape, helmets, gloves, toolbox, cones, chain, sign, cables, cabinet and every object exactly as in the first frame. Avoid: morphing, extra people or objects, moving machinery, any text, letters or numbers, scene cut, flicker, camera movement, deformed hands, extra fingers, talking mouths, visible breath or vapor, looking into the camera, the young man crossing the chain or touching the cabinet, sparks, cones or chain moving.
```

#### SC07-63 · Toma 63 · 6 s
**Locución:** «Error: sumar adaptadores al tomacorriente. Correcto: evitar la sobrecarga.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S63_V01.png`
**Cámara (shot list):** Pantalla dividida

```
Start exactly from the first frame. Camera: split screen, locked-off camera, the vertical dividing line stays fixed. Timeline: 0-2s: On the left, the overloaded plug adapters heat with a faint warm glow and one cable sags slightly. 2-4.5s: The faint glow on the left pulses gently; on the right, the single plug stays completely still and neat. 4.5-6s: Calm hold. Environment motion: soft light; the walls stay completely still. Audio: ambient only, low electric buzz, no voice, no music. Keep every plug, socket, cable and the composition exactly as in the first frame. Avoid: morphing, extra objects, people, hands, animals, flames, smoke clouds, the plugs changing shape or type, the divider moving, any text, scene cut, flicker, camera movement.
```

#### SC07-64 · Toma 64 · 6 s
**Locución:** «Error: emparchar un cable dañado. Correcto: revisarlo y reemplazarlo.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S64_V01.png`
**Cámara (shot list):** Pantalla dividida

```
Start exactly from the first frame. Camera: split screen, very slow push in on both halves, the vertical dividing line stays fixed. Timeline: 0-2s: On the left, the loose end of the black tape on the damaged cable lifts very slightly. 2-4.5s: On the right, the new coiled cable stays intact and still. 4.5-6s: Calm hold. Environment motion: soft daylight; walls, chains, tables and every object stay completely still. Audio: ambient only, quiet workshop room tone, no voice, no music. Keep every object, material and the composition of both halves exactly as in the first frame. Avoid: morphing, extra objects, people, hands, animals, sparks, the divider moving, any text, scene cut, flicker, fast camera movement.
```

#### SC07-65 · Toma 65 · 8 s
**Locución:** «Error: usar equipos con cables en charcos o estando mojado. Correcto: no usarlos.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S65_V01.png`
**Cámara (shot list):** Pantalla dividida

```
Start exactly from the first frame. Camera: split screen, locked-off camera, the vertical dividing line stays fixed. Timeline: 0-3s: On the left, soft ripples cross the puddle around the unplugged orange cord. 3-6s: On the right, the dry coiled cord and the switched-off lamp stay completely still. 6-8s: Calm hold. Environment: light wind barely moves the clouds; the trailers, signs, cones and the distant machinery are shut down and frozen like a photograph. Audio: ambient only, light wind, soft water ripple, no voice, no music. Keep every object and the composition of both halves exactly as in the first frame. Avoid: morphing, extra objects, people, hands, animals, birds, sparks, the lamp switching on, the cord moving by itself, the divider moving, any text, scene cut, flicker, camera movement.
```

#### SC07-66 · Toma 66 · 6 s
**Locución:** «Error: anular un sistema de seguridad. Correcto: no manipularlo jamás.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S66_V01.png`
**Cámara (shot list):** Pantalla dividida

```
Start exactly from the first frame. Camera: split screen, locked-off camera, the vertical dividing line stays fixed. Timeline: 0-2s: On the left, a soft red warning glow rises gently around the bridged breaker. 2-4.5s: On the right, the intact breaker with its cover stays completely still. 4.5-6s: Calm hold. Environment motion: soft daylight; walls, toolbox, cables, pliers and rail stay completely still. Audio: ambient only, low electric buzz, quiet workshop room tone, no voice, no music. Keep every object, material and the composition of both halves exactly as in the first frame. Avoid: morphing, extra objects, people, hands, animals, sparks, the copper wire moving, the breakers changing shape, the divider moving, any text or letters, scene cut, flicker, camera movement.
```

#### SC07-67 · Toma 67 · 8 s
**Locución:** «Sin formación ni autorización, no hagas trabajos en instalaciones eléctricas.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S67_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. Camera: medium wide shot, 35mm, eye level, locked-off tripod camera, the framing never changes. Timeline: 0-3s: The young man in the blue helmet holds his open hand to give way as the woman in the white helmet takes one small step past him toward the coned zone, carrying the toolbox. 3-5s: She nods to him and stops in front of the chain; he stays back. 5-8s: Both hold still. Environment motion: only the clouds drift very slowly; the whole site behind the two people is shut down, a still photographic backdrop, motionless from the first frame to the last. Audio: ambient only, light wind over the open plateau, gravel under boots, no voice, no music. Keep faces, uniforms, reflective tape, helmets, gloves, glasses, toolbox, cones, chain, cabinet and every object exactly as in the first frame. Avoid: morphing, extra people or objects, moving machinery, any text, letters or numbers, scene cut, flicker, camera movement, deformed hands, extra fingers, talking mouths, visible breath or vapor, looking into the camera, the cabinet door opening, anyone touching the cabinet, cones or chain moving, anyone crossing the chain.
```

#### SC07-68 · Toma 68 · 6 s
**Locución:** «Antes de empezar, considerá que todo conductor lleva corriente.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S68_V01.png`
**Cámara (shot list):** Dolly in lento

```
Start exactly from the first frame. Camera: close-up, 85mm, eye level, very slow dolly in toward the cabinet door. Timeline: 0-2s: The young man in the blue helmet tugs the cuff of one glove tight with the other hand, eyes on that glove. 2-4.5s: He lowers his hands a little and turns a calm attentive look to the cabinet door. 4.5-6s: Calm hold. Environment motion: only the clouds drift very slowly; everything else behind him is a still photographic backdrop, motionless from the first frame to the last. Audio: ambient only, light wind over the open plateau, glove fabric, no voice, no music. Keep the face, uniform, reflective tape, helmet, the two gloves, glasses and every object exactly as in the first frame. Avoid: morphing, extra people or objects, moving machinery, any text, letters or numbers, scene cut, flicker, fast camera movement, deformed hands, extra fingers, a third hand, a third glove, talking mouth, looking into the camera, the cabinet door opening, anyone touching the cabinet.
```

#### SC07-69 · Toma 69 · 8 s
**Locución:** «Si no lo verificaste, considerá que tiene tensión.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S69_V01.png`
**Cámara (shot list):** Fijo

```
Start exactly from the first frame. Camera: medium shot, 50mm, eye level, locked-off tripod camera, the framing never changes. Timeline: 0-3s: The woman in the white helmet and the young man in the blue helmet stand relaxed facing the camera, she holding the closed toolbox; he shifts his weight very slightly. 3-6s: Both keep looking into the lens with a calm confident expression and blink naturally. 6-8s: Calm hold, still looking into the lens. Environment motion: only the clouds drift very slowly; the whole site behind the two people is shut down, a still photographic backdrop, motionless from the first frame to the last. Audio: ambient only, light wind over the open plateau, no voice, no music. Keep faces, uniforms, reflective tape, helmets, gloves, glasses, toolbox, cabinet and every object exactly as in the first frame. Avoid: morphing, extra people or objects, moving machinery, any text, letters or numbers, scene cut, flicker, camera movement, deformed hands, extra fingers, talking mouths, visible breath or vapor, the cabinet door opening, anyone touching the cabinet.
```

#### SC07-70 · Toma 70 · 6 s
**Locución:** «Permiso, bloqueo y verificación. Así se trabaja y así se vuelve.»
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S70_V01.png`
**Cámara (shot list):** Dolly out

```
Start exactly from the first frame. Camera: high aerial wide shot, 24mm, slow rising dolly out. Timeline: 0-2s: The woman in the white helmet and the young man in the blue helmet walk away side by side along the gravel, talking calmly, small in the frame; the pumping unit beam rocks slowly and steadily. 2-4.5s: They keep walking as the view widens; the pumping unit keeps its slow rhythm. 4.5-6s: Steady continuation, no new action. Environment motion: light wind moves the dry grass, clouds drift very slowly, no dust cloud; only the two walkers and the pumping unit move. Audio: ambient only, light wind over the open plateau, gravel under boots, a slow pumping unit rhythm, no voice, no music. Keep faces, uniforms, reflective tape, helmets, gloves and objects exactly as in the first frame. Avoid: morphing, extra people or objects, any text, letters or numbers, scene cut, flicker, fast camera movement, vehicles moving, the two people changing size abruptly, the cabinet opening, the pumping unit deforming.
```

## 4. Resultado de las maestras (27/11)

Revisión por cuadros sueltos; el audio no se escuchó.

| Toma | Clip | Estado | Observación |
|---|---|---|---|
| 001 | 6 s | Descartada | El equipo de bombeo se mueve y la locución dice que está detenido. |
| 002 | 8 s | Descartada | Los contrapesos y el balancín del equipo de bombeo se mueven. El resto está bien. |
| 007 | 8 s | Utilizable | |
| 009 | 6 s | Utilizable de 0 a 3 s | Después los tanques se nivelan y el flujo se corta. |
| 013 | 8 s | Utilizable | El arco toma forma de anillo en la mitad del clip. |
| 015 | 8 s | Sin clip | Dos intentos bloqueados como contenido sensible (sin cargo). |
| 042 | 8 s | Utilizable | |
| 051 | 8 s | Utilizable de 0 a 3,5 s | Después el guante se retuerce; al final una bota cambia de color. |
| 059 | 6 s | Descartada | El equipo de bombeo se mueve y la tarjeta se deforma: parece una llama. |

**Créditos de la primera tanda:** 4.640 (6 s: 480 · 8 s: 640). Los dos intentos bloqueados de la 015 no se cobraron.

### Reintentos (27/11)

| Toma | Clip | Versión | Estado | Observación |
|---|---|---|---|---|
| 001 | 6 s | V02 | Descartada | El balancín del equipo de bombeo vuelve a oscilar desde los 2 s, aprox. |
| 002 | 8 s | V02 | Descartada | El balancín y los contrapesos vuelven a moverse. El resto está bien. |
| 015 | 8 s | V01 | Utilizable de 0 a 4,5 s | La línea se apaga y vuelve a entrar desde el contacto. Desde los 4,5 s aparece un segundo recorrido en el torso, y hay burbujas en el fondo. |
| 059 | 6 s | V02 | Descartada | El equipo de bombeo se mueve, la tarjeta se deforma y desde los 3,5 s aparece una segunda sobre la puerta. |

**Créditos de los reintentos:** 2.240. **Total de video:** 6.880.

Las descartadas están en la carpeta `DESCARTADOS/` de cada duración. Los clips salen en 1344×768; los pedidos de 6 s duran 6,58 s.

**Equipo de bombeo:** MiniMax H3 Max lo movió en los 6 intentos de campo (01, 02 y 59), con el pedido en negativo y también descrito en positivo («shut down and frozen like a photograph…»). Siguiente escalón: Google Omni 1.2 Flash (1.120 por clip), probando primero una toma, antes de generar el resto de las tomas de campo.

### Tanda sin equipo de bombeo (27/11)

42 tomas pedidas: las que no muestran el equipo de bombeo, más la 070 (ahí se mueve a propósito) y la 065 (se ve diminuto). Salieron 39 y el modelo bloqueó 3 como contenido sensible, sin cargo. Revisión por 8 cuadros por clip; el audio no se escuchó. En la sección 3 figuran los prompts usados.

| Toma | Estado | Observación |
|---|---|---|
| 010 | Utilizable de 0 a 4 s | Después se corta el flujo de la izquierda. La toma dura 5 s. |
| 021, 028, 030 | Sin clip | Bloqueadas por el filtro (maniquí de cuerpo entero o medio). |
| 029 | Descartada | El maniquí gira hasta quedar de frente y aparece una cara. |
| 039 | Utilizable con retoque | Desde el primer segundo y medio, aprox., aparecen letras rojas diminutas en el interruptor. |
| 049 | Utilizable de 0 a 3,5 s | Después mira a cámara. La toma dura 5 s. |
| 054 | Utilizable con reencuadre | El equipo de bombeo se mueve en el borde izquierdo: ampliar al 118 % encuadrando a la derecha. |

El resto de la tanda quedó utilizable.

**Sin generar (se ve el equipo de bombeo):** 003, 004, 005, 006, 012, 023, 027, 035, 036, 037, 038, 053, 056, 057, 061, 062, 067, 068 y 069. En 003, 005, 057, 061 y 068 asoma solo por el borde izquierdo y se puede sacar reencuadrando.

**Créditos de esta tanda:** 20.640. **Total de video:** 27.520.

### Equipo de bombeo al borde (27/11)

Tomas 003, 005, 057, 061 y 068. El equipo se movió en las 5, así que se saca reencuadrando en el edit: ampliar con el cuadro anclado **arriba a la derecha**. Probado sobre cuadros de cada clip. La imagen sale de 1344×768, así que con la ampliación queda algo más blanda.

| Toma | Ampliar | Observación |
|---|---|---|
| 003 | 114 % | La bandera de la manga queda casi toda fuera. |
| 005 | 114 % | La bandera queda fuera. Cierto velo de polvo en la torre hacia el final. |
| 057 | 119 % | Usar la V02: la V01 prende la pantalla del medidor con números inventados desde los 2,6 s. En la V02 la pantalla queda apagada (retoque local, sin créditos). |
| 061 | 110 % | Usar hasta 3,5 s: desde los 3,7 s sale vapor de la boca. La toma dura 4 s. |
| 068 | 116 % | La bandera queda fuera y la orejera se corta en parte. |

**Quedan sin generar (14):** 004, 006, 012, 023, 027, 035, 036, 037, 038, 053, 056, 062, 067 y 069.

**Créditos de estas 5:** 2.400. **Total de video:** 29.920.

### Las 21 que faltaban (30/11)

MiniMax H3 Max, 8 s, 768p (no ofrece 720p). 640 créditos por toma. Salieron las 21, incluida la 021, que el filtro venía bloqueando. Con el mismo cuadro como inicio y final: 002, 004, 006, 012, 021, 023, 027, 028, 029, 035, 038, 056, 062.

**Equipo de bombeo.** Se siguió moviendo en las 17 tomas donde aparece, también con cuadro final igual al inicial. Se congeló en local, sin créditos: dentro de un contorno dibujado a mano se pegan los píxeles del primer cuadro del mismo clip, con borde suave. Requiere cámara fija, así que se pidió cámara fija en todas. La versión nueva (V02 o V04) es la que se usa; la anterior queda guardada. En 059 y 062 Tomás pasaba por delante del equipo y quedó quieto junto con él.

| Toma | Observación |
|---|---|
| 023 | Entre el segundo 1 y el 5,5 mira a cámara. El rango limpio (5,6 a 8 s) no alcanza para los 4 s de la toma: regenerar. |
| 036 | Desde los 2 s el dedo se acerca y salen chispas desde la mano, como si tocara. El rango limpio no alcanza para los 4 s: regenerar. |

**Cambios de cámara respecto del shot list** (hacerlos en el edit): 001 drone, 002 steadicam, 006 travelling, 029 travelling vertical, 035 tilt, 037 steadicam, 038 dolly out, 053 steadicam, 056 rack focus, 059 dolly out y 062 travelling quedaron con cámara fija.

**Créditos de esta tanda:** 13.440. **Total de video:** 43.360.

### Segundo prompt de la 015 (también bloqueado)

```
Start exactly from the first frame. This is an educational electrical safety animation: an abstract diagram with a smooth glass mannequin, like a science museum model. Camera: locked-off camera, front view of the diagram. Timeline: 0-3s: A thin amber light appears at the small metal contact and enters the glass mannequin through its open hand. 3-6s: The amber light travels along the line up the arm and down through the glass body, then gently repeats once. 6-8s: Calm hold. The mannequin stays still. Environment motion: a few tiny floating particles; the dark teal background stays smooth and uniform. Audio: ambient only, soft low electric hum, no voice, no music. Keep the shapes, colours, translucent glass material and composition exactly as in the first frame. Avoid: morphing, extra objects, any text, letters or numbers, scene cut, flicker, fast camera movement, a face, labels, arrows, sparks covering the mannequin.
```

## Ronda de cambios 30/11 · Kling 4.0 Omni

Pedida con markers en los clips Rose. 18 tomas en `kling-40-omni`, 720p, 16:9, con el first frame como referencia («Image 1»).
Imágenes nuevas (Nano Banana 2.1): 22, 34, 37, 49 y 63 (`FIRST_FRAME_S##_V02`). Reintentos por corte dentro del clip: 2 y 45.
Créditos: 650 de imágenes y 22.800 de video (20 clips). Pedir en el prompt «one single continuous take, no cuts»: sin eso Kling corta a mitad de clip.
El equipo de bombeo se movió en 2, 3, 5, 36, 37 y 61.

| 64 | `CAMBIOS_2026-11-30/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S64_KLING40OMNI_V02.mp4` | completo | Kling 4.0 Omni 720p.  || 63 | `CAMBIOS_2026-11-30/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S63_KLING40OMNI_V02.mp4` | completo | Kling 4.0 Omni 720p.  || 61 | `CAMBIOS_2026-11-30/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S61_KLING40OMNI_V02_QUIETO.mp4` | completo | Kling 4.0 Omni 720p. Equipo de bombeo congelado en local. || 52 | `CAMBIOS_2026-11-30/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S52_KLING40OMNI_V02.mp4` | completo | Kling 4.0 Omni 720p.  || 49 | `CAMBIOS_2026-11-30/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S49_KLING40OMNI_V02.mp4` | completo | Kling 4.0 Omni 720p.  || 45 | `CAMBIOS_2026-11-30/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S45_KLING40OMNI_V03.mp4` | completo | Kling 4.0 Omni 720p.  || 37 | `CAMBIOS_2026-11-30/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S37_KLING40OMNI_V03.mp4` | completo | Kling 4.0 Omni 720p. El equipo de bombeo se mueve al principio: candidata a regenerar. || 36 | `CAMBIOS_2026-11-30/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S36_KLING40OMNI_V03_QUIETO.mp4` | completo | Kling 4.0 Omni 720p. Equipo de bombeo congelado en local. || 34 | `CAMBIOS_2026-11-30/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S34_KLING40OMNI_V02.mp4` | completo | Kling 4.0 Omni 720p. Tiene un corte interno a los 4 s (pasa al detalle del enchufe). || 30 | `CAMBIOS_2026-11-30/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S30_KLING40OMNI_V02.mp4` | completo | Kling 4.0 Omni 720p.  || 22 | `CAMBIOS_2026-11-30/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S22_KLING40OMNI_V02.mp4` | completo | Kling 4.0 Omni 720p.  || 9 | `CAMBIOS_2026-11-30/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S09_KLING40OMNI_V02_COLOR.mp4` | completo | Kling 4.0 Omni 720p. Color del fondo corregido en local. || 6 | `CAMBIOS_2026-11-30/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S06_KLING40OMNI_V03.mp4` | completo | Kling 4.0 Omni 720p.  || 5 | `CAMBIOS_2026-11-30/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S05_KLING40OMNI_V02_REENCUADRE.mp4` | completo | Kling 4.0 Omni 720p. Reencuadre 115 % para sacar el equipo de bombeo. || 4 | `CAMBIOS_2026-11-30/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S04_KLING40OMNI_V03.mp4` | completo | Kling 4.0 Omni 720p.  || 3 | `CAMBIOS_2026-11-30/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S03_KLING40OMNI_V02_REENCUADRE.mp4` | completo | Kling 4.0 Omni 720p. Reencuadre 113 % para sacar el equipo de bombeo. || 2 | `CAMBIOS_2026-11-30/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S02_KLING40OMNI_V06_QUIETO.mp4` | completo | Kling 4.0 Omni 720p. Equipo de bombeo congelado en local desde los 3,3 s. || 1 | `CAMBIOS_2026-11-30/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S01_KLING40OMNI_V05.mp4` | completo | Kling 4.0 Omni 720p.  |## Clips finales
| Toma | Archivo (en `03_AI/01_VIDEOS/`) | Usar | Nota |
|---|---|---|---|
| 1 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S01_MINIMAXH3MAX_V04.mp4` | 8 s | Cámara fija: hacer la bajada con un acercamiento en el edit. Equipo congelado. |
| 2 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S02_MINIMAXH3MAX_V04.mp4` | 8 s | Equipo congelado. |
| 3 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S03_MINIMAXH3MAX_V01.mp4` | 6 s | Ampliar al 114 % anclado arriba a la derecha. |
| 4 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S04_MINIMAXH3MAX_V02.mp4` | 8 s | Equipo congelado. |
| 5 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S05_MINIMAXH3MAX_V01.mp4` | 6 s | Ampliar al 114 % anclado arriba a la derecha. |
| 6 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S06_MINIMAXH3MAX_V02.mp4` | 8 s | Equipo congelado. |
| 7 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S07_MINIMAXH3MAX_V01.mp4` | 8 s | |
| 8 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S08_MINIMAXH3MAX_V01.mp4` | 6 s | El rayo se ve al principio. |
| 9 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S09_MINIMAXH3MAX_V01.mp4` | 0 a 3 s | Desde los 3 s el flujo se corta. |
| 10 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S10_MINIMAXH3MAX_V01.mp4` | 0 a 4 s | Después se corta el flujo. |
| 11 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S11_MINIMAXH3MAX_V01.mp4` | 6 s |  |
| 12 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S12_MINIMAXH3MAX_V02.mp4` | 8 s | Equipo congelado. |
| 13 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S13_MINIMAXH3MAX_V01.mp4` | 8 s | |
| 14 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S14_MINIMAXH3MAX_V01.mp4` | 0 a 5.5 s | Después la corriente se apaga. |
| 15 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S15_MINIMAXH3MAX_V01.mp4` | 0 a 4.5 s | Desde los 4,5 s aparece un segundo recorrido. |
| 16 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S16_MINIMAXH3MAX_V01.mp4` | 6 s |  |
| 17 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S17_MINIMAXH3MAX_V01.mp4` | 8 s |  |
| 18 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S18_MINIMAXH3MAX_V01.mp4` | 6 s | El pulso termina a los 3 s. |
| 19 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S19_MINIMAXH3MAX_V01.mp4` | 6 s |  |
| 20 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S20_MINIMAXH3MAX_V01.mp4` | 8 s |  |
| 21 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S21_MINIMAXH3MAX_V01.mp4` | 8 s |  |
| 22 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S22_MINIMAXH3MAX_V01.mp4` | 6 s |  |
| 23 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S23_MINIMAXH3MAX_V02.mp4` | 5.6 a 8 s | Antes mira a cámara. La toma dura 4 s: regenerar. |
| 24 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S24_MINIMAXH3MAX_V01.mp4` | 6 s |  |
| 25 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S25_MINIMAXH3MAX_V01.mp4` | 6 s |  |
| 26 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S26_MINIMAXH3MAX_V01.mp4` | 6 s |  |
| 27 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S27_MINIMAXH3MAX_V02.mp4` | 8 s | Equipo congelado. |
| 28 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S28_MINIMAXH3MAX_V01.mp4` | 8 s |  |
| 29 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S29_MINIMAXH3MAX_V02.mp4` | 8 s |  |
| 30 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S30_MINIMAXH3MAX_V01.mp4` | 8 s |  |
| 31 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S31_MINIMAXH3MAX_V01.mp4` | 8 s |  |
| 32 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S32_MINIMAXH3MAX_V01.mp4` | 8 s |  |
| 33 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S33_MINIMAXH3MAX_V01.mp4` | 8 s | El recorrido de la izquierda se apaga por momentos. |
| 34 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S34_MINIMAXH3MAX_V01.mp4` | 6 s |  |
| 35 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S35_MINIMAXH3MAX_V02.mp4` | 8 s | Equipo congelado. |
| 36 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S36_MINIMAXH3MAX_V02.mp4` | 0 a 2 s | Desde los 2 s salen chispas desde la mano. La toma dura 4 s: regenerar. |
| 37 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S37_MINIMAXH3MAX_V02.mp4` | 8 s | Equipo congelado. |
| 38 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S38_MINIMAXH3MAX_V02.mp4` | 8 s | Equipo congelado. |
| 39 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S39_MINIMAXH3MAX_V01.mp4` | 6 s | Tapar en el edit las letras rojas diminutas del interruptor. |
| 40 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S40_MINIMAXH3MAX_V01.mp4` | 8 s |  |
| 41 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S41_MINIMAXH3MAX_V01.mp4` | 6 s |  |
| 42 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S42_MINIMAXH3MAX_V01.mp4` | 8 s | |
| 43 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S43_MINIMAXH3MAX_V01.mp4` | 6 s |  |
| 44 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S44_MINIMAXH3MAX_V01.mp4` | 6 s |  |
| 45 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S45_MINIMAXH3MAX_V01.mp4` | 6 s |  |
| 46 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S46_MINIMAXH3MAX_V01.mp4` | 6 s |  |
| 47 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S47_MINIMAXH3MAX_V01.mp4` | 6 s |  |
| 48 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S48_MINIMAXH3MAX_V01.mp4` | 6 s |  |
| 49 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S49_MINIMAXH3MAX_V01.mp4` | 0 a 3.5 s | Después mira a cámara. |
| 50 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S50_MINIMAXH3MAX_V01.mp4` | 6 s |  |
| 51 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S51_MINIMAXH3MAX_V01.mp4` | 0 a 3.5 s | Desde los 3,5 s el guante se deforma. |
| 52 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S52_MINIMAXH3MAX_V01.mp4` | 8 s |  |
| 53 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S53_MINIMAXH3MAX_V02.mp4` | 8 s | Equipo congelado. |
| 54 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S54_MINIMAXH3MAX_V01.mp4` | 6 s | Ampliar al 118 % encuadrando a la derecha. |
| 55 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S55_MINIMAXH3MAX_V01.mp4` | 6 s |  |
| 56 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S56_MINIMAXH3MAX_V02.mp4` | 8 s | Equipo congelado. |
| 57 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S57_MINIMAXH3MAX_V02.mp4` | 6 s | Ampliar al 119 % anclado arriba a la derecha. |
| 58 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S58_MINIMAXH3MAX_V01.mp4` | 6 s |  |
| 59 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S59_MINIMAXH3MAX_V04.mp4` | 8 s | Tomás quieto. Equipo congelado. |
| 60 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S60_MINIMAXH3MAX_V01.mp4` | 6 s |  |
| 61 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S61_MINIMAXH3MAX_V01.mp4` | 0 a 3.5 s | Ampliar al 110 % anclado arriba a la derecha. Después sale vapor de la boca. |
| 62 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S62_MINIMAXH3MAX_V02.mp4` | 8 s | Tomás quieto. Equipo congelado. |
| 63 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S63_MINIMAXH3MAX_V01.mp4` | 6 s |  |
| 64 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S64_MINIMAXH3MAX_V01.mp4` | 6 s |  |
| 65 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S65_MINIMAXH3MAX_V01.mp4` | 8 s |  |
| 66 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S66_MINIMAXH3MAX_V01.mp4` | 6 s |  |
| 67 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S67_MINIMAXH3MAX_V02.mp4` | 8 s | Equipo congelado. |
| 68 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S68_MINIMAXH3MAX_V01.mp4` | 6 s | Ampliar al 116 % anclado arriba a la derecha. |
| 69 | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S69_MINIMAXH3MAX_V02.mp4` | 8 s | Equipo congelado. |
| 70 | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S70_MINIMAXH3MAX_V01.mp4` | 6 s |  |


## Ronda de cambios 01/12 · Kling 4.0 Omni

Pedida con markers rojos (hasta el minuto 3). 8 clips en `kling-40-omni`, 720p, 16:9. Créditos: 8.930 de video.
En Premiere se usan las copias `_SINAUDIO` (la toma 16 `_LENTO` ya no tiene audio). Con acercamiento de cámara Kling siguió moviendo el equipo de bombeo.

| Toma | Archivo (en `03_AI/01_VIDEOS/`) | Nota |
|---|---|---|
| 15 | `CAMBIOS_2026-12-01/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S15_KLING40OMNI_V02.mp4` | El acercamiento deja la mano fuera de cuadro al final. |
| 16 | `CAMBIOS_2026-12-01/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S16_KLING40OMNI_V02_LENTO.mp4` | Cortocircuito realista. Primeros 3 s en cámara lenta: el original corta a los 3 s. |
| 18 | `CAMBIOS_2026-12-01/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S18_KLING40OMNI_V02_QUIETO.mp4` | Descarga al tocar un tablero real. Equipo de bombeo congelado en local. |
| 23 | `CAMBIOS_2026-12-01/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S23_KLING40OMNI_V03_QUIETO.mp4` | Equipo de bombeo congelado en local. |
| 29 | `CAMBIOS_2026-12-01/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S29_KLING40OMNI_V03.mp4` |  |
| 01 | `CAMBIOS_2026-12-01/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S01_KLING40OMNI_V06.mp4` | Plano como el de la toma 2. |
| 02A | `CAMBIOS_2026-12-01/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S02A_KLING40OMNI_V01_QUIETO.mp4` | Primer plano de Tomás (primera mitad de la toma 2). Equipo de bombeo congelado en local. |
| 02B | `CAMBIOS_2026-12-01/VIDEOS/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S02B_KLING40OMNI_V01_QUIETO.mp4` | Primer plano de Norma (segunda mitad). Equipo de bombeo congelado en local. |

### Toma 01 · 5 s

```
Image 1 is the first frame of the video: start exactly from it and keep everything identical: the two characters, their faces, uniforms with reflective tape, helmets, gloves, glasses, the red toolbox, the closed cabinet, the location, the framing and the dawn light. One single continuous take, no cuts. Medium-wide shot, 35mm, chest height, a very slow smooth push in. Timeline: 0-3s: the young man in the blue helmet and the woman in the white helmet, carrying the red toolbox, walk two calm steps toward the electrical cabinet; she keeps her eyes on the cabinet, he looks up at the stopped pumpjack and then at the cabinet. 3-5s: they slow down and stop one full step away from the cabinet, breathing and blinking naturally, gentle motion until the very last frame, never frozen. Nobody touches the cabinet and its door stays closed. The whole oil site is shut down: the pumpjack beam, horse head and counterweights, the drilling rig, the wellhead and the fences are completely motionless from the first frame to the last. Only the clouds drift very slowly. Stylized Pixar-quality 3D characters with soft-clay skin inside the photorealistic environment exactly as in Image 1. Avoid: moving pumpjack, any machinery moving, morphing, face change, uniform change, extra people, deformed hands, extra fingers, talking mouths, looking into the camera, door opening, any text, scene cut, fast or shaky camera, flicker, subtitles, watermark.
```

### Toma 02A · 3 s

```
Image 1 is the first frame of the video: start exactly from it and keep everything identical: the young man's face, blue helmet, yellow earmuffs, glasses, uniform, gas detector, the cabinet with its latch and warning triangle, the framing, focus and lighting. One single continuous take, no cuts. Close-up, 85mm, eye level, very slow dolly in. Timeline: 0-1.5s: the young man blinks and his eager smile grows a little while his eyes stay on the cabinet. 1.5-3s: he tilts his head slightly and raises his eyebrows with curiosity, gentle natural motion until the very last frame, never frozen. He stays a step away and never touches the cabinet. The background pumpjack is switched off and perfectly still. Stylized Pixar-quality 3D character in a photorealistic environment exactly as in Image 1. Avoid: moving machinery, morphing, face change, extra people, deformed hands, talking mouth, looking into the camera, door opening, any text, scene cut, fast camera, flicker, subtitles, watermark.
```

### Toma 02B · 5 s

```
Image 1 is the first frame of the video: start exactly from it and keep everything identical: the woman's face, white helmet, glasses, ponytail, uniform with reflective tape, black gloves with lime pads, the red toolbox, the closed cabinet with its latch and warning triangle, the framing and lighting. One single continuous take, no cuts. Medium close-up, 75mm, eye level, very slow push in. Timeline: 0-2s: the woman looks calmly at the cabinet, blinks and breathes, loose strands of hair moving in a light breeze. 2-3.5s: she turns her eyes from the latch to the warning triangle and gives one very small nod, her free gloved hand lowering a little to her side. 3.5-5s: she keeps observing, gentle natural motion until the very last frame, never frozen. She stays one full step away and never touches the cabinet; the door stays closed. The whole oil site behind her is shut down: pumpjack and drilling rig completely motionless. Stylized Pixar-quality 3D character in a photorealistic environment exactly as in Image 1. Avoid: moving machinery, morphing, face change, uniform change, extra people, deformed hands, extra fingers, talking mouth, looking into the camera, door opening, any text, scene cut, fast camera, flicker, subtitles, watermark.
```

### Toma 15 · 7 s

```
Image 1 is the first frame of the video: start exactly from it and keep everything identical: the translucent frosted blue-white educational mannequin figure, its pose, the small conductor it reaches toward, the deep petrol-teal background, materials and framing. Clean 3D safety infographic. One single continuous take, no cuts. Side view, very slow continuous push in during the whole clip. Timeline: 0-2s: a warm amber current starts at the fingertips and travels along the arm. 2-5s: the current line flows through the shoulder and down into the torso, with small bright particles streaming along it. 5-7s: the whole path keeps pulsing and flowing strongly, with particles moving, until the very last frame. The motion never stops and the image is never frozen. Calm and respectful, no gore. Avoid: facial features, second current path, photographic people, clothing, text, letters, numbers, arrows, logos, watermark, scene cut, flicker, camera shake, frozen frames.
```

### Toma 16 · 5 s

```
Image 1 is the first frame of the video: start exactly from it and keep the electrical cabinet, breakers, copper busbars, cables, framing and colours identical. Photorealistic macro shot, real world. One single continuous take, no cuts. Locked camera with a very slow push in. A violent short circuit: 0-5s: the blue-white electric arc crackles and jumps continuously between the copper conductors, changing shape every instant with branching filaments, bursts of orange sparks and molten droplets fly toward the camera and fall, thin smoke rises and the blue-white light flickers over the metal. The arc stays alive until the very last frame. No flames covering the frame, no explosion. All breakers, cables and metal parts stay in place without deforming. Avoid: cartoon look, people, hands, text, letters, numbers, logos, watermark, scene cut, melting or morphing panel, huge fireball, frozen frames.
```

### Toma 18 · 8 s

```
Image 1 is the first frame of the video: start exactly from it and keep everything identical: the translucent frosted blue-white educational mannequin figure, the open electrical cabinet with its breakers, the oil well pad, the stopped pumpjack, framing and dim dawn light. Safety training visual of an electric shock. One single continuous take, no cuts. Very slow push in toward the figure and the panel. Timeline: 0-2s: where the hand touches the live part, the blue-white discharge crackles and sparks, and an amber current runs up the arm into the chest. 2-5s: the glow around the heart area pulses like a strong irregular heartbeat, the figure's body tenses and trembles slightly while its hand stays stuck to the panel, the current runs down the legs into the gravel. 5-8s: the discharge keeps crackling, the chest pulse becomes slower and dimmer, the figure stays standing, motion continues until the very last frame. No fall, no gore, no burns. The pumpjack and the cabinet stay completely still. Avoid: realistic human, face, clothing, blood, wounds, fire, explosion, moving machinery, extra figures, text, letters, numbers, logos, watermark, scene cut, camera shake, frozen frames.
```

### Toma 23 · 7 s

```
Image 1 is the first frame of the video: start exactly from it and keep everything identical: the young man's face, blue helmet, yellow earmuffs, glasses, uniform, gloves, gas detector, the closed cabinet with its latch and warning triangle, location, framing and lighting. One single continuous take, no cuts. Close-up, 85mm, eye level, very slow dolly in during the whole clip. Timeline: 0-2s: the young man studies the closed cabinet, blinking and breathing, his raised gloved hand moving as if counting on his fingers. 2-4.5s: he turns his head and eyes calmly toward someone off frame on the right side, beyond the cabinet, and gives a small nod. 4.5-7s: he looks back at the cabinet, lowers his hand a little and shifts his weight back, gentle natural motion until the very last frame, never frozen. He stays a step away and never touches the cabinet; the door stays closed. He never looks into the camera. The whole oil site behind him is shut down: pumpjack, rig and wellhead completely motionless. Stylized Pixar-quality 3D character in a photorealistic environment exactly as in Image 1. Avoid: moving machinery, morphing, face change, extra people, deformed hands, extra fingers, talking mouth, looking into the camera, door opening, any text, scene cut, fast camera, flicker, subtitles, watermark.
```

### Toma 29 · 7 s

```
Image 1 is the first frame of the video: start exactly from it and keep everything identical: the translucent frosted blue-white educational mannequin figure, its pose, the deep petrol-teal background, materials and framing. Clean 3D safety infographic showing after-effects of an electric shock. One single continuous take, no cuts. Very slow continuous push in toward the torso during the whole clip. Timeline: 0-2.5s: a soft amber point on the forearm skin glows brighter and pulses with small particles. 2.5-4.5s: the heart lights up and beats. 4.5-7s: the two kidneys light up and pulse softly while the other two points keep glowing. Particles keep drifting and the motion never stops until the very last frame. Calm and respectful, no wounds. Avoid: facial features, photographic people, clothing, blood, gore, text, letters, numbers, arrows, logos, watermark, scene cut, flicker, camera shake, frozen frames.
```

## Sección de EPP (01/12)

MiniMax H3 Max, 768p, 16:9, desde los first frames aprobados. 2.880 créditos. Revisados por cuadros (sin reproducir ni escuchar). Las tomas 051 y 052 usan sus clips de siempre. Previa en orden: `04_WIP/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_EPP_PREVIA-CLIPS_V01.mp4`.

### Clips de la sección EPP

| Toma | Archivo (en `03_AI/01_VIDEOS/`) | Usar | Nota |
|---|---|---|---|
| 50B | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S50B_MINIMAXH3MAX_V01.mp4` | 6 a 7 s |  |
| 50C | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S50C_MINIMAXH3MAX_V01.mp4` | 0 a 5 s | Entre 5,2 y 5,8 s el aire se aclara un poco (velo de polvo). |
| 51B | `MINIMAXH3MAX_768p_8s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S51B_MINIMAXH3MAX_V01.mp4` | 8 s | Se acomoda el guante y queda quieta desde los 4 s: poner ahí los íconos. |
| 51C | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S51C_MINIMAXH3MAX_V01.mp4` | 6 s | Las dos manos se mantienen debajo del protector. |
| 52B | `MINIMAXH3MAX_768p_6s/RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_CLIP_S52B_MINIMAXH3MAX_V01.mp4` | 6 s | Entre 0,5 y 2 s estira mucho el guante. |

#### SC06-50B · Toma 50B · 8 s
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S50B_V01.png`

```
Start exactly from the first frame. Camera: medium shot, 40mm, eye level, locked-off camera. One single continuous take, no cuts, no change of shot size. Timeline: 0-3s: The woman keeps one hand resting on the bench and moves her other open hand slowly over the equipment as she explains, looking at the young man. 3-6s: The young man looks down at the equipment and nods once, still holding the blue helmet under his arm. 6-8s: Calm hold, both look at the equipment. Nobody picks up any object. Environment motion: soft daylight from the window; the walls, chains, bench, white helmet, glasses, earplugs, the two red gloves, folded coverall and boots stay completely still. Audio: ambient only, quiet workshop room tone, no voice, no music. Keep faces, uniforms, reflective tape, helmets, glasses and objects exactly as in the first frame. Avoid: morphing, extra people or objects, a third glove, anyone putting gloves or a helmet on, any text, letters or numbers, scene cut, flicker, camera movement, deformed hands, extra fingers, talking mouths, looking into the camera.
```

#### SC06-50C · Toma 50C · 8 s
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S50C_V01.png`

```
Start exactly from the first frame. Camera: medium shot, 70mm, eye level, locked-off camera. One single continuous take, no cuts, no change of shot size. Timeline: 0-3s: The woman finishes adjusting the cuff of her red glove with her other gloved hand. 3-6s: She lowers both hands calmly to waist height and looks at the closed cabinet door, standing still on the same spot. 6-8s: Calm hold, only subtle environment motion. She never steps toward the cabinet and never touches it. Environment motion: a light breeze moves the loose strands of hair and a little dry grass; the cabinet, its closed door, the warning triangle, the ground cable, the fence, the trailers and the sky stay completely still. Audio: ambient only, soft wind, no voice, no music. Keep her face, uniform, reflective tape, helmet, gloves, glasses and all objects exactly as in the first frame. Avoid: morphing, extra people or objects, electric arcs, sparks, fire, smoke, the cabinet door opening, any pumpjack appearing, any text, letters or numbers, scene cut, flicker, camera movement, deformed hands, extra fingers, talking mouth, looking into the camera, visible breath vapor.
```

#### SC06-51B · Toma 51B · 8 s
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S51B_V01.png`

```
Start exactly from the first frame. Camera: full-body presentation shot, 50mm, eye level, completely locked-off camera, no zoom, no movement. One single continuous take. Timeline: 0-2s: The woman finishes adjusting the cuff of her red glove. 2-4s: She lowers both hands slowly and relaxes her arms at her sides. 4-8s: She stands almost still in a relaxed natural pose, centered in exactly the same place, with only a slight blink and a very small shift of weight; she keeps looking forward calmly. Her feet never move and she keeps the same size in the frame. Environment motion: none; the plain deep petrol-blue studio background, the light pool and the floor shadow stay completely still. Audio: very quiet room tone, no voice, no music. Keep her face, uniform, reflective tape, helmet, red gloves, glasses, earplugs, gas detector and boots exactly as in the first frame. Avoid: morphing, walking, turning around, extra people or objects, icons, graphics, lines, any text, letters or numbers, scene cut, flicker, camera movement, deformed hands, extra fingers, talking mouth.
```

#### SC06-51C · Toma 51C · 6 s
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S51C_V01.png`

```
Start exactly from the first frame. Camera: medium wide shot, 35mm, slightly below eye level, locked-off camera. One single continuous take, no cuts. Timeline: 0-2s: The woman holds the long insulating pole with both red-gloved hands on the black grip, below the red circular guard, and raises her eyes along the pole toward the hook. 2-4.5s: She looks slowly back down along the pole, checking it. 4.5-6s: Calm hold. Her two hands stay exactly where they are on the black grip and never slide or move above the red guard; the pole stays one single straight rigid stick and barely moves. Environment motion: soft daylight from the window; the orange stool, bench, helmets, chains, box and walls stay completely still. Audio: ambient only, quiet workshop room tone, no voice, no music. Keep her face, uniform, reflective tape, gloves, glasses, the pole, the red guard, the hook and the stool exactly as in the first frame. Avoid: morphing, bending or breaking pole, pole changing length, a second pole, a second red disc, hands above the red guard, stepping on the stool, extra people or objects, any text, scene cut, flicker, camera movement, deformed hands, extra fingers, talking mouth, looking into the camera.
```

#### SC06-52B · Toma 52B · 6 s
**First frame:** `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO_FIRST_FRAME_S52B_V01.png`

```
Start exactly from the first frame. Camera: tight close-up, 100mm, shallow depth of field, locked-off camera. One single continuous take, no cuts, no change of shot size. Timeline: 0-2.5s: With her two bare hands the woman gently stretches the thumb and fingers of the red insulating glove and turns it a little toward the window light. 2.5-4.5s: She moves her eyes closer to one spot of the rubber and checks it with attention. 4.5-6s: Calm hold. Exactly two hands and exactly one glove at all times; nobody puts the glove on. Environment motion: soft daylight from the window; the walls, chain and pipes stay completely still. Audio: ambient only, soft rubber creak, quiet workshop room tone, no voice, no music. Keep her face, hair, glasses, earplug, uniform, hands with five fingers each and the glove exactly as in the first frame. Avoid: morphing, face change, third hand, second glove, the glove changing colour or tearing, extra people or objects, any text, scene cut, flicker, camera movement, deformed hands, extra fingers, talking mouth, looking into the camera.
```
