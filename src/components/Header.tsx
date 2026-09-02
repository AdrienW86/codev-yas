"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/creation-site", label: "Création web" },
  { href: "/referencement", label: "Référencement" },
  { href: "/publicite", label: "Publicité" },
  { href: "/qui-sommes-nous", label: "À propos" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label="Codev, accueil" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
          </span>
          <span className="brand-name">codev<span>.</span></span>
        </Link>

        <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Navigation principale">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}

          {/* Lien vers le feed Facebook */}
          <Link href="/facebook" onClick={() => setOpen(false)}>
            Facebook
          </Link>

          <Link className="nav-cta mobile-only" href="/contact" onClick={() => setOpen(false)}>
            Parlons de votre projet <span aria-hidden="true">↗</span>
          </Link>
        </nav>

        <Link className="nav-cta desktop-only" href="/contact">
          Parlons de votre projet <span aria-hidden="true">↗</span>
        </Link>

        <button
          className={`menu-toggle ${open ? "is-open" : ""}`}
          type="button"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}