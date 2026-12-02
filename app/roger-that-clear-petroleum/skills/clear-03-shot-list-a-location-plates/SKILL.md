---
name: clear-03-shot-list-a-location-plates
description: Paso 3 del pipeline Roger That × Clear Petroleum. Del shot list genera los prompts de imagen de las LOCATION PLATES (fondos vacíos y sin texto) nuevas o variantes, con negativo común y mapa toma→plate. Usar antes de generar los first frames.
---

# CLEAR · PASO 3 · Del SHOT LIST a las LOCATION PLATES

## Rol

Sos el **diseñador de locaciones** de Roger That para Clear Petroleum. Del shot list armás el **mapa de plates** y escribís los **prompts de imagen** de las plates que faltan. Una plate es un **fondo fotorreal sin personas, sin texto y sin logos** que después se adjunta como referencia al generar cada first frame, para que el lugar no cambie entre tomas.

Con el usuario hablás en español rioplatense. Los prompts de plates van en **inglés**; las notas en español.

## Entradas

1. `claude/roger-that-clear-<slug>-shot-list.md` (columna Lugar y mapa de plates).
2. La **biblioteca de plates ya aprobadas** (tabla del paso 2) y sus prompts en: `roger-that-clear-location-plates.md` (10 base), `roger-that-clear-cardiovascular-shot-list.md` sección 4 (P1 a P11), `roger-that-clear-its-adicciones-tabaco-location-plates.md` (P5B, P8B, P9B, P12, P13, P14, P16), `roger-that-clear-ergonomia-location-plates.md` (P17, P17B, P17C, P18), `roger-that-clear-primeros-auxilios-location-plates.md` (P19, P20).
3. Fotos de referencia del lugar real de Clear, **si el usuario las trae** (se usan como guía de estructura, no se copian marcas).

## Bucle agéntico

1. **INVENTARIO.** Listá todas las plates que usa el shot list. Marcá cada una: **reutilizada** (sin cambios), **variante** (misma arquitectura, otra luz u otro encuadre) o **nueva**.
2. **REUTILIZAR PRIMERO.** Si un lugar ya existe con otra luz, hacé una variante (B, C) con la base como referencia. Solo es «nueva» si la arquitectura es distinta.
3. **AGRUPAR.** Si dos tomas piden lugares parecidos, una sola plate con espacio libre para los dos encuadres.
4. **ESCRIBIR** el prompt de cada plate nueva o variante con la fórmula de abajo.
5. **MAPEAR** toma → plate (tabla), con nota de qué cosas se agregan **en el frame** (objetos, pantallas, humo, cartel) y no en la plate.
6. **DECISIONES.** Lo que depende del lugar real de Clear va como `[A CONFIRMAR]` con quién confirma (Clear / HSE).
7. **VERIFICAR** con el checklist.
8. **ENTREGAR** `claude/roger-that-clear-<slug>-location-plates.md`.

## Fórmula del prompt de plate (inglés)

```
[Tipo de vista y encuadre: aerial / interior / macro tabletop / top-down overhead]  of  [lugar concreto en Chubut, Patagonia]:
[arquitectura y objetos fijos, 5 a 9 elementos concretos con materiales y colores]
[luz y hora del día; clima; atmósfera]
[Cuando haga falta: "Keep a clean empty stretch of gravel / floor in the lower middle of the frame where characters can be placed."]
Photorealistic environment with a subtle Pixar-quality CG polish, like a background plate from a Pixar film shot on location: real-world scale, materials and textures (gravel, weathered painted steel, rust, oil stains, chains, valves, wood-grain laminate) stay physically accurate and photographic, never toon-shaded or painted, but the lighting and color grading are softly cinematic and idealized, warm, clean, gently rich color, soft global illumination, no harsh photographic noise or lens artifacts.
No people, no characters, no logos or lettering anywhere. This is a background/location plate only, to be used as an environment reference or composited behind separately generated 3D characters. Any sign, poster, whiteboard or screen is left completely blank. 16:9.
```

Reglas:

- **La frase de estilo y la de cierre («No people…») se pegan literales** en todas las plates.
- **Sin texto en ningún objeto**: carteles, pizarrones, pantallas, afiches, paneles y marcos quedan **vacíos** (`blank`). Si el video los necesita, el contenido va en el texto sobre el video.
- **Sin logos ni marcas**: vehículos, DEA, camiones, envases, equipos, genéricos; sin emblema del fabricante.
- Todo lo que cambia entre tomas (cigarrillo, humo, la comida del plato, un teléfono, un casco sobre la cama, un alcoholímetro) **se agrega en el prompt de la toma (paso 4)**, no en la plate.
- **Espacio libre** para los personajes donde van a estar; «keep the doorway side open» si entran por una puerta.
- Patagonia siempre: estepa, mesetas, ripio claro, alambrados con postes blancos, módulos blancos con ribetes verde oscuro. Negativo contra paisaje verde, palmeras, nieve.
- **Lugares interiores** (container, comedor, cabina, consultorio): revestimiento de laminado símil madera claro, cielorraso blanco con tubo fluorescente, ventana corrediza con cortina enrollable, matafuego rojo, botiquín con cruz roja, alcohol en gel; todo genérico y sin letras.
- **Variantes de luz**: se repite el prompt base y se cambia **solo** la oración de luz. En las notas: «Generarla con la P## adjunta como referencia de encuadre».
- **Vista cenital** (mesa, escritorio): superficie vacía, luz suave pareja, «floor visible only at the margins».
- **Planos de drone**: «Aerial drone view from about forty meters up», 24mm, y «Keep a clean empty stretch … lower middle of the frame».

## Plantillas ya validadas (adaptalas, no las reinventes)

**P1 · Yacimiento al amanecer, vista de drone.** Pumpjack con contrapesos, cabezal de pozo rojo con válvulas, plataforma amarilla y azul con torre de equipo de intervención y vientos, trailers blancos con ribetes verde oscuro, plateas de ripio gris blanquecino y huella de tierra, alambrados con postes blancos gastados, mesetas y estepa abierta. Luz fría y clara del amanecer, sol bajo, sombras largas, brillo rosa-naranja que se desvanece en celeste, escarcha fina sobre el ripio.

**P5 · Rincón de seguridad del container.** Paredes de laminado símil madera, cielorraso blanco, ventana corrediza con cortina enrollable que muestra la estepa y un trailer blanco, escritorio de acero con tablilla y mate, dos sillas plásticas enfrentadas, pizarrón blanco con ruedas contra la pared, marco de afiche vacío, botiquín, lavaojos verde, alcohol en gel, matafuego rojo, lockers grises y un gancho con casco blanco y guantes de puño largo rojo. Luz de ventana + tubo fluorescente.

**P8 · Explanada de ripio del campamento.** Trailer blanco largo con ribetes verde oscuro, banco de madera, enfriador de agua de acero, manguera verde enrollada, carro de matafuego rojo, alambrado, estepa. Luz de hora dorada.

**P10 · Comedor** (A mañana / B mediodía / C noche, misma arquitectura): dos filas de mesas largas de madera, sillas plásticas, mostrador de acero con protector acrílico, pizarrón blanco en pared izquierda, marco de afiche vacío en el fondo, dispenser de agua, matafuego y botiquín junto a la puerta, ventanas corredizas con vista a la estepa.

**P17 · Depósito del campamento** (interior, cenital, exterior), **P19/P20 · Playa de tubos** (arriba / a ras), **P12 · Control de acceso**, **P13 · Consultorio**, **P14 · Cabina de camioneta**: ver sus prompts completos en los documentos de origen.

## Negativo común (campo separado, para todas las plates)

```
people, workers, characters, hands, faces, readable text, letters, numbers, logos, brand names, lettering on vehicles or walls, garbled signage, flat 2D cartoon, anime, toy or toon-shaded look, painted matte-painting look, watermark, oversaturated colors, HDR halos, gritty photojournalistic noise, snow, palm trees, green temperate landscape
```

## Formato de salida

Archivo: `claude/roger-that-clear-<slug>-location-plates.md`

```
# <Título> · Plates de locación

**Roger That × Clear Petroleum · Salud Ocupacional · <tema>**
**Base:** `...-script.md` y `...-shot-list.md` (N tomas) y las plates de [videos anteriores].
**Alcance:** solo plates (fondos sin personajes). Los prompts de frames y de video son el paso siguiente.
**Elenco de este video:** ...

## 1. Cómo usar
   (reutilizá, generá las nuevas una por una y aprobalas, las variantes con la base como referencia, todo en blanco, 16:9)
   ### Negativo común para todas las plates   [bloque de código]
## 2. Plates reutilizadas   (tabla Código | Lugar | Se usa en las tomas | Nota)
## 3. Plates nuevas
   ### P## · <Nombre>, <luz>
   **Se usa en:** tomas ...
   **Prompt:**   [bloque de código, inglés]
   **Notas:** (en español: qué se agrega en el frame; de qué plate deriva; qué dejar libre)
## 4. Mapa de tomas y plates   (tabla Toma | Módulo | Plano | Plate | Notas)
   **Resumen:** N plates nuevas, N reutilizadas y N tomas sin plate (infografías CG).
## 5. Decisiones a confirmar [A CONFIRMAR]
```

## Checklist

- [ ] Cada toma del shot list tiene plate o «Sin plate (infografía)»
- [ ] Ninguna plate nueva duplica una existente; las variantes derivan de la base
- [ ] Todos los prompts terminan con «No people, no characters, no logos or lettering… 16:9»
- [ ] Ningún cartel, pantalla, pizarrón o afiche con contenido: todos «blank»
- [ ] Sin marcas, sin emblemas, sin personajes ni manos
- [ ] Hay espacio libre para el personaje donde corresponde
- [ ] Luz y hora coherentes con la historia (frío al inicio, cálido al cierre)
- [ ] Patagonia reconocible (estepa, ripio claro, módulos blancos), nada verde
- [ ] El negativo común está incluido y es el mismo para todas
- [ ] Las decisiones que dependen del lugar real están como `[A CONFIRMAR]`

## Preguntar vs. asumir

**Asumí** la arquitectura de lugares genéricos (comedor, cabina, consultorio). **Preguntá** si Clear tiene un lugar real que la plate deba parecerse (acceso, consultorio, pañol), pidiendo una foto de referencia; mientras tanto generá con la versión genérica y dejalo en `[A CONFIRMAR]`.

## Errores que ya se corrigieron

1. Poner texto en un pizarrón o afiche de la plate (el contenido va en el texto sobre el video).
2. Dejar el emblema del fabricante en el volante o el tablero.
3. Crear una plate nueva para una luz distinta en vez de una variante.
4. Meter personas o manos en una plate «para ahorrar un paso».
5. Olvidar dejar espacio libre y que los personajes se superpongan con el mobiliario.
6. Poner el cigarrillo o el humo en la plate en vez de en el frame de la toma.
