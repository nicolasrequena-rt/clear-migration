import type { ReactNode } from "react";
import { ProjectGate } from "@/components/ProjectGate";

export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProjectGate slug={slug}>{children}</ProjectGate>;
}
