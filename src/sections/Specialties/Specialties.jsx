import SectionHeading from '../../components/SectionHeading/SectionHeading'
import './Specialties.css'

function SpecialtiesSection({ slamBlocks }) {
  return (
    <section className="specialties section-frame" aria-labelledby="specialties-title">
      <SectionHeading eyebrow="BTS SIO" title="Mon parcours en informatique." description="Le BTS Services Informatiques aux Organisations propose trois orientations. J’ai choisi SLAM, tout en gardant une vue d’ensemble des métiers de l’informatique." />
      <div className="specialty-list" id="specialties-title">
        <article className="specialty-card specialty-card-featured"><div className="card-topline"><span>01</span><span className="card-badge">Mon choix</span></div><h3>SLAM</h3><p>Solutions Logicielles et Applications Métiers</p><span className="card-arrow" aria-hidden="true">↗</span></article>
        <article className="specialty-card"><div className="card-topline"><span>02</span></div><h3>SISR</h3><p>Solutions d'Infrastructure, Systèmes et Réseaux</p><span className="card-arrow" aria-hidden="true">↗</span></article>
        <article className="specialty-card"><div className="card-topline"><span>03</span></div><h3>Cybersécurité</h3><p>Protéger les systèmes, les données et les usages numériques.</p><span className="card-arrow" aria-hidden="true">↗</span></article>
      </div>
      <div className="slam-blocks">
        <div className="slam-blocks-heading"><p className="eyebrow">Spécialité SLAM</p><h3>Les trois blocs de compétences abordés pendant la formation</h3></div>
        <div className="slam-block-list">{slamBlocks.map((block) => <article className="slam-block" key={block.number}><span className="slam-block-number">{block.number}</span><h4>{block.title}</h4><p>{block.description}</p></article>)}</div>
      </div>
    </section>
  )
}

export default SpecialtiesSection
