import { ClientSettings } from "@/screens/ClientSettings";

export default async function Page({ params }: { params: Promise<{ client: string }> }) {
  const { client } = await params;
  return <ClientSettings clientId={client} />;
}
