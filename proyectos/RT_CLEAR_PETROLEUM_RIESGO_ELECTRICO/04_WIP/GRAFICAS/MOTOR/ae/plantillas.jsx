/* ============================================================
   PLANTILLAS (estilo aprobado de Riesgo Electrico, 1920x1080)
   Cada plantilla recibe C {comp, L, tx, last} y c (datos con tiempos ya calculados, en segundos).
   ============================================================ */
var BLD = {};
function T(v) { return (v === undefined || v === null) ? 0.2 : v; }

/* posicion de un bloque de W x H (hk = alto del antetitulo) */
function place(pos, W, H, hk) {
    var total = H + hk, right = (pos === "br" || pos === "tr" || pos === "cr"), top, x;
    if (pos === "tl" || pos === "tr") { top = 110; }
    else if (pos === "cl" || pos === "cr") { top = (1080 - total) / 2; }
    else { top = 952 - total; }
    x = right ? 1920 - 120 - W : (pos === "bc" ? (1920 - W) / 2 : 120);
    return { ktop: top, top: top + hk, x: x, xr: x + W, right: right };
}
var HK = 74;

/* sombra suave de fondo: solido del tamano del cuadro con una mascara muy difuminada (reemplaza a la anterior) */
function mkScrim(C, kind) {
    var op = 72, l = C.comp.layers.addSolid(INK, "sombra", 1920, 1080, 1, C.comp.duration);
    var m = l.property("ADBE Mask Parade").addProperty("ADBE Mask Atom"), s = new Shape();
    function ovalo(cx, cy, rx, ry) { var kx = 0.5523 * rx, ky = 0.5523 * ry; s.vertices = [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]]; s.inTangents = [[-kx, 0], [0, -ky], [kx, 0], [0, ky]]; s.outTangents = [[kx, 0], [0, ky], [-kx, 0], [0, -ky]]; }
    function caja(x0, y0, x1, y1) { s.vertices = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    var f = [760, 440];
    if (kind === "br") { ovalo(1920, 1080, 640, 330); }
    else if (kind === "tl") { ovalo(0, 0, 640, 330); op = 62; }
    else if (kind === "tr") { ovalo(1920, 0, 560, 300); f = [680, 400]; op = 66; }
    else if (kind === "cl") { caja(-600, -600, 520, 1680); f = [900, 0]; op = 70; }
    else if (kind === "cr") { caja(1300, -600, 2520, 1680); f = [900, 0]; op = 70; }
    else if (kind === "bc") { caja(-600, 830, 2520, 1700); f = [0, 440]; op = 75; }
    else { ovalo(0, 1080, 640, 330); }
    s.closed = true;
    m.property("ADBE Mask Shape").setValue(s);
    m.property("ADBE Mask Feather").setValue(f);
    kfs(OP(l), [[0, 0], [0.7, op], [C.tx, op], [C.tx + 0.38, 0]], 60);
    l.moveToEnd();
    return l;
}

function kicker(C, str, P, t0) {
    var base = P.ktop + 42;
    var t = addTxt(C.comp, str.toUpperCase(), { x: 0, y: 0, size: 46, font: F_XB, track: 140, color: WHITE, name: "antetitulo", just: P.right ? "r" : "l" });
    var w = tW(t);
    var dx = P.right ? P.xr - w - 20 - 62 : P.x;
    var dash = rectL(C.comp, "antetitulo-linea", dx, base - 16, 62, 11, 5.5, RED, 100);
    POS(t).setValue([P.right ? P.xr : P.x + 82, base]);
    shadow(t, 85, 3, 18);
    anim(dash, { t0: t0, d: 0.5, dx: -34, tx: C.tx, exitDx: 0 });
    anim(t, { t0: t0, d: 0.5, dx: -34, tx: C.tx, exitDx: 0 });
}

/* ---- TITULO CON PANEL ---- */
BLD.key = function (C, c) {
    var comp = C.comp, t0 = T(c.at);
    var ts = (c.subAt !== undefined) ? Math.max(c.subAt, t0 + 0.55) : t0 + 0.6;
    var title = addTxt(comp, c.title.toUpperCase(), { x: 0, y: 0, size: 86, font: F_XB, track: 12, name: "titulo" });
    var wT = tW(title), sub = null, wS = 0;
    if (c.sub) { sub = addTxt(comp, c.sub, { x: 0, y: 0, size: 36, font: F_M, name: "subtitulo" }); wS = tW(sub); }
    var pw = Math.max(700, 58 + Math.max(wT, wS) + 70);
    var ph = 34 + 88 + (c.sub ? 16 + 45 : 0) + 36;
    var P = place(c.pos || "bl", pw, ph, c.kicker ? HK : 0);
    var yc = P.top + ph / 2, red = (c.tone === "red");
    var panel = rectL(comp, "panel", P.x, yc, pw, ph, 26, red ? RED : TEAL, 96);
    shadow(panel, 55, 30, 60);
    var bar = rectL(comp, "barra", P.x, yc, 14, ph, 0, red ? WHITE : RED, 100);
    POS(title).setValue([P.x + 58, P.top + 34 + 72]);
    if (sub) { POS(sub).setValue([P.x + 58, P.top + 34 + 88 + 16 + 34]); }
    title.moveToBeginning(); if (sub) { sub.moveToBeginning(); }
    wipe(panel, 0, -ph / 2, pw, ph / 2, t0 + 0.04, 0.7);
    anim(panel, { t0: t0 + 0.04, d: 0.3, tx: C.tx });
    kfs(SC(bar), [[t0, [100, 0]], [t0 + 0.4, [100, 100]]], 80);
    anim(bar, { t0: t0, d: 0.3, tx: C.tx });
    wipe(title, -12, -92, wT + 24, 26, t0 + 0.18, 0.6);
    anim(title, { t0: t0 + 0.18, d: 0.6, dy: 46, tx: C.tx });
    if (sub) { anim(sub, { t0: ts, d: 0.55, dy: 18, tx: C.tx }); }
    if (c.kicker) { kicker(C, c.kicker, P, t0); }
};

/* ---- FILAS TIPO PILDORA ---- */
BLD.list = function (C, c) {
    var comp = C.comp, i, n = c.rows.length, txts = [], rw = [], hs = [], total = 0, W = 0;
    var pos = c.pos || "bl", right = (pos === "br" || pos === "tr" || pos === "cr");
    for (i = 0; i < n; i++) {
        var r = c.rows[i], sm = !!r.sm;
        var tx = addTxt(comp, r.t.toUpperCase(), { x: 0, y: 0, size: sm ? 34 : 46, font: F_XB, track: 15, name: "fila-texto-" + (i + 1) });
        txts.push(tx);
        rw.push(16 + (sm ? 44 : 66) + 18 + tW(tx) + (sm ? 40 : 50));
        hs.push(sm ? 72 : 96);
        total += hs[i] + (i > 0 ? 16 : 0);
        W = Math.max(W, rw[i] + ((sm && !right) ? 84 : 0));
    }
    var P = place(pos, W, total, c.kicker ? HK : 0), y = P.top, tmin = 999;
    for (i = 0; i < n; i++) {
        var rr = c.rows[i], s = !!rr.sm, h = hs[i], yc = y + h / 2, w = rw[i], t = T(rr.at);
        var left = P.right ? P.xr - w : P.x + (s ? 84 : 0), bd = s ? 44 : 66, size = s ? 34 : 46;
        tmin = Math.min(tmin, t);
        var row = rectL(comp, "fila-" + (i + 1), left, yc, w, h, h / 2, TEAL, 96);
        shadow(row, 50, 22, 44);
        var bul = circL(comp, "vineta-" + (i + 1), left + 16 + bd / 2, yc, bd, RED, 100);
        var inner;
        if (rr.n) { inner = addTxt(comp, String(rr.n), { x: left + 16 + bd / 2, y: yc + (s ? 9 : 12), size: s ? 26 : 34, font: F_XB, just: "c", name: "numero-" + (i + 1) }); }
        else { inner = logoL(comp, "gota-" + (i + 1), left + 16 + bd / 2, yc, s ? 28 : 42, WHITE, true, WHITE); }
        POS(txts[i]).setValue([left + 16 + bd + 18, yc + 0.35 * size]);
        txts[i].moveToBeginning();
        wipe(row, 0, -h / 2, w, h / 2, t, 0.65);
        anim(row, { t0: t, d: 0.65, dx: -46, tx: C.tx });
        anim(bul, { t0: t + 0.1, d: 0.5, s0: 40, tx: C.tx });
        anim(inner, { t0: t + 0.1, d: 0.5, s0: 40, tx: C.tx });
        anim(txts[i], { t0: t + 0.1, d: 0.5, dx: -30, tx: C.tx });
        y += h + 16;
    }
    if (c.kicker) { kicker(C, c.kicker, P, Math.max(0.1, tmin - 0.25)); }
};

/* ---- TARJETAS DE NORMAS ---- */
BLD.badges = function (C, c) {
    var comp = C.comp, i, n = c.cards.length, ks = [], vs = [], ws = [], tot = 0, tmin = 999;
    for (i = 0; i < n; i++) {
        var kt = addTxt(comp, c.cards[i].k.toUpperCase(), { x: 0, y: 0, size: 34, font: F_XB, track: 120, color: RED, name: "tarjeta-rotulo-" + (i + 1) });
        var vt = addTxt(comp, c.cards[i].v, { x: 0, y: 0, size: 72, font: F_XB, color: TEAL, name: "tarjeta-valor-" + (i + 1) });
        ks.push(kt); vs.push(vt);
        ws.push(Math.max(290, 88 + Math.max(tW(kt), tW(vt)))); tot += ws[i] + (i > 0 ? 26 : 0);
    }
    var H = 177, P = place(c.pos || "bl", tot, H, c.kicker ? HK : 0), x = P.x;
    for (i = 0; i < n; i++) {
        var w = ws[i], cx = x + w / 2, cy = P.top + H / 2, t = T(c.cards[i].at);
        tmin = Math.min(tmin, t);
        var card = rectL(comp, "tarjeta-" + (i + 1), x, cy, w, H, 14, WHITE, 100);
        shadow(card, 55, 26, 54);
        var stripe = rectL(comp, "franja-roja-" + (i + 1), x, P.top + 5, w, 10, 0, RED, 100);
        POS(ks[i]).setValue([x + 44, P.top + 66]); POS(vs[i]).setValue([x + 44, P.top + 146]);
        ks[i].moveToBeginning(); vs[i].moveToBeginning();
        var nl = nullAt(comp, "grupo-tarjeta-" + (i + 1), cx, cy);
        adopt(nl, [card, stripe, ks[i], vs[i]]);
        animG(nl, [card, stripe, ks[i], vs[i]], { t0: t, d: 0.7, dy: 60, s0: 70, tx: C.tx, exitDx: 0 });
        x += w + 26;
    }
    if (c.kicker) { kicker(C, c.kicker, P, Math.max(0.1, tmin - 0.25)); }
};

/* ---- ETIQUETAS BLANCAS ---- */
BLD.tags = function (C, c) {
    var comp = C.comp, i, n = c.tags.length, tx = [], ws = [], maxW = 1500, rowW = 0, r = 0, xy = [], W = 0, tmin = 999;
    for (i = 0; i < n; i++) {
        var t = addTxt(comp, c.tags[i].t.toUpperCase(), { x: 0, y: 0, size: 34, font: F_XB, color: TEAL, track: 20, name: "etiqueta-texto-" + (i + 1) });
        tx.push(t); ws.push(22 + 14 + 14 + tW(t) + 34);
    }
    for (i = 0; i < n; i++) {
        if (rowW > 0 && rowW + 14 + ws[i] > maxW) { r++; rowW = 0; }
        var off = rowW > 0 ? rowW + 14 : 0;
        xy.push([off, r]); rowW = off + ws[i]; W = Math.max(W, rowW);
    }
    var H = (r + 1) * 76 + r * 14, P = place(c.pos || "bl", W, H, c.kicker ? HK : 0);
    for (i = 0; i < n; i++) {
        var x = P.x + xy[i][0], yc = P.top + xy[i][1] * 90 + 38, w = ws[i], at = T(c.tags[i].at);
        tmin = Math.min(tmin, at);
        var pill = rectL(comp, "etiqueta-" + (i + 1), x, yc, w, 76, 38, WHITE, 100);
        shadow(pill, 45, 18, 36);
        var dot = circL(comp, "punto-" + (i + 1), x + 22 + 7, yc, 14, RED, 100);
        POS(tx[i]).setValue([x + 22 + 14 + 14, yc + 12]);
        tx[i].moveToBeginning();
        var nl = nullAt(comp, "grupo-etiqueta-" + (i + 1), x + w / 2, yc);
        adopt(nl, [pill, dot, tx[i]]);
        animG(nl, [pill, dot, tx[i]], { t0: at, d: 0.6, dy: 34, s0: 80, fd: 0.25, tx: C.tx, exitDx: 0 });
    }
    if (c.kicker) { kicker(C, c.kicker, P, Math.max(0.1, tmin - 0.25)); }
};

/* ---- AVISO ROJO CON ICONO ---- */
BLD.alert = function (C, c) {
    var comp = C.comp, t0 = T(c.at), ak = null, wk = 0;
    if (c.kicker) { ak = addTxt(comp, c.kicker.toUpperCase(), { x: 0, y: 0, size: 45, font: F_XB, track: 100, name: "aviso-antetitulo" }); wk = tW(ak); }
    var at = addTxt(comp, c.title.toUpperCase(), { x: 0, y: 0, size: 68, font: F_XB, track: 12, name: "aviso-titulo" });
    var W = 24 + 136 + 30 + Math.max(wk, tW(at)) + 62, H = 184;
    var P = place(c.pos || "bl", W, H, 0), yc = P.top + H / 2, ix = P.x + 24 + 68, tx = P.x + 24 + 136 + 30;
    var box = rectL(comp, "aviso-fondo", P.x, yc, W, H, 92, RED, 100);
    shadow(box, 60, 30, 70);
    var ring = newShape(comp, "aviso-onda", ix, yc);
    var gr = gAdd(ring); addEllP(gr, 130, 130, 0, 0); addStroke(gr, WHITE, 6, 100, false);
    var dot = circL(comp, "aviso-icono", ix, yc, 136, WHITE, 100);
    var ex = addTxt(comp, "!", { x: ix, y: yc + 31, size: 88, font: F_BL, color: RED, just: "c", name: "aviso-signo" });
    if (ak) { POS(ak).setValue([tx, yc - 14]); POS(at).setValue([tx, yc + 55]); ak.moveToBeginning(); } else { POS(at).setValue([tx, yc + 24]); }
    at.moveToBeginning();
    var nl = nullAt(comp, "grupo-aviso", P.x + W / 2, yc);
    var kids = ak ? [box, dot, ex, ak, at] : [box, dot, ex, at];
    adopt(nl, kids); adopt(nl, [ring]);
    animG(nl, kids, { t0: t0, d: 0.55, s0: 72, fd: 0.22, tx: C.tx, exitDx: -60 });
    SC(ring).expression = "var t=time-" + t0 + "; var k=t>0?(t%1.1)/1.1:0; [100,100]*(1+k*0.75)";
    OP(ring).expression = "var t=time-" + t0 + "; var k=(t%1.1)/1.1; (t>0?(1-k)*80:0)*linear(time," + C.tx + "," + (C.tx + 0.38) + ",1,0)";
};

/* ---- ERROR / CORRECTO ---- */
BLD.split = function (C, c) {
    var comp = C.comp, i, defs = [{ bad: true, txt: c.bad, lab: "ERROR", t: T(c.atBad), x: 60 }, { bad: false, txt: c.ok, lab: "CORRECTO", t: T(c.atOk), x: 1000 }];
    for (i = 0; i < 2; i++) {
        var d = defs[i], W = 860, tx = d.x + 20 + 100 + 26;
        var frase = addTxt(comp, d.txt.toUpperCase(), { x: 0, y: 0, size: 42, font: F_XB, track: 12, name: "frase-" + d.lab });
        var dos = false;
        if (tW(frase) > 660) {
            var tp = frase.property("ADBE Text Properties").property("ADBE Text Document"), doc = tp.value;
            doc.text = breakLines(d.txt.toUpperCase(), Math.floor(d.txt.length * 660 / tW(frase)));
            try { doc.autoLeading = false; doc.leading = 46; } catch (e) { }
            tp.setValue(doc); dos = true;
        }
        var H = dos ? 180 : 160, yc = 1010 - H / 2;
        var lab = addTxt(comp, d.lab, { x: tx, y: yc - (dos ? 34 : 8), size: 40, font: F_XB, track: 200, name: "rotulo-" + d.lab });
        POS(frase).setValue([tx, yc + (dos ? 12 : 38)]);
        var pill = rectL(comp, "pildora-" + d.lab, d.x, yc, W, H, 80, d.bad ? RED : TEAL3, 100);
        shadow(pill, 55, 26, 54);
        var ic = circL(comp, "icono-fondo-" + d.lab, d.x + 70, yc, 100, WHITE, 100);
        var mark = newShape(comp, "icono-" + d.lab, d.x + 70, yc);
        var g = gAdd(mark);
        if (d.bad) { addPathP(g, polyShape([[-20, -20], [20, 20]], false)); addPathP(g, polyShape([[20, -20], [-20, 20]], false)); addStroke(g, RED, 10, 100, true); }
        else {
            addPathP(g, polyShape([[-24, 2], [-8, 18], [24, -18]], false)); gC(g).addProperty("ADBE Vector Filter - Trim"); addStroke(g, TEAL, 10, 100, true);
            /* despues de agregar propiedades hay que volver a pedir la referencia */
            var trim = mark.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property("ADBE Vector Filter - Trim");
            kfs(trim.property("ADBE Vector Trim End"), [[d.t + 0.25, 0], [d.t + 0.75, 100]], 70);
        }
        lab.moveToBeginning(); frase.moveToBeginning();
        var nl = nullAt(comp, "grupo-" + d.lab, d.x + W / 2, yc);
        adopt(nl, [pill, ic, mark, lab, frase]);
        animG(nl, [pill, ic, mark, lab, frase], { t0: d.t, d: 0.6, dy: 120, fd: 0.2, tx: C.tx, exitDx: 0 });
    }
};

/* ---- FRASE EN BANDAS ---- */
BLD.statement = function (C, c) {
    var comp = C.comp, i, n = c.lines.length, txts = [], ws = [], hs = [], total = 0, W = 0, tmin = 999;
    for (i = 0; i < n; i++) {
        var l = c.lines[i], size = l.sm ? 74 : 104;
        var t = addTxt(comp, l.t.toUpperCase(), { x: 0, y: 0, size: size, font: F_XB, track: 10, color: (l.c === "p") ? TEAL : WHITE, name: "frase-" + (i + 1) });
        txts.push(t); ws.push(tW(t) + 80); hs.push(l.sm ? 104 : 135); total += hs[i] + (i > 0 ? 20 : 0); W = Math.max(W, ws[i]);
    }
    var P = place(c.pos || "bl", W, total, c.kicker ? HK : 0), y = P.top;
    for (i = 0; i < n; i++) {
        var ln = c.lines[i], yc = y + hs[i] / 2, size2 = ln.sm ? 74 : 104, at = T(ln.at);
        var col = (ln.c === "r") ? RED : ((ln.c === "p") ? WHITE : TEAL), left = P.right ? P.xr - ws[i] : P.x;
        tmin = Math.min(tmin, at);
        var slab = rectL(comp, "banda-" + (i + 1), left, yc, ws[i], hs[i], 22, col, 100);
        shadow(slab, 55, 26, 54);
        POS(txts[i]).setValue([left + 40, yc + 0.35 * size2]);
        txts[i].moveToBeginning();
        wipe(slab, 0, -hs[i] / 2, ws[i], hs[i] / 2, Math.max(0, at - 0.05), 0.75);
        anim(slab, { t0: Math.max(0, at - 0.05), d: 0.75, dx: -50, tx: C.tx });
        wipe(txts[i], -40, -size2 * 1.0, ws[i], size2 * 0.35, at + 0.05, 0.7);
        anim(txts[i], { t0: at + 0.05, d: 0.7, dy: 60, tx: C.tx });
        y += hs[i] + 20;
    }
    if (c.kicker) { kicker(C, c.kicker, P, Math.max(0.1, tmin - 0.3)); }
};

/* ---- PLACA DE CIERRE (logo todo blanco) ---- */
BLD.end = function (C, c) {
    var comp = C.comp, t0 = Math.max(0, T(c.at) - 0.1);
    var fondo = newShape(comp, "fondo-placa", 960, 540);
    var g = gAdd(fondo); addRectP(g, 1920, 1080, 0, 0, 0); addFill(g, TEAL, 100);
    var m = fondo.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
    function circ(r) { var k = 0.5523 * r, s = new Shape(); s.vertices = [[0, 65 - r], [r, 65], [0, 65 + r], [-r, 65]]; s.inTangents = [[-k, 0], [0, -k], [k, 0], [0, k]]; s.outTangents = [[k, 0], [0, k], [-k, 0], [0, -k]]; s.closed = true; return s; }
    var sp = m.property("ADBE Mask Shape");
    sp.setValueAtTime(t0, circ(0.5)); sp.setValueAtTime(t0 + 0.9, circ(1700)); easeKeys(sp, 85);
    var luz = newShape(comp, "luz-central", 960, 455);
    var gl = gAdd(luz); addEllP(gl, 1100, 700, 0, 0); addFill(gl, TEAL2, 100);
    try { var bl = luz.property("ADBE Effect Parade").addProperty("ADBE Gaussian Blur 2"); bl.property("ADBE Gaussian Blur 2-0001").setValue(420); } catch (e2) { }
    kfs(OP(luz), [[t0 + 0.3, 0], [t0 + 1.0, 80]], 60);
    var logo = logoL(comp, "logo-clear", 960, 338, 760, WHITE, false, WHITE);
    var big = addTxt(comp, c.big.join("\r").toUpperCase(), { x: 960, y: 605, size: 108, font: F_XB, track: 20, just: "c", name: "titulo-cierre" });
    var tp = big.property("ADBE Text Properties").property("ADBE Text Document"), doc = tp.value;
    try { doc.autoLeading = false; doc.leading = 117; tp.setValue(doc); } catch (e3) { }
    var rl = rectL(comp, "linea-roja", 800, 790, 320, 8, 4, RED, 100);
    var tl = addTxt(comp, c.sub.toUpperCase(), { x: 960 + 5, y: 866, size: 46, font: F_SB, color: TEALL, track: 240, just: "c", name: "bajada" });
    var fo = addTxt(comp, PIE.toUpperCase(), { x: 960 + 6, y: 1004, size: 22, font: F_B, color: WHITE, track: 500, just: "c", name: "pie" });
    logo.moveToBeginning(); big.moveToBeginning(); rl.moveToBeginning(); tl.moveToBeginning(); fo.moveToBeginning();
    anim(logo, { t0: t0 + 0.5, d: 0.8, dy: 40, s0: 92, tx: null });
    anim(big, { t0: t0 + 0.85, d: 0.7, dy: 50, tx: null });
    kfs(SC(rl), [[t0 + 1.2, [0, 100]], [t0 + 1.8, [100, 100]]], 80);
    anim(rl, { t0: t0 + 1.2, d: 0.2, tx: null });
    anim(tl, { t0: t0 + 1.4, d: 0.7, dy: 20, tx: null });
    kfs(OP(fo), [[t0 + 1.8, 0], [t0 + 2.4, 70]], 60);
};

/* ============================================================
   PROYECTO
   ============================================================ */
function pad2(n) { return (n < 10 ? "0" : "") + n; }
function buildMoment(m, folder) {
    var comp = app.project.items.addComp("GFX_T" + pad2(m.n), 1920, 1080, 1, m.count / FPS, FPS);
    comp.parentFolder = folder;
    comp.comment = m.label;
    var C = { comp: comp, L: m.count / FPS, tx: m.sinSalida ? null : m.count / FPS - 0.42 };
    var i, it;
    for (i = 0; i < m.items.length; i++) {
        it = m.items[i];
        try { BLD[it.type](C, it); }
        catch (e) { LOG.push("T" + pad2(m.n) + " " + it.type + ": " + e.toString() + (e.line ? " (linea " + e.line + ")" : "")); }
    }
    if (m.scrim !== "none") {
        try { mkScrim({ comp: comp, tx: C.tx === null ? C.L : C.tx }, m.scrim); } catch (e3) { LOG.push("T" + pad2(m.n) + " sombra: " + e3.toString()); }
    }
    return comp;
}

function main() {
    if (!app.project) { app.newProject(); }
    var proj = app.project, i, lay;
    var fG = proj.items.addFolder("01_GRAFICAS_POR_TOMA");
    var fF = proj.items.addFolder("02_VIDEOS_GUIA");
    var fV = proj.items.addFolder("03_AUDIO_GUIA");
    var master = proj.items.addComp(MASTER_NAME, 1920, 1080, 1, TOTAL / FPS, FPS);
    var cache = {};
    var imp = function (rel, folder) {
        if (cache[rel]) { return cache[rel]; }
        var f = new File(ROOT + "/" + rel);
        if (!f.exists) { LOG.push("no encuentro: " + rel); return null; }
        try { var item = proj.importFile(new ImportOptions(f)); item.parentFolder = folder; cache[rel] = item; return item; }
        catch (e) { LOG.push("no pude importar: " + rel + " (" + e.toString() + ")"); return null; }
    };
    var nV = 0, nA = 0, nG = 0;
    for (i = 0; i < VIDEOS.length; i++) {
        var v = VIDEOS[i], it = imp(v.file, fF);
        if (!it) { continue; }
        lay = master.layers.add(it);
        lay.name = "S" + pad2(v.n) + " (guia)";
        lay.startTime = (v.s - v.entrada) / FPS;
        lay.inPoint = v.s / FPS;
        lay.outPoint = (v.s + v.len) / FPS;
        var esc = Math.max(1920 / it.width, 1080 / it.height) * 100;
        SC(lay).setValue([esc, esc]);
        try { lay.audioEnabled = false; } catch (e1) { }
        lay.guideLayer = true;
        nV++;
    }
    for (i = 0; i < AUDIOS.length; i++) {
        var a = AUDIOS[i], ia = imp(a.file, fV);
        if (!ia) { continue; }
        lay = master.layers.add(ia);
        lay.name = a.name;
        lay.startTime = (a.s - a.entrada) / FPS;
        lay.inPoint = a.s / FPS;
        lay.outPoint = Math.min(TOTAL, a.s + a.len) / FPS;
        if (a.db) { try { lay.property("ADBE Audio Group").property("ADBE Audio Levels").setValue([a.db, a.db]); } catch (e5) { } }
        lay.moveToEnd();
        nA++;
    }
    for (i = 0; i < MOMENTS.length; i++) {
        var m = MOMENTS[i];
        var comp = buildMoment(m, fG);
        lay = master.layers.add(comp);
        lay.name = "GFX T" + pad2(m.n) + " " + m.label;
        lay.startTime = m.s / FPS;
        nG++;
    }
    return "graficas " + nG + " de " + MOMENTS.length + " · videos guia " + nV + " · audios " + nA;
}

var resumen = "";
app.beginUndoGroup("CLEAR - Graficas Riesgo Electrico");
try { resumen = main(); }
catch (err) { LOG.push("EL SCRIPT SE DETUVO: " + err.toString() + (err.line ? " (linea " + err.line + ")" : "")); }
app.endUndoGroup();
try { for (var k = 1; k <= app.project.numItems; k++) { var x = app.project.item(k); if (x.name === MASTER_NAME) { x.openInViewer(); } } } catch (e4) { }
