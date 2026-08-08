import Link from "next/link";
import PageHero from "@/components/PageHero";

const channels = ["Google Ads", "Facebook Ads", "Instagram Ads", "Suivi des conversions"];

export const metadata = {
  title: "Publicité en ligne — Codev",
  description: "Atteignez une audience ciblée avec des campagnes publicitaires pensées pour générer des prospects.",
};

export default function PublicitePage() {
  return (
    <>
      <PageHero eyebrow="Publicité en ligne" title={<>Accélérez votre<br /><span>croissance.</span></>} text="Quand le bon message rencontre la bonne audience, tout peut changer. Nous imaginons des campagnes qui attirent l’attention et donnent envie d’aller plus loin." />
      <section className="section campaign-section">
        <div className="container campaign-layout">
          <div><span className="eyebrow"><i />Acquisition ciblée</span><h2>Plus qu’un clic.<br /><span>Une rencontre.</span></h2><p className="large-paragraph">Une campagne efficace ne se mesure pas au nombre de clics, mais aux bonnes conversations qu’elle déclenche. Nous suivons le parcours complet, de l’annonce au résultat.</p><Link className="text-link" href="/contact">Parler de mes objectifs <span>↗</span></Link></div>
          <div className="campaign-board" aria-label="Visualisation décorative d'une campagne publicitaire"><div className="board-top"><span>Campagne active</span><span className="live-dot">● En ligne</span></div><div className="board-message"><span>Votre prochain client<br /><strong>vous cherche déjà.</strong></span><span className="mini-button">Découvrir ↗</span></div><div className="board-metrics"><div><small>Portée</small><strong>24.8k</strong><span>+18.4%</span></div><div><small>Clics</small><strong>1,284</strong><span>+12.7%</span></div><div><small>Leads</small><strong>86</strong><span>+24.1%</span></div></div></div>
        </div>
      </section>
      <section className="section channels-section"><div className="container"><span className="eyebrow"><i />L’écosystème</span><h2>Le bon canal.<br /><span>Le bon message.</span></h2><div className="channel-list">{channels.map((channel, index) => <div className="channel-row" key={channel}><span>0{index + 1}</span><h3>{channel}</h3><span className="row-arrow" aria-hidden="true">↗</span></div>)}</div></div></section>
      <section className="dark-cta-section"><div className="container centered-cta"><span className="eyebrow eyebrow-light"><i />On en parle ?</span><h2>Donnez de l’élan<br /><em>à vos idées.</em></h2><Link className="button button-primary" href="/contact">Lancer la conversation <span>↗</span></Link></div></section>
    </>
  );
}