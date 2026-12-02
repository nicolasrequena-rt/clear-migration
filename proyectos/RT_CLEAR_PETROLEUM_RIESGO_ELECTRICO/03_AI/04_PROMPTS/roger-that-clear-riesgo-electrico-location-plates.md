# Antes de tocar · Plates de locación

**Roger That × Clear Petroleum · Riesgo eléctrico, permiso de trabajo, bloqueo y etiquetado** · Versión 1.1 (27/11: P1B y P18D reemplazan a P1 y P18)
**Base:** guion v1.0 y shot list v1.0 (70 tomas); plates de la serie.
**Alcance:** solo plates. Las hojas de props, los frames y los videos son los pasos siguientes.

## 1. Cómo usar

Las 10 plates están en `03_AI/00_IMAGENES/Locaciones`. Cada frame adjunta la plate de su toma, después de las hojas de personaje y de props. Lo que cambia entre tomas (conos, candado, tarjeta, reja, charco, herramientas) va en el frame.

### Negativo común

```
people, workers, characters, hands, faces, readable text, letters, numbers, logos, brand names, lettering on vehicles or walls, garbled signage, flat 2D cartoon, anime, toy or toon-shaded look, painted matte-painting look, watermark, oversaturated colors, HDR halos, snow, palm trees, green temperate landscape
```

## 2. Reutilizadas

| Código | Lugar | Tomas | Nota |
|---|---|---|---|
| P5 | Rincón de seguridad del container | 042, 044, 045, 046, 047, 048, 049, 050 | Trae carteles con letras: pedirlos en blanco en cada frame. |
| P10A | Comedor, mañana | 063 | Encuadrar el tomacorriente; dejar fuera los carteles. |
| P15 | Banco de trabajo del container | 019, 032, 034, 039, 040, 041, 051, 052, 064, 066 | — |
| P16 | Escritorio cenital | 043, 060 | — |
| P21C | Playa de maniobras sin vehículos | 065 | Copiada del proyecto Línea de Fuego. |

## 3. Nuevas

### P18B · Tablero junto al aparato de bombeo
**Se usa en:** tomas 002, 003, 004, 005, 006, 012, 023, 027, 035, 036, 037, 053, 059, 062, 067, 068, 069.
**Referencia adjunta:** P18.
**Prompt:**

```
Using the attached image as the reference for the exact same place, materials, colors and dawn light, and show it from a new, much closer camera position. Medium-wide ground-level view, 35mm lens at about 1.5 meters height, of the electrical control cabinet that stands next to the pumpjack on an oil-field well pad in Chubut, Patagonia:
one single-door weathered pale grey-white painted steel cabinet, about 80 cm tall and 60 cm wide, mounted on two galvanized steel legs over a small concrete base, its top at shoulder height of an adult, placed slightly right of center, about three meters from the camera, facing the camera at a slight angle, door fully closed;
a quarter-turn metal latch on the door and one plain yellow warning triangle with a black lightning bolt, with no lettering;
grey metal conduit pipes running from the bottom of the cabinet down into the concrete, light dust and small scratches on the paint;
a green-and-yellow grounding cable going from the base of the cabinet to a copper ground rod driven into the gravel beside it;
behind it, to the left, the same pumpjack as in the reference on its concrete slab, large and completely still, about three times taller than a person, with the red wellhead;
pale grey gravel ground, wire fence with weathered white posts, the drilling rig and white modular trailers with dark green trim small in the far background, open steppe and flat mesas on the horizon.
Early morning light exactly as in the reference: low sun, long soft shadows, clear sky with pink and peach glow near the horizon turning pale blue above, calm clear weather, a faint sparkle of frost on the gravel.
Keep a clean empty stretch of gravel in the lower middle of the frame, in front of and to the left of the cabinet, where characters can be placed.
Photorealistic environment with a subtle Pixar-quality CG polish, like a background plate from a Pixar film shot on location: real-world scale, materials and textures stay physically accurate and photographic, never toon-shaded or painted, but the lighting and color grading are softly cinematic and idealized, warm, clean, gently rich color, soft global illumination, no harsh photographic noise or lens artifacts.
No people, no characters, no logos or lettering anywhere. This is a background/location plate only, to be used as an environment reference or composited behind separately generated 3D characters. Any sign, poster, whiteboard or screen is left completely blank. 16:9.
Avoid: people, workers, characters, hands, faces, readable text, letters, numbers, logos, brand names, lettering on vehicles or walls, garbled signage, flat 2D cartoon, anime, toy or toon-shaded look, painted matte-painting look, watermark, oversaturated colors, HDR halos, snow, palm trees, green temperate landscape, a second cabinet, an open cabinet door.
```
**Edición aplicada sobre la opción B:**

```
Edit the attached photograph. Keep the camera, framing, light, sky, pumpjack, red wellhead, drilling rig, trailers, fences, gravel and the large foreground electrical cabinet exactly as they are, except for these three changes only:
1. Remove completely the small white electrical box on two thin legs that stands in the background on the left side of the pumpjack, between the red post and the pumpjack. Fill that spot with the same fence, shrubs and gravel. The large foreground cabinet is the only electrical cabinet in the whole image.
2. Remove the small white placard with lettering that hangs on the wire mesh guard of the pumpjack, so the guard is plain wire mesh.
3. Make the galvanized legs of the large foreground cabinet shorter, so the whole cabinet sits lower: the top of the cabinet is level with the distant horizon line, at the shoulder height of an adult standing beside it. The cabinet body, door, latch, yellow warning triangle with black lightning bolt, conduit pipes, concrete base, green-and-yellow grounding cable and copper rod stay the same.
Photorealistic environment with a subtle Pixar-quality CG polish. No people, no characters, no logos or lettering anywhere. 16:9.
Avoid: people, hands, readable text, letters, numbers, logos, a second cabinet, an open cabinet door, watermark.
```
**Notas:** Se generaron 2 opciones; se eligió la B y se corrigió con una edición: salió el tablero chico del fondo y el cartel con letras de la reja. El cambio de altura de las patas no se aplicó, así que el tablero llega a la altura de la cabeza (el shot list quedó actualizado). Queda una chapita ilegible en el balancín.
**Archivo elegido:** `03_AI/00_IMAGENES/Locaciones/RT_CLEAR_PETROLEUM_PLATE_P18B_V01.png` (copia en `04_GENERAL_ASSETS/Locaciones`).

### P18C · El mismo tablero, abierto
**Se usa en:** tomas 054, 055, 056, 057, 058, 061.
**Referencia adjunta:** P18B V01.
**Prompt:**

```
Using the attached image as the reference for the exact same electrical cabinet, place, materials, colors and dawn light, show it from a closer camera position with its door open. Medium-close ground-level view, 50mm lens at about 1.4 meters height, of the open electrical control cabinet next to the pumpjack on an oil-field well pad in Chubut, Patagonia:
the same weathered pale grey-white steel cabinet on two pairs of galvanized steel legs over its small concrete base, placed slightly right of center and filling about three quarters of the frame height;
its single door swung fully open to the right on its hinges, with the quarter-turn latch and the yellow warning triangle with a black lightning bolt on the outer face where visible;
inside, a pale metal back plate with one large main rotary disconnect switch with a big handle in the upper middle, the handle pointing up, clearly readable as the main isolator;
below it a row of generic circuit breakers and terminal blocks, busbars behind clear protective covers, and a few cables neatly routed and tied, with no marks, labels or numbers of any kind;
grey conduit pipes under the cabinet and the green-and-yellow grounding cable to the copper rod;
behind it, softly out of focus, the same completely still pumpjack to the left, pale grey gravel, wire fence with weathered white posts, steppe and flat mesas on the horizon.
Early morning light exactly as in the reference: low sun, long soft shadows, clear sky with pink and peach glow near the horizon turning pale blue above, calm clear weather; the inside of the cabinet well lit and easy to read.
Keep a clean empty stretch of gravel in the lower middle of the frame and open space to the left of the cabinet, where characters can be placed.
Photorealistic environment with a subtle Pixar-quality CG polish, like a background plate from a Pixar film shot on location: real-world scale, materials and textures stay physically accurate and photographic, never toon-shaded or painted, but the lighting and color grading are softly cinematic and idealized, warm, clean, gently rich color, soft global illumination, no harsh photographic noise or lens artifacts.
No people, no characters, no logos or lettering anywhere. This is a background/location plate only, to be used as an environment reference or composited behind separately generated 3D characters. Any sign, poster, whiteboard or screen is left completely blank. 16:9.
Avoid: people, workers, characters, hands, faces, readable text, letters, numbers, labels, stickers with writing, logos, brand names, garbled signage, flat 2D cartoon, anime, toy or toon-shaded look, painted matte-painting look, watermark, oversaturated colors, HDR halos, snow, palm trees, green temperate landscape, a second cabinet, sparks, smoke.
```
**Notas:** Elegida la opción B: seccionador grande con manija hacia arriba y ranura para el candado. La puerta muestra el triángulo y dos manijas en la cara visible. Hay marcas diminutas ilegibles en el seccionador y en las térmicas. Alternativa A en Magnific: puerta más realista, seccionador menos claro.
**Archivo elegido:** `03_AI/00_IMAGENES/Locaciones/RT_CLEAR_PETROLEUM_PLATE_P18C_V01.png` (copia en `04_GENERAL_ASSETS/Locaciones`).

### P25 · Meseta con tormenta lejana
**Se usa en:** tomas 008.
**Referencia adjunta:** Ninguna.
**Prompt:**

```
Very wide ground-level view, 24mm lens, of the empty Patagonian steppe in Chubut under a distant thunderstorm:
dry tufts of pale yellow coarse grass and low grey-green shrubs on pale gravel soil in the foreground;
a flat open plain stretching far away;
long flat-topped mesas along a low horizon in the lower third of the frame;
far away, right of center, one dark grey-blue storm cell with soft curtains of rain under it;
a single bright forked lightning bolt, sharp and white with a faint violet glow, running from that cloud down to the distant horizon;
a large open sky filling two thirds of the frame, no man-made structures of any kind.
Early morning, cool light with a thin warm band near the horizon on the left, the storm clearly very far from the camera, quiet foreground.
Keep a clean empty stretch of gravel in the lower middle of the frame where characters can be placed.
Photorealistic environment with a subtle Pixar-quality CG polish, like a background plate from a Pixar film shot on location: real-world scale, materials and textures stay physically accurate and photographic, never toon-shaded or painted, but the lighting and color grading are softly cinematic and idealized, warm, clean, gently rich color, soft global illumination, no harsh photographic noise or lens artifacts.
No people, no characters, no logos or lettering anywhere. This is a background/location plate only, to be used as an environment reference or composited behind separately generated 3D characters. Any sign, poster, whiteboard or screen is left completely blank. 16:9.
Avoid: people, workers, characters, hands, faces, readable text, letters, numbers, logos, brand names, flat 2D cartoon, anime, toy or toon-shaded look, painted matte-painting look, watermark, oversaturated colors, HDR halos, snow, palm trees, green temperate landscape, power lines, pylons, poles, towers, fences, buildings, vehicles, pumpjack, tornado.
```
**Notas:** Elegida la opción A: cielo más oscuro, el rayo contrasta mejor. Alternativa B en Magnific: más vegetación y cielo más claro.
**Archivo elegido:** `03_AI/00_IMAGENES/Locaciones/RT_CLEAR_PETROLEUM_PLATE_P25_V01.png` (copia en `04_GENERAL_ASSETS/Locaciones`).

### P1B · Yacimiento desde arriba con el tablero reubicado
**Se usa en:** tomas 001, 070.
**Referencia adjunta:** P1 y P18B V01.
**Prompt:**

```
Edit the first attached image (the high aerial view of the oil-field well pad). Use the second attached image only as the design reference of the electrical cabinet. Keep the first image's camera, framing, light, sky, horizon, pumpjack, red wellhead, drilling rig, trailers, fences, poles, gravel tracks and every other element exactly as they are, except for these changes only:
1. Remove completely the small white electrical box on two thin legs that stands to the left of the pumpjack. Fill that spot with the same gravel.
2. Add one single electrical cabinet identical in design to the one in the second image: weathered pale grey-white steel cabinet with a closed single door, a yellow warning triangle with a black lightning bolt, mounted on galvanized steel legs over a small square concrete base, grey conduit pipes below it and a green-and-yellow grounding cable to a copper rod. Place it standing on the gravel to the right of the red wellhead, a few meters from it, slightly closer to the camera than the pumpjack, facing the camera, between the wellhead and the drilling rig side of the pad, not overlapping the wellhead or the trailers. True scale for this aerial view: its total height is that of an adult person, about one third of the height of the pumpjack, so it reads small but clearly visible. It casts a soft shadow consistent with the other objects.
3. Any small placard with lettering on the pumpjack becomes plain blank metal.
This cabinet is the only electrical cabinet in the whole image. Keep clean empty gravel around it where small characters can walk.
Photorealistic environment with a subtle Pixar-quality CG polish. No people, no characters, no logos or lettering anywhere. 16:9.
Avoid: people, vehicles added, readable text, letters, numbers, logos, a second cabinet, an open cabinet door, an oversized cabinet, watermark.
```
**Notas:** La edición ubicó bien el tablero, pero lo dibujó cerca de un 50 % más grande y un segundo intento casi no lo cambió. El archivo final se armó localmente: la P1 original, el tablero de la primera edición achicado al 66 % en el mismo lugar y un parche sobre el tablero viejo.
**Archivo elegido:** `03_AI/00_IMAGENES/Locaciones/RT_CLEAR_PETROLEUM_PLATE_P1B_V01.png` (copia en `04_GENERAL_ASSETS/Locaciones`).

### P18D · Yacimiento a ras de suelo con el tablero reubicado
**Se usa en:** tomas 038.
**Referencia adjunta:** P18 y P18B V01.
**Prompt:**

```
Edit the first attached image (the ground-level view of the oil-field well pad with the gravel road). Use the second attached image only as the design reference of the electrical cabinet and of its position relative to the pumpjack. Keep the first image's camera, framing, light, sky, horizon, pumpjack, red wellhead, drilling rig, trailers, fences, poles, gravel road and every other element exactly as they are, except for these changes only:
1. Remove completely the small white electrical box on two thin legs that stands to the left of the pumpjack, near the red post. Fill that spot with the same fence, shrubs and gravel.
2. Add one single electrical cabinet identical in design to the one in the second image: weathered pale grey-white steel cabinet with a closed single door, a yellow warning triangle with a black lightning bolt, mounted on galvanized steel legs over a small square concrete base, grey conduit pipes below it and a green-and-yellow grounding cable to a copper rod. Place it standing on the gravel to the right of the red wellhead, a few meters from it and slightly closer to the camera than the pumpjack, just past the right end of the concrete slab, facing the camera, not overlapping the wellhead and leaving the road clear. True scale: its total height is that of an adult person, about one third of the height of the pumpjack. It casts a soft shadow consistent with the other objects.
3. Any small placard with lettering on the pumpjack and on its wire guard becomes plain blank metal or plain wire mesh.
This cabinet is the only electrical cabinet in the whole image. Keep clean empty gravel in the foreground where characters can be placed.
Photorealistic environment with a subtle Pixar-quality CG polish. No people, no characters, no logos or lettering anywhere. 16:9.
Avoid: people, vehicles added, readable text, letters, numbers, logos, a second cabinet, an open cabinet door, an oversized cabinet, watermark.
```
**Notas:** Salió en una sola pasada. La edición tomó el encuadre de P18B, así que no conserva el camino central ni los postes del primer plano de P18. La línea aérea que pide la toma 038 se agrega en el frame.
**Archivo elegido:** `03_AI/00_IMAGENES/Locaciones/RT_CLEAR_PETROLEUM_PLATE_P18D_V01.png` (copia en `04_GENERAL_ASSETS/Locaciones`).

## 4. Mapa de tomas y plates

| Toma | Plano | Plate | Qué se agrega en el frame |
|---|---|---|---|
| 001 | Plano general · 24mm | P1B | P1 · Yacimiento al amanecer. El drone baja hacia el aparato de bombeo, con la viga completamente quieta. Junto a la base, el tablero eléctrico blanco sobre dos patas. Dos figuras pequeñas (Tomás y Norma) caminan por el ripio hacia él. |
| 002 | Plano medio · 50mm | P18B | P18B · Tablero junto al aparato de bombeo. Tomás (casco azul cobalto) y Norma (casco blanco) se detienen a un paso del tablero cerrado; detrás, el equipo detenido. Persona y peligro en el mismo cuadro. Nadie toca nada. |
| 003 | Primer plano · 85mm | P18B | P18B. Primer plano de Tomás que mira el tablero, con el borde del gabinete cerrado en primer término. Expresión relajada. |
| 004 | Plano detalle · 100mm macro | P18B | P18B. Macro de la cerradura y la puerta cerrada del tablero, con polvo del yacimiento. Ninguna luz, ningún movimiento. |
| 005 | Primer plano · 85mm | P18B | P18B. Primer plano de Norma, seria y serena, que levanta una mano abierta a la altura del pecho para pedir que esperen. Sin gritos. |
| 006 | Plano medio · 50mm | P18B | P18B. Norma y Tomás de pie, lado a lado, a un paso del tablero cerrado. Ella señala sin tocarlo; él asiente. El equipo sigue quieto. |
| 007 | Plano general · — (CG) | Sin plate (CG) | CG sobrio sin plate: el interior translúcido de un cable, con puntos de luz que avanzan en una misma dirección. |
| 008 | Plano general · 24mm | P25 | Plano muy amplio de la meseta patagónica con tormenta lejana: un rayo cae en el horizonte, sin personas ni instalaciones cerca. |
| 009 | Plano detalle · — (CG) | Sin plate (CG) | CG: dos tanques transparentes a distinta altura de agua, unidos por un caño con válvula; el agua circula. Sin letras en la imagen. |
| 010 | Primer plano · — (CG) | Sin plate (CG) | CG: el mismo caño se angosta en un tramo y el flujo de agua se frena allí. |
| 011 | Plano medio · — (CG) | Sin plate (CG) | CG: el caño se transforma en conductor; la cantidad de puntos de luz que lo recorren aumenta. |
| 012 | Primer plano · 85mm | P18B | P18B. Primer plano de Tomás, que observa el tablero cerrado y ladea apenas la cabeza, como intentando oír algo. Nada cambia. |
| 013 | Plano detalle · — (CG) | Sin plate (CG) | CG: macro de un chispazo contenido dentro de un gabinete cerrado visto en corte; una bruma tenue alrededor. Sin personas. |
| 014 | Plano medio · — (CG) | Sin plate (CG) | CG: silueta humana neutra, sin rasgos, entre dos puntos de contacto; una línea de luz la recorre de uno al otro. |
| 015 | Plano medio · — (CG) | Sin plate (CG) | CG: la misma silueta neutra, de perfil; una línea de luz entra por una mano y recorre el torso. |
| 016 | Plano detalle · — (CG) | Sin plate (CG) | CG: dos conductores en corte dentro de un gabinete; salta un destello breve entre ellos. Sin personas. |
| 017 | Plano general · — (CG) | Sin plate (CG) | CG: silueta completa entre una fuente y el suelo; tres elementos se iluminan uno por uno: el cuerpo, el circuito cerrado y los dos puntos de entrada y salida. |
| 018 | Primer plano · — (CG) | Sin plate (CG) | CG: primer plano del pecho de la silueta; el pulso de luz late y luego se apaga con suavidad. Sin gore. |
| 019 | Plano detalle · 100mm macro | P15 | P15 · Banco de trabajo. Detalle de un cable con el extremo pelado sobre la mesa; una mano esquemática CG, translúcida, se acerca y la línea de luz marca el contacto. |
| 020 | Plano medio · — (CG) | Sin plate (CG) | CG: un motor genérico con carcasa metálica; la carcasa se ilumina desde adentro y una silueta translúcida la toca. |
| 021 | Plano medio · — (CG) | Sin plate (CG) | CG: un arco brillante salta entre dos electrodos separados por aire; una silueta translúcida a un costado. |
| 022 | Plano detalle · — (CG) | Sin plate (CG) | CG: un tomacorriente sobrecargado empieza a humear y se ilumina por dentro. Sin personas. |
| 023 | Primer plano · 85mm | P18B | P18B. Primer plano de Tomás: mira el tablero cerrado y después a Norma. Está un paso atrás. |
| 024 | Plano detalle · — (CG) | Sin plate (CG) | CG: mano translúcida que se retrae de golpe ante un pulso de luz. |
| 025 | Plano medio · — (CG) | Sin plate (CG) | CG: brazo translúcido con los músculos que se tensan y quedan rígidos. |
| 026 | Primer plano · — (CG) | Sin plate (CG) | CG: primer plano de un corazón esquemático cuyo pulso regular se vuelve desordenado. |
| 027 | Primer plano · 85mm | P18B | P18B. Primer plano de Norma, mirada firme hacia Tomás. Silencio en la escena. |
| 028 | Plano medio · — (CG) | Sin plate (CG) | CG: torso translúcido; la línea de luz cruza el tórax y los pulmones dejan de moverse. |
| 029 | Primer plano · — (CG) | Sin plate (CG) | CG: silueta translúcida; se iluminan con suavidad un punto de la piel, el corazón y los riñones. Sin heridas realistas. |
| 030 | Plano general · — (CG) | Sin plate (CG) | CG: silueta abstracta que pierde el equilibrio sobre una escalera; la imagen se congela antes del impacto. |
| 031 | Plano medio · — (CG) | Sin plate (CG) | CG: dos barras junto a la silueta, una de corriente y otra de tiempo, que crecen a la par. |
| 032 | Primer plano · 85mm | P15 | P15. Primer plano de una mano desnuda con gotas de agua, quieta sobre el banco, lejos de cualquier cable o equipo. |
| 033 | Plano medio · — (CG) | Sin plate (CG) | CG: silueta neutra con distintas trayectorias de luz; la que cruza corazón y cabeza se destaca. Sin porcentajes. |
| 034 | Plano detalle · 100mm macro | P15 | P15. Detalle sobre el banco: un cable entero con su recubrimiento, un alicate con mangos aislados y un enchufe protegido. Todo desconectado. |
| 035 | Plano detalle · 100mm macro | P18B | P18B. Detalle del conductor de puesta a tierra (verde y amarillo) desde la base del gabinete hasta la jabalina en el suelo. Sin manos. |
| 036 | Plano medio · 50mm | P18B | P18B. Norma, a un paso, señala sin tocar; líneas CG unen las partes metálicas del conjunto. |
| 037 | Plano medio · 50mm | P18B | P18B. Tomás y Norma miran el gabinete con la tapa cerrada y una reja de protección delante. Nadie apoya la mano. |
| 038 | Plano general · 24mm | P18D | P18. Plano amplio: la línea aérea en postes, bien arriba; Tomás y Norma pequeños, abajo y lejos de ella. |
| 039 | Plano detalle · 100mm macro | P15 | P15. Detalle de un interruptor diferencial genérico, sin marca ni texto, montado en un panel de muestra: la palanca baja sola. |
| 040 | Primer plano · 85mm | P15 | P15. Primer plano de Norma que sostiene apagada una lámpara portátil de trabajo genérica y se la muestra a Tomás. |
| 041 | Plano medio · 35mm | P15 | P15. Norma recorre con la vista y los dedos un cable desenchufado; Tomás observa a su lado. |
| 042 | Plano general · 24mm | P5 | P5 · Rincón de seguridad (carteles en blanco). José de pie junto a la mesa con una planilla en un portapapeles; Norma y Tomás entran al cuadro. Cascos y guantes en la mano o colgados. |
| 043 | Plano detalle · 100mm macro | P16 | P16 · Escritorio, cenital. La planilla con casilleros sin texto legible; un dedo recorre las dos primeras secciones. |
| 044 | Primer plano · 85mm | P5 | P5. Primer plano de José, que marca un casillero y levanta la vista hacia el equipo. |
| 045 | Plano medio · 35mm | P5 | P5. José, de frente, extiende el portapapeles sobre la mesa. |
| 046 | Plano medio · 35mm | P5 | P5. Beatriz toma la planilla y la lee con atención, con José a su lado. |
| 047 | Primer plano · 85mm | P5 | P5. Primer plano de Norma, atenta, asintiendo. |
| 048 | Primer plano · 85mm | P5 | P5. Primer plano de Tomás, con el casco azul bajo el brazo, mirando a Norma. |
| 049 | Plano medio · 35mm | P5 | P5. José junto a la pizarra blanca con cinco tarjetas en blanco alineadas; los íconos se agregan en posproducción. |
| 050 | Plano medio · 35mm | P5 | P5. Beatriz apoya la lapicera al pie de la planilla y se la entrega a Norma. |
| 051 | Primer plano · 85mm | P15 | P15. Primer plano de Norma frente al banco, donde están ordenados casco, anteojos, calzado de seguridad y guantes dieléctricos. Revisa un guante con las dos manos. |
| 052 | Plano detalle · 100mm macro | P15 | P15. Macro del guante dieléctrico y su etiqueta de ensayo, sin texto legible. |
| 053 | Plano general · 24mm | P18B | P18B. Norma, con su EPP y guantes dieléctricos, frente al tablero; Tomás dos pasos atrás, con las manos al costado del cuerpo. |
| 054 | Plano detalle · 100mm macro | P18C | P18C · Tablero abierto. Las manos de Norma, con guantes dieléctricos, accionan el seccionador principal. Interior genérico sin texto. |
| 055 | Plano detalle · 100mm macro | P18C | P18C. Detalle: un candado cierra el seccionador en posición abierta y las manos enguantadas cuelgan una tarjeta en blanco. |
| 056 | Primer plano · 85mm | P18C | P18C. La tarjeta colgada en primer plano; el foco pasa a la cara de Tomás, que la mira desde atrás. |
| 057 | Plano medio · 50mm | P18C | P18C. Norma, con guantes dieléctricos y anteojos, apoya las puntas de un verificador genérico en los bornes y mira el instrumento. |
| 058 | Plano detalle · 100mm macro | P18C | P18C. Detalle de las pinzas del equipo de puesta a tierra que las manos enguantadas conectan sobre los conductores. |
| 059 | Plano general · 24mm | P18B | P18B. Conos y cadena de señalización rodean el tablero abierto; carteles en blanco. Norma adentro, Tomás afuera. |
| 060 | Plano detalle · 100mm macro | P16 | P16. Cenital: un registro en blanco junto a un candado y una tarjeta; una mano completa un renglón sin texto legible. |
| 061 | Primer plano · 85mm | P18C | P18C. Primer plano de Norma, serena, que toma una herramienta aislada. |
| 062 | Plano medio · 50mm | P18B | P18B. Tomás, fuera de la zona señalizada, sostiene la caja de herramientas y mira a Norma, que trabaja adentro en el tablero abierto. |
| 063 | Plano medio · 50mm | P10A | P10A · Comedor. Pantalla dividida, sin personas: a la izquierda, adaptadores encadenados; a la derecha, un solo enchufe en la toma. |
| 064 | Primer plano · 85mm | P15 | P15. Pantalla dividida: un cable con cinta improvisada, desenchufado; al lado, un cable nuevo y entero. |
| 065 | Plano general · 24mm | P21C | P21C · Playa de maniobras. Pantalla dividida, sin personas: un alargue desconectado que cruza un charco; al lado, el mismo equipo apagado en suelo seco y sin cable en el agua. |
| 066 | Primer plano · 85mm | P15 | P15. Pantalla dividida de un panel de muestra sin tensión: protección anulada con un puente a la izquierda; protección intacta y tapa colocada a la derecha. Sin manos. |
| 067 | Plano medio · 50mm | P18B | P18B. Tomás se queda fuera de la señalización y le cede el paso a Norma, que asiente. |
| 068 | Primer plano · 85mm | P18B | P18B. Primer plano de Tomás, ahora atento y tranquilo, mirando el tablero. |
| 069 | Plano medio · 50mm | P18B | P18B. Norma, con la tapa del tablero ya cerrada, y Tomás a su lado miran a cámara con calma. |
| 070 | Plano general · 24mm | P1B | P1. El drone se eleva: Norma y Tomás caminan juntos por el ripio, alejándose del tablero cerrado; el aparato de bombeo vuelve a moverse. |

## 5. [A CONFIRMAR]

1. **Tablero genérico.** Interior y señalética inventados para el video; con fotos de un tablero de Clear se ajustan. `[A CONFIRMAR · HSE]`
2. **Barras y borneras.** En P18C se ven térmicas, borneras y cables sin tapas sobre todo el interior. Conviene que HSE mire si es aceptable. `[A CONFIRMAR · HSE]`

## 6. Resultado de la generación

**Modelo:** Google Nano Banana 2.1 (`imagen-nano-banana-2-1`), 2K, 16:9, en Magnific (salida real 2752 × 1536). Proyecto «Clear Petroleum - Riesgo Electrico».

| Tanda | Imágenes | Créditos |
|---|---|---|
| P18B, opciones A y B | 2 | 130 |
| P25, opciones A y B | 2 | 130 |
| P18B, edición de la B | 1 | 65 |
| P18C, opciones A y B | 2 | 130 |
| P1B, edición sobre P1 | 1 | 65 |
| P18D, edición sobre P18 | 1 | 65 |
| P1B, intento de escala (descartado) | 1 | 65 |
| **Total** | **10** | **650** |
