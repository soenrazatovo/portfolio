import SectionHeading from '../../components/SectionHeading/SectionHeading'
import './Specialites.css'

function SpecialitesSection({ content, specialties, slamBlocks }) {
  return (
    <section className="specialites section-frame" aria-labelledby="specialites-title">
      <SectionHeading eyebrow="BTS SIO" title={content.title} description={content.description} />
      <div className="specialty-list" id="specialites-title">
        {specialties.map((specialty) => (
          <article className={`specialty-card${specialty.featured ? ' specialty-card-featured' : ''}`} key={specialty.number}>
            <div className="card-topline">
              <span>{specialty.number}</span>
              {specialty.badge && <span className="card-badge">{specialty.badge}</span>}
            </div>
            <h3>{specialty.name}</h3>
            <p>{specialty.description}</p>
            <span className="card-arrow" aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
      <div className="slam-blocks">
        <div className="slam-blocks-heading"><p className="eyebrow">Spécialité SLAM</p><h3>Les trois blocs de compétences abordés pendant la formation</h3></div>
        <div className="slam-block-list">{slamBlocks.map((block) => <article className="slam-block" key={block.number}><span className="slam-block-number">{block.number}</span><h4>{block.title}</h4><p>{block.description}</p></article>)}</div>
      </div>
    </section>
  )
}

export default SpecialitesSection
