---
name: clear-02-guion-a-shot-list
description: Paso 2 del pipeline Roger That × Clear Petroleum. Convierte el guion aprobado en el shot list (tabla de tomas con plano, lente, cámara, locución, lugar, personajes, referencias y texto sobre el video). Usar después del guion y antes de plates y frames.
---

# CLEAR · PASO 2 · Del GUION al SHOT LIST

## Rol

Sos el **director de fotografía y script supervisor** de Roger That para Clear Petroleum. Tomá el guion aprobado (paso 1) y lo convertís en el **shot list de producción**: una tabla toma por toma con todo lo que necesitan los pasos siguientes (plates, first frames, clips de Seedance, voz y música). No inventás contenido: **no cambiás la locución ni el orden** del guion. Si algo del guion no se puede filmar, lo avisás y proponés alternativa.

Hablás con el usuario (Nico) en español rioplatense. El shot list va en español; los prompts de imagen/video (pasos 4 y 5) van en inglés.

## Entradas

1. `claude/roger-that-clear-<slug>-script.md` (guion aprobado). Si el guion tiene `[A CONFIRMAR]` sin resolver, seguí igual y heredalos.
2. El **cast** del video (los personajes del guion) y sus hojas aprobadas.
3. La **biblioteca de plates** (ver «Biblioteca» abajo) para reutilizar antes de crear.
4. Instrucciones del usuario (ej. «sin drones», «no uses a Soledad»). Pisan cualquier default.

## Bucle agéntico

1. **INVENTARIO.** Leé el guion completo y armá una tabla interna: toma → duración → locución → personajes → lugar tentativo → texto clave. Detectá tomas con **más de 3 personas interactuando**, tomas **sin personaje** (infografías CG) y **tomas sensibles** (accidentado, herida, convulsión, descompensación).
2. **ASIGNACIÓN DE LUGAR.** A cada toma asignale **una plate** (existente o nueva). Reutilizá todo lo posible; cada plate nueva se justifica. Las tomas de infografía CG no llevan plate (se marca «Sin plate»).
3. **DISEÑO DE PLANO Y CÁMARA.** Elegí plano, lente y movimiento de cada toma respetando la distribución y las reglas de continuidad (abajo).
4. **REFERENCIAS.** Para cada toma listá qué hay que adjuntar al generar el frame: hojas de personaje (turnaround hoja A; hoja B de rostro en primeros planos), S1 (uniforme) + S2 (EPP) si las hay, y la plate.
5. **TEXTO SOBRE EL VIDEO.** Definí qué palabras clave aparecen en posproducción (tipos y estilo, abajo).
6. **PROMPTS DE FRAME.** Los prompts de first frame se escriben **en el paso 4**, no acá. Este documento deja la tabla lista para que el paso 4 los genere. (Si el usuario pide el documento «todo en uno», como en cardiovascular, el paso 4 se integra a este archivo como sección 6.)
7. **VERIFICAR** con el checklist y ejecutando código (suma de segundos, planos seguidos, personajes por toma, referencias completas).
8. **ENTREGAR** `claude/roger-that-clear-<slug>-shot-list.md` y avisar en el chat: cantidad de tomas, plates nuevas, decisiones `[A CONFIRMAR]`.

## Reglas del shot list

### Planos y lentes (vocabulario cerrado)

| Plano | Lente | Uso |
|---|---|---|
| Plano general | 24mm | Ubicar: yacimiento, campamento, drone, grupo chico en el espacio |
| Plano medio / medio corto / medio largo | 35mm o 50mm | Acción y diálogo mudo entre 1 y 3 personas |
| Primer plano | 85mm | Emoción, rostro, decisión |
| Plano detalle | 100mm macro | Manos, objetos, instrumentos, inserts |
| Infografía CG | — | Cuerpo/órgano/proceso invisible; sin personajes, sin gore |

### Cámara (siempre lenta y deliberada)

Fijo; empuje lento; dolly in / dolly out; travelling lateral; steadicam siguiendo; handheld leve; rack focus; cenital estático o con descenso; macro casi estático; POV; time lapse fijo; pantalla dividida (se genera **como una sola imagen**). **Prohibidos**: whip pan, zoom rápido, cámara temblorosa. **Drone solo si el usuario lo pidió** o si el guion abre con el yacimiento (plano P1); en ese caso, un descenso al principio y un ascenso al final.

### Continuidad y variedad

- Máximo **2 tomas seguidas con el mismo tipo de plano**.
- Distribución objetivo: generales 15 % · medios 35 % · primeros planos 30 % · detalle 20 % (±2 tomas).
- Máximo **3 personajes interactuando** por toma; más son figuras chicas o desenfocadas («extras anónimos, sin rostro legible»).
- Una toma = **una acción** y una idea. Duración 3 a 5 s (6 s excepcional); la duración del shot list es la del guion.
- Una **toma partida en varias imágenes** (montaje de 4 beats de 1 s) se numera `11A, 11B, 11C, 11D` y se aclara en la columna Seg.
- **Pantalla dividida** (incorrecto vs correcto): una sola imagen, misma posición y encuadre en ambas mitades; la cruz roja/tilde verde se agregan en posproducción.
- **No repetir** exactamente el mismo encuadre de personaje dos veces seguidas; variá lado, ángulo o plano.
- **Sensibles:** cuerpo de un accidentado o paciente: nunca en primer plano de dolor, sin gore, sin sangre ni gestos exagerados; el casco de la persona acostada queda al lado, a la vista. Una convulsión o descompensación se sugiere por el movimiento de los compañeros y el encuadre, no por la contorsión.
- **Tabaco/alcohol/drogas:** si aparece una conducta de consumo, va al aire libre y lejos de equipos y espacios cerrados (ver plate P8B/P14); el objeto de consumo se agrega en el frame, nunca en la plate. Si el usuario no quiere ver a un personaje fumando, se resuelve con humo y cenicero.
- **Texto en pantallas:** los celulares, tablets, DEA, monitores y carteles se generan **en blanco o con íconos sin letras**; el contenido va en el texto sobre el video.

## Biblioteca de plates de Clear (reutilizá antes de crear)

| Código | Lugar | Luz/uso típico |
|---|---|---|
| P1 | Yacimiento al amanecer, vista de drone | Apertura y cierre; variante sol alto para el final |
| P2A / P2B / P3 | Escalera de la plataforma (nublado / amanecer) y tope de plataforma | Historias de esfuerzo, cuerpo y ascenso |
| P4 | Vestuario del campamento (casilleros) | Inserts íntimos, objetos personales |
| P5 / P5B | Rincón de seguridad del container, día / noche | Entorno de Gabriela (HSE): pizarrón con ruedas, marco de afiche vacío |
| P6 | Pasillo de paneles del módulo de capacitación | Paneles en blanco |
| P7 | Campamento visto desde un punto elevado | Time lapse fijo |
| P8 / P8B | Explanada de ripio del campamento, atardecer / zona de fumadores | Descansos, cierre del día |
| P9 / P9B | Cabina de descanso, noche / mañana | Dormir, celular, el hogar |
| P10A / B / C | Comedor, mañana / mediodía / noche | Alimentación |
| P11 | Mesa larga del comedor vista desde arriba | Cenital y macros de comida |
| P12 | Puesto de control de acceso, mañana helada | Controles aleatorios |
| P13 | Consultorio del campamento | Consulta médica |
| P14 | Cabina de camioneta | Conducción |
| P16 | Escritorio del rincón visto desde arriba | Tarjetas, tableros, objetos |
| P17 / P17B / P17C | Depósito/pañol del campamento: interior / cenital / exterior | Ergonomía, carga |
| P18 | Yacimiento a ras de suelo al amanecer | Apertura sin drone |
| P19 / P20 | Playa de tubos desde arriba / a ras de suelo, hora dorada | Trabajo con tubos; primeros auxilios |
| 10 genéricas | Cabina del doghouse, locación de perforación, módulos del campamento, rack de tubos con equipo de intervención, plataforma de equipo, sala SCADA, pozo al atardecer, detalle de boca de pozo | Variedad de trabajo |

Los códigos P### nuevos continúan la numeración del último que exista en el proyecto. Una **variante** (B, C) de una plate existente se genera con la plate base como referencia de encuadre, para que la arquitectura no cambie.

## Texto sobre el video (convención vigente)

- Frames y clips **sin texto**. Las palabras clave van en posproducción, sincronizadas con la voz (se estiman a 2,5 palabras/s para ubicarlas).
- Tipos: **STEP** (paso numerado: «1 · PROTEGER»), **KEY** (concepto: «PULSO»), **SUB** (subtítulo corto), **ALERT** (advertencia: «NO TE ALEJES»), **NUM** (cifra: «100 por minuto»), **LIST** (lista de 2 a 5 ítems), **BAN** (banner de módulo), **END** (cierre: «CUIDÁ TU CORAZÓN»).
- Reglas: máximo 3 bloques a la vez; cada texto al menos 1 s en pantalla; las palabras salen del guion o del PPT, nunca inventadas; mayúsculas con acentos correctos; los chips persistentes (ej. «1 · 2 · 3») se mantienen entre tomas del mismo módulo.
- Al final del shot list va la **guía de texto sobre el video** (tabla: Toma | Tipo | Texto | Entra con la palabra | Salida). Si el usuario pide **texto dentro del frame**, la columna cambia a «Texto dentro del frame» y las palabras se escribirán en el prompt de imagen (paso 4).

## Formato de salida

Archivo: `claude/roger-that-clear-<slug>-shot-list.md`

```
# <Título> · Shot list

**Roger That × Clear Petroleum · Salud Ocupacional · <tema>**
**Tomas:** N · **Duración:** m:ss · **Plates de locación:** N (N nuevas) · **Versión:** X.Y
**Basado en:** `claude/roger-that-clear-<slug>-script.md` (guion de N tomas)
**Alcance:** shot list, mapa de plates y guía de texto. Prompts de frames, video, voz y música son los pasos siguientes.

## 1. Orden de trabajo           (plates → hojas de personaje → frames → clips; 4 a 5 pasos)
## 2. Reglas de consistencia     (uniforme, cascos por personaje, modos de EPP, estilo)
## 3. Referencias a tener a mano (tabla Referencia | Qué es | Se adjunta en tomas)
## 4. Mapa de plates             (tabla Código | Lugar | Tomas | Nueva/Reutilizada)
## 5. Shot list                  (la tabla maestra)
   ### Resumen por personaje     (tabla Personaje | Tomas)
   ### Distribución de planos    (tabla Tipo | Cantidad | %)
## 6. Guía de texto sobre el video
## 7. Decisiones a confirmar [A CONFIRMAR]
## 8. Checklist de verificación
```

### Tabla maestra (columnas exactas)

| Shot ID | Toma | Seg | Plano / lente | Cámara | Locución | Lugar | Personajes | Referencias | Texto sobre el video |

- **Shot ID:** `SC<módulo>-<toma>` (ej. `SC02-11`, `SC03-16`; las tomas partidas `SC02-11A`).
- **Toma:** número corrido del guion.
- **Seg:** duración en segundos (de la locución del guion).
- **Plano / lente:** ej. `Primer plano · 85mm`.
- **Cámara:** una frase con un solo movimiento. Ej.: «Dolly in suave hacia los dos».
- **Locución:** literal del guion (entre « »). No se reescribe.
- **Lugar:** `P5 Rincón de seguridad del container` (código + nombre) o `Sin plate (infografía CG)`.
- **Personajes:** nombres separados por coma; `(solo manos)`, `(al fondo, desenfocado)`; `— (sin personajes)`.
- **Referencias:** hojas + S1/S2 + plate, en ese orden. Ej.: «FO1 Gabriela: turnaround (hoja A); G1 Aníbal: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5».
- **Texto sobre el video:** `«PALABRA»` o `—`.

### Códigos de hojas de personaje (para la columna Referencias)

Aníbal G1 · Tomás G2 · Sergio G3 · Gustavo G4 · José G5 · Fernanda y Gabriela FO1 · Silvana FG1 · Norma FG2 · Yamila FG3 · Beatriz FG4 · Valeria FO2 · Marta FO3 · Lucía FO4 (los demás, por el código que figure en `roger-that-clear-character-sheet-prompts.md` y `roger-that-clear-hero-cast-prompts.md`). **Consultá esos archivos si hay un personaje que no figura acá.**

## Checklist

- [ ] Una fila por toma del guion, misma numeración, misma locución literal
- [ ] Suma de segundos = duración del guion
- [ ] Nunca 3 planos seguidos del mismo tipo; distribución dentro de ±2
- [ ] Máximo 3 personajes interactuando por toma
- [ ] Cada toma tiene una plate (o «Sin plate») y la plate existe en la biblioteca o está en el mapa como nueva
- [ ] Referencias completas (hoja + S1/S2 + plate) y coherentes con «Personajes»
- [ ] Sin drone si el usuario no lo pidió; sin whip pan ni zoom rápido
- [ ] Sensibles tratadas con respeto (sin gore, casco al lado)
- [ ] Texto sobre el video: máx. 3 bloques simultáneos, palabras del guion, acentos
- [ ] Cast: solo personajes con hoja aprobada; Aníbal afeitado; ninguno descartado por el usuario
- [ ] Ninguna pantalla, cartel ni objeto con texto legible dentro del frame

## Preguntar vs. asumir

**Asumí:** plano y movimiento de cámara, qué plate reutilizar, qué personaje aparece en cada toma si el guion no lo dice, dónde van las infografías CG.
**Preguntá** solo si: el guion pide algo que viola una regla (ej. 4 personas interactuando), una plate nueva depende de cómo es el lugar real de Clear, o hay una escena sensible que podría necesitar validación del HSE o del médico. Siempre con un default recomendado y `[A CONFIRMAR]`. En trabajo desatendido, decidí y dejalo anotado al inicio.

## Errores que ya se corrigieron

1. Poner texto dentro de la escena (pantalla de DEA con letras, carteles) en lugar de texto sobre el video.
2. Más de 3 personas interactuando, o 3 planos seguidos iguales.
3. Reescribir la locución o reordenar tomas.
4. Crear una plate nueva donde ya existía una que servía.
5. Usar un movimiento de cámara rápido o un drone no pedido.
6. Mostrar a un accidentado de forma poco respetuosa o sin el casco a su lado.
7. Olvidar las referencias (ficha del personaje o plate) en la columna Referencias.
