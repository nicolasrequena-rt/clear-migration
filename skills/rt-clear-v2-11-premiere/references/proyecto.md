# Proyecto de video: carpetas, nombres y reglas generales

## Carpetas y nombres

Los define el skill **`rt-00-estructura-naming`**: activalo antes de crear o guardar cualquier archivo. En resumen:

- Unidad del cliente: `H:\Shared drives\<NNN>_<CLIENTE>\` (Clear: `028_CLEAR_PETROLEUM`).
- Proyecto: `RT_<CLIENTE>_<PROYECTO>\` con `01_INPUT`, `02_PREMIERE_AFTER`, `03_AI`, `04_WIP` y `05_ENTREGA`.
- Archivos: `<prefijo>_<TIPO>_<ID>_<MODELO>_V##`, en mayúsculas y sin tildes. Una versión nueva no pisa la anterior.

Si el skill no está instalado, copialo de `03_WORKFLOW_AUTOMATION\roger-that-clear-petroleum\skillsV2\rt-00-estructura-naming`.

Si el usuario pide **reemplazar** una pieza (voz regenerada, frame corregido a pedido), sobrescribí o dejá una sola versión vigente según lo que diga; cuando pida «solo V1», borrá las versiones viejas recién después de confirmar cuáles.

## Reglas generales

- **Idioma:** con el usuario y en documentos, español rioplatense con voseo. Prompts de imagen, video y música en inglés.
- **Nada de Python** en la PC del usuario (le reinicia la computadora): Node, PowerShell y el ejecutable de ffmpeg. No instales paquetes sin pedirlo.
- **Guardá siempre los prompts** en `03_AI\04_PROMPTS`: el usuario los pide como archivo.
- **Revisá antes de decir que está listo:** mirá las imágenes y cuadros de los clips; decí qué no pudiste verificar (audio no escuchado, XML no abierto en Premiere).
- **Disco C:** suele tener pocos GB libres y el Drive cachea ahí. Antes de renderizar, medí el espacio.
- **Privacidad:** no subas el manual de marca ni datos personales a servicios que el paso no necesite.
