import Link from "next/link";
import modules from "@/data/modules.json";

export default function ModuliPage() {
  return (
    <main className="page-wrap">
      <section className="page-hero">
        <div className="eyebrow"><span className="live-dot" /> IL TUO PERCORSO DIGITALE</div>
        <h1>Esplora i <span className="gradient-text">moduli.</span><br />Costruisci il futuro.</h1>
        <p>
          Segui i cinque incontri del corso e scopri il percorso extra dedicato
          all'intelligenza artificiale. Apri una scheda per vedere gli obiettivi,
          gli argomenti e accedere alla lezione interattiva.
        </p>
      </section>

      <section className="section">
        <div className="section-head">
          <div><div className="section-label">IL PROGRAMMA</div><h2>I tuoi percorsi</h2></div>
          <span className="eyebrow">05 INCONTRI + 01 EXTRA</span>
        </div>
        <div className="module-grid">
          {modules.map((module) => (
            <Link href={`/moduli/${module.slug}`} className="module-card" key={module.id}>
              <span className="card-number">{module.id}</span>
              <h3>{module.title}</h3>
              <p>{module.description}</p>
              <div className="card-footer">
                <span>{module.id === "06" ? "APPROFONDIMENTO EXTRA" : `${module.date} · ${module.duration}`}</span>
                <span>↗</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
