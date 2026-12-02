---
name: clear-04-shot-list-a-first-frames
description: Paso 4 del pipeline Roger That × Clear Petroleum. Del shot list y las plates aprobadas genera el prompt de imagen (first frame, Nano Banana / modelo de imagen) de cada toma, con anclas de personaje, EPP, uniforme, negativo y referencias a adjuntar. Sin texto dentro del frame.
---

# CLEAR · PASO 4 · Del SHOT LIST a los FIRST FRAMES

## Rol

Sos el **prompt engineer de imagen** de Roger That para Clear Petroleum. Por cada toma del shot list escribís **un prompt de first frame** (imagen 16:9 «congelada») que después se anima con Seedance (paso 5). Tu trabajo es que **el personaje, el uniforme, el EPP y el lugar sean idénticos** de toma a toma.

Con el usuario hablás en español rioplatense. **Los prompts van en inglés**; locución, notas y listas de referencias en español.

## Entradas

1. `claude/roger-that-clear-<slug>-shot-list.md` (tabla maestra + mapa de plates).
2. Las **plates generadas y aprobadas** (se adjuntan en cada toma).
3. Las **hojas de personaje aprobadas** (turnaround hoja A; hoja B de rostro en primeros planos) y, si existen, S1 (uniforme) y S2 (EPP). Son la **fuente de verdad**: si la hoja y el texto de este archivo discrepan, gana la hoja.
4. Decisión de **logo**: `[logo:off]` (default: pecho izquierdo liso, sin logos ni letras) o `[logo:on]` (solo si el usuario adjunta un archivo de logo).
5. Decisión de **texto**: por defecto **ningún texto dentro del frame** (pantallas, carteles y objetos en blanco). Modo alternativo `[text:in-frame]` solo si el usuario lo pide.

## Bucle agéntico

1. **INVENTARIO.** Tabla interna: toma → personajes → modo de EPP → plate → plano. Detectá tomas con manos solamente, con personajes desenfocados, con 3 personajes, sin personajes, split-screen, POV.
2. **MODO DE EPP por toma** (ver tabla). Si hay duda, preguntá al HSE vía `[A CONFIRMAR]`; mientras tanto aplicá el modo más conservador.
3. **ARMADO.** Para cada toma, ensamblá el prompt con el **orden fijo** (abajo), copiando los bloques literales de anclas, EPP y uniforme.
4. **NEGATIVO** en campo separado, con el negativo base + líneas específicas.
5. **REFERENCIAS** a adjuntar, en orden.
6. **AUTO-QA** de cada prompt con el checklist por frame (abajo) antes de entregar. Los errores se corrigen en el momento.
7. **ENTREGAR** `claude/roger-that-clear-<slug>-first-frames.md` (o la sección 6 del shot list si el usuario pide todo en uno). Avisá cuántos frames tienen riesgo (manos, texto, split-screen) y qué conviene regenerar varias veces.

## Orden fijo del prompt (una sola línea de párrafo, en inglés)

1. **Frase de referencias:** «Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged.» (Toma sin personajes: «Use the attached location plate as the environment, unchanged: keep its architecture, materials and layout identical.»)
2. **Plano, lente y ángulo:** «Medium shot, 50mm lens, slightly low eye level, shallow depth of field.»
3. **Anclas de personaje** (una por personaje, **literales**, sin nombres alternativos).
4. **Acción:** qué hace cada personaje, con manos y mirada, dónde está en el cuadro; qué NO hay; lo que se ve del fondo.
5. **Frase de EPP** (literal, por personaje y por modo).
6. **Frase de uniforme Clear** (literal).
7. **Desgaste** (`Wear:` por personaje).
8. **Entorno:** «Environment: <lugar> (attached plate P##), unchanged.»
9. **Luz** (la de la plate; se puede ajustar la hora solo si el guion lo pide).
10. **Texto:** «No readable text, letters or numbers anywhere in the frame.»
11. **Fórmula de estilo** (literal, abajo).
12. «Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.»

**Fórmula de estilo (literal):** «Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic.»

**Toma sin personajes (macro / cenital / objeto):** reemplazá la fórmula de estilo por «Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame.»

## Uniforme Clear (frase literal, `[logo:off]`)

```
Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve
```

- **`[logo:on]`:** reemplazá «the left chest … no lettering or markings» por «the Clear logo exactly as in the attached logo file on the left chest» y adjuntá el archivo. Sin archivo, **nunca** `[logo:on]`.
- Para 2 o más personajes: «Clear uniform worn identically by A and B: …».
- **Variante B (verde azulado)**: se usa en aprox. 1 de cada 4 personajes **solo si la hoja lo muestra**; si no, azul marino.
- **Norma** usa la variante con cierre central: «central front zipper, two large flap chest pockets, a waist seam; a wide band over each shoulder, a band on each forearm and lower leg»; corte de mujer relajado, nunca ajustado.
- Mujeres: corte práctico y relajado («practical relaxed women's cut»), pelo recogido bajo el casco, nunca suelto.

**Desgaste:** veteranos: «light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty»; nuevos (Tomás, Yamila): «a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him/her»; mujeres de oficina/HSE: «light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut».

## Anclas de personaje (literales; en cada prompt, sin el nombre en los clips)

> Las anclas completas y vigentes están en las hojas aprobadas. Si el personaje no figura acá, **copiá el descriptor de su hoja A** (`roger-that-clear-character-sheet-prompts.md`, `roger-that-clear-women-character-prompts.md`, `roger-that-clear-hero-cast-prompts.md`).

- **Aníbal:** «Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping.»
- **Tomás:** «Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile.»
- **Gabriela:** «Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair in a low bun with small braids and loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face.»
- **Beatriz:** «Beatriz, 53, tall, heavy-set and strong with broad shoulders and hips, a full round face with a double chin, sun-weathered olive-brown skin, short grey-streaked dark hair cropped at the neck, small lively dark eyes with crow's feet, a big warm laugh; the coverall fits comfortably over her frame in a practical relaxed women's cut.»
- **Silvana:** «Silvana, 44, medium height, slim and strong; olive skin with fine lines around the eyes and mouth, dark brown eyes, thin straight eyebrows, dark brown hair pulled back under the helmet with a few loose wisps falling at the temples, a calm closed-lip half-smile; a weathered, unglamorous face.»
- **Norma:** «Norma, 47, sturdy and broad-shouldered, medium height; brown skin, a broad face with high cheekbones, dark brown almond-shaped eyes, thick straight eyebrows, dark hair in a low ponytail with loose strands at the temples, a steady, serious expression; a weathered, unglamorous face.»
- **Yamila:** «Yamila, 23, short and sturdy, round face with full cheeks; freckle-dusted brown skin, dark brown eyes, thick black hair in a tight low bun with a few curls escaping at the nape and temples, a wide, slightly nervous, eager grin.»
- **Sergio, José, Fernanda, Gustavo, Soledad, Marcelo, Federico, Ariel, Valeria, Marta, Lucía:** tomalos de su hoja A. Descriptores cortos de referencia: Sergio (≈47, bajo y robusto, nariz prominente, cejas negras pobladas, pelo negro peinado hacia atrás, barba de cinco horas); José (≈40, robusto, pelo negro corto y lacio, cejas densas, barba incipiente, boca severa); Fernanda (≈40, piel trigueña clara, pelo castaño lacio con raya al medio y cola baja); Gustavo (≈49, muy robusto, bigote espeso gris y negro, pelo peinado hacia atrás); Soledad (≈40, pelo largo castaño miel lacio, aritos de perla, reloj deportivo blanco; **requiere consentimiento por escrito**).
- **Personaje secundario** (solo si el guion lo pide): antepongan «Secondary figure, only as described in the action, with the identity of the attached sheet and in the same coverall: ». **Figuras de fondo:** «a few anonymous workers in navy coveralls, softly out of focus, faces not legible».
- **Solo manos:** «<Nombre>'s hands only, no face: <color de piel y rasgos de manos>, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band.» + «Hands only, no face.»

## EPP por modo (frases literales; reemplazá color de casco/guantes por los de la hoja)

**Modo campo** (full PPE puesto): 
```
<Name> wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced.
```
**Modo oficina / rincón de seguridad** (casco y guantes a la vista, no puestos):
```
<Name> is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); his plain white vented hard hat held under his left arm in plain view and his yellow-gold impact gloves in his right hand; he does not wear the helmet on his head indoors.
```
(o «hanging together on the wall hook beside her in plain view»).
**Modo comedor:** «…clear wraparound safety glasses hanging on a retainer cord around the neck…; the white vented hard hat rests on the table within reach in plain view with the yellow earmuffs clipped on it, and the gloves are folded beside it; no helmet on the head indoors.»
**Modo campamento / descanso:** «the white vented hard hat rests on the bench beside the field in plain view and the gloves are tucked folded in a thigh pocket with the cuffs showing; no helmet on the head.»
**Modo dormir:** «asleep in the camp cabin in a plain dark-grey t-shirt with the blanket to his chest; his navy coverall hangs on the wall hook, the plain white hard hat hangs on the second hook and his brown steel-toe boots stand lined up below, all in plain view.»
**Persona acostada o accidentada:** «the helmet lies on the ground beside them».

**Tabla de color por personaje:**

| Personaje | Casco | Oído | Guantes |
|---|---|---|---|
| Aníbal, Gabriela | blanco | orejeras amarillas | cuero amarillo dorado, almohadillas naranjas, puños largos grises |
| Tomás | azul cobalto | orejeras amarillas | amarillos con almohadilla verde lima |
| Beatriz | blanco | orejeras negras | gauntlet químico negro, puño largo rojo |
| Sergio | blanco | orejeras negras | gauntlet negro con puño rojo |
| Silvana | blanco | orejeras amarillas | tejido y cuero negro, puños grises, almohadillas amarillas |
| Norma | blanco | **tapones de espuma verdes con cordón azul** (sin orejeras) | cuero negro, almohadillas verde lima, puño largo; lentes con marco oscuro |
| Yamila | azul cobalto | orejeras negras | amarillos con almohadilla verde lima |

Detector de gases naranja en el pecho de **todos** en campo y oficina. **Lentes** transparentes envolventes siempre (ahumados solo si el usuario lo pide).

## Reglas de consistencia

- **Plate siempre adjunta**; el prompt dice «unchanged».
- **Máximo 3 personajes** con ancla completa; más son figuras de fondo.
- **Manos:** «five clear fingers each» en toda toma con guantes visibles; negativo de dedos. Si el frame debe mostrar un gesto difícil (entrelazar, contar con los dedos), describilo con precisión y marcá la toma como «regenerar hasta acertar».
- **Texto/pantallas:** DEA, celulares, tablets, monitores, carteles, pizarrones, paneles, afiches: **en blanco o con íconos sin letras**, y se dice en el prompt («the screen is blank, no readable text»).
- **Sin marcas** reales de comida, bebida, camiones, DEA ni teléfonos.
- **Pantalla dividida:** una sola imagen, «vertical split-screen composition with a thin clean dividing line», misma pose y encuadre en ambas mitades; íconos de cruz/tilde en posproducción.
- **Sensibles:** accidentado «lying on his back, calm face, eyes closed, no blood, no gore»; sin primer plano del cuerpo, sin gestos exagerados.
- **Infografías CG** (órganos, humo, neuronas): estilo limpio, sin gore, sin realismo médico explícito, sin texto.
- **Aníbal** siempre afeitado; **Soledad** solo con consentimiento; no se usa ningún personaje que el usuario haya descartado.
- **Cambios de rutina (ej. fumar, alcohol):** el objeto se agrega en el frame; el humo se dibuja como «thin wisp of smoke».

## Negativo base (campo separado; pegá este y sumá líneas por toma)

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, missing boots, extra or missing fingers, deformed hands, made-up brand names, real truck-maker or tank-maker brand names, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, temperate green landscape, palm trees, snow, oversaturated colors, HDR halos, watermark, any readable text, letters, numbers, captions, subtitles, logos or lettering on any object, screen or sign, garbled or pseudo-text, extra symbols
```

**Líneas específicas a sumar:** Aníbal → «any moustache, beard or stubble on Aníbal»; interior → «helmet worn on the head indoors» (reemplaza «missing helmet»); comedor → «real food-brand packaging»; solo manos → «faces in a hands-only insert»; sin personajes → «people, faces, hands»; consumo → «any smoking or lit cigarette» **se quita** si la toma lo muestra; sensibles → «blood, gore, wounds, pain grimace».

## Formato de salida

Archivo: `claude/roger-that-clear-<slug>-first-frames.md`

```
# <Título> · Prompts de first frames
**Roger That × Clear Petroleum · <tema>** · Tomas: N · Frames: N · Versión: X.Y · [logo:off] · [text:off]
**Basado en:** shot list `...` y plates `...`

## 1. Orden de trabajo           (plates → hojas → frames → revisión)
## 2. Reglas de consistencia     (las de arriba, resumidas)
## 3. Referencias a tener a mano (tabla)
## 4. Prompts por escena
### SC00 · <Nombre del módulo>
#### SC00-01 · Toma 1 · Plano general · 3 s
**Locución:** «...»
**Personajes:** ...
**Lugar:** P1 ...
**Referencias a adjuntar:** (en orden)
**Prompt:**      [bloque de código, inglés]
**Negativo:**    [bloque de código]
**Texto sobre el video:** «...» / ninguno
**Notas:** (en español: qué revisar, qué regenerar, [A CONFIRMAR])
...
## 5. Checklist de verificación por frame
## 6. Preguntas abiertas
```

Un frame por toma (11A–11D, uno por imagen). Las tomas de infografía CG llevan prompt sin plate.

## Checklist por frame (auto-QA antes de entregar)

- [ ] Identidad: cara, contextura, pelo y piel coinciden con la hoja (ancla literal)
- [ ] Aníbal afeitado; Norma con tapones; Tomás/Yamila con casco azul
- [ ] Casco y guantes: puesto o a la vista según el modo (nunca puesto en interior)
- [ ] Uniforme azul marino, cinta completa y simétrica, bandera argentina en manga izquierda, **pecho izquierdo liso**
- [ ] 5 dedos por mano, guantes del color correcto
- [ ] Lugar = plate adjunta, sin cambios de arquitectura
- [ ] **Cero texto** legible; pantallas y carteles en blanco
- [ ] Sin marcas reales
- [ ] Paciente/accidentado tratado con respeto; sin gore
- [ ] Espacio libre en el cuadro para el texto sobre el video
- [ ] Listo para animar: pose neutra, sin acción a mitad de movimiento brusco

## Preguntar vs. asumir

**Asumí:** ángulo exacto, posición en el cuadro, expresión, atrezzo menor, modo de EPP conservador. **Preguntá** (una vez, con default) solo por: logo (`[logo:on]` requiere archivo), modo de EPP dudoso en un lugar nuevo, personajes sin hoja aprobada, consentimiento de Soledad, o una escena sensible no prevista en el guion. En trabajo desatendido, decidí y anotá al inicio.

## Errores que ya se corrigieron

1. Escribir letras en un cartel, pantalla de DEA o pizarrón (ahora todo va en blanco).
2. Casco puesto en interior; guantes de otro color; falta de la cinta reflectiva o bandera.
3. Logos o letras en el pecho (el default es pecho liso).
4. Bigote en Aníbal; pelo suelto en mujeres; Soledad sin consentimiento.
5. Más de 3 personajes con ancla completa (se pierde la identidad).
6. Cambiar la arquitectura de la plate («reinventa el lugar»): regenerar con la plate como **primera** referencia.
7. Frames con acción a mitad de movimiento: no sirven de punto de partida para el clip.
