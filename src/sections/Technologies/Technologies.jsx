import {
  siAngular,
  siDocker,
  siExpress,
  siGit,
  siGithub,
  siGitlab,
  siGnubash,
  siJenkins,
  siJfrog,
  siJira,
  siLinux,
  siMariadb,
  siModelcontextprotocol,
  siPhp,
  siPython,
  siReact,
  siTypescript,
} from 'simple-icons'
import SectionHeading from '../../components/SectionHeading/SectionHeading'
import digitalAiLogo from '../../assets/logos/digitalai-logo-white.svg'
import playwrightLogo from '../../assets/logos/playwright.svg'
import rooCodeLogo from '../../assets/logos/roo-code.svg'
import './Technologies.css'

const brandLogos = {
  angular: siAngular,
  docker: siDocker,
  express: siExpress,
  git: siGit,
  github: siGithub,
  gitlab: siGitlab,
  gnubash: siGnubash,
  jenkins: siJenkins,
  jfrog: siJfrog,
  jira: siJira,
  linux: siLinux,
  mariadb: siMariadb,
  modelcontextprotocol: siModelcontextprotocol,
  php: siPhp,
  python: siPython,
  react: siReact,
  typescript: siTypescript,
}

const imageLogos = {
  'digital-ai': digitalAiLogo,
  playwright: playwrightLogo,
  'roo-code': rooCodeLogo,
}

const fallbackSkillColors = {
  playwright: '2EAD33',
  'roo-code': 'E2574C',
  'digital-ai': '8CAF4F',
  sql: '6FAE86',
  'ssh-sftp': '77AADD',
  modelcontextprotocol: '7858D6',
}

function getSkillColor(skill) {
  const hex = brandLogos[skill.icon]?.hex ?? fallbackSkillColors[skill.icon]
  return hex ? `#${hex}` : undefined
}

function SkillLogo({ skill }) {
  const brandLogo = brandLogos[skill.icon]
  if (brandLogo) {
    return (
      <svg className="skill-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d={brandLogo.path} fill={brandLogo.hex ? `#${brandLogo.hex}` : '#242424'} />
      </svg>
    )
  }

  const imageLogo = imageLogos[skill.icon]
  if (imageLogo) {
    const imageClassName = skill.icon === 'digital-ai'
      ? 'skill-icon skill-icon-image skill-icon-digital-ai'
      : 'skill-icon skill-icon-image'
    return <img className={imageClassName} src={imageLogo} alt="" aria-hidden="true" />
  }

  if (skill.icon === 'sql' || skill.icon === 'ssh-sftp') {
    return (
      <svg className="skill-icon skill-icon-generic" viewBox="0 0 24 24" aria-hidden="true">
        {skill.icon === 'sql' ? (
          <>
            <ellipse cx="12" cy="5" rx="8" ry="3" />
            <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
          </>
        ) : (
          <>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m7 10 2 2-2 2m5 0h5" />
          </>
        )}
      </svg>
    )
  }

  throw new Error(`No logo configured for ${skill.name}`)
}

function TechnologiesSection({ content, skillGroups, sectionNumber }) {
  return (
    <section className="technologies-section section-frame" id="competences" aria-labelledby="technologies-title">
      <SectionHeading
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
        number={sectionNumber}
        titleId="technologies-title"
      />
      <div className="skill-groups">
        {skillGroups.map((group) => (
          <section className="skill-group" key={group.title}>
            <h3>{group.title}</h3>
            <ul className="technology-grid">
              {group.skills.map((skill) => (
                <li
                  className="technology-logo"
                  key={skill.name}
                  style={{ '--skill-color': getSkillColor(skill) }}
                >
                  <SkillLogo skill={skill} />
                  <span>{skill.name}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  )
}

export default TechnologiesSection
