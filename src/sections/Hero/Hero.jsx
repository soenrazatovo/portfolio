import './Hero.css'

function HeroSection({ content, profile }) {
  return (
    <section className="hero section-frame" id="accueil">
      <div className="hero-copy">
        <h1><span className="hero-name">{profile.name}</span><em className="hero-role">{content.role}</em></h1>
        <p className="hero-intro">{content.intro}</p>
        <div className="hero-actions"><a className="button button-primary" href="#a-propos">{content.callToAction} <span aria-hidden="true">↓</span></a></div>
      </div>
      <div className="hero-visual" aria-label="Illustration abstraite du développement web">
        <div className="visual-grid" />
        <div className="code-window">
          <div className="window-bar"><span /><span /><span /><code>index.html</code></div>
          <div className="code-content">
            {content.codeLines.map((line, index) => (
              <span
                className={`code-line${index > 0 && index < content.codeLines.length - 1 ? ' code-indent' : ''}${index === 1 ? ' code-line-role' : ''}`}
                key={line}
              >
                <i>{String(index + 1).padStart(2, '0')}</i>
                {index === 0 || index === content.codeLines.length - 1
                  ? <b>{line}</b>
                  : <em>{line}</em>}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
