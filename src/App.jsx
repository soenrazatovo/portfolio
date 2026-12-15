import { useEffect } from 'react'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import AboutSection from './sections/About/About'
import ContactSection from './sections/Contact/Contact'
import FormationSection from './sections/Formation/Formation'
import HeroSection from './sections/Hero/Hero'
import ProjectsSection from './sections/Projects/Projects'
import TechnologiesSection from './sections/Technologies/Technologies'
import VeilleSection from './sections/Veille/Veille'
import {
  aboutContent,
  education,
  experiences,
  formationContent,
  heroContent,
  navigation,
  personalProjects,
  profile,
  projectsContent,
  sectionNumbers,
  schoolProjects,
  siteMetadata,
  skillGroups,
  skillsContent,
  slamBlocks,
  specialties,
  specialtyContent,
  technologyVeilles,
  watchContent,
} from './data/portfolioData'

function App() {
  useEffect(() => {
    document.title = siteMetadata.title

    const description = document.querySelector('meta[name="description"]')
    if (description) {
      description.setAttribute('content', siteMetadata.description)
    }
  }, [])

  return (
    <div className="site-shell">
      <Header navigation={navigation} profile={profile} />

      <main>
        <HeroSection content={heroContent} profile={profile} />
        <AboutSection content={aboutContent} sectionNumber={sectionNumbers.about} />
        <ProjectsSection
          content={projectsContent}
          experiences={experiences}
          personalProjects={personalProjects}
          schoolProjects={schoolProjects}
          sectionNumber={sectionNumbers.projects}
        />
        <FormationSection
          content={formationContent}
          education={education}
          specialtyContent={specialtyContent}
          specialties={specialties}
          slamBlocks={slamBlocks}
          sectionNumber={sectionNumbers.formation}
        />
        <VeilleSection
          content={watchContent}
          technologyVeilles={technologyVeilles}
          sectionNumber={sectionNumbers.watch}
        />
        <TechnologiesSection
          content={skillsContent}
          skillGroups={skillGroups}
          sectionNumber={sectionNumbers.skills}
        />
        <ContactSection profile={profile} />
      </main>

      <Footer profile={profile} />
    </div>
  )
}

export default App
