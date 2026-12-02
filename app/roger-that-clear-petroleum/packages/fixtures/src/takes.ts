/**
 * 64 tomas de ejemplo, 8 min 42 s. Las filas que aparecen en el diseño (SC01-01, SC02-12, SC03-18, SC04-23…)
 * conservan su texto; el resto es relleno plausible. Son DATOS DE EJEMPLO.
 */

export interface TakeSeed {
  n: number;
  scene: number;
  module: string;
  title: string;
  narration: string;
  /** Si falta, sale del patrón de planos. */
  shot?: string;
  seconds: number;
  characters?: string[];
}

const M = {
  1: "Apertura",
  2: "Permisos de trabajo",
  3: "Marco legal",
  4: "Plan de contingencias",
  5: "Vuelta al turno",
  6: "Comunicación y reporte",
  7: "EPP y herramientas",
  8: "Auditoría y mejora",
  9: "Cierre",
} as const;

type Row = [n: number, scene: keyof typeof M, title: string, narration: string, seconds: number, shot?: string];

const rows: Row[] = [
  // SC01 · Apertura (60 s: coincide con la ventana del timeline del diseño)
  [1, 1, "Planta de noche", "Son las 03:00 de la mañana. La planta no duerme.", 6, "General 24mm"],
  [2, 1, "Operario en ronda", "Cada turno empieza con el mismo chequeo.", 5, "Seguimiento 35mm"],
  [3, 1, "Luz de alarma", "Una luz roja cambia todo el turno.", 4],
  [4, 1, "Supervisor", "El supervisor revisa el parte antes de saludar.", 5],
  [5, 1, "Sala de control", "En la sala de control, cada alarma tiene un responsable.", 6],
  [6, 1, "Equipo de guardia", "El equipo de guardia conoce cada rincón.", 5],
  [7, 1, "Riesgo cotidiano", "Lo que no se ve en la rutina es lo que lastima.", 7],
  [8, 1, "Mapa de riesgos", "Un mapa de riesgos vivo cambia con la planta.", 6],
  [9, 1, "La norma", "La ISO 45001 pide algo simple: prevenir antes de lamentar.", 6],
  [10, 1, "Compromiso", "Ese compromiso empieza arriba y baja a cada puesto.", 6],
  [11, 1, "Transición", "Veamos cómo se hace en la práctica.", 4],
  // SC02 · Permisos de trabajo
  [12, 2, "Permiso de trabajo", "Sin permiso firmado, no se toca ninguna válvula.", 4, "Detalle 50mm"],
  [13, 2, "Quién autoriza", "Antes de empezar, el responsable de área revisa el trabajo y firma el permiso correspondiente.", 9],
  [14, 2, "Bloqueo y etiquetado", "El bloqueo y etiquetado garantiza que ninguna energía vuelva a la línea mientras alguien trabaja.", 9],
  [15, 2, "Espacios confinados", "En espacios confinados nadie entra solo: hay un vigía afuera y medición de gases adentro.", 9],
  [16, 2, "Trabajo en caliente", "El trabajo en caliente exige extintor cerca, área despejada y alguien que vigile las chispas.", 9],
  [17, 2, "Cierre del permiso", "Al terminar, el permiso se cierra con firma: sin cierre, la tarea sigue siendo un riesgo.", 9],
  // SC03 · Marco legal
  [18, 3, "Marco legal", "La ley y el decreto te obligan. La ISO te guía.", 7, "Primer plano 85mm"],
  [19, 3, "Responsabilidades", "La seguridad es de todos, pero cada uno tiene su parte.", 7, "Plano medio 50mm"],
  [20, 3, "Tablero de control", "El empleador debe garantizar condiciones seguras, capacitar al personal y controlar que se cumplan las normas.", 9],
  [21, 3, "Derechos del trabajador", "Cada trabajador tiene derecho a conocer los riesgos de su puesto y a pedir ayuda.", 9],
  [22, 3, "Auditorías", "Las auditorías no buscan culpables: buscan encontrar a tiempo lo que el día a día esconde.", 9],
  // SC04 · Plan de contingencias
  [23, 4, "Plan de contingencias", "El plan cubre 10 contingencias, cada una con su responsable y su protocolo.", 8, "Inserto gráfico"],
  [24, 4, "Simulacro", "Practicarlo es la única forma de que funcione.", 6, "General 24mm"],
  [25, 4, "Roles en emergencia", "Cada persona sabe qué hacer: quién da la alarma, quién corta la energía y quién guía.", 9],
  [26, 4, "Magnitud del riesgo", "No todos los riesgos pesan igual.", 5, "Inserto gráfico"],
  [27, 4, "Punto de reunión", "El punto de reunión está señalizado, libre de obstáculos y lejos de cualquier fuente de peligro.", 9],
  [28, 4, "Conteo de personal", "Al llegar al punto, se cuenta al personal y se informa cualquier ausencia al coordinador.", 9],
  // SC05 · Vuelta al turno
  [29, 5, "Vuelta al turno", "Cuando la emergencia termina, la planta no vuelve sola: se revisa todo antes de reanudar.", 9],
  [30, 5, "Cierre", "Volver a casa es parte del trabajo, todos los días.", 6, "General 24mm"],
  // SC06 · Comunicación y reporte
  [31, 6, "Casi accidente", "Reportar un casi accidente no es delatar: es darle a todos la chance de aprender.", 9],
  [32, 6, "Un buen reporte", "Un buen reporte dice qué pasó, dónde, cuándo y qué se hizo en el momento.", 9],
  [33, 6, "Cadena de aviso", "La cadena de aviso es corta a propósito: operador, supervisor y coordinación de seguridad.", 9],
  [34, 6, "Ante la duda", "Si dudás, avisá: ningún aviso a tiempo es una molestia para nadie en la planta.", 9],
  [35, 6, "Charla de cinco minutos", "Las charlas de cinco minutos antes del turno mantienen vivos los riesgos que importan.", 9],
  [36, 6, "Observaciones", "Registrar las observaciones del turno permite ver patrones que un día solo no muestra.", 9],
  [37, 6, "Indicadores", "Los indicadores no son para castigar: son para decidir mejor dónde poner el esfuerzo.", 10],
  [38, 6, "Cuando el dato empeora", "Cuando el dato mejora, se celebra; cuando empeora, se investiga sin buscar culpables.", 10],
  // SC07 · EPP y herramientas
  [39, 7, "Última barrera", "El equipo de protección personal es la última barrera, nunca la única.", 9],
  [40, 7, "Casco", "El casco se revisa antes de cada uso: una grieta chica ya es una grieta grande.", 9],
  [41, 7, "Guantes", "Los guantes se eligen por el riesgo: no sirve el mismo para calor, corte y químicos.", 9],
  [42, 7, "Gafas", "Las gafas se limpian y se guardan siempre en su estuche, nunca en el bolsillo.", 9],
  [43, 7, "Calzado", "El calzado de seguridad solo protege si está en buen estado y bien atado.", 9],
  [44, 7, "Herramientas manuales", "Las herramientas manuales se inspeccionan: mangos flojos y filos gastados causan accidentes evitables.", 9],
  [45, 7, "Orden", "Cada herramienta vuelve a su lugar: el orden también es una forma de prevenir.", 9],
  [46, 7, "Tablero eléctrico", "El tablero eléctrico siempre queda despejado, cerrado y con su señalización visible.", 9],
  [47, 7, "Protección que falla", "Si una protección falla o falta, el trabajo se detiene hasta repararla.", 9],
  // SC08 · Auditoría y mejora
  [48, 8, "Mejora continua", "La mejora continua empieza con una pregunta honesta: ¿qué casi pasó la semana pasada?", 10],
  [49, 8, "Responsable y fecha", "Cada hallazgo tiene un responsable y una fecha: sin eso, queda en un deseo.", 9],
  [50, 8, "Acciones correctivas", "Las acciones correctivas atacan la causa, no el síntoma que se ve primero.", 9],
  [51, 8, "Simulacro bien hecho", "Un simulacro bien hecho incomoda un poco, y esa incomodidad es la que enseña.", 9],
  [52, 8, "Después del simulacro", "Después del simulacro, el equipo se sienta y revisa lo que funcionó y lo que no.", 10],
  [53, 8, "Lecciones aprendidas", "Las lecciones aprendidas se comparten con los demás turnos y con otras plantas.", 9],
  [54, 8, "Revisión por la dirección", "La revisión por la dirección cierra el ciclo y define las prioridades del año siguiente.", 10],
  [55, 8, "Auditoría interna", "Una auditoría interna aprobada no es un destino: es una foto de hoy.", 9],
  [56, 8, "Lo que se mide", "Lo que se mide se puede mejorar, y lo que se mejora se puede sostener.", 9],
  // SC09 · Cierre
  [57, 9, "Todo el equipo", "Seguridad no es un departamento: es la forma en que trabaja toda la planta.", 9],
  [58, 9, "Quien tenés al lado", "Cada persona que entra a la planta cuida también a quien tiene al lado.", 9],
  [59, 9, "Reglas que no se negocian", "Los turnos cambian, los equipos rotan, pero las reglas de seguridad nunca se negocian.", 9],
  [60, 9, "Frená si dudás", "Frená cuando dudes: detener una tarea a tiempo vale más que cualquier plazo.", 9],
  [61, 9, "Mañana a las tres", "Lo que aprendiste hoy se aplica mañana a las tres de la mañana, cuando nadie mira.", 9],
  [62, 9, "El marco", "La ISO 45001 te da el marco, pero el cuidado diario lo ponés vos.", 9],
  [63, 9, "Cuidarte", "Cuidarte y cuidar a tus compañeros es parte del trabajo, no un extra.", 9],
  [64, 9, "Volver a casa", "Volvé a casa cada día: esa es la única meta que no admite excepciones.", 9],
];

/**
 * Planos de las tomas sin plano propio. Reparte para llegar a la distribución objetivo 15/35/30/20
 * (generales / medios / primeros planos / detalles) sin repetir el mismo plano más de 2 veces seguidas.
 * Es determinista: no usa azar.
 */
const SHOT_STRINGS = {
  general: ["General 24mm"],
  medio: ["Plano medio 50mm", "Seguimiento 35mm"],
  primer: ["Primer plano 85mm"],
  detalle: ["Detalle 100mm"],
} as const;
type ShotKey = keyof typeof SHOT_STRINGS;
const QUOTA: Record<ShotKey, number> = { general: 9, medio: 22, primer: 19, detalle: 12 };

function classOf(shot: string): ShotKey | null {
  const l = shot.toLowerCase();
  if (l.includes("inserto")) return null;
  if (l.includes("primer")) return "primer";
  if (l.includes("detalle")) return "detalle";
  if (l.includes("medio") || l.includes("seguimiento")) return "medio";
  return "general";
}

function assignShots(input: Row[]): string[] {
  const remaining = { ...QUOTA };
  for (const r of input) {
    const k = r[5] ? classOf(r[5]) : null;
    if (k) remaining[k]--;
  }
  const out: string[] = [];
  let medioToggle = 0;
  const order: ShotKey[] = ["medio", "primer", "detalle", "general"];
  for (const r of input) {
    if (r[5]) {
      out.push(r[5]);
      continue;
    }
    const prev2 = out.slice(-2);
    const pick = order
      .filter((k) => remaining[k] > 0)
      .sort((x, y) => remaining[y] - remaining[x])
      .find((k) => {
        const str = SHOT_STRINGS[k][k === "medio" ? medioToggle % 2 : 0];
        return !(prev2.length === 2 && prev2[0] === str && prev2[1] === str);
      });
    const key = pick ?? "general";
    const str = SHOT_STRINGS[key][key === "medio" ? medioToggle % 2 : 0];
    if (key === "medio") medioToggle++;
    remaining[key]--;
    out.push(str);
  }
  return out;
}

const SHOTS = assignShots(rows);

export const TAKE_SEEDS: TakeSeed[] = rows.map(([n, scene, title, narration, seconds], i) => ({
  n,
  scene,
  module: M[scene],
  title,
  narration,
  seconds,
  shot: SHOTS[i],
}));
