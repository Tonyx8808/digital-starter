import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-wrap" style={{ padding: "120px 0", textAlign: "center" }}>
      <div className="eyebrow">PAGINA NON TROVATA</div>
      <h1 style={{ fontSize: 56, margin: "24px 0" }}>Ops, qui non c'è una lezione.</h1>
      <p style={{ color: "#aab5d2", marginBottom: 28 }}>Torna ai percorsi e scegli un modulo disponibile.</p>
      <Link href="/moduli" className="button-primary">Vai ai moduli ↗</Link>
    </main>
  );
}
