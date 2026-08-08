import Link from "next/link";
import PageHero from "@/components/PageHero";

const advantages = [
  ["01", "Une identité qui vous ressemble", "Un univers visuel pensé autour de votre histoire, vos clients et votre différence."],
  ["02", "Une expérience sans friction", "Une navigation intuitive qui guide chaque visiteur naturellement vers la bonne action."],
  ["03", "Des bases solides", "Un site rapide, responsive et construit pour accompagner votre croissance dans le temps."],
];

export const metadata = {
  title: "Création de sites web — Codev",
  description: "Des sites web modernes, rapides et pensés pour transformer vos visiteurs en clients.",
};

export default function CreationSitePage() {
  return (
    <>
      <PageHero eyebrow="Création web" title={<>Votre site peut faire<br /><span>bien plus.</span></>} text="Nous concevons des sites qui ne se contentent pas d’être beaux. Ils racontent votre histoire, rassurent vos visiteurs et les invitent à passer à l’action." />
      <section className="section feature-intro">
        <div className="container feature-layout">
          <div><span className="eyebrow"><i />Un site, trois missions</span><h2>Attirer.<br /><span>Convaincre. Convertir.</span></h2></div>
          <div className="feature-lead"><p>Un site professionnel est votre meilleur commercial : disponible à toute heure, fidèle à votre image et capable de créer un premier lien avant même le premier échange.</p><Link className="text-link" href="/contact">Parler de mon projet <span>↗</span></Link></div>
        </div>
      </section>
      <section className="section advantage-section">
        <div className="container">
          <div className="advantage-list">
            {advantages.map(([number, title, text]) => <article className="advantage-row" key={number}><span className="advantage-number">{number}</span><h3>{title}</h3><p>{text}</p><span className="row-arrow" aria-hidden="true">↗</span></article>)}
          </div>
        </div>
      </section>
      <section className="section dark-cta-section">
        <div className="container centered-cta"><span className="eyebrow eyebrow-light"><i />Prêt à commencer ?</span><h2>Votre prochain site<br /><em>commence ici.</em></h2><Link className="button button-primary" href="/contact">Échangeons sur votre projet <span>↗</span></Link></div>
      </section>
    </>
  );
}