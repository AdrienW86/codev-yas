import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";

const services = [
  {
    number: "01",
    title: "Création de sites web",
    text: "Des sites modernes, rapides et pensés pour transformer les visiteurs en clients.",
    href: "/creation-site",
    items: ["Site vitrine", "Site professionnel", "Application web"],
  },
  {
    number: "02",
    title: "Référencement naturel",
    text: "Améliorez votre positionnement sur Google et soyez visible au bon moment.",
    href: "/referencement",
    items: ["SEO local", "Optimisation technique", "Stratégie de contenu"],
  },
  {
    number: "03",
    title: "Publicité en ligne",
    text: "Atteignez une audience ciblée grâce à des campagnes pensées pour générer des prospects.",
    href: "/publicite",
    items: ["Google Ads", "Facebook Ads", "Suivi des conversions"],
  },
];

const benefits = ["Plus de visibilité", "Plus de crédibilité", "Plus de contacts", "Plus de croissance"];

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-noise" aria-hidden="true" />
        <div className="container home-hero-inner">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-light"><i />Studio digital indépendant</span>
            <h1>Votre visibilité<br /><em>mérite mieux.</em></h1>
            <p>Codev imagine, développe et propulse des expériences digitales conçues pour attirer plus de visiteurs, générer plus de prospects et faire grandir votre activité.</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/contact">Parlons de votre projet <span aria-hidden="true">↗</span></Link>
              <Link className="button button-ghost" href="#expertises">Découvrir nos solutions <span aria-hidden="true">↓</span></Link>
            </div>
          </div>
          <div className="hero-visual" aria-label="Visualisation décorative de croissance">
            <div className="visual-glow" />
            <div className="growth-card">
              <div className="growth-card-head"><span>Visibilité digitale</span><span className="trend">↗ en hausse</span></div>
              <div className="growth-value">+<strong>87</strong><small>%</small></div>
              <div className="growth-chart">
                <span className="chart-label chart-label-one">jan.</span>
                <span className="chart-label chart-label-two">juin</span>
                <svg viewBox="0 0 420 160" role="img" aria-label="Courbe de croissance">
                  <defs>
                    <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#50e3c2" stopOpacity=".28" />
                      <stop offset="100%" stopColor="#50e3c2" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path className="chart-area" d="M0 142 C42 130 48 116 76 121 S110 118 132 96 S168 108 192 76 S231 85 253 66 S292 71 316 46 S354 53 374 24 S402 31 420 5 V160 H0 Z" />
                  <path className="chart-line" d="M0 142 C42 130 48 116 76 121 S110 118 132 96 S168 108 192 76 S231 85 253 66 S292 71 316 46 S354 53 374 24 S402 31 420 5" />
                  <circle cx="374" cy="24" r="5" />
                </svg>
              </div>
              <div className="growth-footer"><span>+128 nouveaux visiteurs</span><span>Ce mois-ci</span></div>
            </div>
            <div className="floating-pill floating-pill-top"><span className="pill-dot" /> Trafic qualifié</div>
            <div className="floating-pill floating-pill-bottom">conversion <strong>4.8%</strong> <span aria-hidden="true">↗</span></div>
          </div>
        </div>
        <div className="scroll-cue"><span /> Faites défiler pour explorer</div>
      </section>

      <section className="benefits-strip">
        <div className="container benefits-inner">
          {benefits.map((benefit, index) => <span key={benefit}><b>0{index + 1}</b>{benefit}</span>)}
        </div>
      </section>

      <section className="section intro-section">
        <div className="container split-heading">
          <div>
            <span className="eyebrow"><i />Notre conviction</span>
            <h2>Le digital ne devrait<br /><span>jamais être compliqué.</span></h2>
          </div>
          <div className="intro-text">
            <p>Votre site, votre visibilité et vos campagnes sont des leviers de croissance. Nous les rendons simples à comprendre, agréables à utiliser et utiles pour votre quotidien.</p>
            <Link className="text-link" href="/qui-sommes-nous">Découvrir notre approche <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="section services-section" id="expertises">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow"><i />Nos expertises</span>
              <h2>Des solutions qui<br /><span>font avancer.</span></h2>
            </div>
            <p>Une expertise concrète, sans jargon inutile. Chaque projet commence par une écoute attentive et se construit avec vous.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => <ServiceCard key={service.number} {...service} />)}
          </div>
        </div>
      </section>

      <section className="method-section">
        <div className="container method-inner">
          <div className="method-heading">
            <span className="eyebrow eyebrow-light"><i />Notre méthode</span>
            <h2>Réfléchir juste.<br /><em>Créer mieux.</em></h2>
            <p>Pas de recette toute faite. Nous avançons par étapes, avec transparence et une obsession : que chaque décision serve votre objectif.</p>
          </div>
          <div className="method-list">
            <div className="method-item"><span>01</span><div><h3>Écouter</h3><p>Comprendre votre activité, vos enjeux et ce qui vous rend unique.</p></div><i aria-hidden="true">↗</i></div>
            <div className="method-item"><span>02</span><div><h3>Clarifier</h3><p>Transformer les idées complexes en une direction simple et solide.</p></div><i aria-hidden="true">↗</i></div>
            <div className="method-item"><span>03</span><div><h3>Propulser</h3><p>Donner vie à une présence digitale qui continue de grandir avec vous.</p></div><i aria-hidden="true">↗</i></div>
          </div>
        </div>
      </section>

      <section className="section audit-section">
        <div className="container audit-card">
          <div className="audit-copy">
            <span className="eyebrow"><i />Un premier pas</span>
            <h2>Et si on faisait<br /><span>le point ensemble ?</span></h2>
            <p>Un échange de 30 minutes pour parler de votre activité, de vos objectifs et des opportunités que votre présence digitale peut encore saisir.</p>
            <Link className="button button-dark" href="/contact">Demander un échange <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="audit-mark" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit-core"><span>c</span></div>
          </div>
        </div>
      </section>
    </>
  );
}