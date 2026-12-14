import SectionHeading from '../../components/SectionHeading/SectionHeading'
import './Technologies.css'

function TechnologiesSection({ technologies }) {
  return (
    <section className="technologies-section section-frame" id="technologies" aria-labelledby="technologies-title">
      <SectionHeading eyebrow="Outils et technologies" title="Ma curiosité et mon adaptabilité." description="Les outils que j’ai déjà manipulés ou que je souhaite approfondir au fil de mes projets." />
      <div className="technology-grid" id="technologies-title">{technologies.map((technology) => <div className="technology-logo" key={technology.name}><span className="technology-mark" aria-hidden="true">{technology.mark}</span><span>{technology.name}</span></div>)}</div>
    </section>
  )
}

export default TechnologiesSection
