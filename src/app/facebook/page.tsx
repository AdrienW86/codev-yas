import PageHero from "@/components/PageHero";
import FacebookFeed from "@/components/Facebook";

export const metadata = {
  title: "Nos publications Facebook — Codev",
  description: "Retrouvez nos dernières publications et actualités sur Facebook.",
};

export default function FacebookPage() {
  return (
    <>
      <PageHero
        eyebrow="Réseaux sociaux"
        title={
          <>
            Nos dernières<br />
            <span>publications</span>
          </>
        }
        text="Retrouvez nos actualités, conseils et projets récents directement depuis notre page Facebook."
      />
      <section className="section facebook-section">
        <div className="container">
          <h2 className="facebook-section-title">Nos dernières publications</h2>
          <FacebookFeed />
        </div>
      </section>
    </>
  );
}