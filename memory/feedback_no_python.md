---
name: no-python-en-esta-pc
description: No ejecutar Python ni pip en la PC del usuario; le reinicia la computadora
metadata:
  node_type: memory
  type: feedback
  originSessionId: 912fd4ad-0c4c-4aea-8cd7-92e4a08d81fb
  modified: 2026-11-25T11:01:25.432Z
---

No ejecutar Python ni `pip install` en esta máquina.

**Why:** el 23/11/2026 el usuario avisó que algo que se hacía con Python le reiniciaba la computadora (coincidió con `pip install pymupdf` y una importación de numpy/cv2).

**How to apply:** usar PowerShell, Node o ffmpeg (el binario que trae imageio_ffmpeg se puede llamar directo, sin Python), Edge headless para renderizar, y el conector de Drive para leer PDF. No instalar paquetes.
