---
name: clear-vo-tags-variados
description: "VO de Clear: tags de audio variados con [confident] como el más usado, sin exagerar; nunca el mismo tag en todas las tomas"
metadata:
  node_type: memory
  type: feedback
  originSessionId: ccfb7ad2-e5f1-42cb-ae82-8c021577eed6
  modified: 2026-12-01T10:32:55.886Z
---

El 01/12/2026, tras escuchar la voz de Línea de Fuego hecha casi toda con `[calm]`, el usuario pidió regenerarla y corregir el skill: «no puede usar siempre CALM o siempre el mismo tag», usar confident, excited, calm, neutral, concerned, serious y algunos más **sin exagerar**, y **el más usado tiene que ser CONFIDENT**.

Después, el mismo 01/12, ya en Riesgo Eléctrico pidió regenerar **todas las tomas `[serious]` y `[calm]`** y usar `[neutral]`, `[confident]` o `[focused]` en su lugar. Tomar eso como preferencia vigente: no usar `serious` ni `calm` en Clear sin preguntar (el skill todavía los lista).

**Why:** una voz con un solo tag suena plana. Antes (26/11) se había rechazado lo contrario: voces alertadas, asustadas o muy marcadas. Reemplaza la regla anterior de «solo tags neutros».

**How to apply:** la regla completa está en `rt-clear-v2-06-voz` («Tags de audio»): `[confident]` 35 a 50 %, otros ≤20 %, nunca más de 2 tomas seguidas iguales, `[excited]` 1 a 3, sin `[urgent]`/`[shouting]`/`[scared]`. `preparar-vo.mjs --documento` lo controla. No copiar tags de documentos viejos. Ver [[clear-vo-ll-como-sh]] y [[linea-de-fuego-voz-lionel]].
