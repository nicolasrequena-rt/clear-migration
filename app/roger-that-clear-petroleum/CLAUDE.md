# rt-video-studio · reglas para Claude Code

Fuente: `SPEC_APP_FLUJO_SEMIAUTOMATIZADO.md` (§15.2) + `Roger Studio · Especificación de UI y UX.pdf` + HTML de referencia de Claude Design.
Las tres viven en el Shared Drive (`H:\Shared drives\028_CLEAR_PETROLEUM\03_WORKFLOW_AUTOMATION\roger-that-clear-petroleum\`). Este repo vive **fuera del Drive** porque el Drive no soporta symlinks (npm workspaces).

- TypeScript estricto en todo el monorepo. **No usar Python** (ni scripts auxiliares).
- Esquemas Zod en `packages/schema` son la única fuente de verdad; el JSON de proyecto se versiona.
- Los exportadores y el motor de gráficas son **funciones puras y deterministas**; sin `Date.now()` ni `Math.random()` dentro de `render(t)`.
- Todo gasto con proveedores pasa por `estimateCost` + confirmación + idempotencia. Nunca llamar a un SDK desde la UI.
- Tiempos en **cuadros enteros** (24 fps); convertir a segundos solo en la capa de UI.
- No subir manuales de marca a servicios externos.
- Antes de dar algo por hecho: `npm run typecheck && npm test`.
- Nombres de archivos de entrega: `RT_<CLIENTE>_<PROYECTO>_<TIPO>_<ID>_<MODELO>_V##`.
- Textos de UI en español rioplatense (voseo).
- Marcar [A CONFIRMAR] cuando se asuma algo sobre una API externa.

## Diseño

- Todo color sale de un token de `packages/ui/src/tokens.css`. Solo modo oscuro, un acento por cliente (`data-client` / `themeToCssVars`).
- El estado nunca va solo por color: siempre marcador + texto mono (`<Status>`).
- Hover del primario: sube 2 px + halo. Foco: anillo de 2 px `--client-line` separado por `--bg`.
- Los datos de `packages/fixtures` son de ejemplo (proyecto «Seguridad en planta · ISO 45001»).

## Mapa

| Paquete | Qué es |
|---|---|
| `packages/schema` | Zod: Project, Take, Gate, Timeline, GfxItem, BrandKit… |
| `packages/core` | Máquina de estados de puertas y selectores |
| `packages/validators` | Validadores deterministas (§7.9) |
| `packages/providers` | `GenProvider`, catálogo de costos, proveedor `fake` |
| `packages/timeline` | Operaciones puras del timeline + historial undo/redo |
| `packages/ui` | tokens.css, derivación de tema por cliente, componentes |
| `packages/fixtures` | Proyecto de ejemplo |
| `packages/gfx-engine` | Motor de gráficas `render(t)` + 12 plantillas (`reference/` = el HTML original, fuente de los tests de equivalencia) |
| `packages/gfx-kits` | Brand kits (Clear Petroleum) y datos del video «Plan de evacuación» |
| `packages/exporters` | Premiere XML (xmeml v4) y nombres de entrega (`naming.ts` es la única fuente; el render lo usa). `reference/` = XML reales de Premiere contra los que se compara byte a byte |
| `packages/render` | Render en servidor: Chromium + ffmpeg → ProRes 4444 alfa (`npm run render -w @rt/render -- --help`). Necesita `FFMPEG_PATH` y Chrome (`CHROME_PATH`); los tests de integración se saltean si faltan |
| `packages/sync` | Sincronización voz↔edit (NCC de envolventes) y palabras↔gráficas (`triggerTime`, `alignWords`). Puro; `@rt/sync/node` decodifica con ffmpeg (`FFMPEG_PATH`). Test de integración contra el edit V01 real (se saltea sin ffmpeg/Drive) |
| `packages/prompts` | System prompts y skills por paso (`skills.generated.ts` sale de `scripts/import-plan-evacuacion.mjs`); `buildSystemPrompt` + overrides editables desde Ajustes |
| `apps/web` | Next.js (App Router). Rutas: `/` (elegir cliente), `/c/[client]` (proyectos), `/p/[slug]/[gate]`, `/settings` (skills y prompts), `/api/media` (archivos del Drive, `RT_MEDIA_ROOT`), `/api/sync` (voz↔edit), `/api/script` (guion con Claude + validadores), `/api/shotlist` y `/api/frames/prompts` (shot list, plates y prompts de first frames), `/c/[client]/settings` y `/api/clients/*` (perfil del cliente: marca, personajes, plates, voz y música; archivos en `apps/web/.data/clients/`, el manual de marca nunca se envía a un servicio externo), `/review/[token]` y `/api/review/*` (revisión del cliente: link firmado, respuestas en `apps/web/.data/`), `/api/chat` (asistente; `ANTHROPIC_API_KEY` solo en el servidor, ver `apps/web/.env.example`) |

El asistente (`@rt/core` `assistant.ts`) **propone** y la persona aplica; regenerar pasa por `CostModal`. El proyecto de ejemplo real es «Plan de evacuación» (`createPlanEvacuacionWorkspace`); necesita el Shared Drive montado para ver imágenes, clips y voces.
