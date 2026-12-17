import SectionHeading from '../../components/SectionHeading/SectionHeading'
import './Documentation.css'

function DocumentationSection({ content, documentationItems, sectionNumber }) {
  return (
    <section className="documentation-section section-frame" id="documentations" aria-labelledby="documentation-title">
      <SectionHeading
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
        number={sectionNumber}
        titleId="documentation-title"
      />
      <div className="document-list">
        {documentationItems.map((item) => (
          <article className="document-row" key={item.number}>
            <span className="document-number">{item.number}</span>
            <div className="document-main">
              <p className="document-category">{item.category}</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
            <span className="document-status">{item.linkPlaceholder ? 'Lien à renseigner' : 'Disponible'}</span>
            <a className="icon-button" target="_blank" href={item.href} aria-label={`${item.linkLabel} — ${item.title}`}>
              ↗
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default DocumentationSection
