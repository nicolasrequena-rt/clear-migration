"use client";

import Link from "next/link";
import type { GateCode } from "@rt/schema";
import { GATE_META } from "@rt/schema";
import { EmptyState, btnClass } from "@rt/ui";
import { GateHeader } from "@/components/GateHeader";
import { useStudio } from "@/store/studio";

/** Pantalla de una puerta cuando el proyecto todavía no tiene lo que esa puerta revisa (p. ej. un proyecto recién creado). */
export function EmptyProject({ gate, text, note }: { gate: GateCode; text: string; note?: string }) {
  const slug = useStudio((s) => s.activeSlug);
  return (
    <>
      <GateHeader code={gate} />
      <section className="panel" style={{ margin: 28 }} aria-label="Sin contenido todavía">
        <EmptyState
          icon="list"
          text={text}
          note={note ?? `// ${GATE_META[gate].name} se llena a partir del guion: abrí G1 y pedile el guion al asistente`}
          action={
            gate === "G1" ? undefined : (
              <Link className={btnClass("p")} href={`/p/${slug}/g1`}>
                Ir a G1 · Guion
              </Link>
            )
          }
        />
      </section>
    </>
  );
}
