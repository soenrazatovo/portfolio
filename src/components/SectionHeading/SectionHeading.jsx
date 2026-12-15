import './SectionHeading.css'

function SectionHeading({ eyebrow, title, description, number, titleId }) {
  return (
    <div className="section-heading">
      <div className="section-heading-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={titleId}>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      {number && <span className="section-heading-number" aria-hidden="true">{number}</span>}
    </div>
  )
}

export default SectionHeading
