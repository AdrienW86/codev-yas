import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Contact — Codev",
  description: "Parlez-nous de votre projet digital et de vos objectifs.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title={<>Une idée ?<br /><span>On l’écoute.</span></>} text="Un projet de site, une question de visibilité ou simplement l’envie de faire le point ? Écrivez-nous, nous vous répondrons avec plaisir." />
      <section className="section contact-section">
        <div className="container contact-layout">
          <div className="contact-details"><span className="eyebrow"><i />Restons en contact</span><h2>Construisons la<br /><span>suite ensemble.</span></h2><p>Un premier échange suffit souvent à faire émerger les bonnes questions. Pas de jargon, pas d’engagement : juste une conversation utile.</p><div className="contact-links"><Link href="mailto:codev66000@gmail.com"><small>Email</small>codev66000@gmail.com <span>↗</span></Link><Link href="tel:+33666672709"><small>Téléphone</small>06 66 67 27 09 <span>↗</span></Link></div></div>
          <div className="contact-form-wrap"><div className="form-note"><span className="note-dot" />Formulaire de prise de contact — aperçu</div><form className="contact-form"><div className="form-row"><label>Nom <input type="text" name="name" placeholder="Votre nom" /></label><label>Entreprise <input type="text" name="company" placeholder="Le nom de votre entreprise" /></label></div><label>Adresse e-mail <input type="email" name="email" placeholder="vous@entreprise.fr" /></label><label>Type de projet <select name="project"><option value="">Sélectionnez une option</option><option>Création ou refonte de site</option><option>Référencement naturel</option><option>Publicité en ligne</option><option>Autre sujet</option></select></label><label>Votre message <textarea name="message" rows={5} placeholder="Dites-nous quelques mots sur votre projet..." /></label><button className="button button-dark" type="button">Préparer ma demande <span aria-hidden="true">↗</span></button><p className="form-disclaimer">Ce formulaire est actuellement une maquette visuelle. Aucun message n’est envoyé depuis cette version du site. Vous pouvez nous joindre directement par e-mail ou téléphone.</p></form></div>
        </div>
      </section>
    </>
  );
}