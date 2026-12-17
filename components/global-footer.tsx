import Image from "next/image";
import Link from "next/link";

export default function GlobalFooter() {
  return (
    <footer className="global-footer">
      <div className="global-footer-inner">
        <div className="footer-identity">
          <Link href="/" className="footer-ds-brand" aria-label="DIGITAL STARTER - Home">
            <span className="footer-ds-orbit">
              <Image
                src="/images/digital-starter-logo-transparent.webp"
                alt="Marchio DIGITAL STARTER"
                width={88}
                height={88}
                className="footer-ds-logo"
              />
              <span className="footer-orbit-particle" />
            </span>
            <span className="footer-ds-copy">
              <strong>DIGITAL STARTER</strong>
              <small>IL FUTURO COMINCIA DA QUI</small>
            </span>
          </Link>
          <span className="footer-separator" />
          <div className="footer-citta-brand">
            <Image
              src="/images/logo-citta-lab-trasparente.png"
              alt="Città Lab"
              width={100}
              height={64}
              className="footer-citta-image"
            />
            <span>Un progetto di</span>
            Antonio Russo
          </div>
        </div>

        <div className="global-footer-bottom">
          <span>© {new Date().getFullYear()} DIGITAL STARTER · CITTÀ LAB</span>
          <div>
            <Link href="/">Home</Link>
            <Link href="/moduli">Moduli</Link>
            <Link href="/presentazioni">Presentazioni</Link>
            <Link href="/esercizi">Esercizi</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
