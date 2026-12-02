/* Motor de gráficas aprobado (render(t) determinista). Bloques: key, list, badges, stat, clock, tags, meter, stages, compare, statement, chips. */
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const E={out:x=>1-Math.pow(1-x,4),expo:x=>x>=1?1:1-Math.pow(2,-10*x),inOut:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,back:x=>{const c=1.70158;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)},lin:x=>x};
const P=(t,s,d,e=E.out)=>e(clamp((t-s)/d));
const H=(h)=>{const d=document.createElement('div');d.innerHTML=h.trim();return d.firstElementChild};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const DROP=(cls='')=>`<svg class="${cls}" viewBox="0 0 42 74"><use href="#drop" width="42" height="74"/></svg>`;
function splitChars(el,text){
  el.innerHTML='';const chs=[];
  text.split(' ').forEach((w,wi,arr)=>{
    const ws=document.createElement('span');ws.className='wd';
    [...w].forEach(c=>{const s=document.createElement('span');s.className='ch';s.textContent=c;ws.appendChild(s);chs.push(s)});
    el.appendChild(ws);if(wi<arr.length-1)el.appendChild(document.createTextNode(' '));
  });return chs;
}
const POS={
 bl:'left:120px;bottom:128px;',br:'right:120px;bottom:128px;',tl:'left:120px;top:110px;',tr:'right:120px;top:110px;',
 c:'left:50%;top:50%;transform:translate(-50%,-50%);',bc:'left:50%;bottom:128px;transform:translateX(-50%);',
 cl:'left:120px;top:50%;transform:translateY(-50%);',cr:'right:150px;top:50%;transform:translateY(-50%);'
};
function mount(c,html){const el=H(`<div class="item ${c.type}" style="${POS[c.pos||'bl']}">${html}</div>`);return el}

const B={};
/* ---- KEY: título con panel ---- */
B.key=(c,x)=>{
  const el=mount(c,`${c.kicker?`<div class="kick"></div>`:''}<div class="panel"><i class="bar"></i>${DROP('wm')}<div class="ttl"></div>${c.sub?'<div class="sub"></div>':''}</div>`);
  if(c.tone==='red')el.classList.add('red');
  const kick=el.querySelector('.kick'),panel=el.querySelector('.panel'),bar=el.querySelector('.bar'),sub=el.querySelector('.sub');
  if(kick)kick.textContent=c.kicker;
  const chs=splitChars(el.querySelector('.ttl'),c.title.toUpperCase());
  if(sub)sub.textContent=c.sub;
  const t0=c.at?x.tw(c.at):.35, ts=c.subAt?Math.max(x.tw(c.subAt),t0+.55):t0+.6;
  return {el,reveal:Math.max(t0+.9+chs.length*.02,ts+.6),upd(t){
    const X=x.X(t),pb=P(t,t0,.4,E.expo),pp=P(t,t0+.04,.7,E.expo);
    bar.style.transform=`scaleY(${pb})`;
    panel.style.clipPath=`inset(0 ${(1-pp)*100}% 0 0 round 8px 34px 34px 8px)`;
    if(kick){const k=P(t,t0,.5);kick.style.opacity=k;kick.style.transform=`translateX(${-34*(1-k)}px)`}
    chs.forEach((s,i)=>{const p=P(t,t0+.18+i*.022,.55);s.style.opacity=p;s.style.transform=`translateY(${(1-p)*52}px)`;s.style.filter=`blur(${(1-p)*10}px)`});
    if(sub){const p=P(t,ts,.55);sub.style.opacity=p;sub.style.transform=`translateY(${(1-p)*18}px)`}
    el.style.opacity=1-X;el.style.translate=`${-70*X}px 0`;
  }};
};
/* ---- LIST: filas tipo píldora ---- */
B.list=(c,x)=>{
  const rows=c.rows.map(r=>H(`<div class="row${r.sm?' sm':''}"><span class="bul">${r.n?r.n:DROP()}</span><span class="tx">${esc(r.t)}</span></div>`));
  const el=mount(c,`${c.kicker?`<div class="kick"></div>`:''}<div class="rows"></div>`);
  rows.forEach(r=>el.querySelector('.rows').appendChild(r));
  const kick=el.querySelector('.kick');if(kick)kick.textContent=c.kicker;
  const ts=c.rows.map(r=>x.tw(r.at||''));const tk=Math.max(.2,ts[0]-.25);
  return {el,reveal:Math.max(...ts)+.8,upd(t){
    const X=x.X(t);
    if(kick){const k=P(t,tk,.5);kick.style.opacity=k;kick.style.transform=`translateX(${-34*(1-k)}px)`}
    rows.forEach((r,i)=>{const p=P(t,ts[i],.65,E.expo),b=P(t,ts[i]+.1,.5,E.back);
      r.style.clipPath=`inset(0 ${(1-p)*100}% 0 0 round 50px)`;r.style.opacity=p>0?1:0;r.style.transform=`translateX(${-46*(1-p)}px)`;
      r.querySelector('.bul').style.transform=`scale(${.4+.6*b})`});
    el.style.opacity=1-X;el.style.translate=`${-70*X}px 0`;
  }};
};
/* ---- BADGES: tarjetas normativas ---- */
B.badges=(c,x)=>{
  const el=mount(c,`${c.kicker?`<div class="kick"></div>`:''}<div class="rowb"></div>`);
  const kick=el.querySelector('.kick');if(kick)kick.textContent=c.kicker;
  const cards=c.cards.map(k=>{const b=H(`<div class="badge"><div class="bk">${esc(k.k)}</div><div class="bv">${esc(k.v)}</div></div>`);el.querySelector('.rowb').appendChild(b);return b});
  const ts=c.cards.map(k=>x.tw(k.at||''));
  return {el,reveal:Math.max(...ts)+.8,upd(t){
    const X=x.X(t);
    if(kick){const k=P(t,Math.max(.2,ts[0]-.25),.5);kick.style.opacity=k;kick.style.transform=`translateX(${-34*(1-k)}px)`}
    cards.forEach((b,i)=>{const p=P(t,ts[i],.7,E.back),o=P(t,ts[i],.3);b.style.opacity=o;b.style.transform=`translateY(${(1-p)*60}px) scale(${.7+.3*p})`});
    el.style.opacity=1-X;
  }};
};
/* ---- STAT: anillo / puntos / reloj ---- */
B.stat=(c,x)=>{
  const C=2*Math.PI*205;
  let inner;
  if(c.kind==='dots'){
    inner=`<div class="wrap"><div class="disc"><svg class="ring" viewBox="0 0 500 500">${Array.from({length:c.value},(_,i)=>{const a=i/c.value*Math.PI*2;return `<circle class="dt" cx="${250+205*Math.cos(a)}" cy="${250+205*Math.sin(a)}" r="15" fill="#D41920"/>`}).join('')}</svg><div class="num"><span class="nv">0</span></div></div><div class="lab"></div></div>`;
  }else{
    inner=`<div class="wrap"><div class="disc"><svg class="ring" viewBox="0 0 500 500"><circle cx="250" cy="250" r="205" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="22"/><circle class="arc" cx="250" cy="250" r="205" fill="none" stroke="#D41920" stroke-width="22" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" style="filter:drop-shadow(0 0 14px rgba(212,25,32,.85))"/></svg><div class="num"><span class="nv">0</span>${c.suffix?`<small>${c.suffix}</small>`:''}</div></div><div class="lab"></div></div>`;
  }
  const el=mount(c,inner);const nv=el.querySelector('.nv'),lab=el.querySelector('.lab'),disc=el.querySelector('.disc'),arc=el.querySelector('.arc'),dts=[...el.querySelectorAll('.dt')];
  lab.appendChild(document.createTextNode(c.label));
  if(c.kind==='dots'){el.querySelector('.lab').style.fontSize='30px'}
  const t0=x.tw(c.at||'');
  return {el,reveal:t0+1.7,upd(t){
    const X=x.X(t),pd=P(t,t0-.1,.7,E.expo),pn=P(t,t0+.1,1.3,E.out);
    disc.style.transform=`scale(${.7+.3*pd})`;disc.style.opacity=pd;
    nv.textContent=Math.round(c.value*pn);
    if(arc)arc.style.strokeDashoffset=C*(1-c.value/100*pn);
    dts.forEach((d,i)=>{const p=P(t,t0+.15+i*.07,.35,E.back);d.setAttribute('r',15*p)});
    const pl=P(t,t0+.7,.6,E.expo);lab.style.opacity=pl;lab.style.transform=`translateY(${(1-pl)*40}px)`;
    el.style.opacity=1-X;el.style.scale=1-.06*X;
  }};
};
B.clock=(c,x)=>{
  const el=mount(c,`<div class="cardc"><div class="dg"><span class="h">${c.time[0]}</span><span class="col">:</span><span class="m">${c.time[1]}</span></div><div class="cl">${esc(c.label)}</div><i class="sec"></i></div>`);
  const card=el.querySelector('.cardc'),col=el.querySelector('.col'),dg=el.querySelector('.dg'),sec=el.querySelector('.sec'),cl=el.querySelector('.cl');
  const t0=x.tw(c.at||'')-.2;
  return {el,reveal:t0+1.4,upd(t){
    const X=x.X(t),p=P(t,t0,.7,E.expo);
    card.style.transform=`scale(${.85+.15*p})`;card.style.opacity=p;
    const fl=t<t0+.5?((Math.floor((t-t0)*22)%3)===1?.35:1):1;dg.style.opacity=fl;
    col.style.opacity=(Math.floor(t*2)%2===0)?1:.25;
    sec.style.width=(clamp((t-t0)/(x.L-t0))*100)+'%';
    const pl=P(t,t0+.5,.6);cl.style.opacity=pl;
    el.style.opacity=1-X;
  }};
};
/* ---- TAGS: etiquetas blancas ---- */
B.tags=(c,x)=>{
  const el=mount(c,`${c.kicker?`<div class="kick"></div>`:''}<div class="tg"></div>`);
  const kick=el.querySelector('.kick');if(kick)kick.textContent=c.kicker;
  const tgs=c.tags.map(k=>{const g=H(`<div class="tag"><i></i>${esc(k.t)}</div>`);el.querySelector('.tg').appendChild(g);return g});
  const ts=c.tags.map(k=>x.tw(k.at||''));
  return {el,reveal:Math.max(...ts)+.7,upd(t){
    const X=x.X(t);
    if(kick){const k=P(t,Math.max(.2,ts[0]-.25),.5);kick.style.opacity=k;kick.style.transform=`translateX(${-34*(1-k)}px)`}
    tgs.forEach((g,i)=>{const p=P(t,ts[i],.6,E.back),o=P(t,ts[i],.25);g.style.opacity=o;g.style.transform=`translateY(${(1-p)*34}px) scale(${.8+.2*p})`});
    el.style.opacity=1-X;
  }};
};
/* ---- METER: baja / media / alta ---- */
B.meter=(c,x)=>{
  const labs=['Baja','Media','Alta'],hs=[150,240,330];
  const el=mount(c,`${c.kicker?`<div class="kick"></div>`:''}<div class="bars">${labs.map((l,i)=>`<div class="bar3 b${i}" style="height:${hs[i]}px">${l}</div>`).join('')}</div>${c.desc?`<div class="desc"></div>`:''}`);
  const kick=el.querySelector('.kick');if(kick)kick.textContent=c.kicker;
  const bs=[...el.querySelectorAll('.bar3')],desc=el.querySelector('.desc');if(desc)desc.textContent=c.desc;
  const ts=c.mode==='build'?c.at.map(a=>x.tw(a)):[.3,.45,.6];const ta=c.mode==='on'?x.tw(c.at[0]):0;
  return {el,reveal:Math.max(...ts)+.9,upd(t){
    const X=x.X(t);
    if(kick){const k=P(t,Math.max(.2,ts[0]-.2),.5);kick.style.opacity=k;kick.style.transform=`translateX(${-34*(1-k)}px)`}
    bs.forEach((b,i)=>{const p=P(t,ts[i],.7,E.back);b.style.transform=`scaleY(${Math.max(.001,p)})`;b.style.opacity=P(t,ts[i],.2);
      if(c.mode==='on'){const a=P(t,ta,.5);const on=i===c.active;b.style.filter=on?`brightness(${1+.12*a})`:`grayscale(${.9*a}) brightness(${1-.35*a})`;b.style.opacity=on?1:1-.55*a;b.style.transform=`scaleY(${Math.max(.001,p)}) scale(${on?1+.04*a:1})`}});
    if(desc){const p=P(t,ta+.3,.6,E.expo);desc.style.opacity=p;desc.style.transform=`translateY(${(1-p)*24}px)`}
    el.style.opacity=1-X;
  }};
};
/* ---- STAGES (hero antes/durante/después) ---- */
B.stages=(c,x)=>{
  const subs=['Preparación','Respuesta','Recuperación'],pats=[/antes/,/durante/,/despu/];
  const el=mount(c,`<div class="st">${STAGES.map((s,i)=>`<div class="card"><div class="cn">${s[0]}</div><div class="ct">${s[1]}</div><div class="cs">${subs[i]}</div>${DROP('wm')}</div>${i<2?'<svg class="arr" viewBox="0 0 54 54"><path d="M10 27h32M30 14l13 13-13 13"/></svg>':''}`).join('')}</div>`);
  const cards=[...el.querySelectorAll('.card')],arrs=[...el.querySelectorAll('.arr')];const ts=pats.map(p=>x.tw(p));
  return {el,reveal:Math.max(...ts)+1,upd(t){
    const X=x.X(t);
    cards.forEach((k,i)=>{const p=P(t,ts[i]-.1,.8,E.expo);k.style.opacity=p;k.style.transform=`translateY(${(1-p)*90}px) scale(${.9+.1*p})`;
      const n=k.querySelector('.cn');n.style.transform=`scale(${.5+.5*P(t,ts[i]+.1,.6,E.back)})`});
    arrs.forEach((a,i)=>{a.style.opacity=P(t,ts[i+1]-.25,.3)});
    el.style.opacity=1-X;
  }};
};
/* ---- COMPARE: incorrecto / correcto ---- */
B.compare=(c,x)=>{
  const X1='<svg viewBox="0 0 56 56"><path d="M12 12l32 32M44 12L12 44"/></svg>',OK='<svg viewBox="0 0 56 56"><path class="ck" d="M10 30l14 14 24-26" stroke-dasharray="80" stroke-dashoffset="0"/></svg>';
  const el=mount(c,`<div class="cp"><div class="cmp bad"><div class="ic">${X1}</div><div><div class="cl1">Incorrecto</div><div class="cl2">${esc(c.bad)}</div></div></div><div class="cmp ok"><div class="ic">${OK}</div><div><div class="cl1">Correcto</div><div class="cl2">${esc(c.ok)}</div></div></div></div>`);
  const bad=el.querySelector('.bad'),ok=el.querySelector('.ok'),ck=el.querySelector('.ck');
  const tb=x.tw(c.atBad),to=x.tw(c.atOk);
  return {el,reveal:to+1,upd(t){
    const X=x.X(t),pb=P(t,tb,.6,E.back),po=P(t,to,.6,E.back);
    const sh=t>tb+.35&&t<tb+.95?Math.sin((t-tb-.35)*60)*(1-(t-tb-.35)/.6)*10:0;
    bad.style.opacity=P(t,tb,.2);bad.style.transform=`translateX(${(1-pb)*-140+sh}px)`;
    ok.style.opacity=P(t,to,.2);ok.style.transform=`translateX(${(1-po)*-140}px) scale(${1+.03*Math.sin(clamp((t-to-.5)/.6)*Math.PI)})`;
    ck.style.strokeDashoffset=80*(1-P(t,to+.25,.5,E.out));
    el.style.opacity=1-X;
  }};
};
/* ---- STATEMENT: frase de impacto en bandas ---- */
B.statement=(c,x)=>{
  const el=mount(c,`${c.kicker?`<div class="kick"></div>`:''}${c.lines.map(l=>`<div class="ln${l.sm?' sm':''}"><span class="sl ${l.c||'w'}">${esc(l.t)}</span></div>`).join('')}`);
  const kick=el.querySelector('.kick');if(kick)kick.textContent=c.kicker;
  const sls=[...el.querySelectorAll('.sl')],lns=[...el.querySelectorAll('.ln')];const ts=c.lines.map(l=>x.tw(l.at||''));
  return {el,reveal:Math.max(...ts)+.9,upd(t){
    const X=x.X(t);
    if(kick){const k=P(t,Math.max(.2,ts[0]-.3),.5);kick.style.opacity=k;kick.style.transform=`translateX(${-34*(1-k)}px)`}
    sls.forEach((s,i)=>{const p=P(t,ts[i]-.05,.75,E.expo);s.style.transform=`translateY(${(1-p)*115}%)`;s.style.opacity=p>0?1:0});
    el.style.opacity=1-X;el.style.translate=`${-70*X}px 0`;
  }};
};
/* ---- END: cierre con logo ---- */
B.end=(c,x)=>{
  const el=H(`<div class="item end" style="inset:0;position:absolute;display:flex"><svg class="lg" viewBox="0 0 242 86"><use href="#logow" width="242" height="86"/></svg><div class="big">Conocé el plan</div><div class="rl"></div><div class="tl">Para no improvisar mañana</div><div class="fo">Salud Ocupacional</div></div>`);
  el.style.cssText='';el.classList.add('end');el.style.position='absolute';el.style.inset='0';
  const lg=el.querySelector('.lg'),big=el.querySelector('.big'),rl=el.querySelector('.rl'),tl=el.querySelector('.tl'),fo=el.querySelector('.fo');
  const t0=x.tw(c.at||'')-.1;
  return {el,reveal:t0+2.4,upd(t){
    const r=P(t,t0,.9,E.expo)*150;el.style.clipPath=`circle(${r}% at 50% 56%)`;
    const pl=P(t,t0+.55,.8,E.expo);lg.style.opacity=pl;lg.style.transform=`translateY(${(1-pl)*40}px) scale(${.92+.08*pl})`;
    const pb=P(t,t0+.9,.7,E.expo);big.style.opacity=pb;big.style.transform=`translateY(${(1-pb)*50}px)`;
    rl.style.width=(P(t,t0+1.2,.6,E.expo)*320)+'px';
    const pt=P(t,t0+1.4,.7);tl.style.opacity=pt;tl.style.transform=`translateY(${(1-pt)*20}px)`;
    fo.style.opacity=P(t,t0+1.8,.6);
  }};
};
/* ---- tracker persistente de etapas ---- */
function bChips(act,first,x){
  const el=H(`<div class="item chips" style="left:120px;top:84px"><div class="trk">${STAGES.map((s,i)=>`<div class="pill ${i<act?'done':i===act?'act':'fut'}"><span class="n">${i<act?'✓':s[0]}</span>${s[1]}</div>${i<2?'<i class="con"></i>':''}`).join('')}</div></div>`);
  const ac=el.querySelectorAll('.pill')[act];
  return {el,reveal:.9,upd(t){
    const X=x.X(t),p=first?P(t,.15,.7,E.expo):1;
    el.style.opacity=p*(1-X*.0);el.style.translate=`0 ${(1-p)*-40}px`;
    if(first){const pu=P(t,.7,.5,E.back);ac.style.transform=`scale(${1+.07*Math.sin(pu*Math.PI)})`}
  }};
}

