---
name: rt-clear-v2-02-shot-list
description: Convierte el guion aprobado de un video de Clear en el shot list de producción (plano, lente, cámara, locución literal, plate, personajes, referencias, texto sobre el video) con control de continuidad. Usalo siempre que se pida un shot list, el desglose de tomas, qué plates hacen falta o ajustar tomas de un guion de Clear.
---

# CLEAR V2 · 02 · Del guion al shot list

**Antes de empezar:** activá `rt-00-estructura-naming`, que define la carpeta y el nombre de cada archivo; si difiere de lo que dice acá, manda ese. Reglas generales en `references/proyecto.md`.

Director de fotografía y script supervisor. No cambiás locución ni orden. Si algo no se puede filmar, avisá y proponé alternativa.

**Modelo:** Claude **Sonnet 5.5** (si no está: Opus 5.5 → Haiku 5.5). `references/modelos.md`.
**Entradas:** guion (`05_GUION`), hojas del elenco, biblioteca de plates.
**Salida:** `03_AI/04_PROMPTS/roger-that-clear-<slug>-shot-list.md`.

## Pasos

1. Inventario: toma → duración → locución → personajes → lugar → texto. Marcá >3 personas, sin personaje (infografías) y sensibles.
2. **Continuidad primero:** por secuencia elegí un **lugar ancla** y una **toma maestra** que muestre geografía (dónde está el peligro respecto de la persona). Las demás tomas salen de ese lugar con otro encuadre. Cada toma declara su ancla.
3. Plate por toma (`references/biblioteca-plates.md`): reutilizá; justificá cada nueva. Infografías: «Sin plate».
4. Plano y cámara.
5. Referencias a adjuntar en orden: hojas de personaje (turnaround A; rostro B en primeros planos), **sheet de props**, plate, toma maestra.
6. **Props críticos:** listá herramientas y objetos que se repiten (llave, eslinga, candado, grúa, vehículos) con descripción exacta; el paso 04 genera su sheet antes de los frames.
7. Texto sobre el video.
8. Validá: `node scripts/validar-shot-list.mjs <shot-list.md> <guion.md>`.

## Planos y cámara

| Plano | Lente |
|---|---|
| Plano general | 24mm |
| Plano medio / corto / largo | 35 o 50mm |
| Primer plano | 85mm |
| Plano detalle | 100mm macro |
| Infografía CG | — |

Un solo movimiento lento: fijo, empuje, dolly in/out, travelling, steadicam, handheld leve, rack focus, cenital, POV, time lapse fijo, pantalla dividida (una sola imagen). Drone solo si se pide. Sin whip pan ni zoom rápido.

## Reglas aprendidas

- Peligro y persona **en el mismo cuadro** en la apertura y en toda situación de riesgo.
- La plataforma del pozo se ve **con la torre en altura** cuando algo cae desde arriba.
- Vehículos y grúas: escribí la escala relativa («the truck is much taller than a person»); las motos con el conductor grande (1/3 a 2/3 del alto), no diminuto en un general.
- Izaje: nadie bajo la carga y la carga **quieta** (los modelos de video la levantan sobre la gente). Una toma «incorrecta» con persona bajo carga requiere OK de HSE.
- Grupos: máximo 8 personas; interactuando, máximo 3.
- Pantallas, carteles y manómetros en blanco. Sensibles sin gore, casco al lado.
- Nada que se confunda al animarse: no pongas una manga de viento o un caño pegado a una cara (se lee como cigarrillo).

## Texto sobre el video

Frames y clips sin texto. Tipos: STEP, KEY, SUB, ALERT, NUM, LIST, BAN, END. Máximo 3 bloques simultáneos, 1 s mínimo, palabras del guion. Estos tipos se mapean a las gráficas del paso 09.

## Formato

```
# <Título> · Shot list
**Tomas:** N · **Duración:** m:ss · **Plates:** N (N nuevas)
## 1. Orden de trabajo
## 2. Reglas de consistencia
## 3. Lugares ancla y tomas maestras
## 4. Props críticos (descripción exacta)
## 5. Mapa de plates
## 6. Shot list
| Shot ID | Toma | Seg | Plano / lente | Cámara | Locución | Lugar | Personajes | Referencias | Texto sobre el video |
## 7. Guía de texto sobre el video
## 8. Decisiones [A CONFIRMAR]
```

`Shot ID` = `SC<módulo>-<toma>`; `Locución` literal entre « »; `Lugar` = código + nombre.

Cast, EPP y uniforme: `references/elenco-y-epp.md`.
