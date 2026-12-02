/* ---- bloques alert, steps, split y end + reproductor y modos ?render=1 / ?sheet=1,2 ---- */
B.alert = (c, x) => {
  const el = mount(c, `<div class="al${c.huge ? ' huge' : ''}"><div class="ico"><i></i><b>!</b></div><div>${c.kicker ? `<div class="ak">${esc(c.kicker)}</div>` : ''}<div class="at">${esc(c.title)}</div></div></div>`);
  const box = el.querySelector('.al'), ico = el.querySelector('.ico'), ring = el.querySelector('.ico i');
  const t0 = x.tw(c.at);
  return { el, reveal: t0 + .9, upd(t) {
    const X = x.X(t), p = P(t, t0, .55, E.back), o = P(t, t0, .22);
    box.style.opacity = o; box.style.transform = `scale(${.72 + .28 * p})`;
    ico.style.transform = `rotate(${(1 - P(t, t0, .6, E.expo)) * -90}deg)`;
    const k = t > t0 ? ((t - t0) % 1.1) / 1.1 : 0; ring.style.transform = `scale(${1 + k * .75})`; ring.style.opacity = t > t0 ? (1 - k) * .8 : 0;
    el.style.opacity = 1 - X; el.style.translate = `${-60 * X}px 0`;
  } };
};
B.steps = (c, x) => {
  const el = mount(c, `<div class="kick"></div><div class="stp">${c.cards.map((s, i) => `<div class="card sm"><div class="cn">${i + 1}</div><div class="ct">${esc(s.t)}</div><div class="cs">${esc(s.s || '')}&nbsp;</div>${DROP('wm')}</div>${i < c.cards.length - 1 ? '<svg class="arr" viewBox="0 0 54 54"><path d="M10 27h32M30 14l13 13-13 13"/></svg>' : ''}`).join('')}</div>`);
  const kick = el.querySelector('.kick'); kick.textContent = c.kicker;
  const cards = [...el.querySelectorAll('.card')], arrs = [...el.querySelectorAll('.arr')], ts = c.cards.map(k => x.tw(k.at));
  return { el, reveal: Math.max(...ts) + 1, upd(t) {
    const X = x.X(t), k = P(t, .25, .5); kick.style.opacity = k;
    cards.forEach((d, i) => { const p = P(t, ts[i] - .1, .8, E.expo); d.style.opacity = p; d.style.transform = `translateY(${(1 - p) * 90}px) scale(${.9 + .1 * p})`; });
    arrs.forEach((a, i) => { a.style.opacity = P(t, ts[i + 1] - .25, .3); });
    el.style.opacity = 1 - X;
  } };
};
B.split = (c, x) => {
  const X1 = '<svg viewBox="0 0 56 56"><path d="M12 12l32 32M44 12L12 44"/></svg>', OK = '<svg viewBox="0 0 56 56"><path class="ck" d="M10 30l14 14 24-26" stroke-dasharray="80" stroke-dashoffset="0"/></svg>';
  const el = H(`<div class="item split"><div class="cmp bad"><div class="ic">${X1}</div><div><div class="cl1">Error</div><div class="cl2">${esc(c.bad)}</div></div></div><div class="cmp ok"><div class="ic">${OK}</div><div><div class="cl1">Correcto</div><div class="cl2">${esc(c.ok)}</div></div></div></div>`);
  const bad = el.querySelector('.bad'), ok = el.querySelector('.ok'), ck = el.querySelector('.ck'), tb = x.tw(c.atBad), to = x.tw(c.atOk);
  return { el, reveal: to + 1, upd(t) {
    const X = x.X(t), pb = P(t, tb, .6, E.back), po = P(t, to, .6, E.back);
    const sh = t > tb + .35 && t < tb + .95 ? Math.sin((t - tb - .35) * 60) * (1 - (t - tb - .35) / .6) * 10 : 0;
    bad.style.opacity = P(t, tb, .2); bad.style.transform = `translate(${sh}px,${(1 - pb) * 120}px)`;
    ok.style.opacity = P(t, to, .2); ok.style.transform = `translateY(${(1 - po) * 120}px)`;
    ck.style.strokeDashoffset = 80 * (1 - P(t, to + .25, .5, E.out));
    el.style.opacity = 1 - X;
  } };
};
B.end = (c, x) => {
  const el = H(`<div class="item end"><svg class="lg" viewBox="0 0 242 86"><use href="#logow" width="242" height="86"/></svg><div class="big">${c.big.map(esc).join('<br>')}</div><div class="rl"></div><div class="tl">${esc(c.sub)}</div><div class="fo">${esc(CFG.pie)}</div></div>`);
  const lg = el.querySelector('.lg'), big = el.querySelector('.big'), rl = el.querySelector('.rl'), tl = el.querySelector('.tl'), fo = el.querySelector('.fo');
  const t0 = x.tw(c.at) - .1;
  return { el, reveal: t0 + 2.4, upd(t) {
    el.style.clipPath = `circle(${P(t, t0, .9, E.expo) * 150}% at 50% 56%)`;
    const pl = P(t, t0 + .5, .8, E.expo); lg.style.opacity = pl; lg.style.transform = `translateY(${(1 - pl) * 40}px) scale(${.92 + .08 * pl})`;
    const pb = P(t, t0 + .85, .7, E.expo); big.style.opacity = pb; big.style.transform = `translateY(${(1 - pb) * 50}px)`;
    rl.style.width = (P(t, t0 + 1.2, .6, E.expo) * 320) + 'px';
    tl.style.opacity = P(t, t0 + 1.4, .7); fo.style.opacity = P(t, t0 + 1.8, .6);
  } };
};

/* ============ LÍNEA DE TIEMPO (viene de edit.json) ============ */
const N = Math.max(...Object.keys(EDIT.shots).map(Number)), F = EDIT.fps;
const T0 = {}, SLOT = {}, VOA = {}, VIN = {}, VLEN = {};
for (let n = 1; n <= N; n++) { const s = EDIT.shots[n]; T0[n] = s.s / F; SLOT[n] = s.len / F; VOA[n] = s.vs / F; VIN[n] = s.vi / F; VLEN[n] = s.vl / F; }
const TOTAL = EDIT.total / F;
const VOTXT = Object.fromEntries(SHOTS.map(s => [s.n, s.text]));
/* momento absoluto en que la voz de la toma n llega a la palabra buscada */
const tw = (n, pat) => { const t = VOTXT[n], i = t.search(new RegExp(pat.source, 'i')); return VOA[n] + (i < 0 ? 0 : i / t.length) * VLEN[n] * .95 - .08; };
const TAKES = Object.keys(G).map(Number).sort((a, b) => a - b);
const LEN = {}; TAKES.forEach(n => { LEN[n] = EDIT.moments[n].count / F; });
const takeAt = T => { for (let n = N; n >= 1; n--) if (T >= T0[n]) return n; return 1; };

const SCRIM = {
  bl: 'radial-gradient(1500px 760px at 0% 100%,rgba(0,32,42,.72),transparent 72%)', br: 'radial-gradient(1500px 760px at 100% 100%,rgba(0,32,42,.72),transparent 72%)',
  tl: 'radial-gradient(1500px 760px at 0% 0%,rgba(0,32,42,.62),transparent 72%)', tr: 'radial-gradient(1300px 700px at 100% 0%,rgba(0,32,42,.66),transparent 72%)',
  cl: 'linear-gradient(90deg,rgba(0,32,42,.7),transparent 55%)', cr: 'linear-gradient(270deg,rgba(0,32,42,.72),transparent 62%)',
  bc: 'linear-gradient(0deg,rgba(0,32,42,.75),transparent 48%)',
};
class Moment {
  constructor(n) {
    this.n = n; this.m = G[n]; this.L = LEN[n];
    this.root = H('<div class="mom"></div>'); this.scrim = H('<div class="scrim"></div>'); this.gfx = H('<div class="gfx"></div>');
    this.root.appendChild(this.scrim); this.root.appendChild(this.gfx);
    const orig = a => Math.max(.2, (Array.isArray(a) ? tw(a[0], a[1]) : tw(n, a)) - T0[n]);
    const AJ = typeof AJUSTE !== 'undefined' ? AJUSTE : null;
    const disparos = [];
    const juntar = o => { for (const [k, v] of Object.entries(o)) {
      if (['at', 'subAt', 'atBad', 'atOk'].includes(k)) { if (v instanceof RegExp || (Array.isArray(v) && typeof v[0] === 'number')) disparos.push(orig(v)); }
      else if (Array.isArray(v)) v.forEach(i => i && typeof i === 'object' && juntar(i));
    } };
    this.m.items.forEach(juntar);
    const primero = disparos.length ? Math.min(...disparos) : .2;
    const adelantado = v => {
      if (!AJ) return v;
      const cierre = this.m.items[0].type === 'end';
      const p = Math.max(AJ.minimo, cierre ? primero - AJ.adelanto : Math.min(primero - AJ.adelanto, AJ.entrada));
      return v <= primero ? p : Math.max(p + Math.min(v - primero, .45), v - AJ.adelanto);
    };
    const x = {
      tw: a => adelantado(orig(a)),
      L: this.L, X: t => (G[n].until || n) === N ? 0 : P(t, this.L - .42, .38, E.inOut),
    };
    this.x = x; this.items = this.m.items.map(c => B[c.type](c, x)); this.items.forEach(i => this.gfx.appendChild(i.el));
    this.m.items.forEach((c, i) => { if (['br', 'tr', 'cr'].includes(c.pos)) this.items[i].el.classList.add('right'); });
    const first = this.m.items[0];
    this.noScrim = first.type === 'end';
    this.scrim.style.background = this.noScrim ? 'none' : SCRIM[this.m.scrim || first.pos || 'bl'];
    this.sheetT = Math.min(Math.max(...this.items.map(i => i.reveal)) + .25, this.L - .5);
  }
  render(t) {
    this.items.forEach(i => i.upd(t));
    this.scrim.style.opacity = this.noScrim ? 0 : Math.min(P(t, .1, .6), 1 - this.x.X(t));
  }
}

class Stage {
  constructor(host, { scale = 1, still = false } = {}) {
    this.sw = H('<div class="sw"><div class="stage"><div class="bgh"></div><div class="mounts"></div></div></div>');
    this.stage = this.sw.firstElementChild; this.mounts = this.stage.querySelector('.mounts'); this.bgh = this.stage.querySelector('.bgh');
    host.appendChild(this.sw); this.setScale(scale); this.cache = {}; this.mounted = {}; this.media = {}; this.still = still;
  }
  setScale(s) { this.stage.style.transform = 'scale(' + s + ')'; this.sw.style.width = 1920 * s + 'px'; this.sw.style.height = 1080 * s + 'px'; }
  poster(n) { this.bgh.innerHTML = POSTERS[n] ? `<img class="bg" src="${POSTERS[n]}" alt="">` : ''; }
  el(n) {
    if (this.media[n]) return this.media[n];
    const c = CLIPS[n]; let e;
    if (c) {
      e = document.createElement('video'); e.muted = true; e.playsInline = true; e.preload = 'auto';
      if (POSTERS[n]) e.poster = POSTERS[n]; e.src = c.src + '#t=' + (c.start || 0.001);
    } else if (POSTERS[n]) { e = document.createElement('img'); e.src = POSTERS[n]; }
    else { e = document.createElement('div'); }
    e.className = 'bg'; e.style.visibility = 'hidden'; this.bgh.appendChild(e); this.media[n] = e; return e;
  }
  background(T, playing, rate) {
    const n = takeAt(T), e = this.el(n), c = CLIPS[n];
    if (n < N) this.el(n + 1);
    for (const k of Object.keys(this.media)) {
      const i = +k, m = this.media[k];
      if (i < n - 1 || i > n + 1) { if (m.tagName === 'VIDEO') { m.pause(); m.removeAttribute('src'); m.load(); } m.remove(); delete this.media[k]; continue; }
      m.style.visibility = i === n ? 'visible' : 'hidden';
      if (i !== n && m.tagName === 'VIDEO' && !m.paused) m.pause();
    }
    if (!c) { e.style.transform = `scale(${1 + .05 * Math.min(1, (T - T0[n]) / SLOT[n])})`; return; }
    const start = c.start || 0, end = c.end || 99, dmax = isFinite(e.duration) ? e.duration : 6.5;
    const stop = Math.min(end, dmax) - .05, want = start + (T - T0[n]), at = Math.min(want, stop);
    e.playbackRate = rate;
    if (playing && want < stop) { if (Math.abs(e.currentTime - at) > .3) e.currentTime = at; if (e.paused) e.play().catch(() => {}); }
    else { if (!e.paused) e.pause(); if (e.readyState > 0 && Math.abs(e.currentTime - at) > .05) e.currentTime = at; }
  }
  graphics(T) {
    for (const n of TAKES) {
      const on = T >= T0[n] && T < T0[n] + LEN[n] + .05;
      if (on) {
        const mo = this.cache[n] || (this.cache[n] = new Moment(n));
        if (!this.mounted[n]) { this.mounts.appendChild(mo.root); this.mounted[n] = 1; }
        mo.render(T - T0[n]);
      } else if (this.mounted[n]) { this.mounts.removeChild(this.cache[n].root); delete this.mounted[n]; }
    }
  }
}

/* ---- app ---- */
const q = new URLSearchParams(location.search), root = document.getElementById('root');
const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const fmt = s => mmss(s) + '.' + Math.floor((s % 1) * 10);
if (q.get('render')) {
  const st = document.createElement('style'); st.textContent = 'html,body,#root{background:transparent!important;margin:0;overflow:hidden}.sw,.stage,.bgh{background:transparent!important}'; document.head.appendChild(st);
  const s = new Stage(root, {}); s.bgh.remove(); let cur = null, mo = null;
  window.__R = { takes: TAKES, total: EDIT.total, start: n => EDIT.moments[n].s, count: n => EDIT.moments[n].count, label: n => G[n].label,
    set(n, f) { if (cur !== n) { s.mounts.innerHTML = ''; mo = new Moment(n); s.mounts.appendChild(mo.root); cur = n; } mo.render(f / F); void document.body.offsetHeight; return 1; } };
} else if (q.get('sheet')) {
  root.style.cssText = 'display:grid;grid-template-columns:repeat(3,640px);gap:0;background:#021a21;height:100vh;overflow:auto;align-content:start';
  q.get('sheet').split(',').map(Number).forEach(n => {
    const cell = H(`<div class="cell"><div class="cap">T${String(n).padStart(2, '0')} · ${esc(G[n].label)}</div></div>`); root.appendChild(cell);
    const s = new Stage(cell, { scale: 1 / 3 }); s.poster(n);
    const mo = new Moment(n); s.mounts.appendChild(mo.root);
    const t = mo.sheetT; if (G[n].until) s.poster(G[n].until); mo.render(t);
  });
} else {
  root.innerHTML = `<div class="app"><aside class="side"><svg class="logo" viewBox="0 0 242 86"><use href="#logow" width="242" height="86"/></svg><h1>${esc(CFG.titulo.toUpperCase())} · GRÁFICAS</h1>
  <div class="hint">Previsualización con los videos, la voz y la música. Espacio = play · ← → = ±1 s · N / P = gráfica siguiente / anterior. Los tiempos son los del edit.${CFG.provisorias.length ? ' Tomas sin video (imagen fija): ' + CFG.provisorias.join(', ') + '.' : ''}</div><div id="list"></div></aside>
  <section class="main"><div class="view" id="view"></div><div class="ctrl"><button id="pp">▶ REPRODUCIR</button><span class="cur" id="cur">—</span><div class="mk"><input id="sc" type="range" min="0" max="${Math.round(TOTAL * 100)}" value="0"></div><span class="tm" id="tm"></span>
  <select id="spd"><option value="0.5">0.5×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option></select>
  <label><input type="checkbox" id="vo" checked>Voz</label><label><input type="checkbox" id="mu" checked>Música</label><label><input type="checkbox" id="only">Solo gráficas</label></div></section></div>`;
  const $ = id => document.getElementById(id), view = $('view'), list = $('list'), sc = $('sc');
  const stage = new Stage(view, {});
  const fit = () => { const r = view.getBoundingClientRect(); stage.setScale(Math.min(r.width / 1920, r.height / 1080) * .98); };
  MODS.forEach(([name, ts]) => {
    const h = document.createElement('h2'); h.textContent = name; list.appendChild(h);
    ts.forEach(n => {
      const b = H(`<button class="mbtn" id="b${n}"><b>T${String(n).padStart(2, '0')}</b><span>${esc(G[n].label)}</span><small>${mmss(T0[n])}</small></button>`);
      b.onclick = () => { const mo = stage.cache[n] || (stage.cache[n] = new Moment(n)); seek(playing ? T0[n] : T0[n] + (G[n].until ? LEN[n] - .6 : mo.sheetT)); };
      list.appendChild(b);
    });
  });
  TAKES.forEach(n => { const m = document.createElement('i'); m.style.left = (T0[n] / TOTAL * 100) + '%'; sc.parentElement.appendChild(m); });
  let T = 0, playing = false, rate = 1, last = null, curTake = null;
  const voice = {}, music = new Audio(MUSIC || undefined); music.preload = 'auto'; music.volume = Math.min(1, Math.pow(10, CFG.musicaDb / 20));
  const vo = n => voice[n] || (voice[n] = new Audio((SHOTS.find(s => s.n === n) || {}).audio || undefined));
  function sound() {
    let n = takeAt(T); if (T < VOA[n] && n > 1) n--;
    if (n < N) vo(n + 1);
    for (const k of Object.keys(voice)) if (+k !== n && !voice[k].paused) voice[k].pause();
    const a = vo(n), d = T - VOA[n], o = VIN[n] + d; a.playbackRate = rate;
    if (playing && $('vo').checked && d >= 0 && d < VLEN[n]) { if (Math.abs(a.currentTime - o) > .3) a.currentTime = o; if (a.paused) a.play().catch(() => {}); }
    else if (!a.paused) a.pause();
    music.playbackRate = rate;
    if (playing && $('mu').checked) { if (Math.abs(music.currentTime - T) > .4) music.currentTime = T; if (music.paused) music.play().catch(() => {}); }
    else if (!music.paused) music.pause();
  }
  function draw() {
    stage.background(T, playing, rate); stage.graphics(T); sound();
    sc.value = Math.round(T * 100); $('tm').textContent = fmt(T) + ' / ' + mmss(TOTAL);
    let cur = null; for (const n of TAKES) if (T >= T0[n] && T < T0[n] + LEN[n]) cur = n;
    $('cur').textContent = 'T' + String(takeAt(T)).padStart(2, '0');
    if (cur !== curTake) { curTake = cur; document.querySelectorAll('.mbtn').forEach(b => b.classList.toggle('on', b.id === 'b' + cur)); const b = $('b' + cur); if (b) b.scrollIntoView({ block: 'nearest' }); }
  }
  function loop(now) {
    if (playing) { if (last !== null) T = Math.min(TOTAL - .01, T + Math.min(.1, (now - last) / 1000) * rate); if (T >= TOTAL - .02) setPlay(false); }
    last = now; draw(); requestAnimationFrame(loop);
  }
  function setPlay(v) { playing = v; if (v && T >= TOTAL - .05) T = 0; $('pp').textContent = v ? '❚❚ PAUSA' : '▶ REPRODUCIR'; }
  function seek(t) { T = Math.min(Math.max(0, t), TOTAL - .01); draw(); }
  $('pp').onclick = () => setPlay(!playing);
  sc.oninput = e => seek(e.target.value / 100);
  $('spd').onchange = e => { rate = +e.target.value; };
  $('only').onchange = e => { stage.bgh.classList.toggle('chk', e.target.checked); };
  addEventListener('resize', fit);
  addEventListener('keydown', e => {
    if (e.code === 'Space') { e.preventDefault(); setPlay(!playing); }
    else if (e.key === 'ArrowRight') seek(T + 1); else if (e.key === 'ArrowLeft') seek(T - 1);
    else if (e.key === 'n' || e.key === 'N') { const n = TAKES.find(n => T0[n] > T + .3); if (n) seek(T0[n]); }
    else if (e.key === 'p' || e.key === 'P') { const n = [...TAKES].reverse().find(n => T0[n] < T - 1.2); if (n) seek(T0[n]); }
  });
  fit(); if (q.get('t') != null) T = +q.get('t'); requestAnimationFrame(loop);
}
