# Roger Studio · rt-video-studio

App web interna de Roger That para llevar un video de capacitación desde un PDF hasta un paquete de entrega, con 7 puertas de revisión humana (G1–G7).

Fuentes: `SPEC_APP_FLUJO_SEMIAUTOMATIZADO.md` · `Roger Studio · Especificación de UI y UX.pdf` · HTML de referencia de Claude Design (los tres en el Shared Drive, carpeta `03_WORKFLOW_AUTOMATION/roger-that-clear-petroleum`).

## Correr

```powershell
npm install
npm run dev        # http://localhost:3000
npm test           # vitest: 62 tests de la lógica (puertas, validadores, timeline, costos, tema)
npm run typecheck
npm run build
```

> El repo vive **fuera del Drive**: el Shared Drive no soporta symlinks y `npm install` falla ahí (workspaces).
> Se usa **npm workspaces** porque `pnpm` no está instalado; los scripts tienen los mismos nombres que pide el spec.

## Qué hay (estado del plan de §15)

| Fase | Estado |
|---|---|
| F0 · Fundaciones | **Parcial.** Monorepo, esquemas Zod, tests y CI local. **Falta** Postgres/Drizzle, Redis/BullMQ, S3, auth: hoy el estado vive en el navegador (Zustand + localStorage) sobre un proyecto de ejemplo |
| F1 · Motor de gráficas | **Hecha.** `packages/gfx-engine` (12 plantillas, `render(t)` determinista, shadow DOM) portado de `GRAFICAS_SYNC_EDIT_V01.html`; `packages/gfx-kits` con el kit de Clear Petroleum y los 56 momentos del Plan de evacuación. Test de equivalencia: el DOM y los estilos coinciden con el original cuadro a cuadro. Galería en `/gfx`. **Falta** la tarjeta de cierre T64 (el original no la anima: da NaN) y cuadros dorados en píxeles |
| F2 · Render en servidor | **Hecha para gráficas** (`packages/render`): Chromium headless + ffmpeg → ProRes 4444 con alfa, completo + individuales, nombres de entrega, cuadros vacíos reutilizados, `--workers N` con tramos unidos por `concat`. **Falta** cache por segmento, mp4 de referencia con overlay, cola BullMQ y fuentes empaquetadas (hoy Montserrat tiene que estar instalada) |
| F3 · Timeline | **Modelo y operaciones listas** (mover con vinculados, recortar, dividir, borrar, ripple, imán, reordenar escenas, undo/redo, asignación greedy) + editor en G5. **Exportador Premiere XML hecho** (`packages/exporters`): EDIT (V1, voz, música con «Audio Levels», marcadores por toma) y GRÁFICAS (ProRes 4444 con alfa, pistas greedy sin solapes), relink con `mediaRoot`. Regenera **byte a byte** los dos XML reales del Plan de evacuación (el edit V03 sin la pista Omni deshabilitada, y el de gráficas). Botones en G5 y G7. **Falta** probar la importación en las versiones de Premiere del equipo, los fades de la música y los `<link>` video↔audio |
| F4 · Sync voz↔edit | **Hecha** (`packages/sync`): envolvente de energía + correlación cruzada normalizada (NCC) con pico afinado a subventana, confianza y revisión manual bajo 0,85, orden de tomas; `anchorTime` usa timestamps por palabra cuando los hay (`vo.words`) y cae a la posición proporcional si no. Contra el edit V01 real (6:20): **63/63 voces, confianza media 98,3 % (mín. 95,5 %), todas a ≤ 4 cuadros de `PLAN.VST`**. En G5, «Sincronizar con un edit» (`/api/sync`, necesita `FFMPEG_PATH`). **Falta** pedir los timestamps por palabra al STT de ElevenLabs [A CONFIRMAR parámetros]: hoy solo se acepta su respuesta ya normalizada |
| F5 · Guion + validadores + G1 | **Hecha, falta probar contra la API real.** «Generar guion con Claude» en G1 (`/api/script`): salida estructurada forzada (`emit_script`), los validadores de §7.9 revisan el resultado y lo que no cumple vuelve al modelo (hasta 3 rondas, `generateScript` en `@rt/core`, probado con un modelo simulado); antes de aplicar se ve el **diff literal** por palabras contra el guion actual y se avisa que reemplazar reinicia lo generado. **Link de revisión del cliente**: `/review/<token>` firmado (HMAC, 14 días, sin cuenta) con comentarios por toma y «Aprobar contenido técnico»; las respuestas se guardan en `apps/web/.data/` y G1 las trae solas. **Falta** probar la generación con una `ANTHROPIC_API_KEY` real (no hay clave en este entorno), autenticación del productor y pasar el almacenamiento a Postgres (F0) |
| F6 · Shot list, plates y first frames (G2) | **Hecha, falta probar contra la API real.** En G2: «Shot list con Claude» (`/api/shotlist`) arma plano, cámara, plate, personajes y texto sobre video de cada toma más el inventario de plates (reutilizar / variante / nueva) sin tocar la locución, con controles de cobertura, plates, ≤ 3 personajes, planos seguidos y distribución 15/35/30/20; «Prompts con Claude» (`/api/frames/prompts`) escribe el prompt en inglés y el negativo por lotes de 12 con controles (sin texto en el cuadro, 16:9, plate «unchanged», negativo) y hasta 3 rondas de corrección. Ambos muestran el resultado y qué cambia antes de aplicar; lo que cambia deja obsoleto el frame y el clip de la toma. El proyecto real ya trae su inventario de 14 plates con imagen, y los 63 prompts reales pasan los controles. **Falta** el adaptador de imagen real (Magnific / Nano Banana 2.1 [A CONFIRMAR]: hoy `buildImageRequests` deja el pedido listo y la generación sigue con el proveedor `fake`), el QC visual con la visión de Claude y probar con `ANTHROPIC_API_KEY` real |
| Ajustes del cliente | **Hecho.** `/c/<cliente>/settings`: colores y tipografía (el color principal cambia el tema de toda la interfaz del cliente), logo, manual de marca, hojas de personaje (A/B, con su ancla literal), plates de locación (con código P9), voz de ElevenLabs (ID, nombre, modelo) y pistas de música. Los archivos quedan en `apps/web/.data/clients/<id>/` (validados por extensión, contenido y tamaño; SVG sin scripts) y Clear Petroleum arranca con su material real de la carpeta de medios (13 personajes, 29 plates, 2 pistas, manual y voz). **El manual de marca no sale del servidor.** Se usa en: shot list (reutiliza plates y nombra al cast), prompts de frame (anclas literales), G4 (voz del cliente) y G5 («Música del cliente» agrega una pista en el cabezal). **Falta** usar el logo subido y la tipografía en el kit de las gráficas de clientes nuevos, y mandar las hojas y plates como referencias de imagen cuando exista el adaptador de generación [A CONFIRMAR] |
| F7–F8 | Solo la capa de costos: `estimateCost` + modal de confirmación + idempotencia + proveedor `fake` |

Pantallas (todas navegables con el proyecto de ejemplo «Seguridad en planta · ISO 45001»):
Proyectos · Resumen · G1 Guion · G2 First frames · G3 Clips · G4 Voz · G5 Timeline · G6 Gráficas · G7 Entrega · móvil (`/m`, `/m/g1`, `/m/g2`, `/m/comentarios`, `/m/mas`) · revisión del cliente sin cuenta (`/review/demo`).

## Decisiones y discrepancias entre las tres fuentes

1. **Costos y modelos:** el diseño muestra Flux 1.1 Pro (520 cr) y Kling 2.5; el spec mide Nano Banana 2.1 (65 cr) y Kling 4.0 (1.520 cr). **Se usó el spec.** Por eso el modal de G2 muestra 195 cr para 3 frames y no 1.520.
2. **Duración por toma:** el diseño tiene 64 tomas en 8:42 (≈ 8,2 s por toma) pero el spec valida 3–6 s. El tope por toma es ahora configurable por proyecto (`settings.maxShotSeconds`, aquí 10). **[A CONFIRMAR]** cuál es la regla.
3. **Estado de G1:** el Resumen del diseño dice «G1 aprobada» y la pantalla G1 la muestra «en revisión». Se resolvió con G1 aprobada *con alertas* + botón «Reabrir puerta».
4. **Tarifas supuestas** (marcadas **[A CONFIRMAR]** en la UI): TTS 60 cr por toma y render de gráfica 30 cr (vienen del diseño); ritmo de lectura 1,8 pal/s para estimar la voz.
5. **Voz y tiempos de gráficas** se simulan (no hay audio ni STT): la gráfica entra por posición proporcional de caracteres (±0,3 s, spec §7.7) hasta tener timestamps por palabra.
6. Logos de Roger That y de clientes: espacio punteado hasta tener los SVG oficiales (decisión del diseño).
7. G3 reutiliza la grilla de G2 con comparador frame ↔ clip (decisión del diseño).

## Próximos pasos sugeridos

1. **F1:** portar el motor de `GRAFICAS_SYNC_EDIT_V01.html` a `packages/gfx-engine` con tests de cuadros dorados.
2. **F3:** exportador xmeml v4 (EDIT y GRÁFICAS) sobre `packages/timeline`.
3. **F0 completo:** Postgres + Drizzle, S3, auth con roles y link firmado del revisor.
