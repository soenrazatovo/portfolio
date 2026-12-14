import './styles/App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import AboutSection from './sections/AboutSection'
import ContactSection from './sections/ContactSection'
import DocumentationSection from './sections/DocumentationSection'
import HeroSection from './sections/HeroSection'
import SpecialtiesSection from './sections/SpecialtiesSection'
import TechnologiesSection from './sections/TechnologiesSection'
import VeilleSection from './sections/VeilleSection'
import { documentationItems, navigation, slamBlocks, technologies, technologyVeilles } from './data/portfolioData'

function App() {
  return (
    <div className="site-shell">
      <Header navigation={navigation} />

      <main>
        <HeroSection />
        <AboutSection />
        <SpecialtiesSection slamBlocks={slamBlocks} />
        <DocumentationSection documentationItems={documentationItems} />
        <VeilleSection technologyVeilles={technologyVeilles} />
        <TechnologiesSection technologies={technologies} />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}

export default App
