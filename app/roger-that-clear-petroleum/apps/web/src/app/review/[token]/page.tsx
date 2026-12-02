import { readReview } from "@/lib/review-server";
import { ClientReview } from "@/screens/ClientReview";

export const dynamic = "force-dynamic";

const MESSAGES = {
  invalido: ["Este link no es válido", "Revisá que esté completo o pedile uno nuevo a quien te lo mandó."],
  vencido: ["Este link venció", "Pedile a quien te lo mandó que genere uno nuevo."],
  no_existe: ["No encontramos esta revisión", "Pedile a quien te lo mandó que genere un link nuevo."],
} as const;

/** Link de revisión del cliente: se valida la firma y el vencimiento en el servidor antes de mostrar nada. */
export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const r = await readReview(token);
  if (!r.ok) {
    const [title, text] = MESSAGES[r.reason];
    return (
      <main style={{ background: "var(--bg)", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
        <div className="panel" style={{ maxWidth: 420, padding: "24px 22px" }} role="alert">
          <p className="st s-warn">◐ Revisión del guion</p>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, marginTop: 8 }}>{title}</h1>
          <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 8 }}>{text}</p>
        </div>
      </main>
    );
  }
  return <ClientReview token={token} snapshot={r.review.snapshot} initial={{ comments: r.review.comments, approval: r.review.approval }} expiresAt={r.review.expiresAt} />;
}
