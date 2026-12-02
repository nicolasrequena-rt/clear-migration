# Antes de respirar · Prompts de video

**Roger That × Clear Petroleum · Protección respiratoria** · Versión 0.1 (02/12)
**Base:** first frames del 02/12 (71 tomas, ver `…-first-frames.md`) y shot list v1.0.
**Alcance:** prompts de imagen a video. Los clips se generan en **Google Flow con Gemini Omni 1.2 Flash**, 720p, 8 s, una variante por clip, a pedido del usuario (primera prueba del paso por Flow).

## 1. Cómo se genera

- **Modelo y ajustes:** Flow → Video → Frames → Omni 1.2 Flash · 720p · 8 s · x1 · 16:9. **24 créditos por clip** (48 con dos variantes). Total de las 71 tomas: **1.704 créditos** con una variante.
- **Primer cuadro:** el first frame de cada toma, en JPG 1920×1080 (el vigente: 007 V03, 009 V02, 024/043/058 V02).
- **Audio:** solo ambiente; la voz y la música van en el edit.
- **Carpeta de clips:** `03_AI/01_VIDEOS/GOOGLEOMNI_720p_8s/<prefijo>_CLIP_S##_GOOGLEOMNI_V##.mp4`.
- **Orden:** prueba de 5 clips (manos, tres personas, plano general, macro, máquina), revisión, y recién después la tanda.
- **Recorte:** los clips duran 8 s y las tomas entre 3 y 6; se usa el inicio y se anota el rango en «Clips finales».

## 2. Estructura del prompt (Omni, prompt largo)

1. «Start from the provided first frame image and keep everything identical: the characters, faces, uniforms, location, framing and lighting.»
2. Cámara (un movimiento lento o fija).
3. Línea de tiempo: 0 a 3 s acción, 3 a 6 s acción, 6 a 8 s «calm hold».
4. Movimiento del entorno (lo estructural queda quieto).
5. Audio ambiente, sin voz ni música.
6. Cierre de identidad: «Keep the stylized Pixar-quality 3D characters with soft-clay skin inside the photorealistic environment… five fingers per hand; screens and signs stay blank» (en tomas sin personas: entorno fotográfico igual al frame).
7. «Avoid:» negativo común + específico de la toma.

**Negativo común:** character morphing, face change, uniform change, extra people, deformed hands, text, scene cut, fast shake, whip pan, flicker, warping background, subtitles, watermark, music, voice-over, lip-sync.

Los personajes se describen por aspecto, **nunca por nombre propio**.

## 3. Tabla por toma

| Toma | Cámara | Acción (0 a 3 s → 3 a 6 s) | Entorno | Específico a evitar |
|---|---|---|---|---|
| 01 | high aerial wide, drone view, a very slow smooth descent toward the ground | the short young woman in the cobalt-blue hard hat (one small figure) walks steadily across the gravel left of the tanks' containment wall, arms swinging naturally. → she keeps walking calmly along the same path, unaware of anything | the windsock stays full and points right; the tanks, detector and trailers stay completely still; a faint dust drift on the gravel | the figure growing larger than natural, a lit beacon |
| 02 | medium shot, smooth Steadicam, a very slow glide forward | the short young woman in the cobalt-blue hard hat stops walking, her weight settles, she wrinkles her nose and slowly turns her head toward the tanks on the right. → her hand rises a little toward her chin; her expression turns wary | the red beacon on the detector blinks softly; the windsock points right; tanks stay still | smoke or colored cloud, the windsock near her face |
| 03 | close-up, locked off, a barely perceptible drift | the short young woman in the cobalt-blue hard hat lets her frown fade, her shoulders drop and she exhales a small relieved breath. → her eyes soften and drift slightly toward the tanks | soft breeze moves loose strands of her hair; the background stays blurred and still | smile, talking |
| 04 | macro detail, 100mm, a slow push-in toward the detector beacon | the red beacon lamp pulses, glowing brighter and dimmer in a steady rhythm. → the push-in continues; the red light flickers softly across the metal post | the windsock far behind sways gently; the small blurred figure in the background stays standing; post, housing and tanks stay still | text on the detector window, smoke |
| 05 | medium shot, slow lateral tracking move following the walking woman, steady | the slim woman in the white hard hat with yellow earmuffs on the left makes a clear beckoning gesture with her open hand while the short young woman in the cobalt-blue hard hat walks toward her, mid-step, away from the tanks. → the short young woman in the cobalt-blue hard hat keeps walking toward the other woman and slows as she nears her | the beacon blinks softly in the far background; the windsock points right | the women swapping gloves or helmets, running |
| 06 | close-up, very slow dolly in | the short young woman in the cobalt-blue hard hat looks serious toward the distant tanks, her eyes steady, a slow breath moves her chest. → her gaze stays fixed and her brow tightens slightly | the beacon in the blurred background pulses softly; wind moves her hair slightly | smile, talking |
| 07 | wide shot, smooth Steadicam, a very slow forward glide | the slim woman with the dark low bun and safety glasses (no hard hat on her head) gestures with an open hand inviting the short young woman with the tight low bun and safety glasses (no hard hat on her head) toward the table while stepping gently; the short young woman with the tight low bun and safety glasses (no hard hat on her head) walks toward the table holding the blue helmet at waist height. → they look at each other and slow down near the table | the window light stays steady; everything in the room stays still | anyone standing on or touching a chair |
| 08 | medium shot, locked off | the slim woman with the dark low bun and safety glasses (no hard hat on her head) standing by the whiteboard explains with a calm open hand; the short young woman with the tight low bun and safety glasses (no hard hat on her head) sitting at the table listens and nods once. → the standing woman lowers her hand and keeps looking at the seated woman | only subtle light shifts from the window | writing on the whiteboard |
| 09 | overhead top-down shot, locked off | a bare hand with the index finger rests on the blank grey page of the open binder, then slides slowly down along the page. → the finger pauses on one blank grey block | a soft light shift moves across the metal desk; the binder, notebook and pen stay still | any text appearing on the pages, extra hands |
| 10 | close-up, locked off | the slim woman with the dark low bun and safety glasses (no hard hat on her head) explains calmly, her head turning slightly and her lips moving softly, an open patient expression. → she pauses, takes a small breath and keeps looking off-frame | window light steady; background stays blurred and still | exaggerated mouth movement |
| 11 | macro detail, locked off | the yellow detector housing stays still while the dark blank window catches a faint shifting reflection of the sky. → a tiny gust makes the thin cable conduit tremble very slightly | distant windsock sways slowly in the blur; the beacon stays off | any numbers or text on the window, a lit beacon |
| 12 | medium shot, locked off | the short young woman with the tight low bun and safety glasses (no hard hat on her head) slides one of the two blank white cards on the whiteboard a short distance to the side with her bare hand. → she steps back slightly and looks at both cards | room stays still; cards stay blank | writing on the cards, a third card |
| 13 | wide shot, locked off | the red beacon on the detector blinks softly while two small figures at the far left edge stand still looking toward the tanks. → the windsock stays full and points right; a faint dust drift crosses the gravel | nothing else moves; no smoke or vapor | the figures walking toward the tanks, smoke, gas cloud |
| 14 | close-up, very slow dolly in | the short young woman with the tight low bun and safety glasses (no hard hat on her head) listens with concentration, her eyes following something off-frame, a slow blink. → her expression tightens a little in thought | window light steady | smile |
| 15 | medium shot, locked off | the slim woman with the dark low bun and safety glasses (no hard hat on her head) points with her index finger at the blank whiteboard and tilts her head toward the listener. → she lowers her hand and turns her face back toward the camera-left | whiteboard stays blank | anything drawn on the whiteboard |
| 16 | close-up, locked off | the short young woman with the tight low bun and safety glasses (no hard hat on her head) listens attentively and gives one small slow nod. → her eyes stay on the speaker off-frame | window light steady | talking |
| 17 | wide shot, locked off | a plain yellow bulldozer far away pushes a mound of earth and raises a broad plume of pale dust. → the dust plume drifts and spreads slowly to the right | the pumpjack arm nods slowly; fence and rig stay still; nobody near the machine | people, text, logos on the machine |
| 18 | macro detail, locked off (will be slowed in edit) | golden sparks fly from the weld point as the torch tip glows and a thin wisp of pale fume rises. → the sparks thin out and the fume drifts upward and sideways | the clamp and plate stay still; no hands or faces appear | hands, a face, flames, thick smoke |
| 19 | macro detail, rack focus from the foreground droplets to the engine part | countless fine droplets hang and drift very slowly in the backlight, sharp in the foreground. → the focus slowly shifts back to the engine part while the droplets keep drifting | the engine part and bench stay still | people, smoke clouds |
| 20 | medium shot, locked off | the slim woman with the dark low bun and safety glasses (no hard hat on her head) pours hot water from the aluminium kettle into the mate gourd while a soft column of steam rises; the short young woman with the tight low bun and safety glasses (no hard hat on her head) on the left watches. → the steam curls upward; she lifts the kettle slightly and lowers it | steam drifts up; the room stays still | water splashing out, a second kettle |
| 21 | close-up, very slow dolly in | the short young woman with the tight low bun and safety glasses (no hard hat on her head) watches tiny bright dust particles drifting in the shaft of sunlight, her eyes following them. → her lips part slightly in wonder | the particles float slowly and sparkle in the light beam | smoke |
| 22 | medium shot, locked off | the slim woman with the dark low bun and safety glasses (no hard hat on her head) and the short young woman with the tight low bun and safety glasses (no hard hat on her head) stand side by side facing the blank whiteboard, looking at it; the slim woman with the dark low bun and safety glasses (no hard hat on her head) lifts an arm slightly toward the board. → she lowers her arm; both stay looking at the board | the whiteboard stays completely blank and still | anything appearing on the whiteboard |
| 23 | macro detail, locked off | tiny droplets float almost motionless in the sunbeam, only drifting a little. → a very slow drift of the droplets; the clock behind stays out of focus | the wall clock hands stay still; nobody appears | people, numbers on the clock |
| 24 | wide shot, smooth slow dolly in | the slim woman in the white hard hat with yellow earmuffs points calmly with an open hand toward the tanks while the short young woman in the cobalt-blue hard hat follows the gesture with her eyes, both standing still in the safe zone. → they stay watching the tanks as the camera moves in | the windsock stays full and points right; the beacon stays off; dust drifts faintly | the women walking, smoke |
| 25 | medium shot, locked off | the slim woman with the dark low bun and safety glasses (no hard hat on her head) counts on her fingers, raising them one by one; the short young woman with the tight low bun and safety glasses (no hard hat on her head) sitting at the table writes in the notebook with the pen. → the standing woman lowers her hand; the seated woman looks up | notebook pages stay blank lined paper | readable writing |
| 26 | close-up, locked off | the slim woman with the dark low bun and safety glasses (no hard hat on her head) speaks gravely and calmly, a slow blink, a small steady breath. → her expression stays serious and still | window light steady | smile |
| 27 | medium shot, locked off | the slim woman with the dark low bun and safety glasses (no hard hat on her head) next to the whiteboard explains with a calm open hand. → she lowers her hand and looks toward the camera-left | whiteboard stays blank; nobody acts out symptoms | dizziness, pain expressions |
| 28 | close-up, very slow dolly in | the short young woman with the tight low bun and safety glasses (no hard hat on her head) stays still and shaken, her eyes wide and a little moist, a slow blink. → her shoulders stay frozen; a very small swallow | window light steady | crying, big movements |
| 29 | close-up, locked off | the slim woman in the white hard hat with yellow earmuffs looks straight into the camera, grave and still, a slow blink. → a quiet breath; her expression stays serious | the background stays still and blurred; windsock and tanks far from her face | smile, talking, windsock near her face |
| 30 | macro detail, locked off | the profile of the short young woman in the cobalt-blue hard hat's nose and cheek, she inhales slowly and her nostrils move slightly. → her eyelid blinks slowly | tanks blur in the background; light wind moves a curl of hair | full face, talking |
| 31 | medium shot, a slow lateral tracking move | the heavy-set middle-aged man with short grey hair, clean-shaven sits on the bench leaning forward with his forearms on his thighs, tired; he lets out a slow heavy breath. → his head lowers slightly; his hands stay clasped | the room stays still | a moustache or beard, standing up |
| 32 | close-up, locked off | the heavy-set middle-aged man with short grey hair, clean-shaven turns his head slightly and coughs once into his closed fist, a small shoulder jolt. → he lowers his fist and exhales tiredly | the room stays still | a violent cough, pain grimace |
| 33 | overhead top-down shot, locked off | the thin hands of the clock tick forward slightly; the clipboard sheet stays blank. → a soft light shift on the desk | the desk, clipboard and clock stay still; nobody appears | numbers on the clock, writing on the sheet |
| 34 | medium shot, locked off | the slim woman with the dark low bun and safety glasses (no hard hat on her head) points at the round wall clock and looks at the other woman; the short young woman with the tight low bun and safety glasses (no hard hat on her head) nods slowly. → the pointing arm lowers | the clock has no numbers and stays still | numbers on the clock |
| 35 | close-up, locked off | the short young woman with the tight low bun and safety glasses (no hard hat on her head) marks a small box in the spiral notebook with the pen, then lifts her eyes toward the camera-right. → a slight satisfied nod | the notebook shows no readable writing | readable writing |
| 36 | wide shot, smooth Steadicam, a very slow lateral move | the slim woman in the white hard hat with yellow earmuffs and the short young woman in the cobalt-blue hard hat walk side by side along the edge of the safe zone, mid-step, looking ahead; the slim woman in the white hard hat with yellow earmuffs makes a small guiding gesture. → they keep walking calmly | the windsock points right; tanks and detector stay still; the beacon stays off | the women near the tanks, running |
| 37 | detail shot, locked off | a gentle breeze makes a fine dust drift across the gravel base of the post. → the cable conduit stays perfectly still while the light shifts slightly | the windsock sways in the blur; the beacon stays off | people, a lit beacon |
| 38 | medium shot, locked off | the broad-shouldered woman with the dark ponytail turns the stem of the disassembled gate valve slowly between her bare hands, inspecting it. → she sets the stem down on the cloth and looks at the valve | the bench stays clean and still | gloves on her hands |
| 39 | medium shot, a slow lateral dolly | the slim woman with the dark low bun and safety glasses (no hard hat on her head) points with one finger at the blank sheet on the clipboard while the heavy-set middle-aged man with short grey hair, clean-shaven nods and the short young woman with the tight low bun and safety glasses (no hard hat on her head) follows with her eyes. → they keep reviewing the sheet, leaning slightly | the sheet stays blank | writing on the sheet |
| 40 | close-up, locked off | the short young woman with the tight low bun and safety glasses (no hard hat on her head) lifts the half-face respirator with both hands and turns it to look at it carefully. → she holds it steady in front of her chest | the bench and wall stay still | putting the respirator on her face |
| 41 | high aerial wide, locked off | two small figures stand still far on the left looking toward the tanks; the striped barrier and cones stay in place. → a faint dust drift moves across the gravel | the windsock stays full and points right; the beacon stays off | figures moving closer, smoke |
| 42 | medium shot, locked off | the slim woman in the white hard hat with yellow earmuffs points along the wind direction toward the windsock and the tanks while the short young woman in the cobalt-blue hard hat follows her gesture with her eyes. → the pointing arm lowers slowly | the windsock stays full and points right; the tanks stay still | the windsock near a face |
| 43 | medium shot, locked off | the heavy-set middle-aged man with short grey hair, clean-shaven lifts the half-face respirator in one hand and explains calmly with an open gesture while the short young woman with the tight low bun and safety glasses (no hard hat on her head) looks at it attentively. → he lowers the respirator and rests his hand on the table | the full-face respirator stays on the bench | extra respirators, anyone wearing a respirator |
| 44 | close-up, locked off | the heavy-set middle-aged man with short grey hair, clean-shaven wearing the half-face respirator looks toward the camera-left and breathes slowly, the mask moving slightly. → a slow blink | the background stays still | talking |
| 45 | close-up, very slow dolly in | the broad-shouldered woman with the dark ponytail wearing the full-face mask looks steadily; her eyes blink slowly behind the visor. → her head turns very slightly | the background stays blurred and still | talking |
| 46 | macro detail, locked off | two hands in yellow-gold gloves press and twist a pale grey filter cartridge into the side port of the half-face respirator. → the cartridge seats firmly and the hands release | the bench stays still | a third hand, text on the filter |
| 47 | medium shot, a slow lateral tracking move | the short young woman with the tight low bun and safety glasses (no hard hat on her head) picks up one cartridge from the row on the bench to compare it while the heavy-set middle-aged man with short grey hair, clean-shaven stands by and gestures with an open hand. → she sets the cartridge back in line | the cartridges stay blank | text on the cartridges |
| 48 | extreme close-up, rack focus along the mask edge | the focus slowly travels along the silicone edge of the mask resting on the cheek skin. → the mask edge flexes very slightly as he breathes | the background stays blurred | a loop strap over the mouth |
| 49 | close-up, slight handheld feel | the heavy-set middle-aged man with short grey hair, clean-shaven in the half-face respirator turns his head slowly from side to side, his neck rotating; a light sheen of sweat on his skin. → he returns to face forward | the background stays still | removing the mask |
| 50 | medium shot, locked off | the heavy-set middle-aged man with short grey hair, clean-shaven holds the half-face respirator and gently shakes his head from side to side, kind but firm, while the short young woman with the tight low bun and safety glasses (no hard hat on her head) listens. → he stops and looks at her | nobody wears a respirator | respirator on a face |
| 51 | wide shot, slow dolly in | the broad-shouldered woman with the dark ponytail in the self-contained breathing apparatus stands still facing the camera and takes a slow breath, the straps shifting slightly. → she turns her head very slightly toward the tanks | the windsock points right; tanks stay still; beacon off | walking |
| 52 | macro detail, locked off | the thin needle of the blank round gauge on the chest strap trembles slightly as she breathes. → the black hose shifts slightly with her breathing | blur background stays still | numbers on the gauge or detector |
| 53 | overhead top-down shot, locked off | two bare hands twist the left cartridge counter-clockwise on the half-face respirator while the other hand steadies the facepiece. → the cartridge comes loose and the hand lifts it away | the white bench stays clean and still | gloves, a face |
| 54 | medium shot, locked off | the short young woman with the tight low bun and safety glasses (no hard hat on her head) scrubs the facepiece in the foamy basin with the soft brush. → she rotates the facepiece and brushes again, foam shifting | the second basin of clear water stays still | splashing, gloves on her hands |
| 55 | medium shot, locked off | the short young woman with the tight low bun and safety glasses (no hard hat on her head) lifts the clean facepiece from the second basin, water dripping off it. → she sets it down to dry on the folded cloth | the basins stay in place | gloves on her hands |
| 56 | macro detail, slow push-in | fingertips check the exhalation valve and then run a thumb slowly along the sealing rim of the facepiece. → the fingers lift the rim slightly to inspect it | the cloth and bench stay still | a face, a third hand |
| 57 | close-up, locked off | the short young woman with the tight low bun and safety glasses (no hard hat on her head) slides the dry half-face respirator into the clear resealable bag and begins to close it. → she holds the bag away from the bench | the bench stays in the blurred background | writing on the bag |
| 58 | wide shot, smooth slow dolly in from a low camera | the broad-shouldered woman with the dark ponytail and the tall heavy-set woman with short grey-streaked hair in self-contained breathing apparatus walk side by side toward the man lying on his back; he lies completely still, eyes closed. → they keep walking toward him | the windsock points right; tanks stay still; the beacon stays off; the lying man does not move | the lying man moving or opening his eyes, running |
| 59 | medium shot, slight handheld feel | the broad-shouldered woman with the dark ponytail and the tall heavy-set woman with short grey-streaked hair carry the heavy-set middle-aged man with short grey hair, clean-shaven between them with an arm under each of his, walking toward the left, his head bowed and his boots trailing lightly. → they keep carrying him steadily | dust lifts slightly from their steps; the windsock points right | dropping him, running, extra limbs |
| 60 | close-up, locked off | the slim woman in the white hard hat with yellow earmuffs speaks urgently but calmly into the portable radio held close to her mouth. → she lowers the radio slightly and listens | the background stays blurred | text on the radio |
| 61 | medium shot, locked off | the tall heavy-set woman with short grey-streaked hair kneeling holds the transparent oxygen mask gently over the lying man's face; he lies completely still. → she adjusts the mask strap lightly and checks on him | the oxygen cylinder gauge stays blank; the lying man does not move | the lying man moving |
| 62 | macro detail, locked off | two gloved hands set the portable eyewash bottle upright and open its green cap. → the hands lift the bottle slightly | the folded coverall on the tarp stays still | text on the bottle, a face |
| 63 | medium shot, very slow dolly in | the tall heavy-set woman with short grey-streaked hair kneeling beside the lying man carefully loosens and opens the collar of his coverall; he stays still. → she checks his neck with a gentle touch | the lying man does not move | pulling his coverall off, the man moving |
| 64 | close-up, locked off | the tall heavy-set woman with short grey-streaked hair looks down concentrating, then raises her eyes for a moment toward the camera. → she looks down again, steady | the background stays blurred and still | smile |
| 65 | split screen, both halves locked off; keep the dividing line fixed | left half: the calm sector, the windsock sways softly; right half: the red beacon pulses brightly in the foreground. → the beacon keeps pulsing; the left side stays calm | nobody appears; no smoke | moving the dividing line, people |
| 66 | split screen, both halves locked off; keep the dividing line fixed | left half: the loose mismatched filters sit still with a faint light shift; right half: the respirator with its matching pair sits still. → a soft light shift crosses both halves | nobody appears | moving the dividing line, hands |
| 67 | split screen, both halves locked off; keep the dividing line fixed | left half: a few dust specks drift off the dirty respirator; right half: the clean bagged respirator sits still. → a soft light shift crosses both halves | nobody appears | moving the dividing line, hands |
| 68 | split screen, both halves locked off; keep the dividing line fixed | left half: the lone cone stands still, the windsock sways; right half: the short young woman in the cobalt-blue hard hat stands calmly upwind, looks toward the tanks and takes a slow breath. → her hair moves slightly in the breeze | the windsock points right in both halves | moving the dividing line, the woman walking |
| 69 | medium shot, smooth Steadicam walking toward the camera | the short young woman in the cobalt-blue hard hat and the slim woman in the white hard hat with yellow earmuffs walk side by side toward the camera in the safe zone; the short young woman in the cobalt-blue hard hat carries the clear bag with the respirator in her hand at her side. → they keep walking calmly | the windsock points right; tanks stay still | running, the bag swinging wildly |
| 70 | close-up, very slow dolly in | the short young woman in the cobalt-blue hard hat looks calmly straight into the camera, composed, a slow blink. → a very faint closed-lip smile; a slow breath | the background stays still and blurred; windsock far from her head | big grin, talking |
| 71 | high aerial wide, smooth slow rise and pull back | the short young woman in the cobalt-blue hard hat and the slim woman in the white hard hat with yellow earmuffs (two small figures) walk side by side along the safe zone, mid-step. → they keep walking while the camera rises and pulls back | the windsock stays full and points right and stays in frame; tanks stay still | the figures growing larger, smoke |

El texto completo de cada prompt está en `04_WIP/VIDEO/prompts.json` (clave = número de toma).

## 4. Reglas aplicadas

- Una cámara, un movimiento lento; último segundo quieto.
- Víctima del simulacro (058, 061, 063): el cuerpo no se anima.
- Pantalla dividida (065 a 068): «keep the dividing line fixed».
- 059 (traslado): la toma con más riesgo; si falla, encuadrar desde los hombros o simplificar.
- Sin texto en pantallas, manómetros, filtros, bolsas ni pizarra.

## 5. Prueba y resultados

Prueba del 02/12 en Flow (proyecto «Dec 02 - 11:10»), Omni 1.2 Flash, 720p, 8 s, x1: **5 clips, 120 créditos**. Los clips bajan en 1280×720, 24 fps, con audio ambiente (H.264 + AAC).

| Toma | Qué se probó | Resultado |
|---|---|---|
| 04 | Macro de la baliza con empuje | Aprobada: la baliza pulsa, el empuje es lento y la figura del fondo no se mueve. |
| 13 | Plano general fijo | Aprobada: baliza que parpadea y personas quietas. El casco de la figura izquierda se lee algo amarillento. |
| 17 | Máquina lejos con polvo | Aprobada: topadora, polvo que se desplaza y aparato de bombeo que cabecea. |
| 39 | Tres personas, dolly lateral | Aprobada: identidad estable, uniformes y guantes en el bolsillo bien. |
| 53 | Manos desenroscando cartuchos | Con reparos: el cartucho que sale cambia de forma (parece triangular) y aparece un anillo naranja en el puerto. Usar solo los primeros 3 s o rehacer. |

**Cómo se opera Flow:** los first frames se suben una vez al proyecto (JPG), se elige el primer cuadro con el selector «Start», se pega el prompt y se genera. La descarga es «720p · Original size» desde cada clip.

## Clips finales
| Toma | Archivo (en `03_AI/01_VIDEOS/`) | Usar | Nota |
|---|---|---|---|
| 1 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S01_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 2 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S02_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 3 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S03_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 4 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S04_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 5 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S05_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 6 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S06_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 7 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S07_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 8 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S08_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 9 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S09_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 10 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S10_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 11 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S11_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 12 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S12_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 13 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S13_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 14 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S14_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 15 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S15_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 16 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S16_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 17 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S17_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 18 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S18_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 19 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S19_GOOGLEOMNI_V01.mp4` | 0 a 3 s | Las gotas se vuelven círculos grandes al final. |
| 20 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S20_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 21 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S21_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 22 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S22_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 23 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S23_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 24 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S24_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 25 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S25_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 26 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S26_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 27 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S27_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 28 | `GOOGLEOMNI_720p_8s/(pendiente)` | 0 a 6 s | S28 relanzada en Flow, sin bajar. |
| 29 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S29_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 30 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S30_GOOGLEOMNI_V01.mp4` | 0 a 2,7 s | Desde 2,7 s aparece un mechón negro ondulado. |
| 31 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S31_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 32 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S32_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 33 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S33_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 34 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S34_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 35 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S35_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 36 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S36_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 37 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S37_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 38 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S38_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 39 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S39_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 40 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S40_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 41 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S41_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 42 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S42_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 43 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S43_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 44 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S44_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 45 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S45_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 46 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S46_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 47 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S47_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 48 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S48_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 49 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S49_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 50 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S50_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 51 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S51_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 52 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S52_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 53 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S53_GOOGLEOMNI_V01.mp4` | 0 a 3 s | Después cambian los filtros. |
| 54 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S54_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 55 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S55_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 56 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S56_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 57 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S57_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 58 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S58_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 59 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S59_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 60 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S60_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 61 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S61_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 62 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S62_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 63 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S63_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 64 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S64_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 65 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S65_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 66 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S66_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 67 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S67_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 68 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S68_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 69 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S69_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 70 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S70_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |
| 71 | `GOOGLEOMNI_720p_8s/RT_CLEAR_PETROLEUM_PROTECCION_RESPIRATORIA_CLIP_S71_GOOGLEOMNI_V01.mp4` | 0 a 6 s |  |

Revisión por hojas de contacto (4 cuadros por clip): sin rechazos duros fuera de lo anotado. No se revisó el audio. Créditos Flow: pruebas 120 + 66 clips x 24 = 1.584, más 24 de la relanzada de S28.
