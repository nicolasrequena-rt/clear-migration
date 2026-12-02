# Cuando suena la alarma · Plates de locación

**Roger That × Clear Petroleum · Salud Ocupacional · Plan de evacuación ante emergencias y accidente in itinere**  
**Base:** `claude/roger-that-clear-plan-de-evacuacion-script.md` y `claude/roger-that-clear-plan-de-evacuacion-shot-list.md` (44 tomas, v1.1) y las plates de los videos anteriores (cardiovascular, ETS, ergonomía y primeros auxilios).  
**Alcance:** solo plates (fondos sin personajes). Los prompts de frames y de video son el paso siguiente.  
**Elenco de este video:** Tomás, Aníbal, Gabriela, Norma y José.

---

## 1. Cómo usar

1. **Reutilizá** las 7 plates ya aprobadas (sección 2). No hay que generarlas de nuevo.
2. **Generá las 2 plates nuevas** una por una y aprobalas antes de seguir: **P21** (estacionamiento) y **P22** (ruta de acceso).
3. **Generá las 2 variantes** con su plate base adjunta como **primera** referencia, para que la arquitectura no cambie: **P21B** con P21 y **P12B** con P12.
4. Todo lo que cambia entre tomas (humo, baliza encendida, moto, ambulancia, camión de bomberos, pulsador, celulares, tarjetas) **se agrega en el prompt de cada toma (paso 4)**, no en la plate.
5. Carteles, pizarrones, pantallas y paneles quedan **en blanco**. Formato 16:9.

### Negativo común para todas las plates

```
people, workers, characters, hands, faces, readable text, letters, numbers, logos, brand names, lettering on vehicles or walls, garbled signage, flat 2D cartoon, anime, toy or toon-shaded look, painted matte-painting look, watermark, oversaturated colors, HDR halos, gritty photojournalistic noise, snow, palm trees, green temperate landscape
```

## 2. Plates reutilizadas

| Código | Lugar | Se usa en las tomas | Nota |
|---|---|---|---|
| P5 | Rincón de seguridad del container | 6, 7, 10 a 12, 20, 28, 29 (8) | Entorno de Gabriela. Pizarrón, tablet y tarjetas en blanco; los dibujos van en el frame. |
| P6 | Pasillo de paneles del módulo de capacitación | 9, 19 (2) | Pasillo con paneles en blanco y un vano con luz al fondo. La puerta de emergencia con ícono verde, si hace falta, va en el frame. |
| P7 | Campamento visto desde un punto elevado | 14 (1) | Primera hora de la mañana, huella central de ripio entre los módulos. Se usa como vista alta para el recorrido de evacuación (toma 14). |
| P8 | Explanada de ripio del campamento, atardecer | 21, 24, 25, 43 (4) | Explanada de ripio, atardecer: el simulacro y la zona segura. Ya no se usa en la apertura. |
| P12 | Puesto de control de acceso, mañana helada | 33, 36, 38 a 40, 42 (6) | Control de acceso, mañana helada: el módulo 6 (Tomás llega al trabajo). Barrera, casilla, mesa y conos; la moto va en el frame. |
| P13 | Consultorio del campamento | 16, 17 (2) | Consultorio genérico. El cabestrillo y las manos con guantes van en el frame. |
| P18 | Yacimiento a ras de suelo, amanecer | 44 (1) | Yacimiento a ras de suelo, amanecer. Cierre: el grupo de cinco camina por la huella hacia el trabajo. |

## 3. Plates nuevas y variantes

Orden de generación: **P21 → P21B → P22 → P12B**.

### P21 · Estacionamiento del campamento, atardecer dorado (nueva)

**Se usa en:** tomas 1 a 5, 13, 22, 23, 41 (9)

**Prompt:**

```
Wide eye-level view, 24mm lens, deep focus, of the vehicle parking area of a Patagonian oil-field camp in Chubut: a large flat rectangle of pale-grey gravel; one generic white double-cab pickup truck with no emblems, plates or lettering parked at a three-quarter angle in the middle-left of the frame, its hood facing the camera; a tall galvanized steel pole at the right holding an amber rotating beacon light that is switched off, with a dark lens; a bare steel post beside the pickup with a plain flat blank grey mounting plate at chest height; a long white modular trailer with dark-green trim along the left edge; a few orange traffic cones and a red wheel-stop curb; barbed-wire fence lines with weathered white posts running to the horizon; far in the background a pumpjack with counterweights standing still against the sky over flat open steppe and low mesetas. At the right, the gravel opens into a wide cleared stretch that leads away toward the camp esplanade. Warm golden dusk light, the low sun just above the horizon raking from the left, long soft shadows across the gravel, a warm gold rim on the pickup and the pole, a deep orange glow fading to soft blue in the sky, a few streaky clouds. Keep a clean empty stretch of gravel in the lower middle of the frame where characters can stand and walk, and keep the cleared stretch on the right open. Photorealistic environment with a subtle Pixar-quality CG polish, like a background plate from a Pixar film shot on location: real-world scale, materials and textures (gravel, weathered painted steel, rust, oil stains, chains, valves, wood-grain laminate) stay physically accurate and photographic, never toon-shaded or painted, but the lighting and color grading are softly cinematic and idealized, warm, clean, gently rich color, soft global illumination, no harsh photographic noise or lens artifacts. No people, no characters, no logos or lettering anywhere. This is a background/location plate only, to be used as an environment reference or composited behind separately generated 3D characters. Any sign, poster, whiteboard or screen is left completely blank. 16:9.
```

**Notas:** Es el lugar de la apertura y vuelve en el simulacro y en el contraste final. **La camioneta, el poste de la baliza y el poste del pulsador son parte de la plate**; el humo, la baliza encendida, el pulsador rojo y las personas se agregan en el frame. Deja libre el centro de abajo (donde se para Tomás) y el sector despejado de la derecha (hacia donde evacúa el grupo). La luz es la de la P8, por continuidad del simulacro.

### P21B · Estacionamiento del campamento, amanecer (variante de P21)

**Se usa en:** tomas 27 (1)

**Prompt:**

```
Use the attached plate P21 as the reference for the architecture, materials and colors; keep the pickup, the pole, the post, the trailer and the fence exactly where they are. Wide eye-level view, 24mm lens, deep focus, of the vehicle parking area of a Patagonian oil-field camp in Chubut: a large flat rectangle of pale-grey gravel; one generic white double-cab pickup truck with no emblems, plates or lettering parked at a three-quarter angle in the middle-left of the frame, its hood facing the camera; a tall galvanized steel pole at the right holding an amber rotating beacon light that is switched off, with a dark lens; a bare steel post beside the pickup with a plain flat blank grey mounting plate at chest height; a long white modular trailer with dark-green trim along the left edge; a few orange traffic cones and a red wheel-stop curb; barbed-wire fence lines with weathered white posts running to the horizon; far in the background a pumpjack with counterweights standing still against the sky over flat open steppe and low mesetas. At the right, the gravel opens into a wide cleared stretch that leads away toward the camp esplanade. Cold clear sunrise light, the low sun just above the horizon raking from the left, long soft shadows, a thin frost shimmer on the gravel, a pink-orange glow fading to pale blue in the sky, a few streaky clouds; the beacon stays switched off. Keep a clean empty stretch of gravel in the lower middle of the frame where characters can stand and walk, and keep the cleared stretch on the right open. Photorealistic environment with a subtle Pixar-quality CG polish, like a background plate from a Pixar film shot on location: real-world scale, materials and textures (gravel, weathered painted steel, rust, oil stains, chains, valves, wood-grain laminate) stay physically accurate and photographic, never toon-shaded or painted, but the lighting and color grading are softly cinematic and idealized, warm, clean, gently rich color, soft global illumination, no harsh photographic noise or lens artifacts. No people, no characters, no logos or lettering anywhere. This is a background/location plate only, to be used as an environment reference or composited behind separately generated 3D characters. Any sign, poster, whiteboard or screen is left completely blank. 16:9.
```

**Notas:** Generarla con la **P21 adjunta** como referencia de encuadre. Solo cambia la luz: es la mañana siguiente al simulacro, con el humo ya disipado. La camioneta y los postes no se mueven.

### P22 · Ruta de acceso al campamento, mañana helada (nueva)

**Se usa en:** tomas 30, 32, 35, 37 (4)

**Prompt:**

```
Wide view from slightly above eye level (the camera about three meters high), 24mm lens, deep focus, looking down the access road of a Patagonian oil-field camp in Chubut: a wide pale gravel road with graded shoulders and a low berm runs from the lower middle of the frame straight toward the horizon; on the right, a narrower dirt track forks off the road at a gentle angle; further ahead a second gravel road crosses the main one at an open junction with a flat cleared apron; barbed-wire fence lines with weathered white posts follow both sides; flat open steppe with tufts of dry golden grass and low mesetas at the horizon; far in the distance, small, a few white modular trailers with dark-green trim and the silhouette of a pumpjack. Cold clear morning light, the low sun just above the horizon raking from the left, long soft shadows, a thin frost shimmer on the gravel, a pink-orange glow fading to pale blue in the sky, a few streaky clouds. Keep a clean empty stretch of the road in the lower middle of the frame where a motorcycle can ride. Photorealistic environment with a subtle Pixar-quality CG polish, like a background plate from a Pixar film shot on location: real-world scale, materials and textures (gravel, weathered painted steel, rust, oil stains, chains, valves, wood-grain laminate) stay physically accurate and photographic, never toon-shaded or painted, but the lighting and color grading are softly cinematic and idealized, warm, clean, gently rich color, soft global illumination, no harsh photographic noise or lens artifacts. No people, no characters, no vehicles, no road signs, no logos or lettering anywhere. This is a background/location plate only, to be used as an environment reference or composited behind separately generated 3D characters. Any sign, poster, whiteboard or screen is left completely blank. 16:9.
```

**Notas:** Es el camino de Tomás en el módulo 6. La bifurcación de la derecha es el «desvío» de la toma 32 y el cruce abierto es el de la toma 37. **La moto (A1), los baches, la señal de tránsito descolorida y el camión se agregan en el frame**; la plate va sin señales ni vehículos. La cámara está a unos 3 m de altura, para que la toma 32 se pueda generar desde un ángulo más alto con esta misma plate. La luz es la de P12 (mañana helada), para que todo el módulo 6 sea de mañana.

### P12B · Puesto de control de acceso, atardecer (variante de P12)

**Se usa en:** tomas 18, 26 (2)

**Prompt:**

```
Use the attached plate P12 as the reference for the architecture, materials and colors; keep every object exactly where it is. Personnel and vehicle access checkpoint at the entrance of a Patagonian oil-field site in Chubut: a red-and-white striped lift barrier gate across a pale gravel road, a small white modular guard booth with a sliding window and a plain blank door, a simple steel folding table in front of the booth holding a blank clipboard and a plain white plastic tray, a row of orange traffic cones guiding a single lane, a red fire extinguisher on a wheeled cart, a blank white roadside sign board on a post, barbed-wire fence lines with weathered white posts running to the horizon, flat open steppe and low mesetas behind. Warm golden dusk light, the low sun just above the horizon raking from the left, long soft shadows, a warm gold glow on the gravel, the barrier stripes and the cones, a deep orange glow fading to soft blue-violet in the sky, no frost. Keep a clean empty stretch of gravel in front of the table where two characters can stand facing each other. Photorealistic environment with a subtle Pixar-quality CG polish, like a background plate from a Pixar film shot on location: real-world scale, materials and textures (gravel, weathered painted steel, rust, oil stains, chains, valves, wood-grain laminate) stay physically accurate and photographic, never toon-shaded or painted, but the lighting and color grading are softly cinematic and idealized, warm, clean, gently rich color, soft global illumination, no harsh photographic noise or lens artifacts. No people, no characters, no vehicles, no logos or lettering anywhere. This is a background/location plate only, to be used as an environment reference or composited behind separately generated 3D characters. Any sign, poster, whiteboard or screen is left completely blank. 16:9.
```

**Notas:** Generarla con la **P12 adjunta** como referencia de encuadre. Solo cambia la luz: el simulacro (toma 26) y la ambulancia de la toma 18 son al atardecer, como la P8 y la P21. La ambulancia, el camión de bomberos y las manos se agregan en el frame; deja libre el tramo de ripio frente a la mesa.

## 4. Mapa de tomas y plates

| Toma | Módulo | Plano | Plate | Notas |
|---|---|---|---|---|
| 1 | Intro | Plano general | P21 | Se agregan en el frame: el humo gris del capot, la baliza encendida y los operarios que caminan. |
| 2 | Intro | Plano medio | P21 | Humo y baliza en el frame; los extras que pasan, desenfocados. |
| 3 | Intro | Primer plano | P21 | La baliza (encendida) y el humo, en el frame. |
| 4 | Intro | Plano medio | P21 | Humo atrás, en el frame. |
| 5 | Intro | Plano general | P21 | Humo atrás y la fila de operarios, en el frame; se camina hacia el sector despejado de la derecha. |
| 6 | M1 Un plan | Plano medio | P5 | — |
| 7 | M1 Un plan | Primer plano | P5 | — |
| 8 | M1 Un plan | Infografía CG | Sin plate (infografía) | Infografía CG: sin plate. |
| 9 | M1 Un plan | Plano medio | P6 | La puerta de emergencia con ícono verde sin texto, si el fondo no la tiene (el vano del fondo sirve). |
| 10 | M1 Un plan | Primer plano | P5 | — |
| 11 | M1 Un plan | Primer plano | P5 | — |
| 12 | M2 Qué puede pasar | Plano medio | P5 | Dibujos del pizarrón, en el frame y sin letras. |
| 13 | M2 Qué puede pasar | Primer plano | P21 | Baliza encendida y humo, en el frame. |
| 14 | M2 Qué puede pasar | Plano general | P7 | Tintes rojo y verde y línea de recorrido, CG sobre el frame. |
| 15 | M2 Qué puede pasar | Infografía CG | Sin plate (infografía) | Infografía CG: sin plate. |
| 16 | M2 Qué puede pasar | Plano medio | P13 | — |
| 17 | M2 Qué puede pasar | Primer plano | P13 | Cabestrillo, manos con guantes de látex y el casco de José sobre el escritorio, en el frame. |
| 18 | M2 Qué puede pasar | Plano medio | P12B | Ambulancia genérica, camilla vacía y manos, en el frame. |
| 19 | M3 El antes | Plano medio | P6 | Plano del campamento proyectado en pantalla, sin texto, en el frame. |
| 20 | M3 El antes | Plano detalle | P5 | Tarjetas de rol de colores, sin texto, en el frame. |
| 21 | M3 El antes | Plano general | P8 | Baliza girando, en el frame. |
| 22 | M4 El durante | Plano detalle | P21 | El pulsador rojo se monta en el poste; la baliza se enciende. Todo en el frame. |
| 23 | M4 El durante | Primer plano | P21 | Humo de simulacro y handy, en el frame. |
| 24 | M4 El durante | Plano medio | P8 | Extintor y válvula con manija amarilla, en el frame. |
| 25 | M4 El durante | Primer plano | P8 | — |
| 26 | M4 El durante | Plano general | P12B | Ambulancia, camión de bomberos y barrera levantada, en el frame. |
| 27 | M5 El después | Plano medio | P21B | Carpeta y llave térmica en el poste, en el frame; sin humo. |
| 28 | M5 El después | Primer plano | P5 | — |
| 29 | M5 El después | Plano detalle | P5 | Plano de la pared, marcador y nota, en el frame. |
| 30 | M6 In itinere | Plano general | P22 | Moto de Tomás (A1), en el frame. |
| 31 | M6 In itinere | Infografía CG | Sin plate (infografía) | Infografía CG: sin plate. |
| 32 | M6 In itinere | Plano general | P22 | Moto (A1), línea CG verde y desvío con ícono, en el frame; toma alta sobre la plate. |
| 33 | M6 In itinere | Plano medio | P12 | Moto (A1) y barrera levantada, en el frame. |
| 34 | M6 In itinere | Infografía CG | Sin plate (infografía) | Infografía CG: sin plate. |
| 35 | M6 In itinere | Plano medio | P22 | Moto (A1), baches y señal descolorida genérica, en el frame. |
| 36 | M6 In itinere | Plano detalle | P12 | Moto estacionada (A1) y celular con íconos, en el frame. |
| 37 | M6 In itinere | Plano medio | P22 | Moto (A1) y camión genérico, en el frame. |
| 38 | M6 In itinere | Primer plano | P12 | Moto (A1), casco de moto y chaleco, en el frame. |
| 39 | M6 In itinere | Primer plano | P12 | Celular con mapa genérico sin letras, en el frame. |
| 40 | M6 In itinere | Plano detalle | P12 | Celular y bolsillo con cierre, en el frame. |
| 41 | M7 Errores y cierre | Plano medio | P21 | Pantalla dividida: humo solo en la mitad de la izquierda (si se muestra). |
| 42 | M7 Errores y cierre | Plano medio | P12 | Moto (A1) en las dos mitades; cruz y tilde en posproducción. |
| 43 | M7 Errores y cierre | Primer plano | P8 | Baliza apagada al fondo. |
| 44 | M7 Errores y cierre | Plano general | P18 | Grupo de cinco, en el frame. |

**Resumen:** 2 plates nuevas (P21 y P22), 2 variantes (P12B y P21B), 7 reutilizadas y 4 tomas sin plate (infografías CG: 8, 15, 31 y 34).

## 5. Decisiones a confirmar `[A CONFIRMAR]`

| # | Tema | Decisión tomada en los prompts | Quién confirma |
|---|---|---|---|
| 1 | Estacionamiento (P21) | Se imaginó un estacionamiento de ripio con una pickup blanca genérica, un poste con baliza y un poste para el pulsador de alarma. ¿Se parece al del campamento real? Con una foto, se ajusta la plate. | Clear |
| 2 | Baliza y pulsador de alarma | La historia supone una baliza giratoria y un pulsador de alarma en el estacionamiento. ¿Es así el sistema de alarma del campamento? | HSE de Clear |
| 3 | Camioneta | Pickup blanca de doble cabina, sin emblemas. ¿Es el tipo de vehículo del campamento? | Clear |
| 4 | Ruta de acceso (P22) | Camino de ripio con una bifurcación y un cruce. ¿El acceso real es de ripio o de asfalto? La moto de Tomás sigue abierta (pregunta 10 del guion). | Clear |
| 5 | Toma 32 desde arriba | Se genera con P22 (cámara a unos 3 m) y el prompt de la toma pide un ángulo más alto. Si la arquitectura se desvía, se genera una P22B aérea. | Roger That |
| 6 | Luz del módulo 6 | P22 y P12 de mañana helada. Si preferís atardecer, P22 se genera con la luz de P21 y P12B pasa a las tomas 33, 36, 38 a 40 y 42. | Roger That |
| 7 | P7 en la toma 14 | Es de primera hora de la mañana y no muestra la explanada, pero sí una huella central de ripio entre los módulos. Si queda raro, se genera una vista alta de P8. | Roger That |
| 8 | Plates heredadas | P12 (control), P13 (consultorio), P5 y P6 siguen las decisiones de los videos anteriores (¿se parecen a los lugares reales?). | Clear |

## 6. Checklist de verificación

Corrido con código sobre los datos y los prompts de este archivo.

| Regla | Resultado |
|---|---|
| Cada toma del shot list tiene plate o «Sin plate (infografía)» | ✅ (40 con plate y 4 infografías) |
| Ninguna plate nueva duplica una existente; las variantes derivan de la base (P12B de P12 y P21B de P21) | ✅ |
| P21 termina con «…Any sign, poster, whiteboard or screen is left completely blank. 16:9.» | ✅ |
| P21 lleva la frase de estilo literal | ✅ |
| P21 dice «No people, no characters» y «no logos or lettering» | ✅ |
| P21 no menciona texto legible ni personas fuera de la negación | ✅ |
| P21B termina con «…Any sign, poster, whiteboard or screen is left completely blank. 16:9.» | ✅ |
| P21B lleva la frase de estilo literal | ✅ |
| P21B dice «No people, no characters» y «no logos or lettering» | ✅ |
| P21B no menciona texto legible ni personas fuera de la negación | ✅ |
| P22 termina con «…Any sign, poster, whiteboard or screen is left completely blank. 16:9.» | ✅ |
| P22 lleva la frase de estilo literal | ✅ |
| P22 dice «No people, no characters» y «no logos or lettering» | ✅ |
| P22 no menciona texto legible ni personas fuera de la negación | ✅ |
| P12B termina con «…Any sign, poster, whiteboard or screen is left completely blank. 16:9.» | ✅ |
| P12B lleva la frase de estilo literal | ✅ |
| P12B dice «No people, no characters» y «no logos or lettering» | ✅ |
| P12B no menciona texto legible ni personas fuera de la negación | ✅ |
| Ningún cartel, pantalla, pizarrón o afiche con contenido: todos en blanco | ✅ |
| Sin marcas, sin emblemas, sin personajes ni manos | ✅ |
| Espacio libre para el personaje donde corresponde | ✅ (P21, P21B, P22 y P12B) |
| Luz coherente con la historia (frío al inicio del módulo 6, cálido en el simulacro y al cierre) | ✅ |
| Patagonia reconocible (estepa, ripio claro, módulos blancos con ribete verde oscuro, alambrados con postes blancos), nada verde | ✅ |
| El negativo común es el mismo para todas | ✅ |
| Las decisiones que dependen del lugar real están como `[A CONFIRMAR]` | ✅ |
