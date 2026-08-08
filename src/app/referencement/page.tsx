import Link from "next/link";
import PageHero from "@/components/PageHero";

const seoSteps = [
  { number: "01", title: "Comprendre", text: "Audit de votre présence actuelle, de votre marché et des recherches de vos clients." },
  { number: "02", title: "Optimiser", text: "Des actions techniques et éditoriales ciblées pour rendre votre site plus lisible." },
  { number: "03", title: "Progresser", text: "Un suivi clair des indicateurs qui comptent pour ajuster et continuer d’avancer." },
];

export const metadata = {
  title: "Référencement naturel — Codev",
  description: "Améliorez votre positionnement sur Google et soyez visible au bon moment.",
};

export default function ReferencementPage() {
  return (
    <>
      <PageHero eyebrow="Référencement naturel" title={<>Soyez visible<br /><span>au bon moment.</span></>} text="Le meilleur contenu du monde ne sert à rien si personne ne le trouve. Nous rendons votre expertise visible auprès des personnes qui la cherchent déjà." />
      <section className="section seo-intro">
        <div className="container seo-intro-grid">
          <div className="seo-stat-card"><span className="stat-kicker">La bonne question</span><strong>« Comment<br />me trouver ? »</strong><div className="stat-line" /></div>
          <div><span className="eyebrow"><i />Une visibilité durable</span><h2>Pas de magie.<br /><span>Une stratégie.</span></h2><p className="large-paragraph">Le référencement naturel est un travail patient et précis. Nous alignons votre site avec les attentes de Google et, surtout, celles de vos futurs clients.</p><Link className="text-link" href="/contact">Faire le point sur ma visibilité <span>↗</span></Link></div>
        </div>
      </section>
      <section className="section process-section">
        <div className="container"><div className="section-heading"><div><span className="eyebrow"><i />Notre accompagnement</span><h2>Chaque mot<br /><span>compte.</span></h2></div><p>Du premier audit au suivi régulier, chaque action est reliée à un objectif concret pour votre entreprise.</p></div><div className="process-grid">{seoSteps.map((step) => <article className="process-card" key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></div>
      </section>
      <section className="dark-cta-section"><div className="container centered-cta"><span className="eyebrow eyebrow-light"><i />Votre prochaine page</span><h2>Faisons remonter<br /><em>votre expertise.</em></h2><Link className="button button-primary" href="/contact">Parler SEO <span>↗</span></Link></div></section>
    </>
  );
}