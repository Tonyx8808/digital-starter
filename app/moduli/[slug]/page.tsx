import Link from "next/link";
import { notFound } from "next/navigation";
import modules from "@/data/modules.json";

export function generateStaticParams() {
  return modules.map((module) => ({ slug: module.slug }));
}

export default async function ModulePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const module = modules.find((item) => item.slug === slug);
  if (!module) notFound();

  return (
    <main className="page-wrap">
      <section className="page-hero">
        <Link href="/moduli" className="back-link">← Tutti i moduli</Link>
        <div style={{ marginTop: 26 }} className="eyebrow">
          <span className="live-dot" /> MODULO {module.id} · DIGITAL STARTER
        </div>
        <h1>{module.title.split(" ").slice(0, -1).join(" ")} <span className="gradient-text">{module.title.split(" ").slice(-1)}</span></h1>
        <p>{module.description}</p>
        <div className="hero-actions">
          <span className="eyebrow">{module.duration}</span>
          <span className="eyebrow">{module.slides} schermate didattiche</span>
          <span className="eyebrow">{module.id === "06" ? "Percorso extra" : module.date}</span>
        </div>
      </section>

      <section className="module-detail-grid section">
        <div className="glass-panel">
          <div className="section-label">COSA IMPARERAI</div>
          <h2 style={{ fontSize: 32, marginTop: 10 }}>Il programma del modulo</h2>
          <ul className="topic-list">
            {module.topics.map((topic, index) => (
              <li key={topic}><span>{String(index + 1).padStart(2, "0")}</span><div>{topic}</div></li>
            ))}
          </ul>
        </div>
        <aside className="glass-panel lesson-launch">
          <div className="section-label">PRONTO A INIZIARE?</div>
          <h2 style={{ fontSize: 30, margin: 0 }}>Apri la lezione interattiva</h2>
          <p>
            Le diapositive originali sono state trasformate in schermate web
            navigabili. Puoi avanzare, tornare indietro e seguire il percorso
            anche con i tasti freccia della tastiera.
          </p>
          <Link href={`/lezioni/${module.id}`} className="button-primary">Inizia la lezione <span>→</span></Link>
          <span style={{ color: "#8190b1", fontSize: 11 }}>Nessun account richiesto · Nessun risultato personale salvato</span>
        </aside>
      </section>
    </main>
  );
}
