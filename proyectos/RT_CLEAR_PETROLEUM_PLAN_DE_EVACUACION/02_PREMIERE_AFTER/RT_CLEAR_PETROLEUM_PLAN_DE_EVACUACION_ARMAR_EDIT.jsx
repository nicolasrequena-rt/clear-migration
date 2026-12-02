// RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION - armado del edit en Premiere Pro
// Uso: File > Scripts > Run Script File... (o arrastrar a la consola de ExtendScript).
// Importa 63 clips Kling 4.0 + 63 clips Omni + la VO completa, arma la secuencia
// (V1 = Kling, V2 = Omni desactivado, A1 = VO) y agrega un marcador por toma.
// Los cortes son una estimacion (largo de cada toma de voz escalado a la VO completa).

var ROOT = "H:/Shared drives/028_CLEAR_PETROLEUM/RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION";
var KL_DIR = ROOT + "/03_AI/01_VIDEOS/KLING40_720p_8s/";
var OM_DIR = ROOT + "/03_AI/01_VIDEOS/OMNI_720p_8s/";
var VO_FILE = ROOT + "/03_AI/02_VO/RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_VO_COMPLETA_ELEVENV4_V01.mp3";
var PROJ_FILE = ROOT + "/02_PREMIERE_AFTER/RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_EDIT_V01.prproj";
var PREFIX = "RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_CLIP_S";
var SEQ_NAME = "RT_CLEAR_PLAN_DE_EVACUACION_EDIT_V01";
var STARTS = [0.0, 1.8333, 5.4167, 7.2917, 9.75, 13.3333, 16.0833, 18.5417, 23.2083, 27.2917, 31.7917, 35.375, 39.1667, 43.5833, 47.2083, 50.625, 55.5833, 59.2917, 67.2917, 72.8333, 77.5417, 82.125, 87.5, 93.25, 98.5417, 102.9583, 107.5417, 111.8333, 116.3333, 120.5417, 124.6667, 128.5833, 132.5, 137.5833, 142.1667, 145.7917, 149.7917, 154.1667, 157.0833, 160.125, 163.75, 167.9583, 171.5833, 176.0833, 180.0833, 183.875, 187.2083, 190.4167, 194.3333, 198.4167, 203.7917, 207.5, 213.5417, 216.5833, 221.2917, 226.6667, 229.9583, 233.375, 236.875, 239.625, 245.0, 251.125, 255.0];
var ENDS = [1.8333, 5.4166, 7.2917, 9.75, 13.3333, 16.0833, 18.5416, 23.2084, 27.2916, 31.7917, 35.375, 39.1667, 43.5834, 47.2083, 50.625, 55.5833, 59.2916, 67.2917, 72.8334, 77.5416, 82.125, 87.5, 93.25, 98.5417, 102.9584, 107.5416, 111.8334, 116.3333, 120.5416, 124.6667, 128.5834, 132.5, 137.5833, 142.1666, 145.7917, 149.7917, 154.1667, 157.0834, 160.125, 163.75, 167.9583, 171.5833, 176.0833, 180.0833, 183.875, 187.2083, 190.4166, 194.3334, 198.4166, 203.7917, 207.5, 213.5417, 216.5834, 221.2916, 226.6667, 229.9584, 233.375, 236.875, 239.625, 245.0, 251.125, 255.0, 258.0417];
var TEXTS = ["Son las tres de la ma\u00f1ana.", "Yamila tiene veintitr\u00e9s a\u00f1os y duerme en el campamento.", "De pronto, suena la alarma.", "Por debajo de la puerta entra humo gris.", "Y Yamila, sentada en la cama, no sabe qu\u00e9 hacer.", "Pero hace unos d\u00edas alguien le mostr\u00f3 el plan.", "Sigui\u00f3 las flechas verdes hasta la salida.", "Esta vez, el plan funcion\u00f3. Pero casi nadie lo logra.", "Gabriela, de HSE, se lo hab\u00eda explicado la primera semana.", "Un plan de contingencias controla la emergencia y minimiza sus consecuencias.", "Tiene una estructura estrat\u00e9gica y operativa para responder.", "Ante una emergencia, la gente reacciona con p\u00e1nico y gritos.", "En un incendio, el 94% no usa las salidas de emergencia.", "Y el 87% ni siquiera intenta usarlas.", "Por eso existe el plan: para que no tengas que improvisar.", "Cuidar a visitantes y colaboradores, mejorar la seguridad, proteger los bienes.", "Cumplir la ley y analizar las amenazas de cada instalaci\u00f3n.", "Lo respaldan la Ley 19.587, el Decreto 351/79 y la ISO 45001.", "Tres palabras para entender el plan: contingencia, emergencia y evacuaci\u00f3n.", "Contingencia: algo posible, no deseado, con potencial de da\u00f1o.", "Emergencia: un suceso s\u00fabito que ya ocurri\u00f3 y produce da\u00f1o.", "Evacuar: llevar personas de una zona de mayor amenaza a otra de menor peligro.", "Hay once contingencias posibles: incendio, explosi\u00f3n, derrames, fugas de gas.", "Accidentes de tr\u00e1nsito, emergencia m\u00e9dica, descontrol de pozo, clima extremo.", "Y por \u00faltimo: incidentes especiales, conflictos y sabotaje.", "Cada contingencia se mide por su magnitud: baja, media o alta.", "Baja: sin asistencia m\u00e9dica, y la persona sigue trabajando.", "Media: necesita asistencia m\u00e9dica y no puede retomar sus tareas.", "Alta: interviene Emergencias M\u00e9dicas; no puede valerse por s\u00ed misma.", "Tres etapas: el antes, el durante y el despu\u00e9s.", "El antes es el escudo, cuando todo est\u00e1 en calma.", "Primero: identificar qu\u00e9 puede fallar, como un incendio.", "Luego, asignar roles claros: qui\u00e9n lidera, qui\u00e9n llama, qui\u00e9n comunica.", "Y simulacros: practicar de verdad cada escenario posible y mejorarlo.", "Yamila lo practic\u00f3. Y su cuerpo lo record\u00f3.", "Durante: apenas se detecta algo anormal, se activa la alarma.", "Se eval\u00faa la gravedad: protocolo leve, moderado o severo.", "Se contiene, y lo primero es evacuar a todos.", "Y tambi\u00e9n: usar extintores y cortar el gas.", "Se comunica a los equipos, para evitar rumores y p\u00e1nico.", "Si supera la capacidad interna, se da acceso a los servicios p\u00fablicos.", "Pasado el peligro, empieza el regreso a la normalidad.", "Se eval\u00faan los da\u00f1os: infraestructura, equipos, datos.", "Se restauran primero los servicios cr\u00edticos, y luego los dem\u00e1s.", "Los roles de emergencia se desactivan: vuelve el mando habitual.", "Se re\u00fane al equipo: \u00bfqu\u00e9 funcion\u00f3 y qu\u00e9 fall\u00f3?", "Se actualiza el plan, y el ciclo vuelve a empezar.", "Yamila vuelve a casa. El camino tambi\u00e9n se cuida.", "Es un hecho s\u00fabito y violento en el trayecto directo casa\u2013trabajo.", "Primero: el recorrido normal y habitual, sin pausas largas por intereses personales.", "Segundo: de tu casa al trabajo, o al rev\u00e9s.", "Tercero, solo tres desv\u00edos: estudio, otro trabajo o un familiar directo enfermo.", "Y se avisan antes y por escrito al empleador.", "Las causas pueden ser t\u00e9cnicas: el veh\u00edculo, la ruta, la se\u00f1alizaci\u00f3n.", "O humanas: celular, apuro, cansancio, exceso de confianza.", "Respet\u00e1 las normas de tr\u00e1nsito y tu rol en la v\u00eda.", "Us\u00e1 siempre casco, luces y chaleco reflectivo.", "Informate del tr\u00e1nsito y del transporte antes de salir.", "Y evit\u00e1 las distracciones: guard\u00e1 el celular.", "Error: quedarte paralizado. Correcto: seguir la salida y el plan.", "Error: sin casco y con celular. Correcto: casco puesto y celular guardado.", "Cuando suena la alarma, no se improvisa: se ejecuta el plan.", "Conoc\u00e9 el plan hoy, para no improvisar ma\u00f1ana."];
var errors = [];

function pad2(n) { return (n < 10 ? "0" : "") + n; }
function T(sec) { var t = new Time(); t.seconds = sec; return t; }
function log(m) { try { $.writeln(m); } catch (e) {} }
function fail(where, e) { errors.push(where + ": " + (e && e.message ? e.message : e)); log("ERROR " + where + ": " + e); }

function findItem(bin, base) {
    var key = base.toLowerCase();
    for (var i = 0; i < bin.children.numItems; i++) {
        var it = bin.children[i];
        var nm = String(it.name).toLowerCase();
        if (nm === key || nm === key.replace(/\.[^.]+$/, "")) return it;
    }
    return null;
}

function importInto(bin, paths) {
    var ok = app.project.importFiles(paths, true, bin, false);
    if (!ok) throw new Error("importFiles devolvio false");
}

function main() {
    if (!File(VO_FILE).exists) { alert("No encuentro la VO:\n" + VO_FILE + "\n\nEl drive H: tiene que estar montado."); return; }

    // 1) proyecto
    var useOpen = false;
    try { useOpen = !!(app.project && app.project.path && String(app.project.path) !== ""); } catch (e) {}
    if (useOpen) {
        useOpen = confirm("Hay un proyecto abierto:\n" + app.project.path + "\n\nSI = usar este proyecto.\nNO = crear uno nuevo (" + PROJ_FILE.split("/").pop() + ").");
    }
    if (!useOpen) {
        app.newProject(File(PROJ_FILE).fsName);
    }
    var proj = app.project;
    var root = proj.rootItem;

    // 2) bins e importacion
    var binKl = root.createBin("KLING40_720p_8s");
    var binOm = root.createBin("OMNI_720p_8s");
    var binVo = root.createBin("VO");
    var klPaths = [], omPaths = [], i;
    for (i = 1; i <= 63; i++) {
        klPaths.push(File(KL_DIR + PREFIX + pad2(i) + "_KLING40_V01.mp4").fsName);
        omPaths.push(File(OM_DIR + PREFIX + pad2(i) + "_OMNI_V01.mp4").fsName);
    }
    try { importInto(binKl, klPaths); } catch (e) { fail("importar Kling", e); }
    try { importInto(binOm, omPaths); } catch (e) { fail("importar Omni", e); }
    try { importInto(binVo, [File(VO_FILE).fsName]); } catch (e) { fail("importar VO", e); }

    var kl = [], om = [];
    for (i = 1; i <= 63; i++) {
        kl.push(findItem(binKl, PREFIX + pad2(i) + "_KLING40_V01.mp4"));
        om.push(findItem(binOm, PREFIX + pad2(i) + "_OMNI_V01.mp4"));
    }
    var vo = findItem(binVo, "RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_VO_COMPLETA_ELEVENV4_V01.mp3");
    if (!kl[0] || !vo) { alert("La importacion no termino bien (faltan items). Mira la consola de ExtendScript.\n" + errors.join("\n")); return; }

    // 3) secuencia con los ajustes del primer clip (1280x720, 24 fps)
    var seqName = SEQ_NAME;
    proj.createNewSequenceFromClips(seqName, [kl[0]], root);
    var seq = null;
    for (i = 0; i < proj.sequences.numSequences; i++) { if (proj.sequences[i].name === seqName) seq = proj.sequences[i]; }
    if (!seq) { seq = proj.activeSequence; }
    if (!seq) { alert("No pude crear la secuencia."); return; }
    try { proj.openSequence(seq.sequenceID); } catch (e) {}

    function clearTracks(tracks) {
        for (var t = 0; t < tracks.numTracks; t++) {
            var tr = tracks[t];
            for (var c = tr.clips.numItems - 1; c >= 0; c--) { try { tr.clips[c].remove(false, false); } catch (e) {} }
        }
    }
    clearTracks(seq.videoTracks);
    clearTracks(seq.audioTracks);

    // 4) video: en orden, cada clip pisa la cola del anterior
    function placeVideo(trackIdx, items, label) {
        var tr = seq.videoTracks[trackIdx];
        for (var k = 0; k < 63; k++) {
            if (!items[k]) { fail(label + " toma " + (k + 1), "clip no encontrado"); continue; }
            try { tr.overwriteClip(items[k], T(STARTS[k])); } catch (e) { fail(label + " toma " + (k + 1), e); }
        }
        // recortar la cola del ultimo clip
        try {
            var n = tr.clips.numItems;
            if (n > 0) { tr.clips[n - 1].end = T(ENDS[62]); }
        } catch (e) { fail(label + " recorte final", e); }
    }
    placeVideo(0, kl, "Kling");
    placeVideo(1, om, "Omni");

    // 5) el audio propio de los clips se descarta; queda solo la VO
    clearTracks(seq.audioTracks);
    try { seq.audioTracks[0].overwriteClip(vo, T(0)); } catch (e) { fail("VO", e); }

    // 6) Omni (V2) desactivado para que se vea Kling
    try { seq.videoTracks[1].setMute(1); } catch (e) { log("setMute V2 no disponible: " + e); }
    try {
        var v2 = seq.videoTracks[1];
        for (var d = 0; d < v2.clips.numItems; d++) { try { v2.clips[d].disabled = true; } catch (e2) {} }
    } catch (e) { fail("desactivar V2", e); }

    // 7) marcadores por toma
    for (i = 0; i < 63; i++) {
        try {
            var m = seq.markers.createMarker(STARTS[i]);
            m.name = "T" + pad2(i + 1);
            m.comments = TEXTS[i];
        } catch (e) { fail("marcador " + (i + 1), e); }
    }

    try { proj.save(); } catch (e) { fail("guardar", e); }

    var msg = "Listo: secuencia '" + seqName + "' armada (V1 Kling, V2 Omni desactivado, A1 VO, 63 marcadores).";
    if (errors.length) msg += "\n\nAvisos (" + errors.length + "):\n" + errors.slice(0, 12).join("\n");
    alert(msg);
}

try { main(); } catch (e) { alert("El script se detuvo: " + e + (e.line ? " (linea " + e.line + ")" : "") + "\n\n" + errors.join("\n")); }
