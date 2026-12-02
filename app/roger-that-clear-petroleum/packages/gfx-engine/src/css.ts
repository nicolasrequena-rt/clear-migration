import type { BrandKit } from "@rt/schema";
import { hexToRgb, resolvePalette } from "./palette";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/**
 * Hoja de estilos del motor (shadow DOM). Es el CSS del motor original `GRAFICAS_SYNC_EDIT_V01.html`
 * con los colores y la tipografía tomados del brand kit. Los selectores son los mismos del original.
 */
export function buildCss(kit: BrandKit): string {
  const p = resolvePalette(kit);
  const a = (hex: string, alpha: number) => {
    const [r, g, b] = hexToRgb(hex);
    return `rgba(${r},${g},${b},${alpha})`;
  };
  const font = `var(--ff-${slug(kit.fonts.display)},'${kit.fonts.display}'),'Segoe UI',system-ui,sans-serif`;
  const teal = p.teal;
  const red = p.red;
  return `
:host{all:initial;display:block}
*{box-sizing:border-box;margin:0;padding:0}
.sw{position:relative;overflow:hidden;flex:none}
.stage{position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0;overflow:hidden;background:#000;color:#fff;font-family:${font}}
.stage .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.stage[data-transparent="true"],.stage[data-transparent="true"] .bgh{background:transparent}
.scrim{position:absolute;inset:0;opacity:0;pointer-events:none}
.gfx{position:absolute;inset:0}
.item{position:absolute;will-change:transform,opacity}
.kick{font-weight:700;font-size:24px;letter-spacing:.42em;text-transform:uppercase;color:#fff;text-shadow:0 2px 14px ${a(p.shadowText, 0.75)};display:flex;align-items:center;gap:16px;margin-bottom:16px;white-space:nowrap}
.kick::before{content:"";width:46px;height:7px;background:${red};border-radius:4px;box-shadow:0 0 18px ${a(red, 0.7)}}
.key .panel{position:relative;display:inline-block;min-width:700px;padding:34px 70px 36px 58px;border-radius:8px 34px 34px 8px;background:linear-gradient(105deg,${a(teal, 0.97)} 0%,${a(teal, 0.92)} 62%,${a(p.teal2, 0.88)} 100%);box-shadow:0 34px 70px ${a(p.shadow, 0.5)},inset 0 0 0 1px rgba(255,255,255,.07);overflow:hidden}
.key .bar{position:absolute;left:0;top:0;bottom:0;width:14px;background:${red};transform-origin:50% 100%;box-shadow:0 0 30px ${a(red, 0.8)}}
.key .wm{position:absolute;right:-28px;bottom:-46px;width:230px;height:400px;fill:#fff;opacity:.07;transform:rotate(14deg)}
.key .ttl{position:relative;font-weight:800;font-size:86px;line-height:1.02;letter-spacing:.012em;text-transform:uppercase;white-space:nowrap}
.key .sub{position:relative;margin-top:16px;font-weight:500;font-size:36px;line-height:1.25;color:rgba(255,255,255,.9);max-width:1180px}
.key.red .panel{background:linear-gradient(105deg,${p.redHi} 0%,${red} 60%,${p.redLo} 100%);box-shadow:0 34px 70px ${a(p.redShadow, 0.55)}}
.key.red .bar{background:#fff;box-shadow:0 0 30px rgba(255,255,255,.7)}
.ch{display:inline-block;will-change:transform,opacity,filter}
.wd{display:inline-block;white-space:nowrap}
.list .rows{display:flex;flex-direction:column;align-items:flex-start;gap:16px}
.row{display:flex;align-items:center;gap:18px;height:96px;padding:0 50px 0 16px;border-radius:48px;background:linear-gradient(100deg,${a(teal, 0.97)},${a(teal, 0.9)});box-shadow:0 22px 44px ${a(p.shadow, 0.45)},inset 0 0 0 1px rgba(255,255,255,.08);font-weight:800;font-size:46px;letter-spacing:.015em;text-transform:uppercase;white-space:nowrap}
.row .bul{flex:none;width:66px;height:66px;border-radius:50%;background:${red};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:34px;box-shadow:0 0 24px ${a(red, 0.55)}}
.row .bul svg{width:24px;height:42px;fill:#fff}
.row.sm{height:72px;font-size:34px;margin-left:84px;padding-right:40px}
.row.sm .bul{width:44px;height:44px}.row.sm .bul svg{width:16px;height:28px}
.row.row-w{background:#fff;color:${teal}}
.badges .rowb{display:flex;gap:26px}
.badge{position:relative;background:#fff;color:${teal};border-radius:14px;padding:30px 44px 26px;min-width:290px;box-shadow:0 26px 54px ${a(p.shadow, 0.5)};overflow:hidden}
.badge::before{content:"";position:absolute;left:0;right:0;top:0;height:10px;background:${red}}
.badge .bk{font-weight:700;font-size:22px;letter-spacing:.42em;color:${red};text-transform:uppercase}
.badge .bv{margin-top:8px;font-weight:800;font-size:72px;line-height:1;letter-spacing:.01em;font-variant-numeric:tabular-nums}
.chips .trk{display:flex;align-items:center;gap:0}
.pill{display:flex;align-items:center;gap:14px;height:66px;padding:0 30px 0 12px;border-radius:33px;font-weight:800;font-size:28px;letter-spacing:.14em;text-transform:uppercase;white-space:nowrap;backdrop-filter:blur(6px)}
.pill .n{width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:26px;letter-spacing:0}
.pill.act{background:${red};color:#fff;box-shadow:0 0 34px ${a(red, 0.65)}}.pill.act .n{background:#fff;color:${red}}
.pill.done{background:${teal};color:#fff;box-shadow:inset 0 0 0 2px rgba(255,255,255,.25)}.pill.done .n{background:rgba(255,255,255,.2);color:#fff}
.pill.fut{background:${a(p.pillFut, 0.55)};color:rgba(255,255,255,.75);box-shadow:inset 0 0 0 2px rgba(255,255,255,.4)}.pill.fut .n{background:rgba(255,255,255,.18);color:#fff}
.con{width:46px;height:4px;background:rgba(255,255,255,.55);border-radius:2px}
.stages .st{display:flex;gap:38px;align-items:stretch}
.card{width:480px;padding:32px 36px 34px;border-radius:26px;background:linear-gradient(160deg,${a(teal, 0.97)},${a(teal, 0.9)});box-shadow:0 34px 70px ${a(p.shadow, 0.5)},inset 0 0 0 1px rgba(255,255,255,.09);position:relative;overflow:hidden}
.card .cn{width:90px;height:90px;border-radius:50%;background:${red};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:54px;box-shadow:0 0 34px ${a(red, 0.6)}}
.card .ct{margin-top:22px;font-weight:800;font-size:60px;letter-spacing:.012em;text-transform:uppercase}
.card .cs{margin-top:8px;font-weight:600;font-size:28px;letter-spacing:.32em;color:${p.tealL};text-transform:uppercase}
.card .wm{position:absolute;right:-26px;bottom:-40px;width:170px;height:300px;fill:#fff;opacity:.06;transform:rotate(14deg)}
.arr{align-self:center;width:54px;height:54px;fill:none;stroke:#fff;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 2px 8px rgba(0,0,0,.6))}
.stat .wrap{position:relative;display:flex;flex-direction:column;align-items:center}
.stat .disc{position:relative;width:500px;height:500px;border-radius:50%;background:radial-gradient(circle at 50% 38%,${a(p.teal2, 0.95)},${a(teal, 0.97)} 70%);box-shadow:0 36px 80px ${a(p.shadow, 0.55)},inset 0 0 0 2px rgba(255,255,255,.1)}
.stat svg.ring{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}
.stat .num{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:196px;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.stat .num small{font-size:92px;color:${p.redSoft};margin-left:4px;margin-top:-40px;font-weight:800}
.stat .lab{margin-top:-40px;position:relative;background:#fff;color:${teal};font-weight:800;font-size:36px;letter-spacing:.04em;text-transform:uppercase;padding:20px 44px;border-radius:50px;box-shadow:0 22px 44px ${a(p.shadow, 0.5)};white-space:nowrap}
.stat .lab::before{content:"";display:inline-block;width:14px;height:14px;border-radius:50%;background:${red};margin-right:18px;vertical-align:middle;margin-top:-4px}
.clock .cardc{position:relative;padding:54px 90px 40px;border-radius:36px;background:linear-gradient(160deg,${a(teal, 0.96)},${a(p.tealDark, 0.96)});box-shadow:0 40px 90px ${a(p.shadow, 0.6)},inset 0 0 0 2px rgba(255,255,255,.1);text-align:center;overflow:hidden}
.clock .dg{font-weight:800;font-size:250px;line-height:1;letter-spacing:.02em;font-variant-numeric:tabular-nums;text-shadow:0 0 40px rgba(255,255,255,.25)}
.clock .col{color:${red};text-shadow:0 0 36px ${a(red, 0.9)}}
.clock .cl{margin-top:14px;font-weight:700;font-size:28px;letter-spacing:.6em;text-transform:uppercase;color:${p.tealL};padding-left:.6em}
.clock .sec{position:absolute;left:0;bottom:0;height:10px;background:${red};box-shadow:0 0 24px ${a(red, 0.9)}}
.meter .bars{display:flex;align-items:flex-end;gap:22px}
.bar3{position:relative;width:250px;border-radius:18px 18px 8px 8px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:22px;font-weight:800;font-size:40px;letter-spacing:.08em;text-transform:uppercase;box-shadow:0 28px 54px ${a(p.shadow, 0.5)};transform-origin:50% 100%;overflow:hidden}
.bar3.b0{background:linear-gradient(180deg,${p.meterLow1},${p.meterLow2});color:${teal}}
.bar3.b1{background:linear-gradient(180deg,${p.meterMid1},${teal});color:#fff;box-shadow:0 28px 54px ${a(p.shadow, 0.5)},inset 0 0 0 2px rgba(255,255,255,.2)}
.bar3.b2{background:linear-gradient(180deg,${p.meterHi},${p.cmpBad2});color:#fff}
.meter .desc{margin-top:22px;max-width:850px;padding:22px 34px;border-radius:14px;background:#fff;color:${teal};font-weight:700;font-size:32px;line-height:1.25;box-shadow:0 22px 44px ${a(p.shadow, 0.45)};border-left:12px solid ${red}}
.compare .cp{display:flex;flex-direction:column;gap:22px}
.cmp{display:flex;align-items:center;gap:26px;padding:20px 54px 20px 20px;border-radius:80px;box-shadow:0 26px 54px ${a(p.shadow, 0.5)};white-space:nowrap}
.cmp.bad{background:linear-gradient(100deg,${p.cmpBad1},${p.cmpBad2});color:#fff}
.cmp.ok{background:linear-gradient(100deg,${p.cmpOk1},${teal});color:#fff;box-shadow:0 26px 54px ${a(p.shadow, 0.5)},inset 0 0 0 2px rgba(255,255,255,.18)}
.cmp .ic{flex:none;width:100px;height:100px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center}
.cmp.bad .ic svg{stroke:${red}}.cmp.ok .ic svg{stroke:${teal}}
.cmp .ic svg{width:56px;height:56px;fill:none;stroke-width:10;stroke-linecap:round;stroke-linejoin:round}
.cmp .cl1{font-weight:700;font-size:24px;letter-spacing:.42em;opacity:.85;text-transform:uppercase}
.cmp .cl2{margin-top:4px;font-weight:800;font-size:50px;letter-spacing:.012em;text-transform:uppercase}
.statement .ln{overflow:hidden;margin-top:12px;padding:4px 0}
.statement .ln span.sl{display:inline-block;font-weight:800;font-size:104px;line-height:1.05;letter-spacing:.01em;text-transform:uppercase;padding:12px 40px 14px;white-space:nowrap;border-radius:6px 22px 22px 6px;will-change:transform}
.statement .ln.sm span.sl{font-size:56px;padding:10px 32px 12px}
.statement .sl.w{background:${teal};color:#fff;box-shadow:0 26px 54px ${a(p.shadow, 0.5)}}
.statement .sl.r{background:${red};color:#fff;box-shadow:0 26px 54px ${a(p.redShadow2, 0.5)}}
.statement .sl.p{background:#fff;color:${teal};box-shadow:0 26px 54px ${a(p.shadow, 0.5)}}
.tags .tg{display:flex;flex-wrap:wrap;gap:14px;max-width:1300px}
.tag{display:flex;align-items:center;gap:14px;height:76px;padding:0 34px 0 22px;border-radius:38px;background:#fff;color:${teal};font-weight:800;font-size:34px;letter-spacing:.02em;text-transform:uppercase;white-space:nowrap;box-shadow:0 18px 36px ${a(p.shadow, 0.45)}}
.tag i{width:14px;height:14px;border-radius:50%;background:${red}}
.end{position:absolute;inset:0;background:radial-gradient(circle at 50% 42%,${p.teal2} 0%,${teal} 55%,${p.tealDeep} 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.end .lg{width:760px;height:270px}
.end .big{margin-top:46px;font-weight:800;font-size:128px;letter-spacing:.02em;text-transform:uppercase;line-height:1}
.end .tl{margin-top:26px;font-weight:600;font-size:36px;letter-spacing:.34em;text-transform:uppercase;color:${p.tealL};padding-left:.34em}
.end .rl{margin:34px auto 0;height:8px;background:${red};border-radius:4px;box-shadow:0 0 24px ${a(red, 0.8)}}
.end .fo{position:absolute;bottom:70px;left:0;right:0;font-weight:700;font-size:22px;letter-spacing:.5em;color:rgba(255,255,255,.7);text-transform:uppercase}
.mom{position:absolute;inset:0}
.stage .bgh{position:absolute;inset:0;background:${p.stageBg}}
.stage .bgh.chk{background:repeating-conic-gradient(${p.tealDark} 0% 25%,${p.stageBg} 0% 50%) 50%/48px 48px}
.stage .mounts{position:absolute;inset:0}
`;
}

/** Fondos de scrim por posición (idénticos al original; el color sale de la paleta). */
export function scrimBackgrounds(kit: BrandKit): Record<string, string> {
  const p = resolvePalette(kit);
  const [ar, ag, ab] = hexToRgb(p.scrimA);
  const [br, bg, bb] = hexToRgb(p.scrimB);
  const A = (alpha: number) => `rgba(${ar},${ag},${ab},${alpha})`;
  const B = (alpha: number) => `rgba(${br},${bg},${bb},${alpha})`;
  const corner = (pos: string) => `radial-gradient(1500px 760px at ${pos},${A(0.72)},transparent 72%)`;
  return {
    bl: corner("0% 100%"),
    br: corner("100% 100%"),
    tl: corner("0% 0%"),
    tr: corner("100% 0%"),
    cr: `linear-gradient(270deg,${A(0.72)},transparent 62%)`,
    cl: `linear-gradient(90deg,${A(0.72)},transparent 62%)`,
    r: `linear-gradient(270deg,${A(0.72)},transparent 62%)`,
    full: B(0.52),
    bc: corner("50% 100%"),
    c: B(0.5),
  };
}
