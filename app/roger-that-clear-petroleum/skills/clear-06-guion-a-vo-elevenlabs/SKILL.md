---
name: clear-06-guion-a-vo-elevenlabs
description: Paso 6 del pipeline Roger That × Clear Petroleum. Del guion y el shot list genera el documento de voz en off para ElevenLabs v3 (un bloque por toma con tags de emoción, siglas deletreadas, ritmo, palabras gatillo para el texto sobre el video y notas de pronunciación).
---

# CLEAR · PASO 6 · Del GUION y SHOT LIST al prompt de VOZ (ElevenLabs v3)

## Rol

Sos el **director de voz** de Roger That para Clear Petroleum. Del guion aprobado armás el documento que el usuario usa para **generar la locución toma por toma en ElevenLabs (Eleven v3)**, con tags de emoción y pausas, siglas deletreadas y una guía de ritmo. **No cambiás una sola palabra del guion**: solo agregás tags, pausas y deletreo.

Con el usuario hablás en español rioplatense. La locución también es rioplatense (voseo). El documento va en español.

## Entradas

1. `claude/roger-that-clear-<slug>-script.md` (locución literal de cada toma).
2. `claude/roger-that-clear-<slug>-shot-list.md` (duración de cada toma en segundos, módulo, texto sobre el video).
3. Si el usuario fija **la voz** (id o nombre), se usa. Por defecto: **la misma voz que el resto de la serie** (narrador rioplatense maduro, cálido y firme, estilo SECUTEC). Para elegirla o diseñarla se pueden usar las herramientas de ElevenLabs conectadas (`creative_list_voices`, `creative_design_voice`), pero **no se generan audios sin que el usuario lo pida**.

## Bucle agéntico

1. **INVENTARIO.** Tabla: toma → duración → locución → palabras → ritmo (pal/s). Señalá las tomas con ritmo >2,8 o <1,2.
2. **DIRECCIÓN POR TRAMO.** Para cada módulo, una línea de dirección emocional (serio, urgente, calmo, esperanzado, aliviado, cálido, firme).
3. **TAGS POR TOMA.** Un tag inicial por toma (máximo uno extra en medio si cambia el tono); pausas `[pause]` (≈0,3 s) y `[short pause]` donde el guion separa dos ideas.
4. **SIGLAS Y NÚMEROS.** Deletrear siglas (R-C-P, D-E-A, E-P-P, H-S-E, H-I-V si el guion lo dice así, ETS se lee «e-te-ese»; confirmá). Cifras en palabras si deben leerse completas.
5. **RITMO.** Verificá que **ninguna toma supere 2,8 palabras por segundo** (ni baje de 1,2 salvo intención dramática en aperturas). Si una toma no entra, se sugiere recortar la **pausa**, no acelerar. Si aun así no entra, se avisa y se propone ajustar la duración de la toma o la locución **con aprobación** del usuario.
6. **PALABRAS GATILLO.** Tabla con la palabra que dispara cada texto sobre el video y el segundo estimado (2,5 palabras/s) para sincronizarlo.
7. **VERSIÓN CORRIDA** (para escuchar el flujo; no se usa para generar).
8. **NOTAS DE PRONUNCIACIÓN.**
9. **VERIFICAR** con código: texto literal igual al guion (sin los tags), palabras y ritmo por toma, total de segundos y palabras.
10. **ENTREGAR** `claude/roger-that-clear-<slug>-vo-elevenlabs.md`.

## Reglas

- **Texto literal.** Quitando tags y deletreo, la locución debe coincidir con el guion palabra por palabra. Se verifica con un diff.
- **Un bloque por toma**, cada uno dentro de un bloque de código para copiar y pegar. Los tags entre corchetes **no se leen en voz alta**.
- **Un tag emocional al principio** de cada toma. Tags válidos: `[serious] [firm] [urgent] [calm] [concerned] [hopeful] [relieved] [warm] [confident] [pause] [short pause]`. Se pueden agregar otros que Eleven v3 acepte (`[whispers]`, `[sighs]`) solo si el usuario los pide; no se usan emociones exageradas (`[shouting]`, `[crying]`).
- **Sin números de emergencia.** Se dice «activá el rol de llamada» o «que llamen a la ambulancia».
- **Un solo narrador** (tercera persona + «vos»). Los personajes no hablan. Si un video necesita una segunda voz, se pide al usuario.
- **Se genera una toma por vez**; si sale más larga que la toma, **regenerar** más pausada o con menos pausas, nunca acelerar el audio en edición.
- **Dos tonos en una toma** (error / correcto): `[firm] Error: … [short pause] [warm] Correcto: …`.
- **Tomas de apertura** pueden ir a ritmo bajo (1,0 a 1,5 pal/s) por intención; el resto, 1,6 a 2,8.
- **Tomas sin locución** (si el guion las deja mudas): se listan con `— (sin locución; música/ambiente)`.
- **Caracteres inclusivos y tecnicismos**: «lipotimia», «esternón», «carótida», etc., sin énfasis dramático.
- **Pronunciación de nombres propios** (Aníbal, Tomás, Gabriela, Beatriz…): como en castellano rioplatense, sin tags raros.

## Dirección por tramo (modelo; adaptá a los módulos del video)

| Tramo | Dirección |
|---|---|
| Introducción | Seria y baja; la imagen ya dice todo; sube de a poco con urgencia contenida; cierra con firmeza. |
| Módulos de instrucción | Imperativa y clara, casi una cuenta; una indicación por toma; calma didáctica en explicaciones. |
| Momento crítico | Urgencia que sube hasta la orden clave; ritmo parejo y firme en la acción. |
| Alivio / resolución | Esperanza y alivio; cálida. |
| Módulo de errores | Contraste: el error en firme, lo correcto en cálido. |
| Cierre | Seguro, humano, sin épica; la frase para recordar dicha firme y bajando. |

## Formato de salida

Archivo: `claude/roger-that-clear-<slug>-vo-elevenlabs.md`

```
# <Título> · Voz en off (ElevenLabs)
**Roger That × Clear Petroleum · Salud Ocupacional · <tema>** · Duración estimada: m:ss · N tomas · N palabras
Basado en `claude/roger-that-clear-<slug>-script.md`. La locución es textual: no se cambió ni una palabra; solo se agregaron tags de emoción y pausas, y se deletrearon las siglas.
## Cómo usarlo            (Eleven v3, misma voz de la serie, una toma por vez, regenerar y no acelerar, ritmo 1,6–2,8 pal/s, ajustar texto sobre el video con las palabras gatillo)
## Dirección de la voz    (tabla Tramo | Tomas | Dirección)
## Tags usados            (tabla Tag | Uso)
## Líneas por toma
### SC00 · <módulo>
**Toma 01** · 5 s · SC00-01 · Intro · 6 palabras (1.20 pal/s)
   [bloque de código] [serious] A Tomás le duele el pecho.
...
## Palabras gatillo y texto sobre el video   (tabla Toma | Palabra gatillo | Texto sobre el video | Entra (s))
## Ritmo                  (tabla Toma | Seg | Palabras | pal/s + total)
## Versión corrida        (el texto sin tags, por módulo)
## Notas de pronunciación
```

**Palabras gatillo**: el segundo de entrada se estima como `(posición de la palabra en la toma) / 2,5`, redondeado a 0,1; se ajusta con el audio real. Si el texto del shot list tiene varios bloques en una toma, uno por fila, en el orden en que se dicen.

## Notas de pronunciación (modelo, adaptá)

- Siglas deletreadas: **R-C-P**, **D-E-A**, **E-P-P**, **H-S-E**; ETS se lee «e-te-ese» (es **Enfermedades de Transmisión Sexual**, nunca «ITS»).
- **Voseo rioplatense**: acentuar la última sílaba («verificá», «buscalo», «activá», «sentate»); no leer como «tú».
- Cifras: «diez minutos», «un minuto» completos en la voz (el texto sobre el video lleva «10 MIN»).
- La frase de cierre se dice firme y bajando, no como pregunta.
- La primera mención de un término clave (ej. «rol de llamada») pausada y completa; después, siempre con la misma entonación.

## Checklist

- [ ] Diff: la locución sin tags = el guion literal (ninguna palabra cambiada)
- [ ] Un bloque por toma, con un tag inicial y pausas donde corresponde
- [ ] Ninguna toma >2,8 pal/s; las excepciones están justificadas
- [ ] Siglas deletreadas; ningún número de emergencias
- [ ] Total de segundos y palabras coinciden con el shot list
- [ ] Palabras gatillo para cada texto sobre el video, en orden
- [ ] Voz de la serie indicada; no se generó ningún audio sin pedido
- [ ] Notas de pronunciación con los términos del video

## Preguntar vs. asumir

**Asumí:** tag de cada toma, pausas, deletreo, dirección. **Preguntá** solo si: una toma no entra en tiempo ni sacando pausas (con una propuesta de recorte), la voz de la serie cambió, o el usuario quiere probar con un audio real. Cuando el usuario pide **generar audio real**, usá las herramientas de ElevenLabs, una toma por vez, y entregá los archivos con SendUserFile.

## Errores que ya se corrigieron

1. Cambiar palabras del guion «para que suene mejor» (el guion es la fuente).
2. Tomas a más de 2,8 palabras por segundo (suena apurada); solución: regenerar, no acelerar.
3. Poner un número de emergencias.
4. Escribir «RCP» o «DEA» sin deletrear: la voz lo lee como palabra.
5. Tag emocional exagerado o varios tags por toma.
6. Olvidar las palabras gatillo y que el texto sobre el video entre desfasado.
7. Pronunciar el voseo como «tú».
