
import Image from "next/image";
import Link from "next/link";
import modules from "@/data/modules.json";

export default function Home() {
  return (
    <main className="page-wrap">
      <section className="hero">
        <div>
          <div className="eyebrow">
            <span className="live-dot" /> CONNETTI · APPRENDI · CRESCI NEL FUTURO
          </div>

          <h1>
            IMPARA.<br />
            CREA.<br />
            <span className="gradient-text">INNOVA.</span>
          </h1>

          <p className="hero-copy">
            Benvenuto in DIGITAL STARTER, il percorso per scoprire il mondo
            dell'informatica, imparare a utilizzare gli strumenti digitali e
            costruire nuove competenze.
          </p>

          <div className="hero-actions">
            <Link href="/moduli" className="button-primary">
              Scopri le lezioni <span>→</span>
            </Link>
            <a href="#progetto" className="button-secondary">
              Il progetto <span>↘</span>
            </a>
          </div>

          <div className="stats">
            <div className="stat"><strong>11–14</strong><span>ANNI</span></div>
            <div className="stat"><strong>05</strong><span>INCONTRI</span></div>
            <div className="stat"><strong>70%</strong><span>PRATICA</span></div>
          </div>
        </div>

        <div className="logo-scene" aria-label="Logo Digital Starter">
          <div className="orbit" />
          <div className="orbit orbit-two" />

          <div className="logo-frame">
            <Image
              src="/images/digital-starter-logo-transparent.webp"
              alt="Logo DIGITAL STARTER"
              width={1024}
              height={1024}
              priority
              className="logo-image"
            />
          </div>

          <div className="floating-chip chip-top">ESPLORA IL FUTURO</div>
          <div className="floating-chip chip-bottom">IMPARA FACENDO</div>
        </div>
      </section>

      <section className="section" id="moduli">
        <div className="section-head">
          <div>
            <div className="section-label">IL PERCORSO DIDATTICO</div>
            <h2>Sei aree da esplorare.</h2>
          </div>
          <Link href="/moduli" className="back-link">Tutti i moduli →</Link>
        </div>

        <p className="section-intro">
          Cinque incontri in presenza, con un percorso aggiuntivo dedicato
          all'intelligenza artificiale. Ogni lezione alterna spiegazioni,
          checkpoint e attività pratiche.
        </p>

        <div className="module-grid" style={{ marginTop: 28 }}>
          {modules.map((module) => (
            <Link
              href={`/moduli/${module.slug}`}
              className="module-card"
              key={module.id}
            >
              <span className="card-number">{module.id}</span>
              <h3>{module.short}</h3>
              <p>{module.description}</p>
              <div className="card-footer">
                <span>
                  {module.id === "06" ? "PERCORSO EXTRA" : module.date.toUpperCase()}
                </span>
                <span>↗</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section" id="progetto">
        <div className="project-band">
          <div className="project-copy">
            <div className="section-label">
              CITTÀ LAB · DIGITAL EDUCATION
            </div>

            <Image
              src="/images/logo-citta-lab-trasparente.png"
              alt="Logo Città Lab"
              width={180}
              height={100}
              className="citta-lab-logo"
            />

            <h3>Impara. Crea. Condividi.</h3>

            <p>
              DIGITAL STARTER è un percorso pratico e guidato per padroneggiare
              gli strumenti informatici essenziali: dalla conoscenza del
              computer all'uso corretto della tastiera, dalla sicurezza online
              alla creazione di progetti con gli strumenti Office.
            </p>

            <p>
              Il metodo didattico privilegia l'esperienza: 30% teoria e 70%
              pratica, con esercitazioni e laboratori guidati.
            </p>

            <Link href="/moduli" className="button-primary">
              Entra nel percorso ↗
            </Link>
          </div>

          <Image
            src="/images/programma-didattico.webp"
            alt="Locandina del programma didattico DIGITAL STARTER"
            width={896}
            height={1200}
            className="poster"
          />
        </div>
      </section>

      <footer className="site-footer">
        <Image
          src="/images/logo-citta-lab-trasparente.png"
          alt="Città Lab"
          width={90}
          height={50}
          className="footer-citta-logo"
        />
        <span>
          DIGITAL STARTER · CITTÀ LAB · CONNETTI · APPRENDI · CRESCI NEL FUTURO
        </span>
      </footer>
    </main>
  );
}
