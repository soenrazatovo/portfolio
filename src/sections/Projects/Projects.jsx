import SectionHeading from '../../components/SectionHeading/SectionHeading'
import './Projects.css'

function ProjectsSection({
  content,
  experiences,
  personalProjects,
  schoolProjects,
  sectionNumber,
}) {
  return (
    <section className="projects-section section-frame" id="projets" aria-labelledby="projects-title">
      <SectionHeading eyebrow={content.eyebrow} title={content.title} description={content.description} number={sectionNumber} titleId="projects-title" />

      <section className="projects-category projects-experiences" aria-labelledby="experiences-title">
        <h3 className="projects-category-title" id="experiences-title">{content.experienceLabel}</h3>
        <div className="projects-category-content experience-list">
          {experiences.map((experience) => (
            <article className="experience-card" key={experience.role}>
              <p className="project-period">{experience.period} · {experience.location}</p>
              <h4>{experience.role}</h4>
              <p className="experience-organization">{experience.organization}</p>
              <ul>
                {experience.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="projects-category projects-school-projects" aria-labelledby="school-projects-title">
        <h3 className="projects-category-title" id="school-projects-title">{content.schoolProjectLabel}</h3>
        <div className="projects-category-content school-project-list">
          {schoolProjects.map((project) => (
            <article className="school-project-card" key={project.title}>
              <div>
                <h4>{project.title}</h4>
                <p>{project.description}</p>
              </div>
              <a className="project-link" href={project.href}>
                {project.linkLabel} <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="projects-category projects-personal-projects" aria-labelledby="project-title">
        <h3 className="projects-category-title" id="project-title">{content.projectLabel}</h3>
        <div className="projects-category-content personal-project-list">
          {personalProjects.map((project) => (
            <article className="project-card" key={project.title}>
              <p className="project-period">{project.period}</p>
              <h4>{project.title}</h4>
              <p>{project.description}</p>
              <ul>
                {project.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
              <a className="project-link" href={project.href} target="_blank" rel="noreferrer">
                {project.linkLabel} <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>
    </section>
  )
}

export default ProjectsSection
