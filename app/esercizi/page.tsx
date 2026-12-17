import Link from "next/link";
import { exercises } from "@/data/exercises";

export default function EserciziPage() {
  return (
    <main className="page-wrap">
      <section className="page-hero">
        <div className="eyebrow"><span className="live-dot" /> ALLENAMENTO PRATICO</div>
        <h1>Impara <span className="gradient-text">facendo.</span></h1>
        <p>Apri le schede operative, consulta gli esercizi direttamente online e scarica i documenti Word per lavorare durante i laboratori.</p>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <div className="section-label">MATERIALI DI LAVORO</div>
            <h2>Scegli una scheda</h2>
          </div>
          <span className="eyebrow">09 DOCUMENTI</span>
        </div>

        <div className="presentation-grid">
          {exercises.map((item, index) => (
            <Link href={`/esercizi/${item.slug}`} className="presentation-card exercise-card" key={item.slug}>
              <span className="presentation-card-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="presentation-card-icon">▧</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="presentation-card-link">Apri esercizio <span>↗</span></span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
