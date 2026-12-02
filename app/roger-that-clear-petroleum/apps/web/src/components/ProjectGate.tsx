"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import { EmptyState, btnClass } from "@rt/ui";
import { Header } from "@/components/AppShell";
import { useStudio } from "@/store/studio";

/** Abre el proyecto de la URL (por slug) cuando el estado guardado ya cargó; si no existe, lo dice. */
export function ProjectGate({ slug, children }: { slug: string; children: ReactNode }) {
  const hydrated = useStudio((s) => s.hydrated);
  const activeSlug = useStudio((s) => s.activeSlug);
  const exists = useStudio((s) => !!s.workspaces[slug]);
  const open = useStudio((s) => s.openProject);

  useEffect(() => {
    if (hydrated && activeSlug !== slug) open(slug);
  }, [hydrated, activeSlug, slug, open]);

  if (activeSlug === slug) return <>{children}</>;
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", flexDirection: "column" }}>
      <Header title="Proyecto" />
      <main style={{ padding: 28, maxWidth: 700, margin: "0 auto", width: "100%" }}>
        {!hydrated || exists ? (
          <p className="note">// Abriendo el proyecto…</p>
        ) : (
          <EmptyState icon="list" text="No encontramos ese proyecto" note="// Puede que se haya creado en otro navegador o que lo hayas eliminado" action={<Link className={btnClass("p")} href="/">Ir al inicio</Link>} />
        )}
      </main>
    </div>
  );
}
