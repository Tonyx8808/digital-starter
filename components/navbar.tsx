"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const links = [
  { label: "Home", href: "/" },
  { label: "Moduli", href: "/moduli" },
  { label: "Presentazioni", href: "/presentazioni" },
  { label: "Esercizi", href: "/esercizi" },
  { label: "Il progetto", href: "/#progetto" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="nav-shell">
      <nav className="nav-bar" aria-label="Navigazione principale">
        <Link href="/" className="brand" aria-label="Digital Starter - homepage">
          <Image
            src="/images/logo-citta-lab-trasparente.png"
            alt="Logo CITTÀ LAB"
            width={56}
            height={56}
            priority
            className="brand-logo"
          />
          <span className="brand-copy">
            <strong>DIGITAL STARTER</strong>
            <small>CITTÀ LAB</small>
          </span>
        </Link>

        <div className="nav-links">
          {links.map((link) => (
            <Link className="nav-link" href={link.href} key={link.href}>
              <span>{link.label}</span>
            </Link>
          ))}
        </div>

        <Link href="/presentazioni" className="nav-cta">
          Presentazioni <span aria-hidden="true">↗</span>
        </Link>

        <button
          type="button"
          className="mobile-toggle"
          aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {menuOpen && (
        <div className="mobile-menu">
          {links.map((link) => (
            <Link href={link.href} key={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
