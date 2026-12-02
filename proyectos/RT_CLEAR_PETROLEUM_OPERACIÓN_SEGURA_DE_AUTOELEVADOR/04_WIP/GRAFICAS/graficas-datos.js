const MODS = [['Antes de mover el equipo',[4,6,9,18,21]],['En movimiento',[27,30,32]],['Estacionamiento y cierre',[36,38]]];
const G = {
  4:{label:'Camino libre',items:[{type:'key',kicker:'Antes de moverte',title:'¿Camino libre?',at:/cómo/,pos:'br'}]},
  6:{label:'Autorización',items:[{type:'key',kicker:'Para conducir',title:'Autorización del empleador',at:/para/,pos:'bl'}]},
  9:{label:'Control diario',items:[{type:'key',kicker:'Al empezar el turno',title:'Control diario · RO-43',at:/al empezar/,pos:'br'}]},
  18:{label:'Aviso de retroceso',items:[{type:'key',kicker:'Aviso de retroceso',title:'Luz y sonido',at:/aviso/,pos:'br'}]},
  21:{label:'Tabla de carga',items:[{type:'key',kicker:'Capacidad del equipo',title:'Consultá la tabla de carga',at:/consultá/,pos:'bl'}]},
  27:{label:'En reversa',items:[{type:'key',kicker:'Si la carga tapa el frente',title:'Circulá en reversa',at:/si la carga/,pos:'bl'}]},
  30:{label:'Sin giros',items:[{type:'alert',kicker:'En una rampa',title:'Sin giros',at:/rampa/,pos:'br'}]},
  32:{label:'Sin pasajeros',items:[{type:'alert',kicker:'Autoelevador',title:'Sin pasajeros',at:/autoelevador/,pos:'bl'}]},
  36:{label:'Freno de estacionamiento',items:[{type:'key',kicker:'Antes de bajar',title:'Freno de estacionamiento',at:/aplicá/,pos:'br'}]},
  38:{label:'Frená y comprobalo',items:[{type:'end',big:['Frená y comprobalo'],sub:'Si no ves el recorrido',at:/si no ves/}]}
};
