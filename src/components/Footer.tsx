import Link from "next/link";

const serviceLinks = [
  { href: "/creation-site", label: "Création web" },
  { href: "/referencement", label: "Référencement naturel" },
  { href: "/publicite", label: "Publicité en ligne" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-intro">
            <Link className="brand brand-light" href="/">
              <span className="brand-mark" aria-hidden="true">
                <span />
                <span />
              </span>
              <span className="brand-name">codev<span>.</span></span>
            </Link>
            <p>Le digital plus clair, plus utile, plus humain.</p>
            <Link className="footer-email" href="mailto:codev66000@gmail.com">
              codev66000@gmail.com <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="footer-column">
            <p className="footer-label">Nos expertises</p>
            {serviceLinks.map((link) => (
              <Link key={link.href} href={link.href}>{link.label}</Link>
            ))}
          </div>

          <div className="footer-column">
            <p className="footer-label">Le studio</p>
            <Link href="/qui-sommes-nous">Qui sommes-nous</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/mentions-legales">Mentions légales</Link>
          </div>

          <div className="footer-contact">
            <p className="footer-label">Un projet en tête ?</p>
            <Link className="footer-phone" href="tel:+33666672709">06 66 67 27 09</Link>
            <Link className="circle-arrow" href="/contact" aria-label="Aller à la page contact">↗</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Codev. Tous droits réservés.</span>
          <span>Conçu avec attention à Perpignan.</span>
        </div>
      </div>
    </footer>
  );
}