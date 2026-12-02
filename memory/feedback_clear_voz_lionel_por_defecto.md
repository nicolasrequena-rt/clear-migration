---
name: clear-voz-lionel-por-defecto
description: Desde el 02/12/2026 la VO de Clear es siempre Lionel (MjtZn5tagxL1RO6w9ER5); skills actualizados; cómo se genera y baja
metadata:
  node_type: memory
  type: feedback
  originSessionId: 57b578e0-c2db-47f2-9461-7fb30fd3f1c2
  modified: 2026-12-02T18:36:41.836Z
---

El 02/12/2026 el usuario pidió que la VO de Clear sea **Lionel** (`MjtZn5tagxL1RO6w9ER5`, Eleven v4) «de ahora en adelante». La voz que figuraba en los skills (`RT_CLEAR_PETROLEUM_MALE`, `YjsM1DmhZqJjoj4T2qy2`) se reemplazó en los skills V2 del Shared Drive y en `~/.claude/skills`. Tags: priorizar neutral, confident y focused; nunca calm ni excited.

**Why:** es la voz ya usada en Línea de Fuego, Riesgo Eléctrico y Protección Respiratoria. Ver [[linea-de-fuego-voz-lionel]] y [[clear-vo-tags-variados]].

**How to apply:** generar con `creative_generate_speech` (conector ElevenLabs, `eleven_v4`, un flow para todas las tomas, `generations_count: 1`, ~68 créditos por toma). Bajar con `creative_get_flow_run_status` en tandas de 20 sesiones (la respuesta se guarda en un archivo) y leer `content_url` con Node; cruzar por el texto del prompt. En Protección Respiratoria quedó en `03_AI/02_VO/ELEVEN_V4`.
