# Antes de respirar · Plates de locación

**Roger That × Clear Petroleum · Protección respiratoria** · Versión 1.0 (30/11)
**Base:** guion v1.0 y shot list v1.0 (71 tomas); plates de la serie.
**Alcance:** solo plates. Las hojas de props, los frames y los videos son los pasos siguientes.

## 1. Cómo usar

Las 7 plates están en `03_AI/00_IMAGENES/Locaciones`. Cada frame adjunta la plate de su toma, después de las hojas de personaje y de props. Lo que cambia entre tomas (baliza encendida, barrera, cono, mascarillas, objetos) va en el frame.

- **Baliza:** en P27 y P27B está sin destello. Pedirla encendida en las tomas 002 a 006, 013 y en la mitad correcta de la 065.
- **SHEET_SECTOR:** tiene que copiar lo que muestran P27 y P27B (detector con la baliza en un soporte lateral del poste, escalera con jaula en el tanque del medio, recinto de hormigón).
- **Luz:** P27 y P27B quedaron con luz de amanecer, la misma familia que P18.

### Negativo común

```
people, workers, characters, hands, faces, readable text, letters, numbers, logos, brand names, lettering on vehicles or walls, garbled signage, flat 2D cartoon, anime, toy or toon-shaded look, painted matte-painting look, watermark, oversaturated colors, HDR halos, snow, palm trees, green temperate landscape
```

## 2. Reutilizadas

| Código | Lugar | Tomas | Nota |
|---|---|---|---|
| P4 | Vestuario | 031, 032 | Tiene cartelitos en la pared derecha: pedirlos en blanco o dejarlos fuera de cuadro. |
| P5 | Rincón de seguridad del container | 007, 008, 010, 012, 014, 015, 016, 020, 021, 022, 023, 025, 026, 027, 028, 034, 035, 039 | Trae letras en el cartel del lavaojos, la botella, los dispensadores y el matafuego: pedirlos en blanco en cada frame. |
| P15 | Banco de trabajo del container | 018, 019, 038, 040, 043, 044, 045, 046, 047, 048, 049, 050, 053, 054, 055, 056, 057, 066, 067 | El banco está contra la pared: las personas van al frente o a los costados. |
| P16 | Escritorio cenital | 009, 033 | — |
| P18 | Yacimiento a ras de suelo | 017 | Tiene un cartelito en la reja del aparato de bombeo: pedirlo en blanco. |

## 3. Nuevas

### P27 · Sector de tanques a ras de suelo
**Se usa en:** tomas 002, 003, 004, 005, 006, 011, 013, 024, 029, 030, 036, 037, 042, 051, 052, 058, 059, 060, 061, 062, 063, 064, 065, 068, 069, 070.
**Referencia adjunta:** P18 (solo para paisaje, ripio, alambrado, tráileres y estilo).
**Prompt:**

```
Using the attached image only as the reference for the landscape, gravel, fences, trailers, colours and rendering style of the same oil field, create a different spot of that yard without any pumpjack or drilling rig. Wide ground-level view, 28mm lens at about 1.5 meters height, level horizon, of a storage tank sector on an oil-field yard in Chubut, Patagonia:
on the right third of the frame, three identical vertical welded-steel storage tanks painted pale grey, standing side by side, each about three times taller than an adult person, with one steel access ladder, grey pipes and valves at their base, inside a low concrete containment wall that reaches knee height;
in the middle distance, slightly right of center and clearly visible, between the camera position and the tanks, one fixed gas detector: a compact yellow industrial housing with a small round blank window and a cylindrical sensor pointing downwards, mounted at adult chest height on a single galvanized steel post set in a small concrete base, with one red beacon lamp, switched off, on top of the post just above head height, and a grey cable conduit running down the post;
one windsock on its own slender steel mast about five meters tall, standing in the middle distance near the center of the frame, a conical sleeve with orange and white bands, fully inflated and pointing horizontally to the right of the frame, high above head height;
pale grey compacted gravel ground with faint tyre tracks;
far background on the left, a wire fence with weathered white posts, two white modular trailers with dark green trim, dry steppe shrubs and long flat-topped mesas on a low horizon.
Clear calm morning, low warm sun from the left front, long soft shadows, clean pale blue sky with a few thin clouds.
Keep a clean empty stretch of gravel across the whole left third and lower middle of the frame where characters can be placed.
Photorealistic environment with a subtle Pixar-quality CG polish, like a background plate from a Pixar film shot on location: real-world scale, materials and textures stay physically accurate and photographic, never toon-shaded or painted, but the lighting and color grading are softly cinematic and idealized, warm, clean, gently rich color, soft global illumination, no harsh photographic noise or lens artifacts.
No people, no characters, no logos or lettering anywhere. This is a background/location plate only, to be used as an environment reference or composited behind separately generated 3D characters. Any sign, poster, whiteboard or screen is left completely blank. 16:9.
Avoid: people, workers, characters, hands, faces, readable text, letters, numbers, logos, brand names, lettering on vehicles or walls, garbled signage, flat 2D cartoon, anime, toy or toon-shaded look, painted matte-painting look, watermark, oversaturated colors, HDR halos, snow, palm trees, green temperate landscape, hazard diamonds, pumpjack, drilling rig, smoke, vapor, steam, gas cloud, flames, flare stack, a second gas detector, a second windsock, a lit beacon.
```

**Notas:** Elegida la opción A: luz de amanecer igual a la serie, baliza sin destello, detector a la altura del pecho y zona izquierda despejada. La B se descartó porque la baliza parecía encendida y era muy grande. La baliza quedó en un soporte al costado del poste, que sobresale un poco por encima.
**Archivo elegido:** `03_AI/00_IMAGENES/Locaciones/RT_CLEAR_PETROLEUM_PLATE_P27_V01.png` (copia en `04_GENERAL_ASSETS/Locaciones`).

### P27B · El mismo sector desde arriba
**Se usa en:** tomas 001, 041, 071.
**Referencia adjunta:** P27 V01.
**Prompt:**

```
Using the attached image as the reference for the exact same place, objects, materials, colours, dawn light and rendering style, show it from a new, much higher camera position. High aerial drone view, 24mm lens at about 12 meters height, looking down at about 35 degrees, facing the same direction as the reference, with the horizon in the upper quarter of the frame, of the same storage tank sector on an oil-field yard in Chubut, Patagonia:
on the right third of the frame, the same three identical pale grey vertical welded-steel storage tanks in a row, with the same caged access ladder on the middle tank, the same grey pipes and valves, inside the same low rectangular concrete containment wall;
slightly right of center, just outside the containment wall, the same single fixed gas detector: compact yellow housing with a round window and a white cylindrical sensor pointing down, on its single galvanized steel post on a small square concrete base, with the same red beacon lamp, switched off;
near the center, farther back, the same single windsock on its slender steel mast, the orange and white sleeve fully inflated and pointing horizontally to the right of the frame;
pale grey compacted gravel with faint curved tyre tracks;
in the upper left, the same two white modular trailers with dark green trim, the same wire fence with weathered white posts, dry steppe shrubs and long flat-topped mesas on the horizon.
Same clear calm dawn light as the reference: low warm sun, long soft shadows, pale blue sky with a pink glow near the horizon.
Keep a wide clean empty stretch of gravel across the whole left half and lower middle of the frame where small characters and a barrier can be placed.
Photorealistic environment with a subtle Pixar-quality CG polish, like a background plate from a Pixar film shot on location: real-world scale, materials and textures stay physically accurate and photographic, never toon-shaded or painted, but the lighting and color grading are softly cinematic and idealized, warm, clean, gently rich color, soft global illumination, no harsh photographic noise or lens artifacts.
No people, no characters, no logos or lettering anywhere. This is a background/location plate only, to be used as an environment reference or composited behind separately generated 3D characters. Any sign, poster, whiteboard or screen is left completely blank. 16:9.
Avoid: people, workers, characters, hands, faces, readable text, letters, numbers, logos, brand names, lettering on vehicles or walls, garbled signage, flat 2D cartoon, anime, toy or toon-shaded look, painted matte-painting look, watermark, oversaturated colors, HDR halos, snow, palm trees, green temperate landscape, miniature or tilt-shift look, hazard diamonds, pumpjack, drilling rig, vehicles, smoke, vapor, steam, gas cloud, flames, flare stack, a fourth tank, a second gas detector, a second windsock, a lit beacon.
```

**Notas:** Elegida la opción B: los tres tanques enteros dentro del cuadro y más aire alrededor. La A cortaba el tanque de la derecha. La B tiene un caño corto y un objeto chico en el borde derecho del recinto, sin letras.
**Archivo elegido:** `03_AI/00_IMAGENES/Locaciones/RT_CLEAR_PETROLEUM_PLATE_P27B_V01.png` (copia en `04_GENERAL_ASSETS/Locaciones`).

### P5B · Rincón de seguridad sin letras (agregada en el paso de first frames)
**Se usa en:** todas las tomas que figuran con P5 en este documento y en el shot list.
**Referencia adjunta:** P5.
**Notas:** Es la P5 sin letras en el lavaojos, la botella, los dispensadores y el matafuego. Costó 65 créditos. El prompt está en el documento de first frames.
**Archivo elegido:** `03_AI/00_IMAGENES/Locaciones/RT_CLEAR_PETROLEUM_PLATE_P5B_V01.png` (copia en `04_GENERAL_ASSETS/Locaciones`).

## 4. Mapa de tomas y plates

La columna «Qué se agrega en el frame» sale de la acción visual del guion, con los ajustes del shot list (004, 013 y 062). El movimiento de cámara vigente es el del shot list.

| Toma | Plano | Plate | Qué se agrega en el frame |
|---|---|---|---|
| 001 | Plano general · 24mm | P27B | El drone baja sobre el ripio. Yamila (casco azul cobalto) camina cerca de la batería de tanques; la manga de viento apunta hacia la derecha. El detector fijo se ve sobre su poste. |
| 002 | Plano medio · 50mm | P27 | Yamila se frena, frunce la nariz y gira la cabeza hacia los tanques. Fuente y persona en el mismo cuadro. |
| 003 | Primer plano · 85mm | P27 | Primer plano de Yamila, que afloja la expresión, como si el problema hubiera pasado. Los tanques quedan fuera de foco detrás. |
| 004 | Plano detalle · 100mm macro | P27 | Detalle de la baliza del detector fijo encendida sobre el poste, con la pantalla sin texto legible; Yamila desenfocada al fondo. |
| 005 | Plano medio · 50mm | P27 | Gabriela, a la izquierda del cuadro, hace una seña; Yamila camina hacia ella alejándose de los tanques. La manga de viento apunta hacia la derecha. |
| 006 | Primer plano · 85mm | P27 | Zona segura. Primer plano de Yamila, seria, mirando hacia los tanques lejanos. |
| 007 | Plano general · 24mm | P5 | Gabriela y Yamila entran y se acercan a la mesa. Cascos en la mano o colgados. |
| 008 | Plano medio · 50mm | P5 | Gabriela de pie junto a la pizarra en blanco; Yamila sentada, atenta. |
| 009 | Plano detalle · 100mm macro | P16 | Una carpeta normativa sin texto legible; un dedo señala una página. |
| 010 | Primer plano · 85mm | P5 | Primer plano de Gabriela, que explica con calma. |
| 011 | Plano detalle · 100mm macro | P27 | Detalle de la pantalla del detector fijo, sin texto legible; los valores se agregan en posproducción. |
| 012 | Plano medio · 50mm | P5 | Yamila de pie junto a la pizarra mueve una de dos tarjetas en blanco hacia un costado. |
| 013 | Plano general · 24mm | P27 | Sector de tanques con la manga de viento y la baliza encendida; Gabriela y Yamila de espaldas, lejos, en el borde izquierdo. |
| 014 | Primer plano · 85mm | P5 | Primer plano de Yamila, concentrada. |
| 015 | Plano medio · 50mm | P5 | Gabriela señala la pizarra en blanco; los íconos se agregan en posproducción. |
| 016 | Primer plano · 85mm | P5 | Primer plano de Yamila, que escucha con atención. |
| 017 | Plano general · 24mm | P18 | Una máquina genérica mueve tierra a lo lejos y levanta polvo; no hay personas cerca. |
| 018 | Plano detalle · 100mm macro | P15 | Macro del punto de soldadura sobre una pieza metálica, con chispas y un hilo de humo. Sin cara ni manos expuestas. |
| 019 | Plano detalle · 100mm macro | P15 | Gotitas finas suspendidas a contraluz junto a un motor genérico. |
| 020 | Plano medio · 50mm | P5 | Gabriela sirve agua caliente de una pava y sube vapor; Yamila observa. |
| 021 | Primer plano · 85mm | P5 | Primer plano de Yamila mirando partículas que flotan en un rayo de luz. |
| 022 | Plano medio · 50mm | P5 | Gabriela y Yamila frente a la pizarra en blanco; encima se arma en posproducción la infografía de tres torsos translúcidos. |
| 023 | Plano detalle · 100mm macro | P5 | Macro de gotitas suspendidas, casi inmóviles, sobre un reloj de pared desenfocado sin números legibles. |
| 024 | Plano general · 24mm | P27 | Los tanques con la manga de viento; Gabriela y Yamila los miran desde la zona segura, a la izquierda. |
| 025 | Plano medio · 50mm | P5 | Gabriela enumera con los dedos; Yamila anota en una libreta sin texto legible. |
| 026 | Primer plano · 85mm | P5 | Primer plano de Gabriela, grave y serena. |
| 027 | Plano medio · 50mm | P5 | Gabriela junto a la pizarra en blanco; los íconos de síntomas se agregan en posproducción. Nadie actúa los síntomas. |
| 028 | Primer plano · 85mm | P5 | Primer plano de Yamila, impactada, quieta. |
| 029 | Primer plano · 85mm | P27 | Primer plano de Gabriela, mirando a cámara. Silencio alrededor. |
| 030 | Plano detalle · 100mm macro | P27 | Zona segura. Macro del perfil de la nariz de Yamila, con los tanques desenfocados a lo lejos. |
| 031 | Plano medio · 50mm | P4 | Aníbal, al final del turno, se sienta en el banco y deja el casco a su lado, cansado. |
| 032 | Primer plano · 85mm | P4 | Primer plano de Aníbal, que tose una vez contra el puño. |
| 033 | Plano detalle · 100mm macro | P16 | Cenital: un reloj sin números legibles junto a una planilla en blanco; la cifra se agrega en posproducción. |
| 034 | Plano medio · 50mm | P5 | Gabriela señala un reloj de pared sin números legibles; Yamila asiente. |
| 035 | Primer plano · 85mm | P5 | Primer plano de Yamila, que marca un casillero en su libreta y levanta la vista. |
| 036 | Plano general · 24mm | P27 | Gabriela y Yamila recorren el borde de la zona segura; los tanques quedan a la derecha. |
| 037 | Plano detalle · 100mm macro | P27 | Detalle del detector fijo y su cableado prolijo sobre el poste. |
| 038 | Plano medio · 50mm | P15 | Norma revisa una válvula genérica desmontada sobre el banco, en un área limpia. |
| 039 | Plano medio · 50mm | P5 | Gabriela, Yamila y Aníbal repasan una planilla en blanco alrededor de la mesa. |
| 040 | Primer plano · 85mm | P15 | Primer plano de Yamila, que toma con las dos manos una media máscara del banco. |
| 041 | Plano general · 24mm | P27B | Desde arriba: la zona de la fuente delimitada con una barrera genérica y las dos personas lejos, a la izquierda. |
| 042 | Plano medio · 50mm | P27 | Gabriela y Yamila de pie a la izquierda, con el viento a su espalda; la manga apunta hacia los tanques, a la derecha. |
| 043 | Plano medio · 50mm | P15 | Aníbal, frente al banco, muestra a Yamila una media máscara y una máscara completa. |
| 044 | Primer plano · 85mm | P15 | Primer plano de Aníbal, afeitado, con la media máscara colocada y los anteojos puestos. |
| 045 | Primer plano · 85mm | P15 | Primer plano de Norma con la máscara completa colocada. |
| 046 | Plano detalle · 100mm macro | P15 | Macro de un filtro genérico, sin marca, que unas manos enguantadas encajan en la pieza facial. |
| 047 | Plano medio · 50mm | P15 | Yamila compara varios filtros y cartuchos alineados sobre el banco; Aníbal acompaña. |
| 048 | Primer plano · 85mm | P15 | Primer plano de Aníbal: el foco recorre el borde de la media máscara apoyado en la piel. |
| 049 | Primer plano · 85mm | P15 | Primer plano de Aníbal con la media máscara, que gira el cuello; la piel brilla por el calor. |
| 050 | Plano medio · 50mm | P15 | Aníbal, ya sin la máscara puesta, la sostiene y niega suavemente con la cabeza; Yamila escucha. |
| 051 | Plano general · 24mm | P27 | Zona segura. Norma de cuerpo entero con equipo autónomo colocado: botella en la espalda y máscara completa. |
| 052 | Plano detalle · 100mm macro | P27 | Detalle del manómetro y la manguera del equipo autónomo, sin texto legible. |
| 053 | Plano detalle · 100mm macro | P15 | Cenital: las manos de Yamila desenroscan los cartuchos de la media máscara. |
| 054 | Plano medio · 50mm | P15 | Yamila sumerge la pieza facial sin cartuchos en un recipiente y la cepilla. |
| 055 | Plano medio · 50mm | P15 | Yamila retira la pieza de un segundo recipiente y la apoya a secar sobre un paño limpio. |
| 056 | Plano detalle · 100mm macro | P15 | Macro de unos dedos que revisan una válvula y el borde del sello. |
| 057 | Primer plano · 85mm | P15 | Primer plano de Yamila, que guarda la máscara seca en una bolsa limpia, lejos de la zona de trabajo. |
| 058 | Plano general · 24mm | P27 | Aníbal acostado boca arriba en el ripio, a la derecha, con el casco en el piso a su lado. Norma y Beatriz, con equipo autónomo colocado, avanzan desde la izquierda. |
| 059 | Plano medio · 50mm | P27 | Norma y Beatriz, con equipo autónomo, trasladan a Aníbal hacia la zona segura con cuidado. |
| 060 | Primer plano · 85mm | P27 | Zona segura. Primer plano de Gabriela hablando por una radio portátil. |
| 061 | Plano medio · 50mm | P27 | Zona segura. Beatriz, ya sin la máscara del equipo, sostiene una mascarilla de oxígeno sobre Aníbal acostado y quieto. |
| 062 | Plano detalle · 100mm macro | P27 | Zona segura: lavaojos portátil que unas manos preparan junto a un mameluco azul marino doblado sobre una lona. |
| 063 | Plano medio · 50mm | P27 | Zona segura. Beatriz, arrodillada junto a Aníbal, le abre el cuello del mameluco; plano respetuoso. |
| 064 | Primer plano · 85mm | P27 | Primer plano de Beatriz, concentrada, que levanta la vista un instante. |
| 065 | Plano detalle · 100mm macro | P27 | Pantalla dividida, sin personas: a la izquierda, el sector en aparente calma; a la derecha, la baliza del detector encendida en primer plano. |
| 066 | Plano detalle · 100mm macro | P15 | Pantalla dividida: a la izquierda, filtros mezclados y sueltos; a la derecha, la pieza facial con su par de filtros iguales colocado. |
| 067 | Plano medio · 50mm | P15 | Pantalla dividida, sin personas: a la izquierda, una máscara con polvo tirada sobre el banco; a la derecha, otra limpia dentro de su bolsa. |
| 068 | Plano general · 24mm | P27 | Pantalla dividida: a la izquierda, un cono solo, a sotavento de los tanques; a la derecha, Yamila ubicada del lado de donde viene el viento. |
| 069 | Plano medio · 50mm | P27 | Zona segura. Yamila, con su media máscara en la bolsa, camina junto a Gabriela. |
| 070 | Primer plano · 85mm | P27 | Zona segura. Primer plano de Yamila, que mira a cámara con calma. |
| 071 | Plano general · 24mm | P27B | El drone se eleva: Yamila y Gabriela caminan juntas por la zona segura, con la manga de viento en cuadro. |

## 5. [A CONFIRMAR]

1. **Sector de tanques genérico.** Tanques, recinto, detector, baliza y manga de viento son inventados para el video; con fotos del sector real de Clear se ajustan. `[A CONFIRMAR · Clear]`
2. **Disposición del detector y la manga.** Conviene que HSE mire que la ubicación y la altura sean aceptables para mostrar. `[A CONFIRMAR · HSE]`

## 6. Resultado de la generación

**Modelo:** Google Nano Banana 2.1 (`imagen-nano-banana-2-1`), 2K, 16:9, en Magnific (salida real 2752 × 1536). Proyecto «Clear Petroleum - Proteccion Respiratoria».

| Tanda | Imágenes | Créditos | Creaciones en Magnific (elegida primero) |
|---|---|---|---|
| P27, opciones A y B | 2 | 130 | A `YMU2488WeC` · B `1loqay1r4r` |
| P27B, opciones A y B | 2 | 130 | B `KLXFaXjkqp` · A `yiHUjFMPW9` |
| **Total** | **4** | **260** | |
