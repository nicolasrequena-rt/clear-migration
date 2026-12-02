---
name: onboarding-y-marca-roger-that
description: "Dónde está el onboarding de editores, de dónde sacar la marca Roger That y cómo obtener links de Drive de archivos locales"
metadata:
  node_type: memory
  type: reference
  originSessionId: ccfb7ad2-e5f1-42cb-ae82-8c021577eed6
  modified: 2026-11-27T11:17:42.729Z
---

- **Onboarding de editores** (vigente V04, 27/11/2026): `04_GENERAL_ASSETS\Onboarding\RT_ONBOARDING_EDITORES_V04.pdf` y `.html`; página privada https://claude.ai/artifact/96CB1Hc1p4hjSDrKCcpFS3 (misma URL en cada versión). Lo genera un script en el scratchpad de la sesión (puede perderse): para una versión nueva, partir del `.html`.
  - El usuario pidió (27/11) que sea **simple e intuitivo para quien recién empieza**: V04 es un recorrido corto (4 pasos previos y 6 etapas, con avance marcable). El detalle (personajes, plates, tabla de nombres y skills) quedó en el PDF V03, enlazado como «Manual completo». El usuario corrigió el encuadre: es el onboarding **de Roger That** («Tu primer video en Roger That») y Clear es solo el ejemplo.
- **Marca Roger That:** logo blanco `H:\Shared drives\032_NOVA381\RT_NOVA381_DEMO_VIDEO_FREE_FLOW\03_AI\03_IMAGENES\Graficas\RT_LOGO.png`; colores y tipografías en `03_WORKFLOW_AUTOMATION\roger-that-clear-petroleum\packages\ui\src\tokens.css` (magenta #ff12c6, violeta #7a2bff, fondo #0b0b0d, Archivo / Inter / JetBrains Mono).
- **Link de Drive de un archivo o carpeta local:** el ID está en el stream NTFS `user.drive.id` (en Node: `fs.readFileSync(ruta + ':user.drive.id','utf8')`).
