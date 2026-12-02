"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export const DEFAULT_MODEL = "claude-sonnet-5-5";

interface SettingsState {
  /** Prompts/skills editados por el usuario: id → texto. Lo que falta usa el original de `@rt/prompts`. */
  overrides: Record<string, string>;
  /** Modelo del asistente de chat. */
  model: string;
  setOverride: (id: string, body: string) => void;
  resetOverride: (id: string) => void;
  resetAll: () => void;
  setModel: (m: string) => void;
}

/** Ajustes de la app: prompts por paso y modelo del asistente. Se guardan en el navegador. */
export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      overrides: {},
      model: DEFAULT_MODEL,
      setOverride: (id, body) => set((s) => ({ overrides: { ...s.overrides, [id]: body } })),
      resetOverride: (id) =>
        set((s) => {
          const { [id]: removed, ...rest } = s.overrides;
          void removed;
          return { overrides: rest };
        }),
      resetAll: () => set({ overrides: {}, model: DEFAULT_MODEL }),
      setModel: (m) => set({ model: m.trim() || DEFAULT_MODEL }),
    }),
    { name: "rt-settings-v1", storage: createJSONStorage(() => localStorage), skipHydration: true },
  ),
);
