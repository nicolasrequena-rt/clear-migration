const MODS = [['Antes de mover el equipo',[4,6,9,12,13,16,18,21,22]],['En movimiento',[25,27,29,30,32,33]],['Estacionamiento y cierre',[35,36,38]]];
const G = {
  12:{label:'Fijación de las horquillas',items:[{type:'key',kicker:'Antes de arrancar',title:'Revisá la fijación',at:/revisá/,pos:'bl'}]},
  13:{label:'Pérdida detectada',items:[{type:'alert',kicker:'Si encontrás una pérdida',title:'Detené el arranque',at:/si encontrás/,pos:'br'}]},
  16:{label:'Cinturón',items:[{type:'key',kicker:'Durante la maniobra',title:'Cinturón abrochado',at:/el cinturón/,pos:'tl'}]},
  22:{label:'Falta el dato',items:[{type:'alert',kicker:'Si falta el dato',title:'La carga espera',at:/si falta/,pos:'bl'}]},
  25:{label:'Antes de retroceder',items:[{type:'key',kicker:'Antes de retroceder',title:'Comprobá el recorrido',at:/antes/,pos:'bl'}]},
  29:{label:'Zona de descarga',items:[{type:'alert',kicker:'Zona de descarga',title:'Nadie debajo de la carga',at:/nadie/,pos:'tl'}]},
  33:{label:'Celular guardado',items:[{type:'key',kicker:'Mientras conducís',title:'Celular guardado',at:/el celular/,pos:'br'}]},
  35:{label:'Al estacionar',items:[{type:'key',kicker:'Al estacionar',title:'Horquillas al piso',at:/al estacionar/,pos:'tl'}]},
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

