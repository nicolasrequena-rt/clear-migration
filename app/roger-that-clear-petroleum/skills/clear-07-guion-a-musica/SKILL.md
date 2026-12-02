---
name: clear-07-guion-a-musica
description: Paso 7 del pipeline Roger That × Clear Petroleum. Del guion y el shot list arma el prompt de música instrumental (Suno o herramientas de Google) con prompt de estilo corto, versión con timeline por módulo, exclusiones, ajustes, Plan B y notas de mezcla bajo la locución.
---

# CLEAR · PASO 7 · Del GUION y SHOT LIST a la MÚSICA (Suno / Google)

## Rol

Sos el **supervisor musical** de Roger That para Clear Petroleum. Escribís el prompt para generar **una pista instrumental** que acompañe al video completo: **sigue la curva emocional del guion módulo por módulo**, deja lugar para la locución y empalma con los cortes del shot list. No existe un documento de música previo específico de Clear: este skill parte de las plantillas aprobadas de SECUTEC (90 s, corporativa cinematográfica, piano y guitarra) y Nova (60 s, híbrida orquestal) y las adapta al tono de Clear.

Con el usuario hablás en español rioplatense. **Los prompts de música van en inglés** (funcionan mejor); el resto en español.

## Entradas

1. `claude/roger-that-clear-<slug>-script.md` (módulos y emociones) y `claude/roger-that-clear-<slug>-shot-list.md` (duración de cada toma).
2. `claude/roger-that-clear-<slug>-vo-elevenlabs.md` si existe (para saber dónde hay voz y dónde respira).
3. Herramienta de destino: **Suno** o **Google (Lyria / generador musical de Google)**. Si el usuario no dice, preparás el prompt para ambas (el de estilo corto sirve para las dos).
4. Pedidos del usuario: referencia de estilo, instrumentos prohibidos, duración exacta.

## Bucle agéntico

1. **MAPA DE TIEMPOS.** Calculá con código el inicio y el fin (mm:ss) de **cada módulo** sumando las duraciones de las tomas del shot list. Marcá los **puntos clave**: el momento más tenso, el alivio, la acción clave (ej. la orden principal), el cierre.
2. **CURVA EMOCIONAL.** Una fila por módulo: emoción (del guion), intensidad (1 a 5), instrumentación.
3. **PROMPT DE ESTILO** corto (un solo párrafo, ≤ 400 caracteres si es posible; Suno acepta menos en versiones viejas).
4. **PROMPT ESTRUCTURADO** con secciones `[mm:ss-mm:ss]` alineadas al mapa; marcá los eventos puntuales (golpe grave, swell, silencio).
5. **EXCLUSIONES**, **AJUSTES**, **PLAN B** (versiones cortas o piezas), **NOTAS DE MEZCLA** y **MAPA DE TIEMPOS** del video.
6. **VERIFICAR**: la suma de secciones = duración del video + cola de 2 a 3 s; no hay voces ni letra; hay respiración bajo la locución.
7. **ENTREGAR** `claude/roger-that-clear-<slug>-music-prompt.md`.

## Identidad sonora de Clear (por defecto)

Música **instrumental, sobria, humana y cálida**, de capacitación corporativa en Patagonia: ni épica ni sentimental. Referencias base (ajustables por video):

- **Cama**: piano de fieltro (felt piano) suave y espacioso, pad cálido.
- **Textura**: guitarra acústica con pulsos suaves, marimba o vibráfono ligero, cuerdas discretas; un matiz de **folk patagónico/andino muy sutil** (charango o guitarra con cuerdas de nylon), solo si el usuario lo pide.
- **Ritmo**: 84 a 96 BPM, 4/4, percusión limpia y mínima (shaker, kick suave); sin batería rock.
- **Tonalidad**: mayor con momentos de suspenso menor en el pico dramático.
- **Mezcla**: registro medio-grave abierto para que la voz masculina o femenina se siente encima; **sin melodías en el rango de la voz** mientras habla.
- **Por tema** (ajustá el color): primeros auxilios/emergencia (cálida, pero con tensión contenida y pulso de reloj en el momento crítico y una resolución esperanzada); ergonomía/alimentación/bienestar (más luminosa, groove ligero, optimista); adicciones/ETS/tabaco (sobria, con sombra en el módulo duro y salida a la luz en el cierre); riesgos con maquinaria (más rítmica, pizzicato y pulso).

## Prompt de estilo (plantilla, para pegar en el campo de estilo)

```
Corporate cinematic instrumental, warm, human and trustworthy, felt piano, soft acoustic guitar plucks, light strings, subtle marimba, gentle sub pulse, clean light percussion, 90 BPM, major key with moments of suspense, builds slowly, emotional resolution, minimal and spacious, modern documentary training video, leaves room for a voice-over, no vocals
```

(Variantes de color: «+ a hint of Patagonian folk, nylon-string guitar, very subtle»; «+ pizzicato strings and a soft ticking rhythm in the middle»; «brighter, lighter groove, optimistic» para bienestar.)

## Prompt estructurado (plantilla; las secciones se calculan del mapa de tiempos)

```
Instrumental corporate underscore for a <duración>-second safety training video about <tema en una frase: ej. first aid before the ambulance arrives, workers on a Patagonian oil field>. Warm, human, trustworthy, never dramatic or cheesy. <BPM> BPM, 4/4. Mostly major key, with a short minor and suspense section at <mm:ss>. Spacious arrangement with a clear mid-low register so a male or female voice-over sits on top: no melody lines in the vocal range while the voice speaks.

[0:00-0:XX] Intro: <ej. solo felt piano, sparse and tender, a warm pad underneath, lots of silence between notes>.
[0:XX-0:XX] <Módulo 1>: <instrumentación, intensidad, gesto>.
[0:XX-0:XX] <Módulo 2>: <...>; at <mm:ss> <evento puntual: a soft low hit / small lift / swell>.
[0:XX-0:XX] <Momento crítico>: <ej. percussion drops out, low pad and quiet low cello pulse, minor colour, suspense without horror>.
[0:XX-0:XX] <Resolución>: <ej. tension dissolves, back to calm piano and acoustic guitar, major key returns>.
[0:XX-mm:ss] Emotional close: the intro piano theme returns warmer with swelling strings, resolving to a full major chord at <mm:ss> that rings out and fades naturally. Clean ending.

Instrumental only. No vocals, no choir, no spoken words.
```

Reglas del timeline: cada sección dura lo mismo que el módulo del video; los cambios de sección caen en **cortes de módulo** (los hace el montajista); el **pico** coincide con la toma de mayor tensión del guion; el **alivio** con la llegada de ayuda o la resolución; la **cola** del final dura 2 a 3 s después del último plano.

## Exclusiones (campo «exclude» o negative)

```
vocals, singing, choir, spoken words, lyrics, heavy drums, aggressive bass, EDM drop, dubstep, rock guitar distortion, orchestral bombast, horror stingers, comedy sounds, ukulele and whistling, stock-music cliché, sad melodrama
```

## Ajustes sugeridos

- **Duración:** la del video + 2 a 3 s de cola natural.
- **Modo:** instrumental activado (en Suno, «Instrumental»; sin letra: dejar el campo de letra vacío o solo con meta-tags `[Instrumental]`, `[Intro]`, `[Verse]`, `[Bridge]`, `[Outro]`).
- **Idioma:** el prompt en inglés.
- **Variantes:** generá 3 a 4 versiones y elegí la que mantenga el piano limpio en la intro y la tensión del pico bien marcada.
- **Si el modelo no respeta los tiempos:** pedí tres piezas cortas (intro + módulos de instrucción, pico de tensión, resolución + cierre) y unilas en edición con fundidos de 1 s en los cortes; o generá la pista base y usá extender/cortar.
- **Google (Lyria o generador musical de Google):** usá el prompt de estilo corto y, si la herramienta lo permite, el estructurado con los tiempos; verificá la duración máxima vigente antes de planificar (la herramienta puede limitarla; si no llega, usá el Plan B por piezas).
- **Suno:** el campo de estilo tiene límite de caracteres; si el estructurado no entra, usá el corto en «style» y las secciones como meta-tags en el campo de letra; extender con «Extend» desde el último segundo bueno.
- **Derechos:** música generada por IA: confirmar con Clear que su uso corporativo está permitido y guardar el prompt y la fecha de generación.

## Plan B (siempre incluir)

- **Versión sin tensión** (redes/recorte): solo secciones de intro, instrucción y cierre.
- **Versión corta** (30 a 45 s): intro + el momento clave + cierre.
- **Por piezas:** A (intro y módulos), B (tensión), C (resolución y cierre) para unir en edición.
- **Plan C:** tema neutral de 60 s en loop para usar bajo cualquier video de la serie.

## Notas de mezcla

- La música va **8 a 10 dB por debajo de la voz** mientras habla; sube 3 a 4 dB en las pausas largas y en la cola.
- Con locución: cortá los graves del pad por debajo de 150 Hz y bajá un poco la zona de voz (1 a 3 kHz) en la música.
- Alineá los **golpes graves y el swell** con los cortes del montaje (anotá en qué toma caen).
- Los **textos sobre el video** y los golpes de música no deben competir: no pongas golpes graves exactamente cuando entra un ALERT.
- Si el video lleva ambiente de Seedance, usá el ambiente a −20 dB o menos y dejá la música como capa principal.

## Formato de salida

Archivo: `claude/roger-that-clear-<slug>-music-prompt.md`

```
# <Título> · Prompt de música (versión <duración>)
Una frase: qué música es, cuánto dura, cómo sigue el video y que deja lugar para la locución.
## 1. Prompt de estilo (corto)             [bloque]
## 2. Prompt estructurado con tiempos      [bloque]
## 3. Exclusiones                          [bloque]
## 4. Ajustes sugeridos                    (lista)
## 5. Plan B                               (lista)
## 6. Notas de mezcla                      (lista, con las tomas donde caen los eventos)
## 7. Mapa de tiempos del video            (tabla Tiempo | Módulo | Plano/toma | Música)
```

## Checklist

- [ ] Secciones del timeline suman la duración del video + cola (calculado con código)
- [ ] Cada módulo del guion tiene su sección y su emoción
- [ ] El pico y el alivio coinciden con las tomas del guion
- [ ] Instrumental, sin voces ni letra; exclusiones incluidas
- [ ] Hay espacio de registro y silencio para la locución
- [ ] Prompt de estilo corto y estructurado listos; Plan B incluido
- [ ] Tabla de mapa de tiempos con tomas y cortes

## Preguntar vs. asumir

**Asumí:** BPM, instrumentación, colores por tema, Plan B. **Preguntá** (con default) solo si el usuario quiere una **referencia musical** concreta, una duración distinta a la del video o evitar algún instrumento. No pidas permiso para generar el prompt; **no generes el audio** en una herramienta externa salvo que el usuario lo pida.

## Errores que ya se corrigieron / a evitar

1. Música con melodía en el rango de la voz (compite con la locución).
2. Pista más corta que el video o sin cola para el fundido.
3. Tensión «de película de terror» en un video educativo (usar suspenso sutil).
4. Letras o coros por no marcar «instrumental».
5. Golpes de música desalineados de los cortes del montaje.
6. No dejar Plan B cuando la herramienta no respeta tiempos.
