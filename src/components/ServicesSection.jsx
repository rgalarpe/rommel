import { useCallback, useEffect, useRef, useState } from 'react'
import { PLACEHOLDER_PREVIEW_IMAGE } from '../constants/media.js'
import Reveal from './Reveal.jsx'
import ShowreelModal from './ShowreelModal.jsx'

const SERVICES = [
  {
    id: 'blue-pill',
    pillLabel: 'BLUE PILL // DEVELOPMENT',
    protocolCode: 'PATH_01.SYS',
    title: 'Full-Stack Web Engineering',
    image: '/images/code.png',
    description:
      'Build custom web applications for clients from the ground up—spanning responsive front-end UI/UX, scalable backend APIs, and automated cloud deployment.',
    imageAlt: 'Full-Stack Web Engineering preview banner',
    tags: ['React / Next.js', 'TypeScript', 'Scalable APIs', 'Cloud & CI/CD'],
    cta: 'Take the Blue Pill',
    theme: 'cyan',
  },
  {
    id: 'red-pill',
    pillLabel: 'RED PILL // DESIGN & MEDIA',
    protocolCode: 'PATH_02.VIS',
    title: 'Book Publishing & Video Production',
    image: '/images/design.png',
    description:
      'Design publication-ready book interiors, brand graphics, and high-impact video edits tailored for clients and creators.',
    imageAlt: 'Editorial Design and Video Production preview banner',
    tags: ['Book Interiors', 'Brand Graphics', 'Video Editing', 'Color & Motion'],
    cta: 'Take the Red Pill',
    theme: 'crimson',
  },
]

export default function ServicesSection() {
  const [showreelOpen, setShowreelOpen] = useState(false)
  const delayTimerRef = useRef(null)

  useEffect(() => {
    return () => clearTimeout(delayTimerRef.current)
  }, [])

  const handleRedPillClick = useCallback(() => {
    clearTimeout(delayTimerRef.current)
    delayTimerRef.current = setTimeout(() => {
      setShowreelOpen(true)
    }, 1000)
  }, [])

  const handleCloseShowreel = useCallback(() => {
    setShowreelOpen(false)
  }, [])

  return (
    <section
      className="w-full max-w-7xl mx-auto px-gutter-mobile sm:px-gutter lg:px-margin py-space-xl sm:py-space-2xl"
      id="services"
    >
      <Reveal>
        <div className="flex flex-col gap-space-xs mb-space-xl">
          <div className="flex items-center gap-space-xs font-label-xs text-label-xs text-primary-fixed-dim uppercase tracking-widest">
            <span className="text-secondary">&gt;</span>
            <span>EXEC_PROTOCOL: CHOOSE_YOUR_PATH</span>
          </div>
          <h2 className="font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-primary tracking-tight">
            Select Your Reality
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
            Two disciplines, one workspace. Choose scalable full-stack engineering architecture or
            cinematic editorial design and video production—or combine both into a single unified
            deliverable.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-space-xl">
        {SERVICES.map((service, index) => {
          const isCyan = service.theme === 'cyan'
          return (
            <Reveal
              key={service.id}
              variant={isCyan ? 'slide-left' : 'slide-right'}
              delay={index * 140}
              className="h-full"
            >
              <article
                className={`group h-full rounded-xl bg-surface-container-low/85 backdrop-blur-xl border border-outline-variant/25 shadow-xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 ${
                  isCyan
                    ? 'hover:border-primary-container/60 hover:shadow-[0_14px_40px_rgba(0,243,255,0.2)]'
                    : 'hover:border-secondary-container/60 hover:shadow-[0_14px_40px_rgba(255,74,141,0.2)]'
                }`}
              >
                {/* Shared Placeholder Image Banner */}
                <div className="relative h-56 w-full bg-surface-container-highest overflow-hidden flex flex-col justify-between p-space-md">
                  <img
                    src={service.image || PLACEHOLDER_PREVIEW_IMAGE}
                    alt={service.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                  {/* Subtle Accent Tint & Readability Gradient */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-300 ${
                      isCyan
                        ? 'bg-gradient-to-tr from-surface-container-lowest/90 via-surface-container-lowest/45 to-primary-container/25 group-hover:to-primary-container/35'
                        : 'bg-gradient-to-tr from-surface-container-lowest/90 via-surface-container-lowest/45 to-secondary-container/25 group-hover:to-secondary-container/35'
                    }`}
                  />

                  {/* Top Pill Badge */}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-surface-container-lowest/85 backdrop-blur-md border font-label-xs text-label-xs tracking-wider ${
                        isCyan
                          ? 'border-primary-container/45 text-primary-fixed'
                          : 'border-secondary-container/45 text-secondary-fixed'
                      }`}
                    >
                      <span
                        className={`w-2.5 h-1.5 rounded-full ${
                          isCyan
                            ? 'bg-primary-container shadow-[0_0_8px_rgba(0,243,255,0.8)]'
                            : 'bg-secondary-container shadow-[0_0_8px_rgba(255,74,141,0.8)]'
                        }`}
                      />
                      <span>{service.pillLabel}</span>
                    </span>
                    <span className="px-2 py-0.5 rounded bg-surface-container-lowest/80 font-code-sm text-code-sm text-on-surface-variant">
                      {service.protocolCode}
                    </span>
                  </div>

                  {/* Subtle Bottom Scan Accent */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span
                      className={`h-0.5 w-12 rounded-full transition-all duration-300 group-hover:w-20 ${
                        isCyan ? 'bg-primary-container' : 'bg-secondary-container'
                      }`}
                    />
                    <span
                      className={`font-code-sm text-[11px] uppercase tracking-widest ${
                        isCyan ? 'text-primary-fixed-dim' : 'text-secondary'
                      }`}
                    >
                      READY // ACCEPTING CLIENTS
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-space-lg flex flex-col flex-1 justify-between gap-space-md">
                  <div className="space-y-space-xs">
                    <h3 className="font-headline-md text-headline-md text-primary font-bold">
                      {service.title}
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="space-y-space-md">
                    <div className="flex flex-wrap gap-space-xs">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-space-sm py-0.5 rounded bg-surface-container-high font-code-sm text-code-sm ${
                            isCyan ? 'text-primary-fixed' : 'text-secondary-fixed'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-space-xs border-t border-outline-variant/20 flex items-center justify-between">
                      <a
                        href="#contact"
                        onClick={service.id === 'red-pill' ? handleRedPillClick : undefined}
                        className={`font-label-md text-label-md uppercase tracking-wider font-semibold flex items-center gap-1.5 transition-colors ${
                          isCyan
                            ? 'text-primary-fixed-dim hover:text-primary'
                            : 'text-secondary hover:text-secondary-fixed'
                        }`}
                      >
                        <span>{service.cta}</span>
                        <span
                          className="material-symbols-outlined text-[18px] transition-transform duration-300 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        >
                          arrow_forward
                        </span>
                      </a>
                      <span className="font-code-sm text-code-sm text-outline">
                        {isCyan ? '// LOGIC' : '// FORM'}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
      <ShowreelModal open={showreelOpen} onClose={handleCloseShowreel} />
    </section>
  )
}
