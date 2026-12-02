/** Easings y utilidades del motor. Puras: el mismo `t` da siempre el mismo valor. */
export const clamp = (x: number, a = 0, b = 1): number => Math.min(b, Math.max(a, x));

export type Ease = (x: number) => number;

export const E: Record<"out" | "expo" | "inOut" | "back" | "lin", Ease> = {
  out: (x) => 1 - Math.pow(1 - x, 4),
  expo: (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x)),
  inOut: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
  back: (x) => {
    const c = 1.70158;
    return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
  },
  lin: (x) => x,
};

/** Progreso 0..1 de `t` en la ventana [s, s+d] con easing. */
export const P = (t: number, s: number, d: number, e: Ease = E.out): number => e(clamp((t - s) / d));
