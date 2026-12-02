"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { extractText } from "@rt/gfx-engine";
import { buildPlanEvacuacion, CLEAR_PETROLEUM_KIT } from "@rt/gfx-kits";
import { GFX_TEMPLATES, formatMinSec } from "@rt/schema";
import { Chip, IconButton, btnClass } from "@rt/ui";
import { GfxStage } from "@/components/GfxStage";
import { fmtSec } from "@/lib/format";

const TITLE_FALLBACK: Record<string, string> = { stages: "Antes · Durante · Después", meter: "Magnitud", end_card: "Conocé el plan", clock: "03:00 · de la mañana" };

/**
 * Galería del video «Plan de evacuación» (Clear Petroleum): los 56 momentos del motor `gfx-engine`
 * sobre los first frames reales. Es la referencia visual de las plantillas del cliente (spec F1).
 */
export function GfxGallery() {
  const plan = useMemo(() => buildPlanEvacuacion(), []);
  const [n, setN] = useState(18);
  const [t, setT] = useState(2.4);
  const [playing, setPlaying] = useState(false);
  const [bg, setBg] = useState(true);
  const raf = useRef(0);

  const take = plan.takes.find((x) => x.n === n)!;
  const idx = plan.takes.findIndex((x) => x.n === n);
  const spec = useMemo(() => ({ items: take.items.map((i) => ({ template: i.template, props: i.props, pos: i.pos })), scrim: (take.scrim ?? "auto") as never }), [take]);
  const voice = useMemo(() => ({ text: take.text, duration: take.voiceSeconds, lead: plan.lead }), [take, plan.lead]);
  const frame = n <= 63 ? `/gfx-demo/frames/S${String(n).padStart(2, "0")}.jpg` : null;

  const go = (k: number) => {
    const target = plan.takes[Math.min(plan.takes.length - 1, Math.max(0, idx + k))]!;
    setN(target.n);
    setT(0);
    setPlaying(true);
  };

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      let done = false;
      setT((cur) => {
        const next = cur + dt;
        if (next >= take.len) {
          done = true;
          return take.len;
        }
        return next;
      });
      if (done) setPlaying(false);
      else raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf.current);
  }, [playing, take.len]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName)) return;
      if (e.code === "Space") {
        e.preventDefault();
        setPlaying((p) => (!p && t >= take.len - 0.05 ? (setT(0), true) : !p));
      } else if (e.key.toLowerCase() === "n" || e.key === "ArrowRight") go(1);
      else if (e.key.toLowerCase() === "p" || e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, t, take.len]);

  const label = (num: number): string => {
    const tk = plan.takes.find((x) => x.n === num)!;
    const it = tk.items.find((i) => i.template !== "tracker_chips") ?? tk.items[0]!;
    const ex = extractText(it.template, it.props);
    return TITLE_FALLBACK[it.template] && !ex.title ? TITLE_FALLBACK[it.template]! : ex.title || ex.items[0] || it.template;
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", flexDirection: "column" }}>
      <header style={{ height: 56, display: "flex", alignItems: "center", gap: 14, padding: "0 16px", borderBottom: "1px solid var(--line)", flex: "0 0 56px" }}>
        <Link href="/" className={btnClass("g", "s")}>
          ← Proyectos
        </Link>
        <strong style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}>Galería de gráficas</strong>
        <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
          CLEAR PETROLEUM · PLAN DE EVACUACIÓN · {plan.takes.length} MOMENTOS · MOTOR GFX-ENGINE
        </span>
      </header>
      <div style={{ display: "flex", flexWrap: "wrap", flex: "1 1 auto", minHeight: 0 }}>
        <nav aria-label="Momentos" style={{ flex: "1 1 320px", maxWidth: 360, borderRight: "1px solid var(--line)", padding: "12px 10px", overflowY: "auto", maxHeight: "calc(100vh - 56px)" }}>
          {plan.modules.map(([name, ns]) => {
            const have = ns.filter((x) => plan.takes.some((t2) => t2.n === x));
            if (!have.length) return null;
            return (
              <div key={name}>
                <div className="eyebrow" style={{ padding: "14px 8px 6px" }}>
                  {name}
                </div>
                {have.map((num) => {
                  const tk = plan.takes.find((x) => x.n === num)!;
                  return (
                    <button key={num} type="button" className="nav-a" aria-current={num === n ? "page" : undefined} onClick={() => (setN(num), setT(Math.min(tk.len, 2.4)), setPlaying(false))} style={{ width: "100%", background: "transparent", color: "var(--ink)", cursor: "pointer", textAlign: "left" }}>
                      <span className="mono" style={{ fontSize: 11, color: "var(--client-text)", minWidth: 34 }}>
                        T{String(num).padStart(2, "0")}
                      </span>
                      <span className="ellipsis" style={{ flex: "1 1 auto", fontSize: 13, fontWeight: 600 }}>
                        {label(num)}
                      </span>
                      <span className="mono" style={{ fontSize: 10, color: "var(--muted)" }}>
                        {formatMinSec(tk.voiceStart).replace(/^0/, "")}
                      </span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </nav>
        <main style={{ flex: "999 1 560px", minWidth: 0, padding: "16px 20px", display: "flex", flexDirection: "column", gap: 12, background: "#08080A" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span className="eyebrow" style={{ color: "var(--client-text)" }}>
              T{String(n).padStart(2, "0")} · {take.items.map((i) => GFX_TEMPLATES[i.template].short).join(" + ")}
            </span>
            <span style={{ flex: "1 1 auto" }} />
            <label style={{ display: "inline-flex", gap: 8, alignItems: "center", fontSize: 13, color: "var(--muted)" }}>
              <input type="checkbox" checked={bg} onChange={(e) => setBg(e.target.checked)} style={{ accentColor: "var(--client)", width: 16, height: 16 }} />
              Con el frame de fondo
            </label>
          </div>
          <GfxStage kit={CLEAR_PETROLEUM_KIT} spec={spec} voice={voice} length={take.len} t={t} background={bg ? frame : null} label={`Momento T${n}`} style={{ border: "1px solid var(--line)" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <IconButton icon="prev" label="Momento anterior (P)" onClick={() => go(-1)} />
            <IconButton
              icon={playing ? "pause" : "play"}
              label={playing ? "Pausar (Espacio)" : "Reproducir (Espacio)"}
              on
              onClick={() => {
                if (!playing && t >= take.len - 0.05) setT(0);
                setPlaying((p) => !p);
              }}
            />
            <IconButton icon="next" label="Momento siguiente (N)" onClick={() => go(1)} />
            <span className="mono" style={{ fontSize: 12, minWidth: 90 }}>
              {fmtSec(t, 2)} / {fmtSec(take.len, 2)}
            </span>
            <input type="range" aria-label="Instante del momento" min={0} max={Math.round(take.len * 100)} value={Math.round(t * 100)} onChange={(e) => (setPlaying(false), setT(Number(e.target.value) / 100))} style={{ flex: "1 1 auto", accentColor: "var(--client)" }} />
          </div>
          <div className="panel" style={{ padding: "12px 14px", display: "flex", flexDirection: "column", gap: 8 }}>
            <span className="lbl" style={{ margin: 0 }}>
              Locución · la gráfica entra con la palabra que la dispara
            </span>
            <p style={{ fontSize: 14 }}>{take.text ? `«${take.text}»` : "— sin locución: tarjeta de cierre —"}</p>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              <Chip>VOZ {fmtSec(take.voiceSeconds)}</Chip>
              <Chip>EDIT {formatMinSec(take.w0).replace(/^0/, "")}</Chip>
              <Chip>MOMENTO {fmtSec(take.len)}</Chip>
              {take.scrim ? <Chip>SOMBRA {take.scrim.toUpperCase()}</Chip> : null}
            </div>
            <p className="note" style={{ fontSize: 11 }}>
              // Espacio reproduce · N / P cambia de momento · el render final es el mismo código en Chromium → ProRes 4444 con alfa (fase F2)
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
