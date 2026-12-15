import './About.css'

function AboutSection({ content, sectionNumber }) {
  return (
    <section className="about section-frame" id="a-propos" aria-labelledby="about-title">
      <div className="about-heading">
        <div>
          <p className="eyebrow">À propos</p>
          <h2 id="about-title">{content.heading}</h2>
        </div>
        <span className="section-heading-number" aria-hidden="true">{sectionNumber}</span>
      </div>
      <div className="about-grid">
        {content.blocks.map((block) => (
          <article className="about-block" key={block.title}>
            <h3>{block.title}</h3>
            <p>{block.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default AboutSection
