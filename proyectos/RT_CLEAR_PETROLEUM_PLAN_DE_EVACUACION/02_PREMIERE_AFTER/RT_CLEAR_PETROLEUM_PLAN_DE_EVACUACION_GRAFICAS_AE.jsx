// RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION - GRAFICAS PARA AFTER EFFECTS
// Roger That x Clear Petroleum
//
// COMO USARLO (en After Effects, no en Premiere):
//   Archivo > Scripts > Ejecutar archivo de script...   (File > Scripts > Run Script File...)
//   y elegir este .jsx. Tiene que estar en la carpeta 02_PREMIERE_AFTER del proyecto.
//
// QUE ARMA:
//   - 1 precomposicion por toma con grafica (GFX_T10, GFX_T13...) en la carpeta 01_GRAFICAS_POR_TOMA.
//     Todo es nativo y editable: textos, formas y logo vectorial, sin imagenes.
//   - 1 composicion maestra CLEAR_PLAN_EVACUACION_GRAFICAS_V01 (1920x1080, 24 fps) con las graficas
//     colocadas en el mismo tiempo que EDIT_V03 de Premiere, mas los clips Kling (capas guia, no se
//     renderizan) y la VO por toma como referencia.
//   - Las graficas se renderizan con canal alfa (ProRes 4444) para ponerlas sobre el edit.
//
// TIPOGRAFIA: Montserrat (ExtraBold, Bold, SemiBold, Medium) instalada en el sistema.
// COLORES: rojo Pantone 1805C #D41920 y azul petroleo Pantone 5463C #003745 (manual de marca).
//
// OPCIONES: mas abajo, IMPORT_FOOTAGE e IMPORT_VO (true/false).
#target aftereffects

/* ---- datos de las tomas ---- */
var LEAD=0.30, TAIL=0.60;
var DUR=[1.92,3.84,2.16,2.88,3.76,3.12,2.64,5.04,4.56,4.96,3.84,4.4,5.04,3.92,3.92,5.44,4.08,9.28,6,5.28,4.88,5.76,6.4,5.84,4.72,5.2,4.64,5.2,5.04,4.4,4,4.4,5.6,4.96,4.08,4.56,4.56,3.6,3.52,3.92,4.72,3.6,4.96,4.32,4.24,3.92,3.6,4.24,6.96,6.4,5.52,7.36,4.16,6.48,6.32,4.16,3.84,3.92,4.16,6.32,7.36,4.24,3.36];
var SEC=[3,4,3,4,4,4,4,4,4,5,4,4,5,4,4,5,4,6,4,4,4,6,5,5,4,5,4,4,4,5,4,4,5,5,4,4,4,4,4,4,5,4,4,4,4,5,4,5,5,5,4,5,4,5,4,4,4,4,4,5,5,5,4];
var VO={1:"Son las tres de la ma\u00f1ana.",2:"Yamila tiene veintitr\u00e9s a\u00f1os y duerme en el campamento.",3:"De pronto, suena la alarma.",4:"Por debajo de la puerta entra humo gris.",5:"Y Yamila, sentada en la cama, no sabe qu\u00e9 hacer.",6:"Pero hace unos d\u00edas alguien le mostr\u00f3 el plan.",7:"Sigui\u00f3 las flechas verdes hasta la salida.",8:"Esta vez, el plan funcion\u00f3. Pero casi nadie lo logra.",9:"Gabriela, de HSE, se lo hab\u00eda explicado la primera semana.",10:"Un plan de contingencias controla la emergencia y minimiza sus consecuencias.",11:"Tiene una estructura estrat\u00e9gica y operativa para responder.",12:"Ante una emergencia, la gente reacciona con p\u00e1nico y gritos.",13:"En un incendio, el 94% no usa las salidas de emergencia.",14:"Y el 87% ni siquiera intenta usarlas.",15:"Por eso existe el plan: para que no tengas que improvisar.",16:"Cuidar a visitantes y colaboradores, mejorar la seguridad, proteger los bienes.",17:"Cumplir la ley y analizar las amenazas de cada instalaci\u00f3n.",18:"Lo respaldan la Ley 19.587, el Decreto 351/79 y la ISO 45001.",19:"Tres palabras para entender el plan: contingencia, emergencia y evacuaci\u00f3n.",20:"Contingencia: algo posible, no deseado, con potencial de da\u00f1o.",21:"Emergencia: un suceso s\u00fabito que ya ocurri\u00f3 y produce da\u00f1o.",22:"Evacuar: llevar personas de una zona de mayor amenaza a otra de menor peligro.",23:"Hay once contingencias posibles: incendio, explosi\u00f3n, derrames, fugas de gas.",24:"Accidentes de tr\u00e1nsito, emergencia m\u00e9dica, descontrol de pozo, clima extremo.",25:"Y por \u00faltimo: incidentes especiales, conflictos y sabotaje.",26:"Cada contingencia se mide por su magnitud: baja, media o alta.",27:"Baja: sin asistencia m\u00e9dica, y la persona sigue trabajando.",28:"Media: necesita asistencia m\u00e9dica y no puede retomar sus tareas.",29:"Alta: interviene Emergencias M\u00e9dicas; no puede valerse por s\u00ed misma.",30:"Tres etapas: el antes, el durante y el despu\u00e9s.",31:"El antes es el escudo, cuando todo est\u00e1 en calma.",32:"Primero: identificar qu\u00e9 puede fallar, como un incendio.",33:"Luego, asignar roles claros: qui\u00e9n lidera, qui\u00e9n llama, qui\u00e9n comunica.",34:"Y simulacros: practicar de verdad cada escenario posible y mejorarlo.",35:"Yamila lo practic\u00f3. Y su cuerpo lo record\u00f3.",36:"Durante: apenas se detecta algo anormal, se activa la alarma.",37:"Se eval\u00faa la gravedad: protocolo leve, moderado o severo.",38:"Se contiene, y lo primero es evacuar a todos.",39:"Y tambi\u00e9n: usar extintores y cortar el gas.",40:"Se comunica a los equipos, para evitar rumores y p\u00e1nico.",41:"Si supera la capacidad interna, se da acceso a los servicios p\u00fablicos.",42:"Pasado el peligro, empieza el regreso a la normalidad.",43:"Se eval\u00faan los da\u00f1os: infraestructura, equipos, datos.",44:"Se restauran primero los servicios cr\u00edticos, y luego los dem\u00e1s.",45:"Los roles de emergencia se desactivan: vuelve el mando habitual.",46:"Se re\u00fane al equipo: \u00bfqu\u00e9 funcion\u00f3 y qu\u00e9 fall\u00f3?",47:"Se actualiza el plan, y el ciclo vuelve a empezar.",48:"Yamila vuelve a casa. El camino tambi\u00e9n se cuida.",49:"Un accidente in it\u00ednere es un hecho s\u00fabito y violento, en el trayecto directo entre tu casa y el trabajo.",50:"Primero: el recorrido debe ser el normal y habitual, sin pausas largas por intereses personales.",51:"Segundo: el trayecto va de tu casa al trabajo, o del trabajo a tu casa.",52:"Tercero: solo se aceptan tres desv\u00edos. Estudio, otro trabajo, o un familiar directo enfermo.",53:"Y todo desv\u00edo se avisa antes y por escrito al empleador.",54:"Las causas de estos accidentes pueden ser t\u00e9cnicas: el veh\u00edculo, la ruta o la se\u00f1alizaci\u00f3n.",55:"O pueden ser humanas: el celular, el apuro, el cansancio o el exceso de confianza.",56:"Por eso, respet\u00e1 las normas de tr\u00e1nsito y tu rol en la v\u00eda.",57:"Us\u00e1 siempre casco, luces y chaleco reflectivo.",58:"Y antes de salir, informate del tr\u00e1nsito y del transporte.",59:"Mientras manej\u00e1s, evit\u00e1 las distracciones: guard\u00e1 el celular.",60:"Error: quedarte paralizado. Correcto: seguir la salida y el plan.",61:"Error: sin casco y con celular. Correcto: casco puesto y celular guardado.",62:"Cuando suena la alarma, no se improvisa: se ejecuta el plan.",63:"Conoc\u00e9 el plan hoy, para no improvisar ma\u00f1ana."};

var G={
1:{scrim:'full',items:[{type:'clock',time:['03','00'],label:'De la ma\u00f1ana',at:/tres/,pos:'c'}]},
8:{items:[{type:'statement',kicker:'Esta vez',lines:[{t:'El plan funcion\u00f3',c:'w',at:/plan/},{t:'Casi nadie lo logra',c:'r',at:/casi/}],pos:'bl'}]},
10:{items:[{type:'key',kicker:'\u00bfQu\u00e9 es?',title:'Plan de contingencias',sub:'Controla la emergencia y minimiza sus consecuencias',at:/plan/,subAt:/controla/,pos:'bl'}]},
11:{items:[{type:'list',kicker:'Estructura',rows:[{t:'Estrat\u00e9gica',at:/estrat/},{t:'Operativa',at:/operativa/}],pos:'bl'}]},
13:{scrim:'r',items:[{type:'stat',kind:'ring',value:94,suffix:'%',label:'No usa las salidas',at:/94/,pos:'cr'}]},
14:{scrim:'r',items:[{type:'stat',kind:'ring',value:87,suffix:'%',label:'Ni siquiera intenta usarlas',at:/87/,pos:'cr'}]},
15:{items:[{type:'statement',kicker:'Por eso existe el plan',lines:[{t:'Para que no tengas',c:'w',at:/para que/},{t:'que improvisar',c:'r',at:/improvisar/}],pos:'bl'}]},
16:{items:[{type:'list',kicker:'Objetivos',rows:[{t:'Visitantes y colaboradores',at:/visitantes/},{t:'Seguridad',at:/seguridad/},{t:'Bienes',at:/bienes/}],pos:'bl'}]},
17:{items:[{type:'list',kicker:'Adem\u00e1s',rows:[{t:'Cumplimiento legal',at:/ley/},{t:'An\u00e1lisis de amenazas',at:/amenazas/}],pos:'bl'}]},
18:{items:[{type:'badges',kicker:'Respaldo legal',cards:[{k:'Ley',v:'19.587',at:/ley/},{k:'Decreto',v:'351/79',at:/decreto/},{k:'Norma ISO',v:'45001',at:/iso/}],pos:'bl'}]},
19:{items:[{type:'list',kicker:'Tres palabras clave',rows:[{n:1,t:'Contingencia',at:/contingencia/},{n:2,t:'Emergencia',at:/emergencia/},{n:3,t:'Evacuaci\u00f3n',at:/evacuaci/}],pos:'bl'}]},
20:{items:[{type:'key',kicker:'Concepto 1',title:'Contingencia',sub:'Algo posible, no deseado, con potencial de da\u00f1o',at:/contingencia/,subAt:/algo/,pos:'bl'}]},
21:{items:[{type:'key',kicker:'Concepto 2',title:'Emergencia',sub:'Un suceso s\u00fabito que ya ocurri\u00f3 y produce da\u00f1o',at:/emergencia/,subAt:/suceso/,pos:'bl'}]},
22:{items:[{type:'key',kicker:'Concepto 3',title:'Evacuaci\u00f3n',sub:'De una zona de mayor amenaza a otra de menor peligro',at:/evacuar/,subAt:/llevar/,pos:'bl'}]},
23:{items:[{type:'tags',kicker:'11 contingencias posibles \u00b7 1 a 4',tags:[{t:'Incendio',at:/incendio/},{t:'Explosi\u00f3n',at:/explosi/},{t:'Derrames',at:/derrames/},{t:'Fugas de gas',at:/fugas/}],pos:'bl'}]},
24:{items:[{type:'tags',kicker:'5 a 8',tags:[{t:'Accidentes de tr\u00e1nsito',at:/accidentes/},{t:'Emergencia m\u00e9dica',at:/m[e\u00e9]dica/},{t:'Descontrol de pozo',at:/descontrol/},{t:'Clima extremo',at:/clima/}],pos:'bl'}]},
25:{items:[{type:'tags',kicker:'9 a 11',tags:[{t:'Incidentes especiales',at:/incidentes/},{t:'Conflictos',at:/conflictos/},{t:'Sabotaje',at:/sabotaje/}],pos:'bl'}]},
26:{items:[{type:'meter',kicker:'Magnitud',mode:'build',at:[/baja/,/media/,/alta/],pos:'bl'}]},
27:{items:[{type:'meter',kicker:'Magnitud',mode:'on',active:0,desc:'Sin asistencia m\u00e9dica \u00b7 la persona sigue trabajando',at:[/baja/],pos:'bl'}]},
28:{items:[{type:'meter',kicker:'Magnitud',mode:'on',active:1,desc:'Necesita asistencia m\u00e9dica \u00b7 no retoma sus tareas',at:[/media/],pos:'bl'}]},
29:{items:[{type:'meter',kicker:'Magnitud',mode:'on',active:2,desc:'Interviene Emergencias M\u00e9dicas \u00b7 no puede valerse por s\u00ed misma',at:[/alta/],pos:'bl'}]},
30:{scrim:'full',items:[{type:'stages',pos:'bc'}]},
31:{stage:[0,1],items:[{type:'key',kicker:'Preparaci\u00f3n',title:'El antes es el escudo',sub:'Cuando todo est\u00e1 en calma',at:/antes/,subAt:/cuando/,pos:'bl'}]},
32:{stage:[0,0],items:[{type:'key',kicker:'Antes \u00b7 1',title:'Identificar riesgos',sub:'Qu\u00e9 puede fallar, como un incendio',at:/identificar/,subAt:/qu[e\u00e9] puede/,pos:'bl'}]},
33:{stage:[0,0],items:[{type:'list',kicker:'Antes \u00b7 2 \u00b7 Roles claros',rows:[{t:'Qui\u00e9n lidera',at:/lidera/},{t:'Qui\u00e9n llama',at:/llama/},{t:'Qui\u00e9n comunica',at:/comunica/}],pos:'bl'}]},
34:{stage:[0,0],items:[{type:'key',kicker:'Antes \u00b7 3',title:'Simulacros',sub:'Practicar cada escenario y mejorarlo',at:/simulacros/,subAt:/practicar/,pos:'bl'}]},
35:{stage:[0,0],items:[{type:'statement',lines:[{t:'Yamila lo practic\u00f3',c:'w',at:/yamila/},{t:'Su cuerpo lo record\u00f3',c:'r',at:/cuerpo/}],pos:'bl'}]},
36:{stage:[1,1],items:[{type:'key',tone:'red',kicker:'Durante \u00b7 1',title:'Alarma',sub:'Se activa apenas se detecta algo anormal',at:/alarma/,subAt:/apenas/,pos:'bl'}]},
37:{stage:[1,0],items:[{type:'tags',kicker:'Evaluar la gravedad',tags:[{t:'Leve',at:/leve/},{t:'Moderado',at:/moderado/},{t:'Severo',at:/severo/}],pos:'bl'}]},
38:{stage:[1,0],items:[{type:'key',tone:'red',kicker:'Durante \u00b7 3',title:'Evacuar',sub:'Lo primero: sacar a todos',at:/evacuar/,subAt:/primero/,pos:'bl'}]},
39:{stage:[1,0],items:[{type:'list',kicker:'Contener',rows:[{t:'Extintores',at:/extintores/},{t:'Corte de gas',at:/gas/}],pos:'bl'}]},
40:{stage:[1,0],items:[{type:'key',kicker:'Durante \u00b7 5',title:'Comunicaci\u00f3n',sub:'Evita rumores y p\u00e1nico',at:/comunica/,subAt:/evitar/,pos:'bl'}]},
41:{stage:[1,0],items:[{type:'key',kicker:'Durante \u00b7 6',title:'Coordinaci\u00f3n externa',sub:'Acceso a los servicios p\u00fablicos',at:/acceso/,subAt:/p[u\u00fa]blicos/,pos:'bl'}]},
42:{stage:[2,1],items:[{type:'key',kicker:'Recuperaci\u00f3n',title:'Regreso a la normalidad',sub:'Pasado el peligro',at:/regreso/,subAt:/pasado/,pos:'bl'}]},
43:{stage:[2,0],items:[{type:'key',kicker:'Despu\u00e9s \u00b7 1',title:'Evaluar da\u00f1os',sub:'Infraestructura \u00b7 equipos \u00b7 datos',at:/eval[u\u00fa]an/,subAt:/infra/,pos:'bl'}]},
44:{stage:[2,0],items:[{type:'key',kicker:'Despu\u00e9s \u00b7 2',title:'Restaurar',sub:'Primero los servicios cr\u00edticos',at:/restauran/,subAt:/primero/,pos:'bl'}]},
45:{stage:[2,0],items:[{type:'key',kicker:'Despu\u00e9s \u00b7 3',title:'Transici\u00f3n de mando',sub:'Se desactivan los roles de emergencia',at:/roles/,subAt:/desactivan/,pos:'bl'}]},
46:{stage:[2,0],items:[{type:'key',kicker:'Despu\u00e9s \u00b7 4',title:'Lecciones aprendidas',sub:'\u00bfQu\u00e9 funcion\u00f3 y qu\u00e9 fall\u00f3?',at:/re\u00fane|reune/,subAt:/qu[e\u00e9] funcion/,pos:'bl'}]},
47:{stage:[2,0],items:[{type:'key',kicker:'Despu\u00e9s \u00b7 5',title:'Actualizar el plan',sub:'Y el ciclo vuelve a empezar',at:/actualiza/,subAt:/ciclo/,pos:'bl'}]},
48:{scrim:'full',items:[{type:'statement',kicker:'M\u00f3dulo 4',lines:[{t:'In \u00edtinere',c:'r',at:/camino|vuelve/},{t:'El camino tambi\u00e9n se cuida',c:'w',sm:1,at:/camino/}],pos:'bl'}]},
49:{items:[{type:'key',kicker:'Accidente in \u00edtinere',title:'Hecho s\u00fabito y violento',sub:'En el trayecto directo casa\u2013trabajo',at:/s[u\u00fa]bito/,subAt:/trayecto/,pos:'bl'},{type:'badges',cards:[{k:'Ley',v:'24.557 \u00b7 Art. 6',at:/s[u\u00fa]bito/}],pos:'tr'}]},
50:{items:[{type:'list',kicker:'Para que cuente como in \u00edtinere',rows:[{n:1,t:'Recorrido normal y habitual',at:/primero/}],pos:'bl'}]},
51:{items:[{type:'list',kicker:'Para que cuente como in \u00edtinere',rows:[{n:2,t:'De casa al trabajo, o al rev\u00e9s',at:/segundo/}],pos:'bl'}]},
52:{items:[{type:'list',kicker:'Para que cuente como in \u00edtinere',rows:[{n:3,t:'Solo tres desv\u00edos',at:/tercero/},{sm:1,t:'Estudio',at:/estudio/},{sm:1,t:'Otro trabajo',at:/otro/},{sm:1,t:'Familiar directo enfermo',at:/familiar/}],pos:'bl'}]},
53:{items:[{type:'key',kicker:'Siempre',title:'Aviso por escrito',sub:'Antes, al empleador',at:/escrito/,subAt:/empleador/,pos:'bl'}]},
54:{items:[{type:'key',kicker:'Causas',title:'T\u00e9cnicas',sub:'El veh\u00edculo \u00b7 la ruta \u00b7 la se\u00f1alizaci\u00f3n',at:/t[e\u00e9]cnicas/,subAt:/veh[i\u00ed]culo/,pos:'bl'}]},
55:{items:[{type:'key',kicker:'Causas',title:'Humanas',sub:'Celular \u00b7 apuro \u00b7 cansancio \u00b7 exceso de confianza',at:/humanas/,subAt:/celular/,pos:'bl'}]},
56:{items:[{type:'key',kicker:'Respet\u00e1',title:'Normas de tr\u00e1nsito',sub:'Y tu rol en la v\u00eda',at:/normas/,subAt:/rol/,pos:'bl'}]},
57:{items:[{type:'list',kicker:'Us\u00e1 siempre',rows:[{t:'Casco',at:/casco/},{t:'Luces',at:/luces/},{t:'Chaleco reflectivo',at:/chaleco/}],pos:'bl'}]},
58:{items:[{type:'key',kicker:'Planific\u00e1',title:'Antes de salir',sub:'Informate del tr\u00e1nsito y del transporte',at:/antes/,subAt:/informate/,pos:'bl'}]},
59:{items:[{type:'key',tone:'red',kicker:'Evit\u00e1 distracciones',title:'Celular guardado',sub:'Atenci\u00f3n total en el camino',at:/celular/,subAt:/evit/,pos:'bl'}]},
60:{items:[{type:'compare',bad:'Quedarte paralizado',ok:'Seguir la salida y el plan',atBad:/error/,atOk:/correcto/,pos:'cl'}]},
61:{items:[{type:'compare',bad:'Sin casco y con celular',ok:'Casco puesto y celular guardado',atBad:/error/,atOk:/correcto/,pos:'cl'}]},
62:{scrim:'full',items:[{type:'statement',kicker:'Cuando suena la alarma',lines:[{t:'No se improvisa',c:'w',at:/no se/},{t:'Se ejecuta el plan',c:'r',at:/ejecuta/}],pos:'bl'}]},
63:{items:[{type:'end',at:/conoc/}]}
};

/* ---- logo vectorial ---- */
var LOGO=[{c:0,sp:[{v:[[32.764,64.498],[17.542,26.515],[17.494,26.563],[10.411,36.108],[5.412,50.787],[23.409,75.557]],i:[[-2.186,5.112],[0.995,14.692],[0,0],[1.276,-1.848],[0,-4.595],[-10.721,-3.296]],o:[[1.887,-10.171],[0,0],[-3.097,4.074],[-3.484,5.043],[0,12.267],[3.411,-1.987]]}]},{c:1,sp:[{v:[[54.458,35.991],[32.475,7.114],[26.546,14.765],[31.377,44.008],[33.796,61.603],[32.765,64.498],[23.41,75.557],[23.595,75.614],[32.475,76.885],[59.538,50.787]],i:[[3.528,5.082],[0,0],[3.388,-4.386],[-9.108,-15.853],[1.461,-5.195],[0.397,-0.93],[3.411,-1.987],[-0.063,-0.019],[-3.143,0],[0,15.481]],o:[[-3.99,-5.749],[0,0],[-3.534,5.705],[3.623,6.307],[-0.282,1.003],[-2.187,5.112],[0.062,0.019],[2.757,0.826],[15.481,0],[0,-4.631]]}]},{c:0,sp:[{v:[[144.978,43.069],[156.973,43.069],[156.371,41.496],[155.444,39.968],[154.124,38.834],[152.34,38.391],[144.978,38.391],[144.978,29.5],[158.548,29.5],[158.548,24.73],[138.355,24.73],[138.355,58.402],[159.29,58.402],[159.29,53.63],[144.978,53.63]],i:[[0,0],[0,0],[0.246,0.556],[0.371,0.462],[0.509,0.293],[0.681,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],o:[[0,0],[-0.155,-0.492],[-0.246,-0.556],[-0.37,-0.464],[-0.51,-0.295],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]]}]},{c:0,sp:[{v:[[126.307,56.721],[125.337,55.118],[123.952,53.93],[122.084,53.469],[114.735,53.469],[114.735,24.73],[108.065,24.73],[108.065,58.401],[126.87,58.401],[126.834,58.371],[126.938,58.371]],i:[[0.26,0.585],[0.388,0.488],[0.536,0.307],[0.714,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],o:[[-0.258,-0.581],[-0.389,-0.483],[-0.533,-0.306],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-0.161,-0.517]]}]},{c:0,sp:[{v:[[179.89,24.73],[167.803,58.401],[174.657,58.401],[182.994,33.345],[183.364,31.631],[183.781,33.438],[187.717,45.434],[188.273,46.358],[187.578,46.266],[184.059,46.266],[182.299,46.73],[181.001,47.888],[180.053,49.439],[179.428,51.038],[189.477,51.038],[191.932,58.401],[198.462,58.401],[186.375,24.73]],i:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0.494,-0.309],[0.372,-0.462],[0.263,-0.57],[0.154,-0.494],[0,0],[0,0],[0,0],[0,0]],o:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-0.678,0],[-0.493,0.309],[-0.369,0.464],[-0.264,0.573],[0,0],[0,0],[0,0],[0,0],[0,0]]}]},{c:0,sp:[{v:[[232.989,54.024],[231.832,49.948],[230.465,46.384],[228.289,43.533],[227.778,43.257],[227.27,43.026],[228.566,42.517],[231.902,39.229],[233.151,34.41],[232.108,30.035],[229.261,26.792],[225.046,24.776],[219.906,24.081],[217.543,24.129],[215.251,24.289],[212.633,24.616],[209.345,25.147],[209.345,58.402],[216.015,58.402],[216.015,29.132],[217.08,29.015],[217.959,28.923],[218.817,28.874],[219.906,28.852],[222.431,29.269],[224.467,30.428],[225.833,32.185],[226.343,34.41],[225.973,36.494],[224.978,38.186],[223.601,39.288],[223.238,39.406],[220.545,40.14],[219.225,41.275],[218.3,42.805],[217.698,44.379],[221.599,44.379],[222.082,44.554],[224.119,47.191],[225.417,50.712],[226.46,54.626],[227.778,58.402],[234.588,58.402]],i:[[0.385,1.437],[0.385,1.281],[0.523,1.095],[0.924,0.804],[0.216,0.091],[0.122,0.06],[0,0],[-0.835,1.357],[0,1.853],[0.695,1.279],[1.204,0.881],[1.604,0.466],[1.822,0],[0.74,-0.03],[0.787,-0.075],[0.957,-0.14],[1.234,-0.215],[0,0],[0,0],[0,0],[-0.31,0.046],[-0.278,0.015],[-0.293,0.018],[-0.433,0],[-0.789,-0.278],[-0.572,-0.494],[-0.34,-0.676],[0,-0.802],[0.246,-0.649],[0.416,-0.479],[0.52,-0.285],[0,0],[0.51,-0.291],[0.373,-0.464],[0.245,-0.556],[0.155,-0.492],[0,0],[-0.05,0.005],[-0.493,-1.079],[-0.371,-1.265],[-0.325,-1.343],[-0.555,-1.174],[0,0]],o:[[-0.386,-1.435],[-0.386,-1.281],[-0.526,-1.098],[-0.125,-0.09],[-0.215,-0.094],[0,0],[1.389,-0.836],[0.833,-1.362],[0,-1.635],[-0.693,-1.282],[-1.204,-0.879],[-1.606,-0.462],[-0.834,0],[-0.74,0.03],[-0.789,0.079],[-0.957,0.137],[0,0],[0,0],[0,0],[0.4,-0.033],[0.309,-0.048],[0.279,-0.015],[0.292,-0.013],[0.895,0],[0.786,0.279],[0.571,0.493],[0.34,0.682],[0,0.743],[-0.247,0.65],[-0.397,0.454],[0,0],[0,0],[-0.508,0.294],[-0.369,0.464],[-0.246,0.555],[0,0],[0.238,0.108],[0.865,0.679],[0.494,1.082],[0.371,1.269],[0.322,1.347],[0,0],[-0.681,-1.483]]}]},{c:0,sp:[{v:[[81.705,32.908],[85.086,30.06],[89.903,28.972],[92.914,29.202],[96.386,30.037],[98.055,25.775],[93.84,24.571],[89.903,24.201],[82.4,25.567],[76.749,29.296],[73.206,34.83],[71.98,41.614],[73.161,48.446],[76.634,53.98],[82.261,57.686],[89.903,59.031],[93.909,58.497],[98.055,56.9],[96.341,52.686],[89.903,54.259],[85.086,53.194],[81.705,50.346],[79.69,46.293],[79.02,41.614],[79.69,36.937]],i:[[-0.895,1.173],[-1.358,0.725],[-1.852,0],[-0.959,-0.153],[-1.358,-0.401],[0,0],[1.327,0.249],[1.297,0],[2.224,-0.911],[1.544,-1.575],[0.819,-2.112],[0,-2.406],[-0.788,-2.114],[-1.529,-1.575],[-2.222,-0.896],[-2.872,0],[-1.374,0.355],[-1.389,0.709],[0,0],[2.069,0],[1.359,0.711],[0.895,1.19],[0.449,1.514],[0,1.605],[-0.447,1.515]],o:[[0.895,-1.173],[1.359,-0.724],[1.05,0],[0.957,0.157],[0,0],[-1.483,-0.556],[-1.329,-0.246],[-2.778,0],[-2.222,0.91],[-1.545,1.573],[-0.817,2.116],[0,2.441],[0.787,2.117],[1.528,1.575],[2.223,0.896],[1.297,0],[1.373,-0.354],[0,0],[-2.223,1.049],[-1.852,0],[-1.358,-0.71],[-0.895,-1.188],[-0.447,-1.513],[0,-1.605],[0.449,-1.513]]}]},{c:0,sp:[{v:[[84.292,67.047],[83.929,68.715],[82.96,69.982],[81.581,70.829],[79.969,71.22],[79.075,71.229],[78.087,71.053],[78.339,70.503],[78.674,69.972],[79.121,69.562],[79.69,69.358],[80.416,69.124],[81.004,68.621],[81.404,67.904],[81.553,67.047],[81.367,66.142],[80.836,65.407],[80.015,64.904],[78.963,64.718],[78.526,64.727],[78.18,64.745],[77.827,64.783],[77.397,64.83],[77.397,76.606],[74.714,76.606],[74.714,63.227],[76.037,63.013],[77.09,62.882],[78.012,62.817],[78.963,62.799],[81.069,63.096],[82.755,63.944],[83.882,65.277]],i:[[0,-0.659],[0.242,-0.491],[0.403,-0.354],[0.516,-0.211],[0.559,-0.049],[0.311,0.02],[0.348,0.099],[-0.094,0.193],[-0.131,0.162],[-0.168,0.112],[-0.212,0.025],[-0.223,0.13],[-0.168,0.206],[-0.099,0.274],[0,0.298],[0.123,0.28],[0.229,0.211],[0.317,0.124],[0.385,0],[0.117,-0.007],[0.113,-0.006],[0.123,-0.019],[0.162,-0.013],[0,0],[0,0],[0,0],[-0.385,0.056],[-0.317,0.031],[-0.298,0.013],[-0.336,0],[-0.646,-0.198],[-0.478,-0.367],[-0.273,-0.523]],o:[[0,0.622],[-0.242,0.491],[-0.404,0.353],[-0.516,0.212],[-0.286,0.026],[-0.311,-0.018],[0.074,-0.174],[0.093,-0.192],[0.13,-0.161],[0.168,-0.111],[0.26,-0.026],[0.224,-0.129],[0.167,-0.205],[0.099,-0.273],[0,-0.324],[-0.125,-0.279],[-0.23,-0.211],[-0.316,-0.124],[-0.174,0],[-0.119,0.007],[-0.111,0.008],[-0.125,0.019],[0,0],[0,0],[0,0],[0.498,-0.087],[0.385,-0.056],[0.317,-0.031],[0.299,-0.012],[0.757,0],[0.645,0.2],[0.478,0.367],[0.274,0.521]]}]},{c:0,sp:[{v:[[96.218,70.438],[96.46,69.804],[96.833,69.19],[97.364,68.733],[98.081,68.556],[100.336,68.556],[100.336,70.438]],i:[[0,0],[-0.099,0.224],[-0.149,0.186],[-0.205,0.118],[-0.273,0],[0,0],[0,0]],o:[[0.062,-0.199],[0.099,-0.223],[0.149,-0.186],[0.205,-0.118],[0,0],[0,0],[0,0]]},{v:[[92.846,63.059],[100.97,63.059],[100.97,64.979],[95.51,64.979],[95.51,74.686],[101.268,74.686],[101.268,76.606],[92.846,76.606]],i:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],o:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]]}]},{c:0,sp:[{v:[[108.498,64.978],[108.498,63.059],[118.225,63.059],[118.225,64.978],[114.684,64.978],[114.684,76.605],[112.038,76.605],[112.038,64.978]],i:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],o:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]]}]},{c:0,sp:[{v:[[135.628,66.953],[135.124,68.891],[133.783,70.214],[133.262,70.419],[133.467,70.512],[133.671,70.623],[134.547,71.77],[135.097,73.205],[135.563,74.844],[136.205,76.605],[133.467,76.605],[132.935,75.086],[132.516,73.512],[131.994,72.096],[131.175,71.033],[130.345,71.043],[129.423,70.867],[129.675,70.316],[130.01,69.776],[130.457,69.357],[131.026,69.152],[131.752,68.937],[132.34,68.471],[132.739,67.791],[132.888,66.953],[132.684,66.059],[132.134,65.349],[131.314,64.884],[130.299,64.717],[129.861,64.726],[129.516,64.744],[129.162,64.782],[128.733,64.83],[128.733,76.605],[126.05,76.605],[126.05,63.226],[127.373,63.012],[128.426,62.881],[129.348,62.816],[130.299,62.798],[132.367,63.077],[134.062,63.888],[135.208,65.192]],i:[[0,-0.658],[0.336,-0.546],[0.559,-0.336],[0,0],[-0.087,-0.038],[-0.049,-0.036],[-0.211,-0.441],[-0.156,-0.516],[-0.156,-0.577],[-0.273,-0.597],[0,0],[0.131,0.541],[0.149,0.51],[0.199,0.434],[0.347,0.274],[0.292,0.019],[0.323,0.099],[-0.094,0.193],[-0.131,0.168],[-0.168,0.112],[-0.212,0.025],[-0.224,0.119],[-0.168,0.193],[-0.099,0.262],[0,0.298],[0.137,0.274],[0.23,0.201],[0.317,0.113],[0.36,0],[0.118,-0.006],[0.112,-0.006],[0.124,-0.018],[0.162,-0.014],[0,0],[0,0],[0,0],[-0.385,0.056],[-0.317,0.031],[-0.298,0.013],[-0.336,0],[-0.646,-0.186],[-0.483,-0.355],[-0.279,-0.516]],o:[[0,0.745],[-0.334,0.546],[0,0],[0.049,0.025],[0.086,0.037],[0.373,0.323],[0.211,0.441],[0.155,0.515],[0.154,0.577],[0,0],[-0.224,-0.472],[-0.13,-0.54],[-0.149,-0.51],[-0.199,-0.435],[-0.261,0.026],[-0.291,-0.018],[0.074,-0.175],[0.093,-0.192],[0.13,-0.168],[0.168,-0.113],[0.26,-0.025],[0.224,-0.118],[0.166,-0.192],[0.1,-0.261],[0,-0.322],[-0.137,-0.273],[-0.23,-0.198],[-0.316,-0.112],[-0.175,0],[-0.119,0.007],[-0.111,0.008],[-0.124,0.019],[0,0],[0,0],[0,0],[0.497,-0.087],[0.385,-0.056],[0.317,-0.03],[0.298,-0.012],[0.733,0],[0.646,0.186],[0.485,0.354],[0.28,0.516]]}]},{c:0,sp:[{v:[[150.945,64.698],[149.249,65.109],[148.029,66.227],[147.284,67.867],[147.032,69.823],[147.284,71.714],[148.029,73.354],[149.249,74.509],[150.945,74.947],[152.417,74.602],[153.666,73.606],[154.532,72.003],[154.859,69.823],[154.588,67.783],[153.815,66.161],[152.585,65.09]],i:[[0.609,0],[0.485,-0.274],[0.329,-0.472],[0.168,-0.621],[0,-0.684],[-0.168,-0.615],[-0.329,-0.478],[-0.483,-0.292],[-0.646,0],[-0.472,0.231],[-0.361,0.434],[-0.217,0.633],[0,0.819],[0.18,0.626],[0.336,0.454],[0.485,0.26]],o:[[-0.646,0],[-0.483,0.273],[-0.329,0.472],[-0.168,0.62],[0,0.646],[0.168,0.615],[0.329,0.478],[0.485,0.293],[0.509,0],[0.473,-0.229],[0.36,-0.435],[0.217,-0.633],[0,-0.733],[-0.18,-0.628],[-0.336,-0.452],[-0.485,-0.26]]},{v:[[150.945,76.867],[148.075,76.326],[145.961,74.845],[144.647,72.617],[144.2,69.823],[144.657,67.083],[145.98,64.839],[148.094,63.329],[150.945,62.78],[154.048,63.413],[156.135,65.061],[157.309,67.335],[157.672,69.823],[157.225,72.468],[155.93,74.715],[153.824,76.279]],i:[[1.081,0],[0.833,0.36],[0.577,0.627],[0.298,0.859],[0,1.006],[-0.305,0.857],[-0.578,0.639],[-0.831,0.367],[-1.069,0],[-0.851,-0.422],[-0.541,-0.677],[-0.243,-0.838],[0,-0.819],[0.298,-0.844],[0.565,-0.653],[0.838,-0.391]],o:[[-1.081,0],[-0.832,-0.361],[-0.578,-0.628],[-0.298,-0.856],[0,-0.969],[0.303,-0.856],[0.577,-0.641],[0.833,-0.366],[1.217,0],[0.85,0.422],[0.54,0.678],[0.242,0.839],[0,0.919],[-0.298,0.846],[-0.566,0.652],[-0.838,0.391]]}]},{c:0,sp:[{v:[[165.777,63.059],[168.46,63.059],[168.46,74.686],[173.342,74.686],[173.342,76.605],[165.777,76.605]],i:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],o:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]]}]},{c:0,sp:[{v:[[185.211,70.438],[185.453,69.804],[185.826,69.19],[186.357,68.733],[187.074,68.556],[189.329,68.556],[189.329,70.438]],i:[[0,0],[-0.098,0.224],[-0.149,0.186],[-0.205,0.118],[-0.273,0],[0,0],[0,0]],o:[[0.062,-0.199],[0.099,-0.223],[0.149,-0.186],[0.205,-0.118],[0,0],[0,0],[0,0]]},{v:[[181.839,63.059],[189.963,63.059],[189.963,64.979],[184.503,64.979],[184.503,74.686],[190.261,74.686],[190.261,76.606],[181.839,76.606]],i:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],o:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]]}]},{c:0,sp:[{v:[[204.367,76.867],[202.112,76.512],[200.407,75.469],[199.326,73.764],[198.944,71.426],[198.944,63.059],[201.553,63.059],[201.553,71.704],[201.768,73.065],[202.357,74.081],[203.245,74.724],[204.357,74.947],[205.47,74.724],[206.358,74.081],[206.946,73.065],[207.162,71.704],[207.162,63.059],[209.771,63.059],[209.771,71.426],[209.398,73.661],[208.327,75.385],[206.622,76.484]],i:[[0.832,0],[0.67,0.236],[0.466,0.46],[0.255,0.677],[0,0.882],[0,0],[0,0],[0,0],[-0.144,-0.397],[-0.25,-0.279],[-0.343,-0.149],[-0.398,0],[-0.343,0.149],[-0.249,0.279],[-0.142,0.397],[0,0.51],[0,0],[0,0],[0,0],[0.248,-0.67],[0.465,-0.478],[0.67,-0.254]],o:[[-0.833,0],[-0.671,-0.236],[-0.466,-0.46],[-0.254,-0.677],[0,0],[0,0],[0,0],[0,0.51],[0.143,0.397],[0.249,0.279],[0.343,0.149],[0.399,0],[0.342,-0.149],[0.249,-0.279],[0.143,-0.397],[0,0],[0,0],[0,0],[0,0.82],[-0.249,0.671],[-0.466,0.478],[-0.672,0.255]]}]},{c:0,sp:[{v:[[219.776,63.059],[223.15,63.059],[226.112,73.512],[226.243,74.183],[226.392,73.512],[229.336,63.059],[232.727,63.059],[233.994,76.605],[231.553,76.605],[230.826,66.394],[230.77,65.5],[230.547,66.394],[227.603,76.42],[224.863,76.42],[221.882,66.376],[221.659,65.5],[221.603,66.376],[220.913,76.605],[218.472,76.605]],i:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],o:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]]}]}];

/* ============================================================
   CONFIGURACION
   ============================================================ */
var FPS = 24;
var GAP = 0.35;
var IMPORT_FOOTAGE = true;   // clips Kling como capas guia (no se renderizan)
var IMPORT_VO = true;        // voz por toma, alineada al edit V03 (silenciala si no la queres)
var MASTER_NAME = "CLEAR_PLAN_EVACUACION_GRAFICAS_V01";

var SCRIPT_FILE = new File($.fileName);
var ROOT = SCRIPT_FILE.parent.parent.fsName;
var TEST = new File(ROOT + "/03_AI/01_VIDEOS/KLING40_720p_8s/RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_CLIP_S01_KLING40_V01.mp4");
if (!TEST.exists) { ROOT = "H:/Shared drives/028_CLEAR_PETROLEUM/RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION"; }
var KL_PATH = ROOT + "/03_AI/01_VIDEOS/KLING40_720p_8s/RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_CLIP_S%%_KLING40_V01.mp4";
var VO_PATH = ROOT + "/03_AI/02_VO/ELEVEN_V4/RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_VO_S%%_ELEVENV4_V01.mp3";

function RGB(h) { return [parseInt(h.substr(1, 2), 16) / 255, parseInt(h.substr(3, 2), 16) / 255, parseInt(h.substr(5, 2), 16) / 255]; }
var TEAL = RGB("#003745"), TEAL2 = RGB("#0b4b5c"), TEAL3 = RGB("#0d5468"), TEALL = RGB("#7fc0cf"), TEALX = RGB("#8cc7d6");
var RED = RGB("#D41920"), WHITE = [1, 1, 1], PINK = RGB("#ff7378"), INK = RGB("#00202a");
var F_XB = "Montserrat-ExtraBold", F_B = "Montserrat-Bold", F_SB = "Montserrat-SemiBold", F_M = "Montserrat-Medium";
var LOG = [];

/* ============================================================
   TIEMPOS (replica el edit V03: lead .30 / tail .60 / gap .35)
   ============================================================ */
function Fr(s) { return Math.round(s * FPS); }
var CS = [], CF = [], VS = [], VF = [], SH = [];
(function () {
    var t = 0, prevEnd = 0, n, L, cf, vs, vf;
    for (n = 1; n <= 63; n++) {
        L = Math.min(8.0, Math.max(SEC[n - 1], LEAD + DUR[n - 1] + TAIL));
        cf = Fr(L);
        vs = Math.max(t + Fr(LEAD), n > 1 ? prevEnd + Fr(GAP) : 0);
        vf = Fr(DUR[n - 1]);
        CS[n] = t; CF[n] = cf; VS[n] = vs; VF[n] = vf;
        SH[n] = Math.max(0, (vs - t) / FPS - LEAD);
        prevEnd = vs + vf;
        t += cf;
    }
})();
var SEQ_FRAMES = 0;
(function () { var n = 63; SEQ_FRAMES = Math.max(CS[n] + CF[n], VS[n] + VF[n]); })();

function TW(n, pat) {
    var t = VO[n], i;
    if (pat instanceof RegExp) { i = t.search(new RegExp(pat.source, 'i')); } else { i = t.toLowerCase().indexOf(String(pat).toLowerCase()); }
    var f = i < 0 ? 0 : i / t.length;
    return Math.max(0.2, SH[n] + LEAD + f * DUR[n - 1] * 0.94 - 0.05);
}

/* ============================================================
   UTILIDADES DE ANIMACION
   ============================================================ */
function easeKeys(prop, inf) {
    var n, k, d, dims, ein, eout;
    try {
        n = prop.numKeys;
        for (k = 1; k <= n; k++) {
            dims = 1;
            try {
                if (!prop.isSpatial) { var v = prop.value; if (v instanceof Array) { dims = v.length; } }
            } catch (e1) { dims = 1; }
            ein = []; eout = [];
            for (d = 0; d < dims; d++) { ein.push(new KeyframeEase(0, inf)); eout.push(new KeyframeEase(0, inf)); }
            try { prop.setTemporalEaseAtKey(k, ein, eout); } catch (e2) { try { prop.setTemporalEaseAtKey(k, [new KeyframeEase(0, inf)], [new KeyframeEase(0, inf)]); } catch (e3) { } }
        }
    } catch (e) { }
}
function kfs(prop, pairs, inf) {
    var i, last = -1;
    for (i = 0; i < pairs.length; i++) {
        var t = Math.max(0, pairs[i][0]);
        if (t <= last + 0.0001) { continue; }
        prop.setValueAtTime(t, pairs[i][1]);
        last = t;
    }
    easeKeys(prop, inf || 70);
}
function TR(l) { return l.property("ADBE Transform Group"); }
function OP(l) { return TR(l).property("ADBE Opacity"); }
function POS(l) { return TR(l).property("ADBE Position"); }
function SC(l) { return TR(l).property("ADBE Scale"); }

/* entrada + salida de una capa suelta */
function anim(l, o) {
    var t0 = Math.max(0, o.t0), d = o.d || 0.6, fd = o.fd || Math.min(0.35, d), tx = o.tx;
    var ex = (o.exitDx === undefined ? -70 : o.exitDx);
    var hasExit = (tx !== null && tx !== undefined && tx > t0 + d + 0.05);
    var ok = [[t0, 0], [t0 + fd, 100]];
    if (hasExit) { ok.push([tx, 100]); ok.push([tx + 0.38, 0]); }
    kfs(OP(l), ok, 60);
    var p = POS(l).value;
    if (o.dx || o.dy || (hasExit && ex !== 0)) {
        var pk = [[t0, [p[0] + (o.dx || 0), p[1] + (o.dy || 0)]], [t0 + d, [p[0], p[1]]]];
        if (hasExit && ex !== 0) { pk.push([tx, [p[0], p[1]]]); pk.push([tx + 0.4, [p[0] + ex, p[1]]]); }
        kfs(POS(l), pk, 80);
    }
    if (o.s0 !== undefined && o.s0 !== null) {
        var s = SC(l).value;
        kfs(SC(l), [[t0, [s[0] * o.s0 / 100, s[1] * o.s0 / 100]], [t0 + d, [s[0], s[1]]]], 70);
    }
}
/* grupo: transformacion en un nulo, opacidad en los hijos */
function nullAt(comp, name, cx, cy) {
    var n = comp.layers.addNull();
    n.name = name;
    TR(n).property("ADBE Anchor Point").setValue([cx, cy]);
    POS(n).setValue([cx, cy]);
    return n;
}
function animG(nl, kids, o) {
    var t0 = Math.max(0, o.t0), d = o.d || 0.6, tx = o.tx;
    var ex = (o.exitDx === undefined ? -70 : o.exitDx);
    var hasExit = (tx !== null && tx !== undefined && tx > t0 + d + 0.05);
    var p = POS(nl).value, i;
    if (o.dx || o.dy || (hasExit && ex !== 0)) {
        var pk = [[t0, [p[0] + (o.dx || 0), p[1] + (o.dy || 0)]], [t0 + d, [p[0], p[1]]]];
        if (hasExit && ex !== 0) { pk.push([tx, [p[0], p[1]]]); pk.push([tx + 0.4, [p[0] + ex, p[1]]]); }
        kfs(POS(nl), pk, 80);
    }
    if (o.s0 !== undefined && o.s0 !== null) { kfs(SC(nl), [[t0, [o.s0, o.s0]], [t0 + d, [100, 100]]], 70); }
    for (i = 0; i < kids.length; i++) {
        var ok = [[t0, 0], [t0 + (o.fd || 0.3), 100]];
        if (hasExit) { ok.push([tx, 100]); ok.push([tx + 0.38, 0]); }
        kfs(OP(kids[i]), ok, 60);
    }
}
function adopt(nl, kids) { var i; for (i = 0; i < kids.length; i++) { kids[i].parent = nl; } }

/* barrido con mascara (coordenadas locales de la capa) */
function wipe(l, x0, y0, x1, y1, t0, d) {
    var m = l.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
    var sp = m.property("ADBE Mask Shape");
    function S(r) { var s = new Shape(); s.vertices = [[x0, y0], [r, y0], [r, y1], [x0, y1]]; s.closed = true; return s; }
    sp.setValueAtTime(Math.max(0, t0), S(x0 + 0.01));
    sp.setValueAtTime(Math.max(0, t0) + d, S(x1));
    easeKeys(sp, 75);
}
function shadow(l, op, dist, soft) {
    try {
        var e = l.property("ADBE Effect Parade").addProperty("ADBE Drop Shadow");
        e.property("ADBE Drop Shadow-0001").setValue([0, 0.06, 0.09]);
        e.property("ADBE Drop Shadow-0002").setValue(op);
        e.property("ADBE Drop Shadow-0003").setValue(180);
        e.property("ADBE Drop Shadow-0004").setValue(dist);
        e.property("ADBE Drop Shadow-0005").setValue(soft);
    } catch (e1) { }
}

/* ============================================================
   CREACION DE CAPAS
   ============================================================ */
function addTxt(comp, str, o) {
    var l = comp.layers.addText(str);
    var tp = l.property("ADBE Text Properties").property("ADBE Text Document");
    var d = tp.value;
    try { d.resetCharStyle(); } catch (e0) { }
    d.fontSize = o.size;
    d.font = o.font || F_XB;
    d.fillColor = o.color || WHITE;
    d.applyFill = true;
    d.applyStroke = false;
    d.justification = (o.just === "c") ? ParagraphJustification.CENTER_JUSTIFY : ((o.just === "r") ? ParagraphJustification.RIGHT_JUSTIFY : ParagraphJustification.LEFT_JUSTIFY);
    try { d.tracking = o.track || 0; } catch (e1) { }
    tp.setValue(d);
    POS(l).setValue([o.x, o.y]);
    if (o.name) { l.name = o.name; }
    return l;
}
function tW(l) { return l.sourceRectAtTime(0, false).width; }
function newShape(comp, name, x, y) {
    var l = comp.layers.addShape();
    l.name = name;
    POS(l).setValue([x, y]);
    return l;
}
function gAdd(l) { return l.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group"); }
function gC(g) { return g.property("ADBE Vectors Group"); }
function addFill(g, col, op) {
    var f = gC(g).addProperty("ADBE Vector Graphic - Fill");
    f.property("ADBE Vector Fill Color").setValue(col);
    if (op !== undefined && op !== null) { f.property("ADBE Vector Fill Opacity").setValue(op); }
    return f;
}
function addStroke(g, col, w, op, round) {
    var s = gC(g).addProperty("ADBE Vector Graphic - Stroke");
    s.property("ADBE Vector Stroke Color").setValue(col);
    s.property("ADBE Vector Stroke Width").setValue(w);
    if (op !== undefined && op !== null) { s.property("ADBE Vector Stroke Opacity").setValue(op); }
    if (round) { try { s.property("ADBE Vector Stroke Line Cap").setValue(2); s.property("ADBE Vector Stroke Line Join").setValue(2); } catch (e) { } }
    return s;
}
function addRectP(g, w, h, r, cx, cy) {
    var p = gC(g).addProperty("ADBE Vector Shape - Rect");
    p.property("ADBE Vector Rect Size").setValue([w, h]);
    p.property("ADBE Vector Rect Roundness").setValue(r);
    p.property("ADBE Vector Rect Position").setValue([cx, cy]);
    return p;
}
function addEllP(g, w, h, cx, cy) {
    var p = gC(g).addProperty("ADBE Vector Shape - Ellipse");
    p.property("ADBE Vector Ellipse Size").setValue([w, h]);
    p.property("ADBE Vector Ellipse Position").setValue([cx, cy]);
    return p;
}
function addPathP(g, shape) {
    var p = gC(g).addProperty("ADBE Vector Shape - Group");
    p.property("ADBE Vector Shape").setValue(shape);
    return p;
}
function polyShape(pts, closed) {
    var s = new Shape();
    s.vertices = pts;
    var z = [], i;
    for (i = 0; i < pts.length; i++) { z.push([0, 0]); }
    s.inTangents = z; s.outTangents = z;
    s.closed = !!closed;
    return s;
}
/* rectangulo con origen en el borde izquierdo-centro */
function rectL(comp, name, x, yc, w, h, r, col, op) {
    var l = newShape(comp, name, x, yc);
    var g = gAdd(l);
    addRectP(g, w, h, r, w / 2, 0);
    addFill(g, col, op);
    return l;
}
/* circulo con origen en el centro */
function circL(comp, name, cx, cy, d, col, op) {
    var l = newShape(comp, name, cx, cy);
    var g = gAdd(l);
    addEllP(g, d, d, 0, 0);
    addFill(g, col, op);
    return l;
}
/* logo vectorial (viewBox 242 x 86). redOnly: solo la gota roja. */
function logoL(comp, name, cx, cy, widthPx, col, redOnly, redCol) {
    var l = newShape(comp, name, cx, cy);
    var k, s, e, g, sh;
    for (k = 0; k < LOGO.length; k++) {
        e = LOGO[k];
        if (redOnly && e.c !== 1) { continue; }
        g = gAdd(l);
        for (s = 0; s < e.sp.length; s++) {
            sh = new Shape();
            sh.vertices = e.sp[s].v; sh.inTangents = e.sp[s].i; sh.outTangents = e.sp[s].o; sh.closed = true;
            addPathP(g, sh);
        }
        addFill(g, (e.c === 1) ? (redCol || RED) : col, 100);
    }
    if (redOnly) {
        TR(l).property("ADBE Anchor Point").setValue([41.5, 42]);
        var sc = widthPx / 69.8 * 100;
        SC(l).setValue([sc, sc]);
    } else {
        TR(l).property("ADBE Anchor Point").setValue([121, 43]);
        var sc2 = widthPx / 242 * 100;
        SC(l).setValue([sc2, sc2]);
    }
    return l;
}
function mkScrim(C, kind) {
    var comp = C.comp, l, w = 3000, h = 1520, cx = 0, cy = 1080, op = 72, full = false;
    if (kind === "bl") { cx = 0; cy = 1080; } else if (kind === "br") { cx = 1920; cy = 1080; } else if (kind === "tl") { cx = 0; cy = 0; }
    else if (kind === "tr") { cx = 1920; cy = 0; } else if (kind === "cr" || kind === "r") { cx = 1920; cy = 540; w = 2200; h = 2000; }
    else if (kind === "cl") { cx = 0; cy = 540; w = 2200; h = 2000; } else if (kind === "bc") { cx = 960; cy = 1080; }
    else { full = true; op = 52; }
    if (full) {
        l = newShape(comp, "scrim", 960, 540);
        var g0 = gAdd(l); addRectP(g0, 1920, 1080, 0, 0, 0); addFill(g0, INK, 100);
    } else {
        l = newShape(comp, "scrim", cx, cy);
        var g1 = gAdd(l); addEllP(g1, w, h, 0, 0); addFill(g1, INK, 100);
        try {
            var e = l.property("ADBE Effect Parade").addProperty("ADBE Gaussian Blur 2");
            e.property("ADBE Gaussian Blur 2-0001").setValue(260);
        } catch (e2) { }
    }
    var ok = [[0, 0], [0.7, op], [C.tx, op], [C.tx + 0.38, 0]];
    kfs(OP(l), ok, 60);
    l.moveToEnd();
    return l;
}
function kicker(C, str, x, baseY, t0) {
    var dash = rectL(C.comp, "kicker-linea", x, baseY - 9, 46, 7, 3.5, RED);
    var t = addTxt(C.comp, str.toUpperCase(), { x: x + 62, y: baseY, size: 24, font: F_B, track: 420, color: WHITE, name: "kicker" });
    shadow(t, 70, 4, 14);
    anim(dash, { t0: t0, d: 0.5, dx: -34, tx: C.tx });
    anim(t, { t0: t0, d: 0.5, dx: -34, tx: C.tx });
}
function breakLines(s, max) {
    if (s.length <= max) { return s; }
    var mid = Math.floor(s.length / 2), a = s.lastIndexOf(" ", mid), b = s.indexOf(" ", mid), cut;
    if (a < 0) { cut = b; } else if (b < 0) { cut = a; } else { cut = (mid - a <= b - mid) ? a : b; }
    if (cut < 0) { return s; }
    return s.substr(0, cut) + "\r" + s.substr(cut + 1);
}

/* ============================================================
   PLANTILLAS
   ============================================================ */
var BLD = {};

/* ---- KEY: titulo con panel ---- */
BLD.key = function (C, c) {
    var comp = C.comp;
    var t0 = c.at ? C.TW(c.at) : 0.35;
    var ts = c.subAt ? Math.max(C.TW(c.subAt), t0 + 0.55) : t0 + 0.6;
    var title = addTxt(comp, c.title.toUpperCase(), { x: 178, y: 0, size: 86, font: F_XB, track: 12, name: "titulo" });
    var wT = tW(title), sub = null, wS = 0;
    if (c.sub) { sub = addTxt(comp, c.sub, { x: 178, y: 0, size: 36, font: F_M, name: "subtitulo" }); wS = tW(sub); }
    var pw = Math.max(700, 58 + Math.max(wT, wS) + 70);
    var ph = 34 + 88 + (c.sub ? 16 + 45 : 0) + 36;
    var top = 952 - ph, yc = top + ph / 2;
    var red = (c.tone === "red");
    var panel = rectL(comp, "panel", 120, yc, pw, ph, 26, red ? RED : TEAL, 96);
    shadow(panel, 55, 30, 60);
    var bar = rectL(comp, "barra", 120, yc, 14, ph, 0, red ? WHITE : RED, 100);
    POS(title).setValue([178, top + 34 + 72]);
    if (sub) { POS(sub).setValue([178, top + 34 + 88 + 16 + 34]); }
    title.moveToBeginning(); if (sub) { sub.moveToBeginning(); }
    wipe(panel, 0, -ph / 2, pw, ph / 2, t0 + 0.04, 0.7);
    anim(panel, { t0: t0 + 0.04, d: 0.3, tx: C.tx });
    kfs(SC(bar), [[t0, [100, 0]], [t0 + 0.4, [100, 100]]], 80);
    anim(bar, { t0: t0, d: 0.3, dx: 0, tx: C.tx });
    wipe(title, -12, -92, wT + 24, 26, t0 + 0.18, 0.6);
    anim(title, { t0: t0 + 0.18, d: 0.6, dy: 46, tx: C.tx });
    if (sub) { anim(sub, { t0: ts, d: 0.55, dy: 18, tx: C.tx }); }
    if (c.kicker) { kicker(C, c.kicker, 120, top - 18, t0); }
};

/* ---- LIST: filas tipo pildora ---- */
BLD.list = function (C, c) {
    var comp = C.comp, i, n = c.rows.length, hs = [], txts = [], widths = [], total = 0;
    for (i = 0; i < n; i++) {
        var r = c.rows[i], sm = !!r.sm;
        var tx = addTxt(comp, r.t.toUpperCase(), { x: 0, y: 0, size: sm ? 34 : 46, font: F_XB, track: 15, name: "fila-texto-" + (i + 1) });
        txts.push(tx); widths.push(tW(tx)); hs.push(sm ? 72 : 96); total += hs[i] + (i > 0 ? 16 : 0);
    }
    var y = 952 - total;
    var ts = [], k;
    for (i = 0; i < n; i++) { ts.push(C.TW(c.rows[i].at || "")); }
    for (i = 0; i < n; i++) {
        var rr = c.rows[i], smm = !!rr.sm, h = hs[i], yc = y + h / 2, left = 120 + (smm ? 84 : 0), bd = smm ? 44 : 66, size = smm ? 34 : 46;
        var rw = 16 + bd + 18 + widths[i] + (smm ? 40 : 50);
        var row = rectL(comp, "fila-" + (i + 1), left, yc, rw, h, h / 2, TEAL, 96);
        shadow(row, 50, 22, 44);
        var bul = circL(comp, "vineta-" + (i + 1), left + 16 + bd / 2, yc, bd, RED, 100);
        var inner;
        if (rr.n) {
            inner = addTxt(comp, String(rr.n), { x: left + 16 + bd / 2, y: yc + 12, size: 34, font: F_XB, just: "c", name: "numero-" + (i + 1) });
        } else {
            inner = logoL(comp, "gota-" + (i + 1), left + 16 + bd / 2, yc, smm ? 28 : 42, WHITE, true, WHITE);
        }
        POS(txts[i]).setValue([left + 16 + bd + 18, yc + 0.35 * size]);
        txts[i].moveToBeginning();
        wipe(row, 0, -h / 2, rw, h / 2, ts[i], 0.65);
        anim(row, { t0: ts[i], d: 0.65, dx: -46, tx: C.tx });
        anim(bul, { t0: ts[i] + 0.1, d: 0.5, s0: 40, tx: C.tx });
        anim(inner, { t0: ts[i] + 0.1, d: 0.5, s0: 40, tx: C.tx });
        anim(txts[i], { t0: ts[i] + 0.1, d: 0.5, dx: -30, tx: C.tx });
        y += h + 16;
    }
    if (c.kicker) { kicker(C, c.kicker, 120, 952 - total - 18, Math.max(0.2, ts[0] - 0.25)); }
};

/* ---- BADGES: tarjetas normativas ---- */
BLD.badges = function (C, c) {
    var comp = C.comp, i, n = c.cards.length, ks = [], vs = [], ws = [], tot = 0;
    for (i = 0; i < n; i++) {
        var kt = addTxt(comp, c.cards[i].k.toUpperCase(), { x: 0, y: 0, size: 22, font: F_B, track: 420, color: RED, name: "norma-tipo-" + (i + 1) });
        var vt = addTxt(comp, c.cards[i].v, { x: 0, y: 0, size: 72, font: F_XB, color: TEAL, name: "norma-valor-" + (i + 1) });
        ks.push(kt); vs.push(vt);
        ws.push(Math.max(290, 88 + Math.max(tW(kt), tW(vt)))); tot += ws[i] + (i > 0 ? 26 : 0);
    }
    var H = 156, topY, x;
    var right = (c.pos === "tr");
    if (right) { topY = 110; x = 1920 - 120 - tot; } else { topY = 952 - H; x = 120; }
    var ts = [];
    for (i = 0; i < n; i++) { ts.push(C.TW(c.cards[i].at || "")); }
    for (i = 0; i < n; i++) {
        var w = ws[i], cx = x + w / 2, cy = topY + H / 2;
        var card = rectL(comp, "tarjeta-" + (i + 1), x, cy, w, H, 14, WHITE, 100);
        shadow(card, 55, 26, 54);
        var stripe = rectL(comp, "franja-roja-" + (i + 1), x, topY + 5, w, 10, 0, RED, 100);
        POS(ks[i]).setValue([x + 44, topY + 62]); POS(vs[i]).setValue([x + 44, topY + 138]);
        ks[i].moveToBeginning(); vs[i].moveToBeginning();
        var nl = nullAt(comp, "grupo-norma-" + (i + 1), cx, cy);
        adopt(nl, [card, stripe, ks[i], vs[i]]);
        animG(nl, [card, stripe, ks[i], vs[i]], { t0: ts[i], d: 0.7, dy: 60, s0: 70, tx: C.tx });
        x += w + 26;
    }
    if (c.kicker && !right) { kicker(C, c.kicker, 120, 952 - H - 18, Math.max(0.2, ts[0] - 0.25)); }
};

/* ---- TAGS: etiquetas blancas ---- */
BLD.tags = function (C, c) {
    var comp = C.comp, i, n = c.tags.length, tx = [], ws = [], rows = [[]], rx = 0, maxW = 1300;
    for (i = 0; i < n; i++) {
        var t = addTxt(comp, c.tags[i].t.toUpperCase(), { x: 0, y: 0, size: 34, font: F_XB, color: TEAL, track: 20, name: "etiqueta-texto-" + (i + 1) });
        tx.push(t); ws.push(22 + 14 + 14 + tW(t) + 34);
    }
    var rowW = 0, r = 0, pos = [];
    for (i = 0; i < n; i++) {
        if (rowW > 0 && rowW + 14 + ws[i] > maxW) { r++; rowW = 0; }
        pos.push([rowW, r]); rowW += ws[i] + 14;
    }
    var nr = r + 1, totalH = nr * 76 + (nr - 1) * 14, top = 952 - totalH;
    var ts = [];
    for (i = 0; i < n; i++) { ts.push(C.TW(c.tags[i].at || "")); }
    for (i = 0; i < n; i++) {
        var x = 120 + pos[i][0], yc = top + pos[i][1] * 90 + 38, w = ws[i];
        var pill = rectL(comp, "etiqueta-" + (i + 1), x, yc, w, 76, 38, WHITE, 100);
        shadow(pill, 45, 18, 36);
        var dot = circL(comp, "punto-" + (i + 1), x + 22 + 7, yc, 14, RED, 100);
        POS(tx[i]).setValue([x + 22 + 14 + 14, yc + 12]);
        tx[i].moveToBeginning();
        var nl = nullAt(comp, "grupo-etiqueta-" + (i + 1), x + w / 2, yc);
        adopt(nl, [pill, dot, tx[i]]);
        animG(nl, [pill, dot, tx[i]], { t0: ts[i], d: 0.6, dy: 34, s0: 80, fd: 0.25, tx: C.tx });
    }
    if (c.kicker) { kicker(C, c.kicker, 120, top - 18, Math.max(0.2, ts[0] - 0.25)); }
};

/* ---- STAT: anillo de porcentaje ---- */
BLD.stat = function (C, c) {
    var comp = C.comp, t0 = C.TW(c.at || ""), cx = 1920 - 150 - 250, cy = 518;
    var disc = circL(comp, "disco", cx, cy, 500, TEAL, 97);
    shadow(disc, 60, 36, 80);
    var track = newShape(comp, "anillo-fondo", cx, cy);
    var gt = gAdd(track); addEllP(gt, 410, 410, 0, 0); addStroke(gt, WHITE, 22, 14, false);
    var arc = newShape(comp, "anillo-progreso", cx, cy);
    var ga = gAdd(arc); addEllP(ga, 410, 410, 0, 0);
    var trim = gC(ga).addProperty("ADBE Vector Filter - Trim");
    addStroke(ga, RED, 22, 100, true);
    TR(arc).property("ADBE Rotate Z").setValue(-90);
    kfs(trim.property("ADBE Vector Trim End"), [[t0 + 0.1, 0], [t0 + 1.4, c.value]], 70);
    var numStr = String(c.value);
    var num = addTxt(comp, numStr, { x: 0, y: 0, size: 196, font: F_XB, track: -20, just: "r", name: "numero" });
    var wn = tW(num);
    var pct = addTxt(comp, c.suffix || "", { x: 0, y: 0, size: 92, font: F_XB, color: PINK, name: "porcentaje" });
    var wp = tW(pct), tot = wn + 4 + wp, x0 = cx - tot / 2;
    POS(num).setValue([x0 + wn, cy + 69]);
    POS(pct).setValue([x0 + wn + 4, cy + 49]);
    var dp = num.property("ADBE Text Properties").property("ADBE Text Document");
    dp.expression = "Math.round(ease(time," + (t0 + 0.1) + "," + (t0 + 1.4) + ",0," + c.value + ")).toString()";
    var lt = addTxt(comp, c.label.toUpperCase(), { x: 0, y: 0, size: 36, font: F_XB, color: TEAL, track: 40, name: "etiqueta-texto" });
    var lw = 34 + tW(lt) + 88, ly = cy + 252;
    var pill = rectL(comp, "etiqueta", cx - lw / 2, ly, lw, 83, 41.5, WHITE, 100);
    shadow(pill, 55, 22, 44);
    var dot = circL(comp, "etiqueta-punto", cx - lw / 2 + 44 + 7, ly, 14, RED, 100);
    POS(lt).setValue([cx - lw / 2 + 44 + 14 + 18, ly + 13]);
    lt.moveToBeginning();
    var g1 = nullAt(comp, "grupo-disco", cx, cy);
    adopt(g1, [disc, track, arc, num, pct]);
    animG(g1, [disc, track, arc, num, pct], { t0: t0 - 0.1, d: 0.7, s0: 70, tx: C.tx, exitDx: 0 });
    var g2 = nullAt(comp, "grupo-etiqueta", cx, ly);
    adopt(g2, [pill, dot, lt]);
    animG(g2, [pill, dot, lt], { t0: t0 + 0.7, d: 0.6, dy: 40, tx: C.tx, exitDx: 0 });
};

/* ---- CLOCK: reloj 03:00 ---- */
BLD.clock = function (C, c) {
    var comp = C.comp, t0 = C.TW(c.at || "") - 0.2, cx = 960, cy = 540;
    var ta = addTxt(comp, c.time[0], { x: 0, y: 0, size: 250, font: F_XB, track: 20, name: "hora" });
    var tc = addTxt(comp, ":", { x: 0, y: 0, size: 250, font: F_XB, color: RED, name: "dos-puntos" });
    var tb = addTxt(comp, c.time[1], { x: 0, y: 0, size: 250, font: F_XB, track: 20, name: "minutos" });
    var wa = tW(ta), wc = tW(tc), wb = tW(tb), W = wa + wc + wb, x0 = cx - W / 2, base = cy + 40;
    POS(ta).setValue([x0, base]); POS(tc).setValue([x0 + wa, base]); POS(tb).setValue([x0 + wa + wc, base]);
    var lab = addTxt(comp, c.label.toUpperCase(), { x: cx + 14, y: base + 78, size: 28, font: F_B, color: TEALL, track: 600, just: "c", name: "etiqueta" });
    var cw = W + 180, ch = 340;
    var card = rectL(comp, "tarjeta", cx - cw / 2, cy, cw, ch, 36, TEAL, 97);
    shadow(card, 60, 40, 90);
    var sec = rectL(comp, "segundero", cx - cw / 2, cy + ch / 2 - 5, cw, 10, 0, RED, 100);
    ta.moveToBeginning(); tc.moveToBeginning(); tb.moveToBeginning(); lab.moveToBeginning();
    kfs(SC(sec), [[t0, [0, 100]], [C.L, [100, 100]]], 20);
    var fl = [[t0, 35], [t0 + 0.05, 100], [t0 + 0.1, 35], [t0 + 0.16, 100], [C.tx, 100], [C.tx + 0.38, 0]];
    kfs(OP(ta), fl, 10);
    kfs(OP(tb), fl, 10);
    OP(tc).expression = "(Math.floor(time*2)%2==0?100:25)*linear(time," + C.tx + "," + (C.tx + 0.38) + ",1,0)";
    var g = nullAt(comp, "grupo-reloj", cx, cy);
    adopt(g, [card, sec, ta, tc, tb, lab]);
    animG(g, [card, sec, lab], { t0: t0, d: 0.7, s0: 85, tx: C.tx, exitDx: 0 });
};

/* ---- METER: baja / media / alta ---- */
BLD.meter = function (C, c) {
    var comp = C.comp, i, hs = [150, 240, 330], names = ["BAJA", "MEDIA", "ALTA"], cols = [TEALX, TEAL2, RED], txc = [TEAL, WHITE, WHITE];
    var ts, ta = 0;
    if (c.mode === "build") { ts = [C.TW(c.at[0]), C.TW(c.at[1]), C.TW(c.at[2])]; } else { ts = [0.3, 0.45, 0.6]; ta = Math.max(C.TW(c.at[0]), 1.0); }
    var descBox = null, descTxt = null, dh = 0;
    if (c.desc) {
        descTxt = addTxt(comp, breakLines(c.desc, 40), { x: 0, y: 0, size: 32, font: F_B, color: TEAL, name: "descripcion" });
        var lines = (c.desc.length > 40) ? 2 : 1;
        dh = lines * 40 + 40 + 22;
    }
    var bottom = 952 - dh, bars = [], labs = [], kids = [];
    var kids2 = [];
    for (i = 0; i < 3; i++) {
        var bx = 120 + i * (250 + 22) + 125;
        var b = newShape(comp, "barra-" + names[i], bx, bottom);
        var g = gAdd(b); addRectP(g, 250, hs[i], 18, 0, -hs[i] / 2); addFill(g, cols[i], 100);
        if (i === 1) { var st = addStroke(g, WHITE, 2, 20, false); }
        shadow(b, 55, 26, 54);
        var lb = addTxt(comp, names[i], { x: bx, y: bottom - 22, size: 40, font: F_XB, color: txc[i], track: 80, just: "c", name: "texto-" + names[i] });
        lb.moveToBeginning();
        bars.push(b); labs.push(lb);
        kfs(SC(b), [[ts[i], [100, 0]], [ts[i] + 0.7, [100, 100]]], 80);
        var ok = [[ts[i], 0], [ts[i] + 0.2, 100]];
        var opk = ok;
        if (c.mode === "on") {
            var on = (i === c.active);
            opk = [[ts[i], 0], [ts[i] + 0.2, 100], [ta, 100], [ta + 0.5, on ? 100 : 40], [C.tx, on ? 100 : 40], [C.tx + 0.38, 0]];
            if (on) { kfs(SC(b), [[ts[i], [100, 0]], [ts[i] + 0.7, [100, 100]], [ta, [100, 100]], [ta + 0.5, [104, 104]]], 80); }
        } else { opk = [[ts[i], 0], [ts[i] + 0.2, 100], [C.tx, 100], [C.tx + 0.38, 0]]; }
        kfs(OP(b), opk, 60);
        kfs(OP(lb), opk, 60);
    }
    if (c.desc) {
        var dw = 850;
        var box = rectL(comp, "descripcion-caja", 120, 952 - dh / 2 + 11, dw, dh - 22, 14, WHITE, 100);
        shadow(box, 50, 22, 44);
        var edge = rectL(comp, "descripcion-borde", 120, 952 - dh / 2 + 11, 12, dh - 22, 0, RED, 100);
        POS(descTxt).setValue([160, 952 - dh + 22 + 22 + 25]);
        descTxt.moveToBeginning();
        anim(box, { t0: ta + 0.3, d: 0.6, dy: 24, tx: C.tx, exitDx: 0 });
        anim(edge, { t0: ta + 0.3, d: 0.6, dy: 24, tx: C.tx, exitDx: 0 });
        anim(descTxt, { t0: ta + 0.35, d: 0.6, dy: 24, tx: C.tx, exitDx: 0 });
    }
    if (c.kicker) { kicker(C, c.kicker, 120, 952 - dh - hs[2] - 30, Math.max(0.2, ts[0] - 0.2)); }
};

/* ---- STAGES: antes / durante / despues ---- */
BLD.stages = function (C, c) {
    var comp = C.comp, i, labs = ["ANTES", "DURANTE", "DESPUES"], subs = ["PREPARACION", "RESPUESTA", "RECUPERACION"], pats = [/antes/, /durante/, /despu/];
    labs[2] = "DESPU\u00c9S"; subs[0] = "PREPARACI\u00d3N"; subs[2] = "RECUPERACI\u00d3N";
    var cw = 480, ch = 290, gap = 130, x0 = (1920 - (3 * cw + 2 * gap)) / 2, top = 952 - ch, ts = [];
    for (i = 0; i < 3; i++) { ts.push(C.TW(pats[i])); }
    for (i = 0; i < 3; i++) {
        var x = x0 + i * (cw + gap), cx = x + cw / 2, cy = top + ch / 2;
        var t = addTxt(comp, labs[i], { x: x + 36, y: top + 32 + 90 + 22 + 56, size: 60, font: F_XB, track: 12, name: "etapa-" + (i + 1) });
        var s = addTxt(comp, subs[i], { x: x + 36, y: top + 32 + 90 + 22 + 56 + 8 + 30, size: 28, font: F_SB, color: TEALL, track: 320, name: "etapa-sub-" + (i + 1) });
        var card = rectL(comp, "tarjeta-" + (i + 1), x, cy, cw, ch, 26, TEAL, 97);
        shadow(card, 55, 34, 70);
        var circ = circL(comp, "circulo-" + (i + 1), x + 36 + 45, top + 32 + 45, 90, RED, 100);
        var n = addTxt(comp, String(i + 1), { x: x + 36 + 45, y: top + 32 + 45 + 19, size: 54, font: F_XB, just: "c", name: "numero-" + (i + 1) });
        t.moveToBeginning(); s.moveToBeginning(); n.moveToBeginning();
        card.moveToEnd();
        var nl = nullAt(comp, "grupo-etapa-" + (i + 1), cx, cy);
        adopt(nl, [card, circ, n, t, s]);
        animG(nl, [card, circ, n, t, s], { t0: ts[i] - 0.1, d: 0.8, dy: 90, s0: 90, tx: C.tx, exitDx: 0 });
        if (i < 2) {
            var ar = newShape(comp, "flecha-" + (i + 1), x + cw + gap / 2, cy);
            var ga = gAdd(ar);
            addPathP(ga, polyShape([[-16, 0], [16, 0]], false));
            addPathP(ga, polyShape([[4, -13], [17, 0], [4, 13]], false));
            addStroke(ga, WHITE, 6, 100, true);
            anim(ar, { t0: ts[i + 1] - 0.25, d: 0.3, tx: C.tx, exitDx: 0 });
        }
    }
};

/* ---- COMPARE: incorrecto / correcto ---- */
BLD.compare = function (C, c) {
    var comp = C.comp, tb = C.TW(c.atBad), to = C.TW(c.atOk), i, defs = [{ bad: true, txt: c.bad, lab: "INCORRECTO", t: tb }, { bad: false, txt: c.ok, lab: "CORRECTO", t: to }];
    var H = 140, top = 540 - (2 * H + 22) / 2;
    for (i = 0; i < 2; i++) {
        var d = defs[i], yc = top + i * (H + 22) + H / 2;
        var t1 = addTxt(comp, d.lab, { x: 0, y: 0, size: 24, font: F_B, color: WHITE, track: 420, name: "rotulo-" + d.lab });
        var t2 = addTxt(comp, d.txt.toUpperCase(), { x: 0, y: 0, size: 50, font: F_XB, track: 12, name: "frase-" + d.lab });
        var w = 20 + 100 + 26 + Math.max(tW(t1), tW(t2)) + 54;
        var pill = rectL(comp, "pildora-" + d.lab, 120, yc, w, H, 70, d.bad ? RED : TEAL3, 100);
        shadow(pill, 55, 26, 54);
        var ic = circL(comp, "icono-fondo-" + d.lab, 120 + 20 + 50, yc, 100, WHITE, 100);
        var mark = newShape(comp, "icono-" + d.lab, 120 + 20 + 50, yc);
        var g = gAdd(mark);
        if (d.bad) { addPathP(g, polyShape([[-20, -20], [20, 20]], false)); addPathP(g, polyShape([[20, -20], [-20, 20]], false)); addStroke(g, RED, 10, 100, true); }
        else { addPathP(g, polyShape([[-24, 2], [-8, 18], [24, -18]], false)); var tr = gC(g).addProperty("ADBE Vector Filter - Trim"); addStroke(g, TEAL, 10, 100, true); kfs(tr.property("ADBE Vector Trim End"), [[d.t + 0.25, 0], [d.t + 0.75, 100]], 70); }
        POS(t1).setValue([120 + 20 + 100 + 26, yc - 12]); POS(t2).setValue([120 + 20 + 100 + 26, yc + 30]);
        t1.moveToBeginning(); t2.moveToBeginning();
        var nl = nullAt(comp, "grupo-" + d.lab, 120 + w / 2, yc);
        adopt(nl, [pill, ic, mark, t1, t2]);
        animG(nl, [pill, ic, mark, t2], { t0: d.t, d: 0.6, dx: -140, tx: C.tx, exitDx: -70 });
        /* rotulo con opacidad final 85 */
        kfs(OP(t1), [[d.t, 0], [d.t + 0.3, 85], [C.tx, 85], [C.tx + 0.38, 0]], 60);
        if (d.bad) {
            var p0 = POS(nl).value;
            var tk = d.t + 0.6;
            var sh = [[tk, [p0[0], p0[1]]], [tk + 0.06, [p0[0] + 8, p0[1]]], [tk + 0.12, [p0[0] - 8, p0[1]]], [tk + 0.18, [p0[0] + 5, p0[1]]], [tk + 0.24, [p0[0] - 3, p0[1]]], [tk + 0.3, [p0[0], p0[1]]]];
            /* las claves de entrada/salida ya existen: se agregan las del temblor sin pisarlas */
            var k;
            for (k = 0; k < sh.length; k++) { POS(nl).setValueAtTime(sh[k][0], sh[k][1]); }
        }
    }
};

/* ---- STATEMENT: frase en bandas ---- */
BLD.statement = function (C, c) {
    var comp = C.comp, i, n = c.lines.length, txts = [], ws = [], hs = [], total = 0, ts = [];
    for (i = 0; i < n; i++) {
        var l = c.lines[i], size = l.sm ? 56 : 104;
        var t = addTxt(comp, l.t.toUpperCase(), { x: 0, y: 0, size: size, font: F_XB, track: 10, name: "frase-" + (i + 1) });
        txts.push(t); ws.push(tW(t) + 80); hs.push(l.sm ? 82 : 140); total += hs[i] + (i > 0 ? 12 : 0);
        ts.push(C.TW(l.at || ""));
    }
    var y = 952 - total;
    for (i = 0; i < n; i++) {
        var ln = c.lines[i], yc = y + hs[i] / 2, size2 = ln.sm ? 56 : 104;
        var col = (ln.c === "r") ? RED : ((ln.c === "p") ? WHITE : TEAL);
        var slab = rectL(comp, "banda-" + (i + 1), 120, yc, ws[i], hs[i], 22, col, 100);
        shadow(slab, 55, 26, 54);
        POS(txts[i]).setValue([160, yc + 0.35 * size2]);
        txts[i].moveToBeginning();
        wipe(slab, 0, -hs[i] / 2, ws[i], hs[i] / 2, ts[i] - 0.05, 0.75);
        anim(slab, { t0: ts[i] - 0.05, d: 0.75, dx: -50, tx: C.tx });
        wipe(txts[i], -40, -size2 * 1.0, ws[i], size2 * 0.35, ts[i] + 0.05, 0.7);
        anim(txts[i], { t0: ts[i] + 0.05, d: 0.7, dx: -50, tx: C.tx });
        y += hs[i] + 12;
    }
    if (c.kicker) { kicker(C, c.kicker, 120, 952 - total - 18, Math.max(0.2, ts[0] - 0.3)); }
};

/* ---- END: tarjeta de cierre con logo ---- */
BLD.end = function (C, c) {
    var comp = C.comp, t0 = C.TW(c.at || "") - 0.1;
    var ring = newShape(comp, "barrido-circular", 960, 605);
    var g = gAdd(ring); addEllP(g, 100, 100, 0, 0); addFill(g, TEAL, 100);
    kfs(SC(ring), [[t0, [0, 0]], [t0 + 0.95, [2600, 2600]]], 85);
    var logo = logoL(comp, "logo-clear", 960, 395, 760, WHITE, false, RED);
    var big = addTxt(comp, "CONOC\u00c9 EL PLAN", { x: 960, y: 690, size: 128, font: F_XB, track: 20, just: "c", name: "titulo-cierre" });
    var rl = rectL(comp, "linea-roja", 800, 744, 320, 8, 4, RED, 100);
    var tl = addTxt(comp, "PARA NO IMPROVISAR MA\u00d1ANA", { x: 960 + 6, y: 808, size: 36, font: F_SB, color: TEALL, track: 340, just: "c", name: "bajada" });
    var fo = addTxt(comp, "SALUD OCUPACIONAL", { x: 960 + 12, y: 1003, size: 22, font: F_B, color: WHITE, track: 500, just: "c", name: "pie" });
    OP(fo).setValue(70);
    logo.moveToBeginning(); big.moveToBeginning(); tl.moveToBeginning(); fo.moveToBeginning();
    anim(logo, { t0: t0 + 0.55, d: 0.8, dy: 40, s0: 92, tx: null });
    anim(big, { t0: t0 + 0.9, d: 0.7, dy: 50, tx: null });
    kfs(SC(rl), [[t0 + 1.2, [0, 100]], [t0 + 1.8, [100, 100]]], 80);
    anim(rl, { t0: t0 + 1.2, d: 0.2, tx: null });
    anim(tl, { t0: t0 + 1.4, d: 0.7, dy: 20, tx: null });
    kfs(OP(fo), [[t0 + 1.8, 0], [t0 + 2.4, 70]], 60);
};

/* ---- CHIPS: tracker de etapas ---- */
function buildChips(C, act, first) {
    var comp = C.comp, labs = ["ANTES", "DURANTE", "DESPU\u00c9S"], i, x = 120, yc = 117, kids = [], pillsData = [], ws = [];
    var ts = [];
    for (i = 0; i < 3; i++) {
        var t = addTxt(comp, labs[i], { x: 0, y: 0, size: 28, font: F_XB, track: 140, name: "etapa-texto-" + (i + 1) });
        ts.push(t); ws.push(12 + 44 + 14 + tW(t) + 30);
    }
    for (i = 0; i < 3; i++) {
        var st = (i < act) ? "done" : ((i === act) ? "act" : "fut");
        var fill = (st === "act") ? RED : ((st === "done") ? TEAL : INK);
        var fo = (st === "fut") ? 60 : 100;
        var pill = rectL(comp, "etapa-" + (i + 1), x, yc, ws[i], 66, 33, fill, fo);
        var circ = circL(comp, "etapa-circulo-" + (i + 1), x + 12 + 22, yc, 44, (st === "act") ? WHITE : [1, 1, 1], (st === "act") ? 100 : 22);
        var inner;
        if (st === "done") {
            inner = newShape(comp, "etapa-check-" + (i + 1), x + 12 + 22, yc);
            var gg = gAdd(inner); addPathP(gg, polyShape([[-9, 1], [-3, 8], [10, -7]], false)); addStroke(gg, WHITE, 4, 100, true);
        } else {
            inner = addTxt(comp, String(i + 1), { x: x + 12 + 22, y: yc + 9, size: 26, font: F_XB, color: (st === "act") ? RED : WHITE, just: "c", name: "etapa-numero-" + (i + 1) });
        }
        POS(ts[i]).setValue([x + 12 + 44 + 14, yc + 10]);
        ts[i].moveToBeginning(); inner.moveToBeginning();
        kids.push(pill); kids.push(circ); kids.push(inner); kids.push(ts[i]);
        if (i < 2) { var con = rectL(comp, "conector-" + (i + 1), x + ws[i], yc, 46, 4, 2, WHITE, 55); kids.push(con); x += ws[i] + 46; }
    }
    var i2;
    if (first) {
        for (i2 = 0; i2 < kids.length; i2++) { anim(kids[i2], { t0: 0.15, d: 0.7, dy: -40, tx: C.tx, exitDx: 0 }); }
    } else {
        for (i2 = 0; i2 < kids.length; i2++) { kfs(OP(kids[i2]), [[0, 100], [C.tx, 100], [C.tx + 0.38, 0]], 60); }
    }
}

/* ============================================================
   CONSTRUCCION DE CADA TOMA
   ============================================================ */
function buildMoment(n, folder) {
    var m = G[n], L = CF[n] / FPS;
    var comp = app.project.items.addComp("GFX_T" + (n < 10 ? "0" : "") + n, 1920, 1080, 1, L, FPS);
    comp.parentFolder = folder;
    comp.bgColor = [0, 0, 0];
    var C = { comp: comp, n: n, L: L, tx: L - 0.42, TW: function (p) { return TW(n, p); } };
    var i, it;
    for (i = 0; i < m.items.length; i++) {
        it = m.items[i];
        try { BLD[it.type](C, it); }
        catch (e) { LOG.push("T" + n + " " + it.type + ": " + e.toString() + (e.line ? " (l." + e.line + ")" : "")); }
    }
    if (m.stage) { try { buildChips(C, m.stage[0], !!m.stage[1]); } catch (e2) { LOG.push("T" + n + " chips: " + e2.toString()); } }
    try {
        var first = m.items[0], kind = m.scrim || first.pos || "bl";
        if (first.type !== "end") { mkScrim(C, kind); }
    } catch (e3) { LOG.push("T" + n + " scrim: " + e3.toString()); }
    return comp;
}

/* ============================================================
   PROYECTO
   ============================================================ */
function pad2(n) { return (n < 10 ? "0" : "") + n; }
function main() {
    if (!app.project) { app.newProject(); }
    var proj = app.project, n, i;
    var fG = proj.items.addFolder("01_GRAFICAS_POR_TOMA");
    var fF = proj.items.addFolder("02_FOOTAGE_KLING");
    var fV = proj.items.addFolder("03_VO_POR_TOMA");
    var master = proj.items.addComp(MASTER_NAME, 1920, 1080, 1, SEQ_FRAMES / FPS, FPS);
    var imp = function (path, folder) {
        var f = new File(path);
        if (!f.exists) { LOG.push("no encuentro: " + path); return null; }
        try { var it = proj.importFile(new ImportOptions(f)); it.parentFolder = folder; return it; }
        catch (e) { LOG.push("no pude importar: " + path + " (" + e.toString() + ")"); return null; }
    };
    var nFoot = 0, nVo = 0, nGfx = 0, lay;
    if (IMPORT_FOOTAGE) {
        for (n = 1; n <= 63; n++) {
            var it = imp(KL_PATH.replace("%%", pad2(n)), fF);
            if (!it) { continue; }
            lay = master.layers.add(it);
            lay.name = "S" + pad2(n) + " footage (guia)";
            lay.startTime = CS[n] / FPS;
            lay.outPoint = (CS[n] + CF[n]) / FPS;
            try { SC(lay).setValue([150, 150]); } catch (e1) { }
            try { lay.audioEnabled = false; } catch (e2) { }
            try { lay.guideLayer = true; } catch (e3) { }
            nFoot++;
        }
    }
    if (IMPORT_VO) {
        for (n = 1; n <= 63; n++) {
            var iv = imp(VO_PATH.replace("%%", pad2(n)), fV);
            if (!iv) { continue; }
            lay = master.layers.add(iv);
            lay.name = "VO S" + pad2(n);
            lay.startTime = VS[n] / FPS;
            nVo++;
        }
    }
    var keys = [];
    for (n = 1; n <= 63; n++) { if (G[n]) { keys.push(n); } }
    for (i = 0; i < keys.length; i++) {
        n = keys[i];
        var comp = buildMoment(n, fG);
        lay = master.layers.add(comp);
        lay.name = "GFX T" + pad2(n);
        lay.startTime = CS[n] / FPS;
        nGfx++;
    }
    try { master.openInViewer(); } catch (e4) { }
    var msg = "Listo: " + nGfx + " graficas por toma en la composicion '" + MASTER_NAME + "'.\n" + (IMPORT_FOOTAGE ? ("Footage guia: " + nFoot + " clips.\n") : "") + (IMPORT_VO ? ("VO: " + nVo + " tomas.\n") : "");
    msg += "Duracion: " + (SEQ_FRAMES / FPS).toFixed(1) + " s a " + FPS + " fps (alineada con EDIT_V03).";
    if (LOG.length) { msg += "\n\nAvisos (" + LOG.length + "):\n" + LOG.slice(0, 14).join("\n"); }
    alert(msg);
}

app.beginUndoGroup("CLEAR - Graficas Plan de Evacuacion");
try { main(); }
catch (err) { alert("El script se detuvo: " + err.toString() + (err.line ? " (linea " + err.line + ")" : "") + (LOG.length ? "\n\n" + LOG.join("\n") : "")); }
app.endUndoGroup();
