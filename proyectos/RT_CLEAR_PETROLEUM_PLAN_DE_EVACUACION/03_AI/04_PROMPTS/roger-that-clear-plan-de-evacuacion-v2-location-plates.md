# Tres de la mañana · Plates de locación

**Roger That × Clear Petroleum · Salud Ocupacional · Plan de evacuación ante emergencias y accidente in itinere**  
**Base:** `claude/roger-that-clear-plan-de-evacuacion-v2-script.md` y `claude/roger-that-clear-plan-de-evacuacion-v2-shot-list.md` (63 tomas, 4:33) y las plates de los videos anteriores (P5, P6, P7, P8, P9, P12B, P13, P18, P22).  
**Alcance:** solo plates (fondos sin personajes). Los prompts de frames y de video son el paso siguiente.  
**Elenco de este video:** Yamila, Silvana, Sergio, Gabriela, José y Norma.  
**Estado:** las 5 plates nuevas ya están generadas en Magnific (Nano Banana 2.1, 2K, 16:9) y guardadas en `03_AI/00_IMAGENES/Locaciones/`.

---

## 1. Cómo usar

1. **Reutilizá** las 9 plates ya aprobadas (sección 2). No hay que generarlas de nuevo.
2. Las **5 plates nuevas** (sección 3) se generaron en este orden: **P23 → P23B y P23C** (con P23 adjunta) y **P8C** (con P8) y **P12C** (con P12B), para que la arquitectura no cambie.
3. Todo lo que cambia entre tomas (humo, baliza encendida, pulsador, ambulancia, camión de bomberos, camilla, moto, celulares, tarjetas) **se agrega en el prompt de cada toma (paso 4)**, no en la plate.
4. Carteles, pizarrones, pantallas y paneles quedan **en blanco**. Formato 16:9.

### Cómo se generaron en Magnific

| Plate | Archivo | Modelo y calidad | Referencias adjuntas | Resultado |
|---|---|---|---|---|
| P23 | `Locaciones/P23.png` | Nano Banana 2.1 · 2K · 16:9 | P6 (solo materiales) | Aprobada. Se regeneró una vez: en la primera la baliza se veía encendida. |
| P23B | `Locaciones/P23B.png` | Nano Banana 2.1 · 2K · 16:9 | P23 | Aprobada. |
| P23C | `Locaciones/P23C.png` | Nano Banana 2.1 · 2K · 16:9 | P23 | Aprobada, con la ventanilla en la puerta (decisión 5). |
| P8C | `Locaciones/P8C.png` | Nano Banana 2.1 · 2K · 16:9 | P8 | Aprobada. |
| P12C | `Locaciones/P12C.png` | Nano Banana 2.1 · 2K · 16:9 | P12B | Aprobada. |

Todas salieron de 2752 × 1536 px, el mismo tamaño que las plates anteriores. Las generaciones quedaron en el proyecto **Personal** de Magnific (no hay un proyecto de este video).

### Negativo común para todas las plates

Nano Banana 2.1 no tiene campo de negativo: las exclusiones están dentro del prompt («No people, no characters, no logos or lettering…» y «left completely blank»). Si se usa otro modelo con campo de negativo, este es el texto:

```
people, workers, characters, hands, faces, readable text, letters, numbers, logos, brand names, lettering on vehicles or walls, garbled signage, flat 2D cartoon, anime, toy or toon-shaded look, painted matte-painting look, watermark, oversaturated colors, HDR halos, gritty photojournalistic noise, snow, palm trees, green temperate landscape
```

## 2. Plates reutilizadas

| Código | Lugar | Se usa en las tomas | Nota |
|---|---|---|---|
| P5 | Rincón de seguridad del container | 9 a 12, 16 a 20, 26, 33, 45 a 47 (14) | Entorno de Gabriela. Pizarrón, tablet y tarjetas en blanco; los dibujos van en el frame. |
| P6 | Pasillo de paneles del módulo de capacitación | 14 y 15, 25, 31 y 32 (5) | Paneles y pantallas en blanco; el vano de luz al fondo sirve de puerta de emergencia. |
| P7 | Campamento visto desde un punto elevado | 22 (1) | Vista alta con la huella central de ripio (toma 22); los tintes y la línea de recorrido son CG. |
| P8 | Explanada de ripio del campamento, atardecer | 62 (1) | Cierre de la historia (toma 62). Baliza apagada, en el frame. |
| P9 | Cabina de descanso, noche | 1 a 6, 60 (7) | Apertura de la emergencia. Casco y overol colgados ya están en la plate; humo, baliza y diagrama van en el frame. |
| P12B | Puesto de control de acceso, atardecer | 51, 53, 57 a 59, 61 (6) | El regreso a casa. Moto (A1), barrera, celular con íconos y pantalla dividida, en el frame. |
| P13 | Consultorio del campamento | 27 y 28 (2) | Consulta de Silvana (tomas 27 y 28). Cabestrillo y manos con guantes, en el frame. |
| P18 | Yacimiento a ras de suelo, amanecer | 24, 63 (2) | Empuje lento (24) y dolly out de cierre (63), en lugar de P1 de drone. |
| P22 | Ruta de acceso al campamento, sol bajo | 48, 50, 54 a 56 (5) | Camino de Yamila. Moto (A1), baches, señal descolorida y camión, en el frame. |

## 3. Plates nuevas y variantes

Orden de generación: **P23 → P23B → P23C → P8C → P12C**.

### P23 · Pasillo del módulo de cabinas, noche (nueva)

**Se usa en:** tomas 7, 36 (2)

**Referencia adjunta:** P6 (materiales)

**Prompt:**

```
Use the attached reference only for the corridor construction and materials (light-grey wall panels, light wood-grain laminate, steel door frames, cable trays, ceiling fluorescent fixtures), not for its layout. Interior eye-level view, 24mm lens, deep focus, camera about 1.6 meters high and centered, looking straight down the narrow central corridor of a prefabricated white sleeping-cabin module at a Patagonian oil-field camp in Chubut: five cabin doors on each side, in light wood-grain laminate with steel frames and plain blank door leaves; light-grey panel walls; a white ceiling with a steel beam every few meters, a cable tray and fluorescent tube fixtures that are switched off; a pale grey resin floor with a continuous row of bright green arrows glowing along the floor center, pointing toward the far end; at the far end a closed steel exit door with a plain glowing green emergency-light box above it (no pictogram, no lettering); on the left wall, a small bare flat blank grey mounting plate at chest height with free wall space around it; on the right wall, a closed grey electrical panel and a small red fire extinguisher; a small alarm beacon with a dark, dull, unlit red lens, completely switched off and not glowing, mounted above one cabin door. Night interior: only the dim green emergency lights and a few low amber night lights are on, a soft cool-green glow on the floor arrows and the door frames, deep soft shadows but the architecture reads clearly, no smoke. Keep a clean empty stretch of floor in the lower middle of the frame where characters can walk. Photorealistic environment with a subtle Pixar-quality CG polish, like a background plate from a Pixar film shot on location: real-world scale, materials and textures (gravel, weathered painted steel, rust, oil stains, chains, valves, wood-grain laminate) stay physically accurate and photographic, never toon-shaded or painted, but the lighting and color grading are softly cinematic and idealized, warm, clean, gently rich color, soft global illumination, no harsh photographic noise or lens artifacts. No people, no characters, no logos or lettering anywhere. This is a background/location plate only, to be used as an environment reference or composited behind separately generated 3D characters. Any sign, poster, whiteboard or screen is left completely blank. 16:9.
```

**Notas:** Es la plate base del pasillo del módulo de cabinas: la emergencia de apertura y el simulacro del «antes» pasan acá. Se generó con **P6 adjunta solo como referencia de materiales** (paneles gris claro, laminado símil madera, marcos de acero, tubos fluorescentes), no de encuadre. **En la plate:** flechas verdes en el piso, caja de luz de emergencia verde sobre la puerta de salida, tablero eléctrico cerrado, matafuego, una placa gris vacía en la pared izquierda (ahí se monta el pulsador) y una baliza con la lente roja **apagada**. **En el frame:** humo gris a la altura del techo, baliza roja encendida (toma 7), pulsador de alarma rojo y genérico sin letras (toma 36) y los personajes. Deja libre el centro del piso.

### P23B · Pasillo del módulo de cabinas, día (variante de P23)

**Se usa en:** tomas 21, 34 y 35 (3)

**Referencia adjunta:** P23

**Prompt:**

```
Use the attached plate P23 as the reference for the architecture, materials and colors; keep every door, wall object, beam and fixture exactly where it is, and keep the same camera position and framing. Interior eye-level view, 24mm lens, deep focus, camera about 1.6 meters high and centered, looking straight down the narrow central corridor of a prefabricated white sleeping-cabin module at a Patagonian oil-field camp in Chubut: cabin doors on both sides in light wood-grain laminate with steel frames and plain blank door leaves; light-grey panel walls; a white ceiling with steel beams, a cable tray and fluorescent tube fixtures; a pale grey resin floor with a row of green arrows painted along the floor center, pointing toward the far end; at the far end a closed steel exit door with a green emergency-light box above it that is switched off; on the left wall, a small bare flat blank grey mounting plate at chest height; on the right wall, a closed grey electrical panel and a small red fire extinguisher; a small alarm beacon with a dark unlit red lens above one cabin door. Normal daytime interior light: all the ceiling fluorescent tubes switched on, even bright neutral-white light, soft reflections on the floor, the green floor arrows plainly visible but not glowing, no smoke. Keep a clean empty stretch of floor in the lower middle of the frame where characters can walk. Photorealistic environment with a subtle Pixar-quality CG polish, like a background plate from a Pixar film shot on location: real-world scale, materials and textures (gravel, weathered painted steel, rust, oil stains, chains, valves, wood-grain laminate) stay physically accurate and photographic, never toon-shaded or painted, but the lighting and color grading are softly cinematic and idealized, warm, clean, gently rich color, soft global illumination, no harsh photographic noise or lens artifacts. No people, no characters, no logos or lettering anywhere. This is a background/location plate only, to be used as an environment reference or composited behind separately generated 3D characters. Any sign, poster, whiteboard or screen is left completely blank. 16:9.
```

**Notas:** Generarla con la **P23 adjunta** como referencia de encuadre. Solo cambia la luz: tubos encendidos, luz blanca pareja y flechas pintadas que ya no brillan; luz de emergencia apagada. Se usa en la definición de «emergencia» (21) y en la práctica de Yamila (34 y 35).

### P23C · Pasillo del módulo de cabinas, amanecer (variante de P23)

**Se usa en:** tomas 42 a 44 (3)

**Referencia adjunta:** P23

**Prompt:**

```
Use the attached plate P23 as the reference for the architecture, materials and colors; keep every door, wall object, beam and fixture exactly where it is, and keep the same camera position and framing. Interior eye-level view, 24mm lens, deep focus, camera about 1.6 meters high and centered, looking straight down the narrow central corridor of a prefabricated white sleeping-cabin module at a Patagonian oil-field camp in Chubut: cabin doors on both sides in light wood-grain laminate with steel frames and plain blank door leaves; light-grey panel walls; a white ceiling with steel beams, a cable tray and fluorescent tube fixtures that are switched off; a pale grey resin floor with a row of green arrows painted along the floor center, pointing toward the far end; at the far end a closed steel exit door with a narrow clear-glass vision panel and a green emergency-light box above it that is switched off; on the left wall, a small bare flat blank grey mounting plate at chest height; on the right wall, a closed grey electrical panel and a small red fire extinguisher; a small alarm beacon with a dark unlit red lens above one cabin door. Dawn interior light: soft cold pale-blue early-morning light entering through the glass panel of the exit door and around its frame, a gentle blue-and-pink glow along the floor and the far wall, the corridor quiet and calm, no emergency lights, no smoke. Keep a clean empty stretch of floor in the lower middle of the frame where characters can walk. Photorealistic environment with a subtle Pixar-quality CG polish, like a background plate from a Pixar film shot on location: real-world scale, materials and textures (gravel, weathered painted steel, rust, oil stains, chains, valves, wood-grain laminate) stay physically accurate and photographic, never toon-shaded or painted, but the lighting and color grading are softly cinematic and idealized, warm, clean, gently rich color, soft global illumination, no harsh photographic noise or lens artifacts. No people, no characters, no logos or lettering anywhere. This is a background/location plate only, to be used as an environment reference or composited behind separately generated 3D characters. Any sign, poster, whiteboard or screen is left completely blank. 16:9.
```

**Notas:** Generarla con la **P23 adjunta** como referencia de encuadre. Solo cambia la luz: luz celeste fría del amanecer por la puerta de salida, sin luces de emergencia y sin humo. **Ojo:** para que entre la luz se le agregó a la puerta de salida una ventanilla vertical de vidrio que P23 y P23B no tienen (ver decisión 5). La linterna de José y el tablero abierto van en el frame.

### P8C · Explanada de ripio del campamento, noche (variante de P8)

**Se usa en:** tomas 8, 37 a 40 (5)

**Referencia adjunta:** P8

**Prompt:**

```
Use the attached plate P8 as the reference for the architecture, materials and colors; keep every object exactly where it is and keep the same camera angle and framing. Elevated three-quarter view of the gravel esplanade of a Patagonian oil-field camp in Chubut: a long white prefabricated trailer with dark-green trim and two plain doors with blank door leaves and small sliding windows, a wooden bench in front of it, a stainless-steel water cooler with a bottle, a coiled dark-green hose hanging on the wall, a red fire extinguisher on a wheeled cart at the left end of the trailer, a worn gravel apron with a few dark oil stains, barbed-wire fence lines with weathered white posts, a few utility poles, a storage tank and some small wellhead piping in the background, flat open steppe and low mesetas at the horizon. Night: a clear dark-blue night sky with a few stars and a faint pale glow on the horizon, a tall camp floodlight pole just out of frame at the upper left casting cold white light over the gravel and the white wall of the trailer, long soft shadows from the left, a little warm light spilling from one trailer window, a cold blue ambient tone over the steppe, no frost haze. Keep a clean empty stretch of gravel in the lower middle and right of the frame where small figures can be placed. Photorealistic environment with a subtle Pixar-quality CG polish, like a background plate from a Pixar film shot on location: real-world scale, materials and textures (gravel, weathered painted steel, rust, oil stains, chains, valves, wood-grain laminate) stay physically accurate and photographic, never toon-shaded or painted, but the lighting and color grading are softly cinematic and idealized, warm, clean, gently rich color, soft global illumination, no harsh photographic noise or lens artifacts. No people, no characters, no logos or lettering anywhere. This is a background/location plate only, to be used as an environment reference or composited behind separately generated 3D characters. Any sign, poster, whiteboard or screen is left completely blank. 16:9.
```

**Notas:** Generarla con la **P8 adjunta** como referencia de encuadre. Es el mismo módulo blanco de P8 (puertas, ventanas, banco, enfriador, manguera y extintor de rueda en el mismo lugar), ahora de noche con un foco alto de campamento fuera de cuadro. Es el módulo cuyo pasillo interior es P23: las puertas y ventanas tienen que coincidir. El humo en el techo, la fila de personas pequeñas, el extintor en uso y la válvula amarilla van en el frame. Deja libre el ripio del centro y la derecha.

### P12C · Puesto de control de acceso, noche (variante de P12B)

**Se usa en:** tomas 29, 41 (2)

**Referencia adjunta:** P12B

**Prompt:**

```
Use the attached plate P12B as the reference for the architecture, materials and colors; keep every object exactly where it is and keep the same camera angle and framing. Personnel and vehicle access checkpoint at the entrance of a Patagonian oil-field site in Chubut: a red-and-white striped lift barrier gate across a pale gravel road, a small white modular guard booth with a sliding window and a plain blank door, a simple steel folding table in front of the booth holding a blank clipboard and a plain white plastic tray, a row of orange traffic cones guiding a single lane, a red fire extinguisher on a wheeled cart, a blank white roadside sign board on a post, barbed-wire fence lines with weathered white posts running to the horizon, flat open steppe and low mesetas behind. Night: a clear deep-blue night sky with a few stars and a faint pale glow on the horizon, a floodlight on a pole beside the booth casting cold white light over the gravel, the barrier stripes and the cones, a warm light glowing inside the booth window, the cones and the barrier catching soft highlights, a cold blue ambient tone over the steppe, no frost haze. Keep a clean empty stretch of gravel in front of the table and across the road where characters, an ambulance and a fire truck can be placed. Photorealistic environment with a subtle Pixar-quality CG polish, like a background plate from a Pixar film shot on location: real-world scale, materials and textures (gravel, weathered painted steel, rust, oil stains, chains, valves, wood-grain laminate) stay physically accurate and photographic, never toon-shaded or painted, but the lighting and color grading are softly cinematic and idealized, warm, clean, gently rich color, soft global illumination, no harsh photographic noise or lens artifacts. No people, no characters, no vehicles, no logos or lettering anywhere. This is a background/location plate only, to be used as an environment reference or composited behind separately generated 3D characters. Any sign, poster, whiteboard or screen is left completely blank. 16:9.
```

**Notas:** Generarla con la **P12B adjunta** como referencia de encuadre (la arquitectura es la de P12). Solo cambia la luz: noche con foco de poste junto a la casilla y luz cálida en la ventana. La ambulancia, el camión de bomberos, la camilla, las manos y los personajes se agregan en el frame; deja libre el ripio frente a la mesa y el cruce de la ruta.

## 4. Mapa de tomas y plates

| Toma | Módulo | Plano | Plate | Notas |
|---|---|---|---|---|
| 1 | Apertura | Plano detalle | P9 | Detector de humo del techo (luz roja parpadeando) en el frame. |
| 2 | Apertura | Plano medio | P9 | P9 ya trae casco y overol colgados; guantes a la vista. Sin silla en la plate. |
| 3 | Apertura | Primer plano | P9 | Sensible (miedo). Baliza roja por el borde de la puerta y humo gris bajo la puerta, en el frame; puerta en el borde derecho. |
| 4 | Apertura | Plano detalle | P9 | Baliza roja y humo bajo la puerta, en el frame; puerta en el borde derecho. |
| 5 | Apertura | Primer plano | P9 | Sensible (miedo). Sin gestos exagerados. |
| 6 | Apertura | Plano medio | P9 | Diagrama de evacuación enmarcado, con flechas verdes y sin letras, y luz de emergencia verde, en el frame. |
| 7 | Apertura | Plano medio | P23 | Humo gris a la altura del techo y baliza roja encendida, en el frame; flechas verdes y luz verde ya están en la plate. |
| 8 | Apertura | Plano general | P8C | Humo en el techo y fila de personas pequeñas, en el frame. |
| 9 | M1 Un plan | Plano medio | P5 | — |
| 10 | M1 Un plan | Primer plano | P5 | — |
| 11 | M1 Un plan | Plano detalle | P5 | — |
| 12 | M1 Un plan | Primer plano | P5 | Sensible (pánico). Siluetas CG sin rostro; tablet sin letras. |
| 13 | M1 Un plan | Infografía CG | Sin plate (infografía) | Infografía CG: sin plate; barras, íconos y mapa sin letras (los rótulos van en el texto sobre el video). |
| 14 | M1 Un plan | Plano medio | P6 | Pantallas y carteles en blanco o con íconos. |
| 15 | M1 Un plan | Plano medio | P6 | — |
| 16 | M1 Un plan | Primer plano | P5 | — |
| 17 | M1 Un plan | Plano detalle | P5 | — |
| 18 | M1 Un plan | Plano medio | P5 | — |
| 19 | M2 Tres palabras clave | Plano medio | P5 | — |
| 20 | M2 Tres palabras clave | Primer plano | P5 | — |
| 21 | M2 Tres palabras clave | Plano detalle | P23B | Detector de humo apagado y quieto, en el frame. |
| 22 | M2 Tres palabras clave | Plano general | P7 | Tinte rojo suave, tinte verde suave y línea de recorrido en CG sobre el frame. |
| 23 | M3 Qué puede pasar | Infografía CG | Sin plate (infografía) | Infografía CG: sin plate; barras, íconos y mapa sin letras (los rótulos van en el texto sobre el video). |
| 24 | M3 Qué puede pasar | Plano general | P18 | Cuatro íconos CG sin letras. |
| 25 | M3 Qué puede pasar | Primer plano | P6 | Pantallas y carteles en blanco o con íconos. |
| 26 | M3 Qué puede pasar | Plano medio | P5 | Los tres escalones del pizarrón (verde, amarillo y rojo) se dibujan en el frame. |
| 27 | M3 Qué puede pasar | Plano detalle | P13 | Manos de Gabriela y de Sergio (pulgar arriba), sin gore. |
| 28 | M3 Qué puede pasar | Plano medio | P13 | Sensible. Cabestrillo y manos con guantes de látex, sin gore; casco de Silvana a la vista. |
| 29 | M3 Qué puede pasar | Plano general | P12C | Sensible. Camilla vacía, ambulancia genérica sin logos con luces encendidas, manos anónimas, José en el borde. |
| 30 | M4 El antes | Infografía CG | Sin plate (infografía) | Infografía CG: sin plate; barras, íconos y mapa sin letras (los rótulos van en el texto sobre el video). |
| 31 | M4 El antes | Plano medio | P6 | Pantallas y carteles en blanco; Sergio al fondo, desenfocado. |
| 32 | M4 El antes | Primer plano | P6 | — |
| 33 | M4 El antes | Plano medio | P5 | Tarjetas y solapas sin texto; Gabriela solo manos y hombro. |
| 34 | M4 El antes | Plano general | P23B | Baliza girando, en el frame. |
| 35 | M4 El antes | Primer plano | P23B | — |
| 36 | M5 El durante | Plano detalle | P23 | Pulsador de alarma rojo, genérico y sin letras, en el frame; humo y baliza en el frame. |
| 37 | M5 El durante | Primer plano | P8C | — |
| 38 | M5 El durante | Plano general | P8C | Extras con campera sobre la ropa de descanso, en fila; nadie corre. |
| 39 | M5 El durante | Plano medio | P8C | El extintor de rueda ya está en la plate; válvula amarilla genérica en el frame. |
| 40 | M5 El durante | Primer plano | P8C | — |
| 41 | M5 El durante | Plano general | P12C | Ambulancia y camión de bomberos genéricos sin logos, con luces; sin bomberos con rostro. |
| 42 | M6 El después | Plano medio | P23C | Humo disipado, luces de emergencia apagadas; linterna de José, en el frame. |
| 43 | M6 El después | Primer plano | P23C | Linterna y tablero abierto, en el frame. |
| 44 | M6 El después | Plano detalle | P23C | Tablero abierto, en el frame. |
| 45 | M6 El después | Plano medio | P5 | — |
| 46 | M6 El después | Primer plano | P5 | — |
| 47 | M6 El después | Plano detalle | P5 | — |
| 48 | M7 In itinere | Plano general | P22 | Moto, casco y chaleco (A1) y línea verde CG, en el frame. |
| 49 | M7 In itinere | Infografía CG | Sin plate (infografía) | Infografía CG: sin plate; barras, íconos y mapa sin letras (los rótulos van en el texto sobre el video). |
| 50 | M7 In itinere | Plano general | P22 | Moto (A1), desvío con ícono de café y línea verde CG, en el frame. |
| 51 | M7 In itinere | Plano medio | P12B | Moto (A1) estacionada o cruzando la barrera. |
| 52 | M7 In itinere | Infografía CG | Sin plate (infografía) | Infografía CG: sin plate; barras, íconos y mapa sin letras (los rótulos van en el texto sobre el video). |
| 53 | M7 In itinere | Primer plano | P12B | Moto (A1) y hoja doblada sin texto. |
| 54 | M7 In itinere | Plano medio | P22 | Señal de tránsito descolorida genérica, baches y camión sin logos, en el frame. |
| 55 | M7 In itinere | Plano detalle | P22 | Celular con pantalla en blanco; halo rojo e íconos CG. |
| 56 | M7 In itinere | Plano medio | P22 | Baches y camión sin logos, en el frame. |
| 57 | M7 In itinere | Primer plano | P12B | Moto (A1), casco de moto y chaleco, en el frame. |
| 58 | M7 In itinere | Plano medio | P12B | Mapa del celular genérico, sin nombres de calles ni marcas. |
| 59 | M7 In itinere | Primer plano | P12B | Moto (A1), casco de moto y chaleco, en el frame. |
| 60 | M8 Errores y cierre | Plano medio | P9 | Pantalla dividida: humo bajo la puerta solo en la mitad izquierda. |
| 61 | M8 Errores y cierre | Plano medio | P12B | Pantalla dividida: moto (A1) en las dos mitades; cruz y tilde en posproducción. |
| 62 | M8 Errores y cierre | Primer plano | P8 | Baliza apagada al fondo, desenfocada, en el frame. |
| 63 | M8 Errores y cierre | Plano general | P18 | Grupo de seis como figuras chicas en fila, caminando hacia el trabajo. |

**Resumen:** 1 plate nueva (P23), 4 variantes (P23B, P23C, P8C y P12C), 9 reutilizadas y 5 tomas sin plate (infografías CG: 13, 23, 30, 49 y 52).

## 5. Decisiones a confirmar `[A CONFIRMAR]`

| # | Tema | Decisión tomada en los prompts | Quién confirma |
|---|---|---|---|
| 1 | Pasillo del módulo de cabinas (P23) | Se imaginó un pasillo central angosto con cinco puertas de laminado a cada lado, piso con flechas verdes y puerta de salida al fondo. ¿Se parece al alojamiento real? Con una foto se ajusta. En la plate quedaron menos puertas visibles en la pared izquierda por la perspectiva. | Clear |
| 2 | Flechas, luz de emergencia, baliza y pulsador | La historia supone flechas verdes en el piso, luz de emergencia verde, baliza y pulsador de alarma en el pasillo de cabinas. ¿Es así el sistema real del campamento? | HSE de Clear |
| 3 | Iluminación nocturna (P8C y P12C) | Se supuso un foco alto de campamento (explanada) y un foco de poste junto a la casilla (control). ¿Hay iluminación así en esos lugares? | Clear |
| 4 | Baliza apagada en P23 | La baliza de la plate está con la lente roja apagada; la baliza **encendida** se agrega en el frame (tomas 7 y 36). Si el modelo no la resuelve bien, se genera una P23D con la baliza encendida. | Roger That |
| 5 | Ventanilla en la puerta de salida (P23C) | Para que entre la luz del amanecer se le sumó a la puerta una ventanilla vertical de vidrio que P23 y P23B no tienen. Opciones: (a) dejarla, porque solo se ve en 3 tomas del módulo 6; (b) regenerar P23 y P23B con la ventanilla. | Roger That |
| 6 | Continuidad con P9 y con el módulo de P8 | Las puertas de cabina de P23 son de laminado claro con marco de acero, y P9 (cabina interior) tiene la puerta en el borde derecho. Si en los frames de las tomas 3, 4 y 7 la puerta se ve distinta, se ajusta con una variante. | Roger That |
| 7 | Alojamiento real en general | Esto es la misma pregunta del guion (cómo mostrar la emergencia en alojamiento): se generó la versión genérica y se deja abierta hasta tener fotos. | Clear |
| 8 | Variante P22B | Sigue en pie la contingencia del shot list: si P22 se lee como mañana en los frames, se genera P22B de atardecer con P22 adjunta (tomas 48, 50 y 54 a 56). No se generó ahora. | Roger That |

## 6. Checklist de verificación

Corrido con código sobre el shot list v2 y los prompts de este archivo.

| Regla | Resultado |
|---|---|
| Cada toma del shot list tiene plate o «Sin plate (infografía)» | ✅ (58 con plate y 5 infografías) |
| Ninguna plate nueva duplica una existente; las variantes derivan de la base | ✅ (P23B y P23C de P23, P8C de P8, P12C de P12B) |
| Todos los prompts terminan con «…Any sign, poster, whiteboard or screen is left completely blank. 16:9.» | ✅ (5 de 5) |
| Todos los prompts llevan la frase de estilo literal | ✅ (5 de 5) |
| Todos dicen «No people, no characters» y «no logos or lettering anywhere» | ✅ (5 de 5; P12C agrega «no vehicles») |
| Ningún cartel, pantalla, pizarrón o afiche con contenido: todos en blanco | ✅ |
| Sin marcas, sin emblemas, sin personajes ni manos | ✅ (revisado a ojo en las 5 imágenes: sin letras legibles) |
| Hay espacio libre para el personaje donde corresponde | ✅ (piso de P23, ripio de P8C y frente a la mesa de P12C) |
| Luz y hora coherentes con la historia (noche de la emergencia, día de la práctica, amanecer del regreso) | ✅ |
| Patagonia reconocible en las exteriores (estepa, ripio claro, módulo blanco con ribete verde oscuro, alambrados) | ✅ |
| Las 5 imágenes existen en `03_AI/00_IMAGENES/Locaciones/` y miden 2752 × 1536 | ✅ |
| Las decisiones que dependen del lugar real están como `[A CONFIRMAR]` | ✅ |
