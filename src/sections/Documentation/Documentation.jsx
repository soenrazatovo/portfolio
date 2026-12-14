import SectionHeading from '../../components/SectionHeading/SectionHeading'
import './Documentation.css'

function DocumentationSection({ documentationItems }) {
  return (
    <section className="documentation-section section-frame" id="documentations" aria-labelledby="documentation-title">
      <SectionHeading eyebrow="Ressources" title="Documentations & projets" description="Retrouvez ici les documents qui retracent mes apprentissages, mes réalisations et les compétences mobilisées." />
      <div className="document-list" id="documentation-title">{documentationItems.map((item) => <article className="document-row" key={item.number}><span className="document-number">{item.number}</span><div className="document-main"><p className="document-category">{item.category}</p><h3>{item.title}</h3><p>{item.description}</p></div><span className="document-status">{item.status}</span><button className="icon-button" type="button" disabled aria-label={`${item.title} bientôt disponible`}>↗</button></article>)}</div>
    </section>
  )
}

export default DocumentationSection
