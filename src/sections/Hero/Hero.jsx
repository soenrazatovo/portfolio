import './Hero.css'

function HeroSection() {
  return (
    <section className="hero section-frame" id="accueil">
      <div className="hero-copy">
        <h1><span className="hero-name">RAZATOVO Soen</span><em className="hero-role">Développeur web</em></h1>
        <p className="hero-intro">Étudiant en BTS SIO, spécialité <strong>SLAM</strong>. Je présente ici mon parcours, mes projets et mes veilles technologiques.</p>
        <div className="hero-actions"><a className="button button-primary" href="#documentations">Découvrir mon parcours <span aria-hidden="true">↓</span></a></div>
      </div>
      <div className="hero-visual" aria-label="Illustration abstraite du développement web">
        <div className="visual-grid" />
        <div className="code-window">
          <div className="window-bar"><span /><span /><span /><code>index.html</code></div>
          <div className="code-content">
            <span className="code-line"><i>01</i><b>&lt;main&gt;</b></span>
            <span className="code-line code-indent"><i>02</i><strong>Développeur web</strong></span>
            <span className="code-line code-indent"><i>03</i><em>Applications web, mobiles et lourdes</em></span>
            <span className="code-line code-indent"><i>04</i><em>Bases de données via API REST</em></span>
            <span className="code-line code-indent"><i>05</i><em>Déploiement et maintenance au cours d’un projet</em></span>
            <span className="code-line"><i>06</i><b>&lt;/main&gt;</b></span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
