import Footer from '../../components/Footer/Footer'
import './ProjectResources.css'

function ProjectResourcesPage({ project, profile }) {
  const resources = [
    ...(project?.resources ?? []),
    ...(project?.websiteHref
      ? [{ label: 'Visiter le site web', href: project.websiteHref }]
      : []),
  ]

  return (
    <div className="project-resources-page">
      <main className="project-resources-main">
        <a className="project-resources-back" href={`${import.meta.env.BASE_URL}#projets`}>
          <span aria-hidden="true">←</span> Retour aux projets
        </a>

        {project ? (
          <>
            <p className="eyebrow">Projet d’école</p>
            <h1>{project.title}</h1>
            <p className="project-resources-description">{project.description}</p>

            <section aria-labelledby="project-resources-title">
              <h2 id="project-resources-title">Documents et liens</h2>
              {resources.length > 0 ? (
                <ul className="project-resource-list">
                  {resources.map((resource) => (
                    <li key={`${resource.label}-${resource.href}`}>
                      <a href={resource.href} target="_blank" rel="noreferrer">
                        {resource.label}
                        <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="project-resources-empty">
                  Les documents de ce projet seront bientôt disponibles.
                </p>
              )}
            </section>
          </>
        ) : (
          <>
            <p className="eyebrow">Projet introuvable</p>
            <h1>Cette page n’existe pas.</h1>
            <p className="project-resources-description">
              Le projet demandé est introuvable ou n’est plus disponible.
            </p>
          </>
        )}
      </main>
      <Footer profile={profile} />
    </div>
  )
}

export default ProjectResourcesPage
