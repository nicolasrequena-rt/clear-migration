import { AppShell } from "@/components/AppShell";
import { Resumen } from "@/screens/Resumen";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <AppShell slug={slug} active="RES">
      <Resumen slug={slug} />
    </AppShell>
  );
}
