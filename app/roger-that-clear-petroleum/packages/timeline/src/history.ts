/** Pila de deshacer/rehacer sobre estados inmutables (spec §9.4: «pila ilimitada por sesión»). */
export interface History<T> {
  past: T[];
  present: T;
  future: T[];
}

export const createHistory = <T,>(present: T): History<T> => ({ past: [], present, future: [] });

/** Confirma un cambio. Si el estado no cambió (misma referencia), no ensucia la pila. */
export function commit<T>(h: History<T>, next: T): History<T> {
  if (Object.is(next, h.present)) return h;
  return { past: [...h.past, h.present], present: next, future: [] };
}

export const canUndo = <T,>(h: History<T>): boolean => h.past.length > 0;
export const canRedo = <T,>(h: History<T>): boolean => h.future.length > 0;

export function undo<T>(h: History<T>): History<T> {
  if (!canUndo(h)) return h;
  const prev = h.past[h.past.length - 1];
  return { past: h.past.slice(0, -1), present: prev, future: [h.present, ...h.future] };
}

export function redo<T>(h: History<T>): History<T> {
  if (!canRedo(h)) return h;
  const [next, ...rest] = h.future;
  return { past: [...h.past, h.present], present: next, future: rest };
}
