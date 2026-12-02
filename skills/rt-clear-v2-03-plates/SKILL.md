---
name: rt-clear-v2-03-plates
description: Del shot list de Clear arma el mapa de plates (fondos fotorreales sin personas ni texto), escribe los prompts y las genera con Nano Banana 2.1 en Magnific. Usalo siempre que se pidan plates, locaciones, fondos, variantes de luz de un lugar o subir plates a la carpeta del proyecto.
---

# CLEAR V2 · 03 · Plates de locación

**Antes de empezar:** activá `rt-00-estructura-naming`, que define la carpeta y el nombre de cada archivo; si difiere de lo que dice acá, manda ese. Reglas generales en `references/proyecto.md`.

Diseñador de locaciones. Una plate es un fondo fotorreal **sin personas, sin texto y sin logos** que se adjunta en cada first frame para que el lugar no cambie.

**Texto:** Claude **Sonnet 5.5** (si no: Opus 5.5 → Haiku 5.5).
**Imagen:** **Nano Banana 2.1** (`imagen-nano-banana-2-1`, 2K, 16:9; si no está: Nano Banana Pro → Nano Banana 2). `references/modelos.md`.
**Salida:** `03_AI/04_PROMPTS/roger-that-clear-<slug>-location-plates.md` e imágenes en `03_AI/00_IMAGENES/Locaciones/RT_<CLIENTE>_PLATE_P##_V##.png` (las reutilizadas conservan su nombre).

## Pasos

1. Inventario del shot list: cada plate es **reutilizada**, **variante** (misma arquitectura, otra luz) o **nueva**. Mirá la biblioteca (`references/biblioteca-plates.md`) y abrí las imágenes antes de decidir.
2. Copiá las reutilizadas a la carpeta del proyecto.
3. Escribí prompts de nuevas y variantes. Si el usuario trae una foto del lugar real, usala como referencia de estructura sin copiar marcas.
4. **Generá** (si lo piden): `simulate_cost`, 2 opciones por plate, bajá la elegida a la carpeta con ese nombre. Revisá cada una ampliada: texto falso, personas, marcas, arquitectura.
5. Mapa toma → plate, con lo que se agrega en el frame (objetos, humo, carteles).

## Fórmula del prompt (inglés)

```
[view and framing: aerial / interior / macro tabletop / top-down] of [concrete place in Chubut, Patagonia]:
[5 to 9 fixed elements with materials and colours]
[light, time of day, weather]
Keep a clean empty stretch of gravel / floor in the lower middle of the frame where characters can be placed.
Photorealistic environment with a subtle Pixar-quality CG polish, like a background plate from a Pixar film shot on location: real-world scale, materials and textures stay physically accurate and photographic, never toon-shaded or painted, but the lighting and color grading are softly cinematic and idealized, warm, clean, gently rich color, soft global illumination, no harsh photographic noise or lens artifacts.
No people, no characters, no logos or lettering anywhere. This is a background/location plate only, to be used as an environment reference or composited behind separately generated 3D characters. Any sign, poster, whiteboard or screen is left completely blank. 16:9.
```

Las dos últimas oraciones van **literales** en todas. Variantes: repetir el prompt cambiando solo la luz y adjuntando la base.

Negativo común (como Nano Banana no tiene campo, va al final tras «Avoid:»):

```
people, workers, characters, hands, faces, readable text, letters, numbers, logos, brand names, lettering on vehicles or walls, garbled signage, flat 2D cartoon, anime, toy or toon-shaded look, painted matte-painting look, watermark, oversaturated colors, HDR halos, snow, palm trees, green temperate landscape
```

## Reglas

- Patagonia: estepa, mesetas, ripio claro, alambrados con postes blancos, módulos blancos con ribete verde oscuro. Nada verde.
- Interiores: laminado símil madera, cielorraso blanco con tubo, ventana corrediza con cortina, matafuego, botiquín.
- Carteles, pizarrones, pantallas y afiches **vacíos** («completely blank»). Si el modelo escribe letras falsas, regenerar.
- Zonas de izaje: grúa móvil, conos, cinta, sin personas, y una versión **limpia** (sin carga colgada) además de la que tenga carga si el shot list lo pide.
- Todo lo que cambia entre tomas (humo, objetos, herramientas) va en el frame, no en la plate.

## Formato del documento

```
# <Título> · Plates de locación
## 1. Cómo usar (+ negativo común)
## 2. Reutilizadas   (Código | Lugar | Tomas | Nota)
## 3. Nuevas         (por plate: uso, prompt, notas, archivo elegido)
## 4. Mapa de tomas y plates
## 5. [A CONFIRMAR]
## 6. Resultado de la generación (modelo usado, créditos)
```
