import { ClientProjects } from "@/screens/ClientProjects";

export default async function Page({ params }: { params: Promise<{ client: string }> }) {
  const { client } = await params;
  return <ClientProjects clientId={client} />;
}
