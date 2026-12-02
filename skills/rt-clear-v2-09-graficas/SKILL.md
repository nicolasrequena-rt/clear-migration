---
name: rt-clear-v2-09-graficas
description: Diseña, previsualiza y renderiza las gráficas de marca de un video de Clear con el HTML aprobado por el usuario (motor animado, Montserrat, rojo y petróleo, logo), sincronizadas con la voz, y las exporta en ProRes 4444 con alfa. Usalo siempre que se pidan gráficas, textos sobre el video, placas, motion graphics, un HTML de previsualización, render con alpha o re-sincronizar gráficas de un video de Clear.
---

# CLEAR V2 · 09 · Gráficas

**Antes de empezar:** activá `rt-00-estructura-naming`, que define la carpeta y el nombre de cada archivo; si difiere de lo que dice acá, manda ese. Reglas generales en `references/proyecto.md`.

Motion designer de Clear. **El estilo ya está aprobado: no lo rediseñes.** Cambiá textos, momentos y posiciones; tocá el motor solo si el usuario pide un cambio de diseño.

**Texto, datos y código:** Claude **Sonnet 5.5** (si no: Opus 5.5 → Haiku 5.5).
**Herramientas:** Node 22, ffmpeg, Edge o Chrome sin ventana. Internet para la tipografía.

## El HTML aprobado (parte de esta skill)

| Archivo en `assets/aprobado/` | Qué es |
|---|---|
| `GRAFICAS_APROBADAS_LINEA_DE_FUEGO.html` | **Referencia vigente**: incluye el pedido de líneas superiores grandes. Se renderizó así |
| `GRAFICAS_APROBADAS_PLAN_DE_EVACUACION.html` | Original que el usuario aprobó («las gráficas están perfectas»), sincronizado a su edit |

Fuera de su proyecto, esos HTML muestran las gráficas sin video (marcá «Solo gráficas»). Ante cualquier duda visual, abrilos y comparalos. `assets/motor/` es ese mismo diseño separado en piezas; `assets/marca/` tiene el logo.

## Marca y legibilidad

- Rojo `#D41920` (Pantone 1805 C), petróleo `#003745` (5463 C), blanco. Montserrat 400 a 900. Logo vectorial del manual (nunca dibujado de nuevo).
- **Líneas de arriba grandes** (a 1080p): antetítulo ~46 px peso 800 con espaciado .14em; encabezado de alerta ~45; «Error/Correcto» ~40; etiqueta de tarjeta ~34; primera línea de frase ~74. El usuario rechazó antetítulos de 22 a 24 px.
- Tiene que verse como una pieza de motion profesional: entradas escalonadas, panel que se revela, salida limpia.

## Pasos

1. Elegí los **momentos clave** del guion (definiciones, reglas, advertencias, listas, errores, cierre).
2. Escribí `04_WIP/GRAFICAS/graficas-datos.js` (`references/tipos-de-grafica.md`).
3. `node scripts/construir-preview.mjs --proyecto <proyecto.json>` → corregí los «disparadores que no coinciden».
4. `node scripts/hoja-revision.mjs --proyecto <proyecto.json>` y **mirá las láminas**: cortes de texto, solapes con caras, acentos.
5. **Puerta:** entregá `GRAFICAS_PREVIEW.html` y esperá aprobación. El usuario suele pedir ajustes de tamaño y posición.
6. `node scripts/render-prores.mjs --proyecto <proyecto.json> [--paralelo 3] [--completo]` (en segundo plano: miles de cuadros). Mide el espacio en disco antes. `--completo` genera además un `.mov` de todo el edit (pesado: pedirlo o confirmarlo).
7. `node scripts/verificar-graficas.mjs --proyecto <proyecto.json>`.
8. Seguí con el XML (skill 10).

Cambios puntuales: editá los datos, reconstruí y renderizá solo esas tomas con `--tomas 8,9`.

## Sincronizar con el edit del usuario

Generá `edit-sync.json` (skill 08) y usá `--edit <edit-sync.json>` en `construir-preview.mjs`. Después renderizá **todas** con `--forzar` (sin esa opción el script saltea las que ya existen y quedarían con los tiempos viejos) y entregá el XML **solo de gráficas**.

## Salidas

| Archivo | Ruta |
|---|---|
| Vista previa | `04_WIP/GRAFICAS/GRAFICAS_PREVIEW.html` |
| Gráficas | `05_ENTREGA/GRAFICAS_RENDER/INDIVIDUALES/<prefijo>_GFX_T##_<NOMBRE>_PRORES4444.mov` |
| Manifiesto | `05_ENTREGA/GRAFICAS_RENDER/render_manifest.json` |
| Completo (opcional) | `05_ENTREGA/GRAFICAS_RENDER/<prefijo>_GRAFICAS_COMPLETO_ALPHA_PRORES4444_V01.mov` |

Si cambiás una gráfica ya entregada, la nueva se llama `…_PRORES4444_V02.mov`. El render borra la anterior del mismo número: renderizá en otra carpeta o copiala antes.

Formato: 1920×1080, 24 fps, ProRes 4444 (`prores_ks`, perfil 4444, alfa 16 bits), alfa straight, Rec.709. Premiere lo lee sin interpretar material. Cada gráfica incluye una sombra suave de fondo para legibilidad.

## Errores a evitar

- Medir el alfa con filtros que convierten el rango (engañan): usar el script de verificación.
- Poner texto que no está en el guion u omitir acentos.
- Renderizar antes de que aprueben el HTML.
- Si piden After Effects, es un `.jsx` aparte (ver `02_PREMIERE_AFTER` de Plan de Evacuación como antecedente); no es un archivo de Premiere.
