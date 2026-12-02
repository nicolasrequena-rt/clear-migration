# clear-migration

Contexto, prompts, skills y memoria de los proyectos **Roger That × Clear Petroleum** (videos de capacitación HSE / Salud Ocupacional hechos con IA), para seguir trabajando desde otra cuenta de Claude.

No hay media acá (imágenes, video, audio, `.prproj`, PDFs/PPTX del cliente): todo eso sigue en el Shared Drive `028_CLEAR_PETROLEUM`. Ver [INVENTARIO_ASSETS.md](INVENTARIO_ASSETS.md).

## Qué hay

| Carpeta | Contenido |
|---|---|
| [CLAUDE.md](CLAUDE.md) | Instrucciones para Claude en la cuenta nueva: quién es el usuario, cómo trabajar, reglas aprendidas. |
| [memory/](memory/) | Memoria persistente de Claude Code (23 notas: feedback, estado de proyectos, referencias). `MEMORY.md` es el índice. |
| [skills/](skills/) | Skills instaladas en `~/.claude/skills`: `rt-00-estructura-naming`, `rt-clear-v2-00` a `rt-clear-v2-11` (pipeline completo PPT → edit en Premiere), más `gepeto` y `pinokio`. |
| [app/roger-that-clear-petroleum/](app/roger-that-clear-petroleum/) | Monorepo de la app «Roger Studio» (Next.js + paquetes TS), spec, skills V1 y V2, `GUIA_PARA_EDITORES.md`. Tiene su propio repo: `github.com/nicolasrequena-rt/roger-that-clear-petroleum`. |
| [proyectos/](proyectos/) | Por video: guiones, shot lists, prompts de plates / first frames / video / VO / música, JSON del edit, gráficas HTML, XML de Premiere, LEEMEs de cambios. Misma estructura de carpetas que el Drive. |
| [general/](general/) | System prompt de video v3, MASTER PROMPT PPT→Guion, manual de marca Clear, onboarding de editores V04, tracker simple, settings de Claude. |
| [sesiones/](sesiones/) | Último resumen de contexto de cada sesión de Claude Code (estado detallado de cada proyecto al cortar). |
| [SESIONES.md](SESIONES.md) | Índice de las 22 sesiones con fechas y primer pedido. |

## Estado por video (al 02/12/2026)

| Video | Estado |
|---|---|
| Plan de Evacuación | Entregado: edit V03, gráficas ProRes + XML en `05_ENTREGA`. Voces alternativas (Lionel) disponibles. |
| Línea de Fuego | Edit V01/V02_CAMBIOS en Premiere, VO Lionel V02 vigente. Pendiente: videos tomas 1–7, OK de HSE (toma 48). |
| Riesgo Eléctrico | Edit V02 (5:58 + sección EPP, contenido hasta 6:52), ronda de markers del 01/12 aplicada sin guardar. Pendientes en `memory/project_riesgo_electrico_voz.md`. |
| Operación Segura de Autoelevador | Guion, shot list, frames, VO Lionel V05/V06, gráficas V18, XML V08. |
| Protección Respiratoria | 71 first frames listos; sigue video (rt-clear-v2-05). Escala pendiente en 042, 051, 059. |
| Seguridad en Izaje | Guion, shot list, plates, first frames y guion ilustrado. |
| Fuentes de Derrame | Guion, shot list, plates y first frames escritos. |
| ETS Tabaco | Shot list. |
| Buenos Tratos, Ergonomía, Primeros Auxilios, Trabajo en Altura, Espacios Confinados, Prevención Manos, Riesgos Laborales | Solo input del cliente (PDF/PPTX) en el Drive. |

El tracker vivo es el Google Sheet (ver `memory/reference_tracker_proyectos.md`).

## Cómo retomar en la cuenta nueva

1. Clonar este repo dentro de `H:\Shared drives\028_CLEAR_PETROLEUM\` (o donde esté montado el Drive) y abrir Claude Code en `028_CLEAR_PETROLEUM`.
2. Instalar las skills:
   ```powershell
   Copy-Item -Recurse -Force .\clear-migration\skills\* "$env:USERPROFILE\.claude\skills\"
   ```
3. Cargar la memoria (la carpeta del proyecto se llama según la ruta abierta):
   ```powershell
   $m = "$env:USERPROFILE\.claude\projects\H--Shared-drives-028-CLEAR-PETROLEUM\memory"; New-Item -ItemType Directory -Force $m | Out-Null; Copy-Item .\clear-migration\memory\* $m
   ```
4. Copiar `CLAUDE.md` a la raíz de `028_CLEAR_PETROLEUM` (o dejarlo en el repo y pedirle a Claude que lo lea).
5. Reconectar en la cuenta nueva: Magnific (imagen / video / música), ElevenLabs (VO), Google Drive / Sheets, Claude in Chrome (Google Flow), el MCP de Premiere Pro (`premiere-pro-mcp`, ver `skills/rt-clear-v2-11-premiere/references/conexion.md`) y el plugin `hyperframes`.
6. Para cualquier video: arrancar con la skill `rt-clear-v2-00-pipeline` (dice qué falta y qué sigue) y `rt-00-estructura-naming` antes de guardar archivos.
