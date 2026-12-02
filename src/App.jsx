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
          {/* Ambient Atmospheric Glows (radial gradients: no GPU blur filter, safe on iOS WebKit) */}
          <div
            className="pointer-events-none absolute top-10 left-1/4 w-[600px] h-[600px] -z-10"
            style={{ background: 'radial-gradient(closest-side, rgba(0,243,255,0.10), transparent)' }}
          />
          <div
            className="pointer-events-none absolute top-96 right-10 w-[500px] h-[500px] -z-10"
            style={{ background: 'radial-gradient(closest-side, rgba(255,74,141,0.10), transparent)' }}
          />
          <div
            className="pointer-events-none absolute top-[1600px] left-10 w-[700px] h-[700px] -z-10"
            style={{ background: 'radial-gradient(closest-side, rgba(103,0,181,0.15), transparent)' }}
          />
          <div
            className="pointer-events-none absolute top-[2800px] right-1/4 w-[600px] h-[600px] -z-10"
            style={{ background: 'radial-gradient(closest-side, rgba(0,220,230,0.10), transparent)' }}
          />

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
