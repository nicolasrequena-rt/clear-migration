/* ============================================================
   RIESGO ELÉCTRICO · momentos clave.
   at = palabra de la voz que dispara la gráfica. Textos tomados del guion.
   ============================================================ */
/* Logo de Clear todo blanco, incluida la gota roja (pedido del 30/11). */
if (typeof document !== 'undefined') document.querySelectorAll('#logow path').forEach((p) => p.setAttribute('fill', '#ffffff'));

/* Pedido del 30/11: que entren antes y duren más (segundos). */
const AJUSTE = { adelanto: 0.8, entrada: 0.35, cola: 1.2, minimo: 0.15 };

const MODS = [
  ['Antes de tocar', [1, 5]],
  ['La corriente que no se ve', [7, 12, 14]],
  ['Cómo llega al cuerpo', [15, 17, 18, 19, 20, 21, 22]],
  ['Lo que le hace a tu cuerpo', [24, 25, 26, 27, 31]],
  ['Barreras antes del contacto', [34, 35, 36, 37, 38, 39, 40]],
  ['El permiso de trabajo', [42, 43, 45, 46, 47, 48, 49]],
  ['Cero tensión', [53, 54, 55, 56, 57, 58, 59, 60]],
  ['Errores frecuentes y cierre', [63, 64, 65, 66, 67, 69, 70]],
];
const G = {
  1: { label: 'Título: Antes de tocar', items: [{ type: 'statement', kicker: 'Riesgo eléctrico', lines: [{ t: 'Antes de tocar', c: 'r', at: /yacimiento/ }], pos: 'bl' }] },
  5: { label: 'Puede ser letal', items: [{ type: 'alert', kicker: 'Puede tener tensión', title: 'Puede ser letal', at: /Pero/, pos: 'bl' }] },

  7: { label: 'Electricidad', items: [{ type: 'key', kicker: 'Electricidad', title: 'Cargas en movimiento', sub: 'A través de un conductor', at: /movimiento/, subAt: /conductor/, pos: 'br' }] },
  12: { label: 'No se ve ni se oye', items: [{ type: 'list', kicker: 'Tus sentidos no avisan', rows: [{ t: 'No la ves', at: /ves/ }, { t: 'No la escuchás', at: /escuchás/ }], pos: 'br' }] },
  14: { label: 'Tu cuerpo es conductor', items: [{ type: 'alert', kicker: 'Entre dos puntos con distinta tensión', title: 'Tu cuerpo es circuito', at: /circuito/, pos: 'bl' }] },

  15: { label: 'Riesgo eléctrico', items: [{ type: 'key', kicker: 'Definición', title: 'Riesgo eléctrico', sub: 'Que la corriente atraviese tu cuerpo', at: /Riesgo/, subAt: /corriente/, pos: 'tr' }] },
  17: { label: 'Tres condiciones', items: [{ type: 'list', kicker: 'Pasa si', rows: [{ sm: 1, n: 1, t: 'Sos conductor', at: /conductor/ }, { sm: 1, n: 2, t: 'Formás parte del circuito', at: /formás/ }, { sm: 1, n: 3, t: 'Hay diferencia de potencial', at: /diferencia/ }], pos: 'cl' }] },
  18: { label: 'Electrización y electrocución', items: [{ type: 'list', kicker: 'Una descarga', rows: [{ t: 'Electrización', at: /electrización/ }, { t: 'Electrocución: te mata', at: /mata/ }], pos: 'br' }] },
  19: { label: 'Contacto directo', items: [{ type: 'key', kicker: 'Cómo llega al cuerpo · 1', title: 'Contacto directo', sub: 'Parte conductora desnuda o sin aislar', at: /Contacto/, subAt: /parte/, pos: 'bl' }] },
  20: { label: 'Contacto indirecto', items: [{ type: 'key', kicker: 'Cómo llega al cuerpo · 2', title: 'Contacto indirecto', sub: 'Un equipo con tensión por una falla', at: /Contacto/, subAt: /equipo/, pos: 'bl' }] },
  21: { label: 'Arco eléctrico', items: [{ type: 'key', kicker: 'Cómo llega al cuerpo · 3', title: 'Arco eléctrico', sub: 'Salta a través del aire', at: /Arco/, subAt: /salta/, pos: 'bl' }] },
  22: { label: 'Incendio o explosión', items: [{ type: 'key', kicker: 'Sobrecargas', title: 'Incendio o explosión', at: /incendio/, pos: 'bl' }] },

  24: { label: '7 miliamperios', items: [{ type: 'key', kicker: 'Intensidad', title: '7 miliamperios', sub: 'Reacción por reflejo', at: /siete/, subAt: /reflejo/, pos: 'bl' }] },
  25: { label: '10 a 15 miliamperios', items: [{ type: 'key', kicker: 'Intensidad', title: '10 a 15 miliamperios', sub: 'Los músculos se agarrotan', at: /diez/, subAt: /agarrotan/, pos: 'br' }] },
  26: { label: '30 miliamperios: fibrilación', items: [{ type: 'key', tone: 'red', kicker: 'Intensidad', title: '30 miliamperios', sub: 'Fibrilación ventricular', at: /treinta/, subAt: /fibrilación/, pos: 'bl' }] },
  27: { label: 'Principal causa de muerte', items: [{ type: 'alert', title: 'Principal causa de muerte', at: /principal/, pos: 'bl' }] },
  31: { label: 'Intensidad y tiempo', items: [{ type: 'tags', kicker: 'El daño depende de', tags: [{ t: 'Intensidad', at: /intensidad/ }, { t: 'Tiempo de contacto', at: /tiempo/ }], pos: 'bl' }] },

  34: { label: 'Aislamiento', items: [{ type: 'key', kicker: 'Primera barrera', title: 'Aislamiento', sub: 'Cables, herramientas y enchufes protegidos', at: /aislamiento/, subAt: /cables/, pos: 'tl' }] },
  35: { label: 'Puesta a tierra', items: [{ type: 'key', kicker: 'Barrera', title: 'Puesta a tierra', sub: 'Deriva la corriente de falla', at: /puesta/, subAt: /deriva/, pos: 'bl' }] },
  36: { label: 'Equipotencialidad', items: [{ type: 'key', kicker: 'Barrera', title: 'Equipotencialidad', sub: 'Une las partes metálicas', at: /equipotencialidad/, subAt: /une/, pos: 'bl' }] },
  37: { label: 'Barreras y envolventes', items: [{ type: 'key', kicker: 'Entre vos y la tensión', title: 'Barreras', sub: 'Tapas, gabinetes cerrados y rejas', at: /Tapas/, subAt: /rejas/, pos: 'bl' }] },
  38: { label: 'Distancias de seguridad', items: [{ type: 'key', kicker: 'Alta o fuera de alcance', title: 'Alejamiento', sub: 'Respetá las distancias de seguridad', at: /alta/, subAt: /Respetá/, pos: 'bl' }] },
  39: { label: 'Interruptor diferencial', items: [{ type: 'key', kicker: 'Interruptor', title: 'Diferencial', sub: 'Corta la corriente ante una fuga', at: /diferencial/, subAt: /corta/, pos: 'tl' }] },
  40: { label: 'Baja tensión', items: [{ type: 'key', kicker: 'Baja tensión de seguridad', title: '12 V · 24 V', at: /doce/, pos: 'bl' }] },

  42: { label: 'Permiso de trabajo', items: [{ type: 'key', kicker: 'PO-23', title: 'Permiso de trabajo', sub: 'Una barrera de control', at: /permiso/, subAt: /barrera/, pos: 'bl' }] },
  43: { label: 'Qué define el permiso', until: 44, items: [{ type: 'list', kicker: 'El permiso define', rows: [{ sm: 1, t: 'La tarea', at: /tarea/ }, { sm: 1, t: 'Los peligros', at: /peligros/ }, { sm: 1, t: 'Medidas de seguridad', at: [44, /medidas/] }, { sm: 1, t: 'Responsables', at: [44, /responde/] }], pos: 'br' }] },
  45: { label: 'Solicitante', items: [{ type: 'key', kicker: 'Solicitante', title: 'José', sub: 'Coordina y pide el permiso', at: /solicitante/, subAt: /coordina/, pos: 'bl' }] },
  46: { label: 'Autorizante', items: [{ type: 'key', kicker: 'Autorizante', title: 'Beatriz', sub: 'Comprueba las condiciones', at: /autoriza/, subAt: /comprueba/, pos: 'br' }] },
  47: { label: 'Empleada autorizada', items: [{ type: 'key', kicker: 'Empleada autorizada', title: 'Norma', sub: 'Responsable de la tarea', at: /ejecutante/, subAt: /responsable/, pos: 'br' }] },
  48: { label: 'Participante', items: [{ type: 'key', kicker: 'Participante', title: 'Tomás', sub: 'Apoya bajo la responsabilidad de Norma', at: /participa/, subAt: /apoya/, pos: 'br' }] },
  49: { label: 'Tipos de permiso', items: [{ type: 'tags', kicker: 'Tipos de permiso', tags: [{ t: 'En frío', at: /frío/ }, { t: 'En altura', at: /altura/ }, { t: 'Eléctricos', at: /eléctricos/ }, { t: 'Radiactivos', at: /radiactivos/ }, { t: 'Espacios confinados', at: /confinados/ }], pos: 'bl' }] },

  53: { label: 'Cinco reglas de oro', items: [{ type: 'statement', kicker: 'Trabajar sin tensión', lines: [{ t: '5 reglas', c: 'w', at: /cinco/ }, { t: 'de oro', c: 'r', at: /reglas/ }], pos: 'tl' }] },
  54: { label: 'Regla 1: cortar', items: [{ type: 'key', kicker: 'Regla de oro 1 de 5', title: 'Corte efectivo', sub: 'Todas las fuentes de tensión', at: /cortar/, subAt: /fuentes/, pos: 'br' }] },
  55: { label: 'Regla 2: bloquear', items: [{ type: 'key', kicker: 'Regla de oro 2 de 5', title: 'Bloquear', sub: 'Y colocar la etiqueta', at: /bloquear/, subAt: /etiqueta/, pos: 'br' }] },
  56: { label: 'Peligro, no operar', items: [{ type: 'alert', kicker: 'La etiqueta avisa', title: 'Peligro, no operar', at: /peligro/, pos: 'bl' }] },
  57: { label: 'Regla 3: verificar', items: [{ type: 'key', kicker: 'Regla de oro 3 de 5', title: 'Verificar', sub: 'La ausencia de tensión', at: /verificar/, subAt: /ausencia/, pos: 'br' }] },
  58: { label: 'Regla 4: poner a tierra', items: [{ type: 'key', kicker: 'Regla de oro 4 de 5', title: 'Poner a tierra', sub: 'Y en cortocircuito', at: /poner/, subAt: /cortocircuito/, pos: 'bl' }] },
  59: { label: 'Regla 5: señalizar', items: [{ type: 'key', kicker: 'Regla de oro 5 de 5', title: 'Señalizar', sub: 'La zona de trabajo', at: /señalizar/, subAt: /zona/, pos: 'bc' }] },
  60: { label: 'Registro PO-37 y RO-95', items: [{ type: 'badges', kicker: 'Bloqueo y etiquetado', cards: [{ k: 'Procedimiento', v: 'PO-37', at: /procedimiento/ }, { k: 'Registro', v: 'RO-95', at: /registrado/ }], pos: 'bl' }] },

  63: { label: 'Error y correcto: adaptadores', scrim: 'bc', items: [{ type: 'split', bad: 'Sumar adaptadores al tomacorriente', ok: 'Evitar la sobrecarga', atBad: /Error/, atOk: /Correcto/ }] },
  64: { label: 'Error y correcto: cable dañado', scrim: 'bc', items: [{ type: 'split', bad: 'Emparchar un cable dañado', ok: 'Revisarlo y reemplazarlo', atBad: /Error/, atOk: /Correcto/ }] },
  65: { label: 'Error y correcto: agua', scrim: 'bc', items: [{ type: 'split', bad: 'Usar equipos en charcos o mojado', ok: 'No usarlos', atBad: /Error/, atOk: /Correcto/ }] },
  66: { label: 'Error y correcto: sistema de seguridad', scrim: 'bc', items: [{ type: 'split', bad: 'Anular un sistema de seguridad', ok: 'No manipularlo jamás', atBad: /Error/, atOk: /Correcto/ }] },
  67: { label: 'Formación y autorización', items: [{ type: 'alert', kicker: 'Sin formación ni autorización', title: 'No hagas trabajos', at: /autorización/, pos: 'bl' }] },
  69: { label: 'Considerá que tiene tensión', items: [{ type: 'statement', kicker: 'Si no lo verificaste', lines: [{ t: 'Tiene', c: 'w', at: /considerá/ }, { t: 'tensión', c: 'r', at: /tensión/ }], pos: 'tr' }] },
  70: { label: 'Cierre con logo', items: [{ type: 'end', big: ['Permiso, bloqueo', 'y verificación'], sub: 'Así se trabaja y así se vuelve', at: /Así/ }] },
};
