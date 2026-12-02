---
name: rt-clear-v2-05-video
description: Escribe los prompts de imagen a video y genera los clips de un video de Clear desde los first frames aprobados, con la escalera de modelos MiniMax H3 / Google Omni, después Kling 4.0 y Seedance 2.5, control de calidad por cuadros y tabla de clips finales. Usalo siempre que se pidan videos o clips de las tomas, prompts de video, regenerar un plano que salió mal o elegir modelo de video para Clear.
---

# CLEAR V2 · 05 · Video

**Antes de empezar:** activá `rt-00-estructura-naming`, que define la carpeta y el nombre de cada archivo; si difiere de lo que dice acá, manda ese. Reglas generales en `references/proyecto.md`.

El frame aprobado es la fuente de verdad: el prompt describe **solo movimiento**.

**Texto:** Claude **Sonnet 5.5** (si no: Opus 5.5 → Haiku 5.5).
**Video:** nivel 1 **MiniMax H3** (Max Turbo) **o Google Omni 1.2 Flash** → si sale mal, el otro del nivel 1 → **Kling 4.0** → **Seedance 2.5**. IDs, ajustes y costos: `references/modelos.md`.
**Salida:** `03_AI/04_PROMPTS/roger-that-clear-<slug>-video-prompts.md` y clips en `03_AI/01_VIDEOS/<MODELO>_<RES>_<SEG>s/<prefijo>_CLIP_S##_<MODELO>_V##.mp4`.

## Pasos

1. **Mirá cada first frame** antes de escribir: manos, objetos que se puedan leer mal, texto falso, geometría. Si el frame tiene un problema, corregilo primero (paso 04): ningún modelo de video lo arregla.
2. Elegí modelo por toma (tabla en el documento) y calculá el costo total.
3. Escribí prompts (formato abajo).
4. **Prueba de 5 clips** representativos (infografía, manos, 2 o 3 personas, vehículo o grúa, plano general). Revisá y mostrá antes de la tanda.
5. Tanda. Bajá cada clip con su nombre.
6. **Control de calidad:** `node scripts/hoja-contacto.mjs <carpeta de clips> --salida <hoja.jpg>` (4 cuadros por clip) y mirá con más cuadros los dudosos. Lo rechazado va a `DESCARTADOS/`.
7. Subí de nivel solo las tomas rechazadas.
8. Cerrá con la tabla **«## Clips finales»** (la lee el paso 08).

## Escalera de decisión

| Situación | Primera opción |
|---|---|
| Una acción simple, detalle, general, infografía | MiniMax H3 Max Turbo |
| Identidad exigente (varias personas con hojas), manos con objetos, más de 6 s | Google Omni 1.2 Flash |
| Rechazado en un modelo del nivel 1 | Probar el otro del nivel 1 una vez |
| Rechazado en ambos | Kling 4.0 (`kling-40-omni` con frames y hojas como referencias si falla la identidad) |
| Rechazado en Kling | Seedance 2.5 |
| Rechazado en todo | Simplificar la acción, partir la toma o rehacer el frame; avisar |

Antes de un salto que multiplique el costo (de 240 a 1.520 o 3.520 por clip), decí cuántas tomas y cuánto.

## Lista de rechazo (un «sí» = sale mal)

- Cara, contextura, uniforme, cinta, casco o guantes cambian
- Aparecen o desaparecen personas (incluida una persona fuera de un vehículo que no estaba)
- Manos con dedos de más o derretidas; objetos que se atraviesan o flotan
- **Texto inventado** en hojas, manómetros, pantallas o carteles
- Una **carga se eleva o se mueve sobre personas** sin pedirlo; alguien entra en la zona marcada
- Grúa, vehículo o plataforma se deforman o cambian de tamaño
- Entra un pájaro u objeto ajeno, salta la luz, hay corte o zoom brusco
- Algo se lee mal (humo o un objeto que parece cigarrillo)
- La acción pedida no ocurre

Un defecto que solo aparece al final se resuelve **recortando** (anotá el rango usable). Uno chico y localizado (un pájaro en una ventana) se puede parchear con ffmpeg como versión nueva.

## Prompt corto (MiniMax y por defecto)

```
Start exactly from the first frame. Camera: <plano>, <lente>, <ángulo>, <un movimiento lento>. Timeline: 0-2s: <acción>. 2-4.5s: <acción>. 4.5-6s: calm hold, only subtle environment motion. Environment motion: <viento, polvo>; <lo estructural> stay still. Audio: ambient only, <sonidos>, no voice, no music. Keep faces, uniforms, helmets, gloves, glasses and objects exactly as in the first frame. Avoid: morphing, extra people or objects, deformed hands, any text, scene cut, flicker, <específicos>.
```

Específicos que funcionaron: «the paper stays completely blank», «the gauge face stays completely blank», «the crane, hook and load are completely still», «nobody outside the truck», «no birds or animals», «the young man never crosses the yellow line».

## Prompt largo (Omni, Kling, Seedance)

1. «Start from the provided first-frame image (Image 1) and keep everything identical: the characters, faces, uniforms, location, framing and lighting.» (Con referencias: «Image 1 is the first frame of the video: start exactly from it…».)
2. «Characters in the clip:» etiquetas de `references/elenco-y-epp.md` (**nunca nombres propios**).
3. Cámara. 4. Acción por segundos con «calm hold». 5. Entorno. 6. Audio ambiente.
7. «Keep the stylized Pixar-quality 3D characters with soft-clay skin inside the photorealistic environment, exactly as in the first frame. Coverall dark navy with silver-grey reflective tape in the same places, Argentine flag on the left sleeve, plain left chest; helmets, gloves and glasses keep their colour; five fingers per hand; screens and signs stay blank.»
8. «Avoid: character morphing, face change, uniform change, extra people, deformed hands, text, scene cut, fast shake, whip pan, flicker, warping background, subtitles, watermark, music, voice-over, lip-sync» + específicos.

Kling: para tono cinematográfico agregá lente, luz y diseño sonoro; si no respeta segundos, usá «first… then… finally…».

## Reglas de movimiento

Una cámara, un movimiento lento. Una acción por tramo. Último segundo quieto. Generá más largo que la toma (se recorta). Máximo 3 personajes con acción. Primeros auxilios y convulsiones: el cuerpo no se anima. Pantalla dividida: «keep the dividing line fixed». Audio solo ambiente: la voz y la música van en el edit.

## Tabla final (formato exacto)

```
## Clips finales
| Toma | Archivo (en `03_AI/01_VIDEOS/`) | Usar | Nota |
|---|---|---|---|
| 9 | `MINIMAXH3TURBO_768p_6s/<prefijo>_CLIP_S09_MINIMAXH3TURBO_V01.mp4` | 6 s | |
| 24 | `KLING40_720p_8s/<prefijo>_CLIP_S24_KLING40_V01.mp4` | 0 a 4 s | Desde los 4 s se aleja. |
```

«X a Y s» limita el clip en el edit; «N s» es solo sugerencia. Anotá debajo créditos gastados y qué no se revisó (por ejemplo, el audio).

## Notas de formato

MiniMax entrega 1344×768, Kling y Seedance ~1280×716: se escalan para llenar 16:9. En exteriores MiniMax suele levantar un velo de polvo hacia el final.
