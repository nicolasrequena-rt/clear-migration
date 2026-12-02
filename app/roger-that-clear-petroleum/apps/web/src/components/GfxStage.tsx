"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Stage, STAGE_W, type Moment, type MomentSpec, type Voice } from "@rt/gfx-engine";
import type { BrandKit } from "@rt/schema";

interface Props {
  kit: BrandKit;
  spec: MomentSpec;
  voice: Voice;
  /** Largo del momento (s). */
  length: number;
  /** Instante a mostrar (s desde el comienzo del momento). */
  t: number;
  /** Frame de fondo. */
  background?: string | null;
  transparent?: boolean;
  style?: CSSProperties;
  label?: string;
}

/**
 * Visor de gráficas: el mismo motor `render(t)` que usa el render final del servidor, dentro de un shadow DOM.
 * Lo que se ve acá es lo que se exporta.
 */
export function GfxStage({ kit, spec, voice, length, t, background = null, transparent = false, style, label }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<Stage | null>(null);
  const [moment, setMoment] = useState<Moment | null>(null);
  const kitKey = useMemo(() => JSON.stringify([kit.id, kit.colors, kit.fonts.display]), [kit]);
  const specKey = useMemo(() => JSON.stringify([spec, voice, length]), [spec, voice, length]);

  // El lienzo se arma de nuevo si cambia el kit (colores, logo, tipografía).
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const s = new Stage(el, kit, { transparent });
    const fit = () => s.setScale(el.clientWidth / STAGE_W);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    setStage(s);
    return () => {
      ro.disconnect();
      s.destroy();
      setStage(null);
      setMoment(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kitKey, transparent]);

  useEffect(() => {
    stage?.setBackground(background);
  }, [stage, background]);

  useEffect(() => {
    if (!stage) return;
    setMoment(stage.createMoment(spec, voice, length));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, specKey]);

  useEffect(() => {
    if (stage && moment) stage.show(moment, t);
  }, [stage, moment, t]);

  return (
    <div
      ref={box}
      role="img"
      aria-label={label ?? "Gráfica sobre el cuadro"}
      style={{ position: "relative", width: "100%", aspectRatio: "16/9", overflow: "hidden", borderRadius: 10, background: "#05161c", ...style }}
    />
  );
}
