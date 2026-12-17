import SectionHeading from '../../components/SectionHeading/SectionHeading'
import './Veille.css'

function VeilleSection({ content, technologyVeilles, sectionNumber }) {
  return (
    <section className="veille-section section-frame" id="veilles" aria-labelledby="veille-title">
      <SectionHeading
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
        number={sectionNumber}
        titleId="veille-title"
      />
      <div className="veille-list">
        {technologyVeilles.map((veille) => (
          <article className="veille-card" key={veille.number}>
            <span className="veille-number">{veille.number}</span>
            <h3>{veille.title}</h3>
            <p>{veille.description}</p>
            <div className="tag-list">{veille.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <a className="veille-download" href={veille.pdfHref} target="_blank" rel="noopener noreferrer">
              {veille.pdfLabel} <span aria-hidden="true">↓</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default VeilleSection
