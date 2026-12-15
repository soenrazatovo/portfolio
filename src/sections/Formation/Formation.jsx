import SectionHeading from '../../components/SectionHeading/SectionHeading'
import '../Specialites/Specialites.css'
import './Formation.css'

function FormationSection({
  content,
  education,
  specialtyContent,
  specialties,
  slamBlocks,
  sectionNumber,
}) {
  return (
    <section className="formation-section section-frame" id="formation" aria-labelledby="formation-title">
      <SectionHeading
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
        number={sectionNumber}
        titleId="formation-title"
      />

      <div className="formation-content">
        <div className="education-list">
          {education.map((item) => (
            <article className="education-card" key={item.degree}>
              <p className="education-period">{item.period}</p>
              <h3>{item.degree}</h3>
              <p>{item.institution}{item.location ? ` · ${item.location}` : ''}</p>
              {item.details && (
                <ul>
                  {item.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>

      <div className="bts-overview">
        <p className="eyebrow">{content.btsLabel}</p>
        <div className="bts-content">
          <p>{specialtyContent.description}</p>
          <div className="specialty-list">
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
        </div>
        <div className="slam-blocks">
          <div className="slam-blocks-heading">
            <p className="eyebrow">Spécialité SLAM</p>
            <h3>{specialtyContent.blocksHeading}</h3>
          </div>
          <div className="bts-content">
            <div className="slam-block-list">
              {slamBlocks.map((block) => (
                <article className="slam-block" key={block.number}>
                  <span className="slam-block-number">{block.number}</span>
                  <h4>{block.title}</h4>
                  <p>{block.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FormationSection
