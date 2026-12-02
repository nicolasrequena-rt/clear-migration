# Seguridad en Izaje · Plates de locación

**Roger That × Clear Petroleum · Salud Ocupacional · Seguridad en Izaje**  
**Base:** `roger-that-clear-seguridad-en-izaje-script.md` y `roger-that-clear-seguridad-en-izaje-shot-list.md` (35 tomas); biblioteca `04_GENERAL_ASSETS/Locaciones`.  
**Alcance:** prompts de fondos sin personajes. Los prompts de first frame y video se escriben en pasos posteriores.  
**Elenco:** Beatriz, José, Silvana y Tomás.

## 1. Cómo usar

La biblioteca describe P24 como “Zona de izaje con grúa móvil, mañana · usar la versión limpia”, pero no encontramos su PNG en el inventario consultado de `04_GENERAL_ASSETS/Locaciones`. No contamos con una imagen para validar el encuadre. El prompt P24 propone reponer el asset con el mismo código de biblioteca; si producción encuentra el original, usalo como fuente y no generes un duplicado. Generá P24B a partir de P24 aprobada para conservar exactamente la arquitectura y cambiar solo la luz. Mantené todas las superficies, señales y pantallas vacías; agregá personajes, carga, datos y texto en los frames o en posproducción.

### Negativo común para todas las plates

```text
people, workers, characters, hands, faces, readable text, letters, numbers, logos, brand names, lettering on vehicles or walls, garbled signage, flat 2D cartoon, anime, toy or toon-shaded look, painted matte-painting look, watermark, oversaturated colors, HDR halos, gritty photojournalistic noise, snow, palm trees, green temperate landscape
```

## 2. Plates reutilizadas

| Código | Lugar | Se usa en | Nota |
|---|---|---|---|
| — | — | — | No se confirmó una imagen reutilizable de la zona de grúa en el inventario accesible. La biblioteca sí registra P24, pero su PNG no apareció. No se asigna otra locación por parecido sin revisar su imagen. |

## 3. Plates nuevas o por reponer

### P24 · Zona de izaje con grúa móvil, mañana

**Se usa en:** tomas 01–06, 09–14, 16–20, 22–34.  
**Estado:** código P24 ya descrito en la biblioteca; imagen no localizada. Prompt de reposición solo si producción confirma que no existe el original.

**Prompt:**

```text
Wide eye-level establishing view, 24mm, of a mobile-crane lifting zone at an oilfield in Chubut, Patagonia: one generic yellow mobile crane parked on a pale compacted gravel pad, raised boom with an empty hook, all stabilizers fully extended on broad support pads, low red-and-white temporary barriers and small cones marking one clear operating quadrant, a distant white site trailer with dark green trim, worn white fence posts, dry Patagonian steppe and low flat mesas on the horizon. Keep the entire crane, every stabilizer and support pad, and the marked quadrant visible; leave broad unoccupied ground inside and outside the boundary for separately composited characters. Keep sightlines open. No nearby electrical lines or cables crossing the lifting area. Cool clear morning light, crisp but soft shadows, dry still air, calm restrained colors.
Photorealistic environment with a subtle Pixar-quality CG polish, like a background plate from a Pixar film shot on location: real-world scale, materials and textures (gravel, weathered painted steel, rust, oil stains, chains, valves, wood-grain laminate) stay physically accurate and photographic, never toon-shaded or painted, but the lighting and color grading are softly cinematic and idealized, warm, clean, gently rich color, soft global illumination, no harsh photographic noise or lens artifacts.
No people, no characters, no logos or lettering anywhere. This is a background/location plate only, to be used as an environment reference or composited behind separately generated 3D characters. Any sign, poster, whiteboard or screen is left completely blank. 16:9.
```

**Negativo:** usar el negativo común de la sección 1.  
**Notas:** no incluir carga, eslingas en uso, instrumentos, cifras ni daños en el fondo. Agregarlos solo en el frame si la toma lo requiere. La grúa está inmóvil y sin marcas. Validar con HSE el terreno, las barreras y la representación de los estabilizadores antes de aprobar.

### P24B · Zona de izaje con grúa móvil, atardecer cálido

**Se usa en:** toma 35.  
**Deriva de:** P24. Generarla con P24 aprobada como referencia de encuadre; conservar arquitectura, grúa, demarcación, trailer y horizonte. Cambiar únicamente la oración de luz.

**Prompt:**

```text
Wide eye-level establishing view, 24mm, of a mobile-crane lifting zone at an oilfield in Chubut, Patagonia: one generic yellow mobile crane parked on a pale compacted gravel pad, raised boom with an empty hook, all stabilizers fully extended on broad support pads, low red-and-white temporary barriers and small cones marking one clear operating quadrant, a distant white site trailer with dark green trim, worn white fence posts, dry Patagonian steppe and low flat mesas on the horizon. Keep the entire crane, every stabilizer and support pad, and the marked quadrant visible; leave broad unoccupied ground inside and outside the boundary for separately composited characters. Keep sightlines open. No nearby electrical lines or cables crossing the lifting area. Warm late-afternoon light grazes the parked crane and gravel, with a softly glowing Patagonian horizon and long gentle shadows.
Photorealistic environment with a subtle Pixar-quality CG polish, like a background plate from a Pixar film shot on location: real-world scale, materials and textures (gravel, weathered painted steel, rust, oil stains, chains, valves, wood-grain laminate) stay physically accurate and photographic, never toon-shaded or painted, but the lighting and color grading are softly cinematic and idealized, warm, clean, gently rich color, soft global illumination, no harsh photographic noise or lens artifacts.
No people, no characters, no logos or lettering anywhere. This is a background/location plate only, to be used as an environment reference or composited behind separately generated 3D characters. Any sign, poster, whiteboard or screen is left completely blank. 16:9.
```

**Negativo:** usar exactamente el negativo común de la sección 1.  
**Notas:** generarla con P24 adjunta como referencia de encuadre. En el frame final, Beatriz, José y Silvana quedan en primer término fuera del cuadrante y Tomás aparece más atrás, también fuera. El equipo queda inmóvil.

## 4. Mapa de tomas y plates

| Toma | Módulo | Plano | Plate | Notas: elementos que se agregan en el frame |
|---:|---|---|---|---|
| 01 | Intro | General | P24 | Carga suspendida controlada dentro del área delimitada; cuadrilla fuera |
| 02 | Intro | Medio | P24 | José, Silvana y Tomás observan desde el lado seguro |
| 03 | Intro | Primer plano | P24 | Beatriz espera la señal, manos quietas en mandos |
| 04 | Intro | Detalle | P24 | Gancho quieto; hoja de plan en blanco |
| 05 | M1 | Medio | P24 | Hoja esquemática del plan sin letras legibles |
| 06 | M1 | Medio | P24 | José, Beatriz y Silvana en sus roles; Tomás al fondo |
| 07 | M1 | Primer plano | Sin plate (infografía CG) | Gráfico de capacidad bruta/neto tomado del PDF |
| 08 | M1 | Primer plano | Sin plate (infografía CG) | Indicador cruza umbral >80%; sin inventar capacidad o carga |
| 09 | M1 | General | P24 | Confirmación de roles por Beatriz, José y Silvana |
| 10 | M2 | Medio | P24 | Revisión genérica del equipo; papel en blanco, sin logos |
| 11 | M2 | Medio | P24 | Segunda inspección; herramienta/documentos solo si son genéricos |
| 12 | M2 | Detalle | P24 | Manos anónimas recorren eslinga e identificación |
| 13 | M2 | Medio | P24 | José coteja checklist en blanco |
| 14 | M2 | Primer plano | P24 | Acople y terminación de cable en foco |
| 15 | M2 | Detalle | Sin plate (infografía CG) | Tres ejemplos esquemáticos de defecto, no reparación |
| 16 | M3 | Primer plano | P24 | Eslinga, estrobo y cable fuera de uso sobre soporte neutro |
| 17 | M3 | Medio | P24 | Gancho alineado encima de carga apoyada |
| 18 | M3 | Detalle | P24 | Macro de grillete y cáncamo quietos |
| 19 | M3 | Primer plano | P24 | Tensor, guardacabo y grampa; sin texto integrado |
| 20 | M4 | General | P24 | José revisa documentos en blanco con Beatriz |
| 21 | M4 | Primer plano | Sin plate (infografía CG) | Anemómetro genérico y límite del PDF agregado en posproducción |
| 22 | M4 | Medio | P24 | Beatriz mira terreno; Silvana revisa accesorio; José ve checklist |
| 23 | M4 | Primer plano | P24 | Estabilizadores extendidos y placas de apoyo |
| 24 | M4 | Detalle | P24 | Centro de gravedad señalado únicamente en posproducción |
| 25 | M4 | General | P24 | Cuadrante vacío; esquema de entorno/líneas se agrega en posproducción |
| 26 | M4 | Medio | P24 | Beatriz y Silvana confirman comunicación e iluminación |
| 27 | M5 | Primer plano | P24 | Silvana guía desde fuera del recorrido con soga guía |
| 28 | M5 | Medio | P24 | Carga se eleva en vertical dentro del cuadrante |
| 29 | M5 | Primer plano | P24 | Split en una sola imagen: arrastre esquemático tachado vs carga quieta |
| 30 | M5 | Primer plano | P24 | Beatriz conserva vista de Silvana; Tomás fuera del límite |
| 31 | M5 | General | P24 | Trayectoria vacía de personas y vehículos; Tomás pequeño tras barrera |
| 32 | M5 | Medio | P24 | Silvana verifica que nadie suba a la carga o al gancho |
| 33 | M6 | Primer plano | P24 | Split esquemático: siluetas incorrectas dentro vs figuras fuera |
| 34 | M6 | Medio | P24 | Silvana da señal de alto; grúa quieta; José y Beatriz observan |
| 35 | M6 | General | P24B | Cierre cálido; tres personajes delante y Tomás al fondo, todos fuera |

**Resumen:** 2 prompts de plate para generar o reponer (P24 y variante P24B), 0 placas reutilizadas confirmadas por imagen, 4 tomas sin plate (infografía CG).

## 5. Decisiones a confirmar [A CONFIRMAR]

- **Producción:** localizar el archivo P24 descrito en la biblioteca antes de generar su reposición. Si no existe, generar primero P24 y aprobar encuadre y configuración.
- **Producción:** P24B depende de que P24 esté aprobada.
- **HSE:** confirmar terreno, configuración de estabilizadores, EPP y límites técnicos del guion.
- **HSE:** resolver la interpretación de los criterios de descarte y la matriz de colores antes de incorporar más detalle visual.
- **Producción:** si el área real de izaje de Clear debe parecerse a una zona específica, aportar foto de referencia sin marcas personales; de otro modo, usar la versión genérica de Patagonia.
