import SectionHeading from '../../components/SectionHeading/SectionHeading'
import './Veille.css'

function VeilleSection({ technologyVeilles }) {
  return (
    <section className="veille-section section-frame" id="veilles" aria-labelledby="veille-title">
      <div className="veille-heading"><SectionHeading eyebrow="Curiosité continue" title="Veilles technologiques" description="Deux sujets suivis pour comprendre les évolutions qui transforment les applications et leurs usages." /><span className="outline-number" aria-hidden="true">02</span></div>
      <div className="veille-list" id="veille-title">{technologyVeilles.map((veille) => <article className="veille-card" key={veille.number}><span className="veille-number">{veille.number}</span><h3>{veille.title}</h3><p>{veille.description}</p><div className="tag-list">{veille.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}</div>
    </section>
  )
}

export default VeilleSection
