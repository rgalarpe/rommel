import MagneticGrid from './components/MagneticGrid.jsx'
import Header from './components/Header.jsx'
import HeroSection from './components/HeroSection.jsx'
import ResumeBanner from './components/ResumeBanner.jsx'
import ServicesSection from './components/ServicesSection.jsx'
import ExperienceSection from './components/ExperienceSection.jsx'
import CredentialsSection from './components/CredentialsSection.jsx'
import ProjectsSection from './components/ProjectsSection.jsx'
import ContactSection from './components/ContactSection.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <MagneticGrid />
      <Header />
      <main className="relative z-10 w-full pt-16 overflow-x-clip">
        <div className="flex flex-col w-full relative">
          {/* Ambient Atmospheric Glows */}
          <div className="pointer-events-none absolute top-10 left-1/4 w-[600px] h-[600px] bg-primary-container/10 rounded-full blur-[140px] -z-10" />
          <div className="pointer-events-none absolute top-96 right-10 w-[500px] h-[500px] bg-secondary-container/10 rounded-full blur-[130px] -z-10" />
          <div className="pointer-events-none absolute top-[1600px] left-10 w-[700px] h-[700px] bg-on-tertiary-fixed-variant/15 rounded-full blur-[160px] -z-10" />
          <div className="pointer-events-none absolute top-[2800px] right-1/4 w-[600px] h-[600px] bg-primary-fixed-dim/10 rounded-full blur-[140px] -z-10" />

          <HeroSection />
          <ExperienceSection />
          <ProjectsSection />
          <CredentialsSection />
          <ResumeBanner />
          <ServicesSection />
          <ContactSection />
        </div>
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </>
  )
}
