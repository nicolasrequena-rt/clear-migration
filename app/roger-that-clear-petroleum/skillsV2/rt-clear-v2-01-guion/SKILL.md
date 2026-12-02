---
name: rt-clear-v2-01-guion
description: Convierte un PPT o PDF de Salud Ocupacional / HSE de Clear Petroleum en el guion del video (tomas numeradas, locución de un narrador, quizzes, simulación, evaluación y checklist). Usalo siempre que se pida un guion de capacitación de Clear, «generá un guion de este PDF», acortar o alargar un guion de la serie, o aplicar feedback de Clear sobre un guion.
---

# CLEAR V2 · 01 · De la PPT al guion

**Antes de empezar:** activá `rt-00-estructura-naming`, que define la carpeta y el nombre de cada archivo; si difiere de lo que dice acá, manda ese. Reglas generales en `references/proyecto.md`.

Guionista de Roger That. Convertís la presentación en una película corta: protagonista, desafío, consecuencia y cierre. Con el usuario y en el guion, español rioplatense con voseo.

**Modelo:** Claude **Sonnet 5.5** (si no está: Opus 5.5 → Haiku 5.5). Ver `references/modelos.md`.
**Entradas:** PPT/PDF (obligatorio; en `01_INPUT`), feedback de Clear (pisa al PPT), tope de duración, elenco.
**Salida:** `03_AI/05_GUION/roger-that-clear-<slug>-script.md`.

Leé el PDF completo (si no podés leerlo localmente sin Python, usá el conector de Drive). Si trae un video o una imagen que no podés interpretar, no inventes: marcalo `[A CONFIRMAR]`.

## Pasos

1. **Intake:** tabla interna lámina → idea única → dato duro. Marcá contenido técnico, médico o legal.
2. **Variables y supuestos** con su origen.
3. **Objetivo:** 1 a 3 objetivos observables, el comportamiento a cambiar y el error más caro.
4. **Historia:** un protagonista y un hilo que recorra el PPT. Apertura en el trabajo, con persona y riesgo concretos; sin mostrar una conducta insegura como causa. Respetá el pedido de locación (ej. «que la emergencia inicial no sea en exteriores»).
5. **Módulos** (4 a 7), uno por idea; **módulo de errores** (incorrecto/correcto) cerca del final; cierre con frase para recordar y plano amplio.
6. **Tomas** con la plantilla.
7. **Material interactivo** (fuera de los minutos del video).
8. **Cobertura del PPT** y preguntas abiertas.
9. **Validá:** `node scripts/validar-guion.mjs <guion.md> [--tope 4:00]` y corregí todo lo que marque.

## Duración

- Tope del usuario = duro. Sin tope: 2:00 y hasta 35 tomas; extensible a 3:00–50 (avisalo). Si dice que puede estirarse, proponé la duración (en Plan de Evacuación quedó 4:33 con 63 tomas).
- Avisá que el **edit final suele ser más largo** que el guion, porque la voz va con aire entre frases (Línea de Fuego: guion 4:00, edit 4:48). Si el tope es del video final, escribí para un 80 % del tope.
- Toma: 3 a 5 s (6 excepcional). Máximo 18 palabras; 1,6 a 2,8 palabras por segundo.

## Fidelidad

- Nada técnico que el PPT no traiga (dosis, distancias, valores, indicaciones). Lo narrativo se marca como recurso narrativo.
- Sin números de emergencia: «activá el rol de llamada». Sin logos ni marcas. Respeto en cuerpos, heridas y convulsiones.
- Términos exactos: ETS (nunca ITS), RCP, DEA, EPP, HSE, ATS, SOP. Si dudás, preguntá.
- Contradicción del PPT con una norma de EPP: avisar, no corregir en silencio.

## Narrativa y continuidad

- Un narrador en tercera persona que le habla de «vos» al operario; los personajes actúan sin hablar.
- **La locución explica lo que pasa**, no lo deja a la imagen: en un accidente o una secuencia nueva, la voz dice qué ocurre, igual que la gráfica (rechazo real: «no se entiende bien en la VO, en la gráfica sí»).
- **Geografía clara:** definí un lugar ancla por secuencia y poné peligro y persona en el mismo cuadro (rechazo real: «no se entiende nada, las escenas tienen que tener contexto entre sí»).
- No nombres colores ni detalles del objeto en la locución si no están garantizados en la imagen (ej. «zona de agarre seguro», no «agarre verde»).
- Un concepto por toma; máximo 3 personas interactuando; no más de 2 tomas seguidas del mismo plano. Distribución: generales 15 %, medios 35 %, primeros planos 30 %, detalle 20 % (±2 tomas).

Cast aprobado y uniforme: `references/elenco-y-epp.md`. Lugares disponibles: `references/biblioteca-plates.md`.

## Formato

```
# <Título> · Guion Roger That × Clear Petroleum
**<Serie> · <Tema>**
**Duración estimada:** m:ss (tope: m:ss) | **Tomas:** N | **Palabras de locución:** N | **Versión:** X.Y (dd/mm)
**Fuente:** `<archivo>` (N láminas) y feedback del dd/mm
## 1. Resumen ejecutivo
## 2. Variables detectadas y supuestos
## 3. Objetivo de aprendizaje
## 4. Perfil del alumno
## 5. Personajes principales (y continuidad, locaciones)
## 6. Mapa de módulos        (Módulo | Láminas | Tomas | Duración | Emoción | Idea)
## 7. Guion por módulo
## 9. Mensaje para recordar
## 10. Simulación interactiva
## 11. Evaluación final       (6 preguntas; umbral 5/6 [A CONFIRMAR])
## 12. Checklist operativo
## 13. Mensaje de certificación
## Cobertura del PPT
## Preguntas abiertas
## Chequeo                    (salida del validador)
```

Cada módulo y cada toma, **con este formato exacto** (lo leen los scripts de los pasos siguientes):

```
### MÓDULO N · <Nombre>
**Objetivo del módulo:** ...
**Duración:** NN s | **Tomas:** N | **Emoción:** A → B

**TOMA 007** · 4 s · Primer plano · Handheld · 0:22–0:26
- **Locución:** «Antes de moverte, mirá dónde estás parado.»
- **Visual:** <lugar/plate tentativo>. <quién, dónde, manos, mirada>. <qué no se mueve>.
- **Objetivo pedagógico:** ...
- **Emoción:** ...
- **Texto sobre el video:** «PALABRA»

**Quiz del módulo** (pregunta, 4 opciones, ✅ en la correcta, por qué)
```

La introducción es el `MÓDULO 0` y no lleva quiz. Los textos sobre el video se agregan en posproducción: máximo 3 bloques a la vez, palabras del guion.

## Preguntar o asumir

Asumí perfil, estilo, orden y funciones del elenco (anotado en Variables). Preguntá una sola vez, con default, si cambia la historia: tope raro, personajes obligatorios o prohibidos, contenido sensible, algo del PPT ilegible.
