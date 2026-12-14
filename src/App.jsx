import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import AboutSection from './sections/About/About'
import ContactSection from './sections/Contact/Contact'
import DocumentationSection from './sections/Documentation/Documentation'
import HeroSection from './sections/Hero/Hero'
import SpecialtiesSection from './sections/Specialties/Specialties'
import TechnologiesSection from './sections/Technologies/Technologies'
import VeilleSection from './sections/Veille/Veille'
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
