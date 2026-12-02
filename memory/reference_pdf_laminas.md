---
name: pdf-laminas-a-imagen-sin-poppler
description: Cómo ver las láminas de un PDF del cliente en esta PC (sin pdftoppm ni Python)
metadata:
  node_type: memory
  type: reference
  originSessionId: 1f728d8c-7387-4364-89bb-3076e884f855
  modified: 2026-11-27T09:22:11.702Z
---

En esta PC no hay `pdftoppm`, así que la herramienta Read no muestra PDFs por páginas. `pdftotext` (Git Bash) sí está, pero se pierde todo lo que va dentro de imágenes: en Riesgo Eléctrico las 5 reglas de oro y la tabla de distancias solo se veían renderizando.

Funciona desde PowerShell con la API WinRT `Windows.Data.Pdf` (`PdfDocument.LoadFromFileAsync` → `GetPage(i).RenderToStreamAsync`, `DestinationWidth = 1600`), guardando PNG en el scratchpad y leyéndolos con Read. Probado el 27/11/2026 con 17 láminas.

**How to apply:** antes de escribir un guion, renderizar todas las láminas. Ver [[no-python-en-esta-pc]] y [[pipeline-videos-clear]].
