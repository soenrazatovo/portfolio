import './About.css'

function AboutSection() {
  return (
    <section className="about section-frame" aria-labelledby="about-title">
      <div className="about-label"><span className="section-index">01</span><span>À propos</span></div>
      <div className="about-content"><h2 id="about-title">Un parcours orienté vers la création numérique.</h2><div className="about-columns"><p>Après un parcours tourné vers le numérique, j'ai choisi le BTS SIO pour développer une compréhension concrète des outils, des méthodes et des métiers de l'informatique.</p><p>Mon choix s'est naturellement porté vers <strong>SLAM</strong> : une spécialité qui me permet de transformer une idée en application, de l'interface jusqu'à la logique qui la fait fonctionner.</p></div></div>
    </section>
  )
}

export default AboutSection
