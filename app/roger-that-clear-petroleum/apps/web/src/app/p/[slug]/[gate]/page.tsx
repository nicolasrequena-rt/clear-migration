import { notFound } from "next/navigation";
import { GATE_CODES, GATE_META, type GateCode } from "@rt/schema";
import { AppShell } from "@/components/AppShell";
import { FramesGrid } from "@/screens/FramesGrid";
import { G1Guion } from "@/screens/G1Guion";
import { G4Voz } from "@/screens/G4Voz";
import { G5Timeline } from "@/screens/G5Timeline";
import { G6Graficas } from "@/screens/G6Graficas";
import { G7Entrega } from "@/screens/G7Entrega";

export default async function Page({ params }: { params: Promise<{ slug: string; gate: string }> }) {
  const { slug, gate } = await params;
  const code = GATE_CODES.find((c) => GATE_META[c].segment === gate) as GateCode | undefined;
  if (!code) notFound();
  return (
    <AppShell slug={slug} active={code}>
      {code === "G1" ? <G1Guion /> : null}
      {code === "G2" ? <FramesGrid mode="frame" /> : null}
      {code === "G3" ? <FramesGrid mode="clip" /> : null}
      {code === "G4" ? <G4Voz /> : null}
      {code === "G5" ? <G5Timeline /> : null}
      {code === "G6" ? <G6Graficas /> : null}
      {code === "G7" ? <G7Entrega /> : null}
    </AppShell>
  );
}
