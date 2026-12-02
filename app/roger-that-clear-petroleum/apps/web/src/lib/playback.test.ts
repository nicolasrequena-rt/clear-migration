import { describe, expect, it } from "vitest";
import { clipVolume, gainToVolume, isActive, planSync, sourceTime } from "./playback";

describe("reproducción del timeline", () => {
  it("convierte decibelios en volumen sin pasar de 1", () => {
    expect(gainToVolume(0)).toBe(1);
    expect(gainToVolume(undefined)).toBe(1);
    expect(gainToVolume(6)).toBe(1);
    expect(gainToVolume(-20)).toBeCloseTo(0.1, 5);
    expect(gainToVolume(-14)).toBeCloseTo(0.1995, 3);
  });

  it("aplica los fundidos de entrada y salida", () => {
    const c = { startFrame: 100, durationFrames: 100, gainDb: 0, fadeInFrames: 10, fadeOutFrames: 48 };
    expect(clipVolume(c, 100)).toBe(0);
    expect(clipVolume(c, 105)).toBeCloseTo(0.5, 5);
    expect(clipVolume(c, 150)).toBe(1);
    expect(clipVolume(c, 176)).toBeCloseTo(0.5, 5); // quedan 24 de 48
    expect(clipVolume(c, 199)).toBeCloseTo(1 / 48, 5);
  });

  it("calcula el segundo del medio con el recorte inicial", () => {
    expect(sourceTime({ startFrame: 48, inFrame: 0 }, 72)).toBe(1);
    expect(sourceTime({ startFrame: 48, inFrame: 24 }, 72)).toBe(2);
  });

  it("isActive es semiabierto: incluye el inicio y excluye el final", () => {
    const c = { startFrame: 10, durationFrames: 5 };
    expect([9, 10, 14, 15].map((f) => isActive(c, f))).toEqual([false, true, true, false]);
  });

  it("al reproducir solo corrige el desfasaje grande y arranca lo pausado", () => {
    expect(planSync({ paused: true, currentTime: 1 }, 1.1, true, true)).toEqual({ play: true, pause: false, seekTo: null });
    expect(planSync({ paused: false, currentTime: 1 }, 1.5, true, true)).toEqual({ play: false, pause: false, seekTo: 1.5 });
  });

  it("en pausa o fuera del clip pausa y coloca el cuadro exacto", () => {
    expect(planSync({ paused: false, currentTime: 0 }, 2, true, false)).toEqual({ play: false, pause: true, seekTo: 2 });
    expect(planSync({ paused: true, currentTime: 2 }, 2.01, false, true)).toEqual({ play: false, pause: false, seekTo: null });
  });
});
