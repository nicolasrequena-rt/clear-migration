"use client";

import { useEffect, type ReactNode } from "react";
import { ToastProvider, deriveClientTheme, themeToCssVars } from "@rt/ui";
import { useSettings } from "@/store/settings";
import { useActiveClient, useStudio } from "@/store/studio";

/** Rehidrata el estado guardado, aplica el tema del cliente y hace avanzar los trabajos en curso. */
export function Providers({ children }: { children: ReactNode }) {
  const client = useActiveClient();
  const tick = useStudio((s) => s.tick);

  useEffect(() => {
    // `skipHydration` evita diferencias entre el HTML del servidor y el primer render del cliente.
    void Promise.resolve(useStudio.persist.rehydrate()).then(() => useStudio.setState({ hydrated: true }));
    void useSettings.persist.rehydrate();
  }, []);

  useEffect(() => {
    const id = setInterval(tick, 700);
    return () => clearInterval(id);
  }, [tick]);

  const vars = themeToCssVars(deriveClientTheme(client.accent, { deep: client.deep, softAlpha: 0.12 }));
  return (
    <ToastProvider>
      <div data-client={client.id} style={{ ...vars, minHeight: "100vh", display: "flex", flexDirection: "column" } as React.CSSProperties}>
        {children}
      </div>
    </ToastProvider>
  );
}
