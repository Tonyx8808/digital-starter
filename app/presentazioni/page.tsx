import Link from "next/link";
import { presentations } from "@/data/presentations";

export default function PresentazioniPage() {
  return (
    <main className="page-wrap">
      <section className="page-hero">
        <div className="eyebrow"><span className="live-dot" /> MATERIALI DIDATTICI ORIGINALI</div>
        <h1>Le tue <span className="gradient-text">presentazioni.</span><br />Pronte per l'aula.</h1>
        <p>Apri le diapositive originali del corso. Puoi navigare tra le pagine, seguire l'avanzamento e utilizzare la modalità schermo intero durante la lezione.</p>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <div className="section-label">ARCHIVIO DIDATTICO</div>
            <h2>Seleziona una presentazione</h2>
          </div>
          <span className="eyebrow">07 PRESENTAZIONI</span>
        </div>

        <div className="presentation-grid">
          {presentations.map((item, index) => (
            <Link href={`/presentazioni/${item.slug}`} className="presentation-card" key={item.slug}>
              <span className="presentation-card-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="presentation-card-icon">▤</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="presentation-card-link">Apri presentazione <span>↗</span></span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
