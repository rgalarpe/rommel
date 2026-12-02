import { useState } from 'react'
import Reveal from './Reveal.jsx'

const CERTIFICATES = [
  {
    id: 'ibm-fullstack',
    title: 'IBM Full-Stack JavaScript Developer Professional Certificate',
    issuer: 'Coursera / IBM',
    year: '2026',
    category: 'FULL-STACK & CLOUD',
    icon: 'workspace_premium',
    href: 'https://coursera.org/share/2eab9d21b37f0ba94c40b200c5a29dbc',
    linkLabel: 'View Certificate',
    accent: {
      borderHover:
        'hover:border-primary-container/60 hover:shadow-[0_12px_32px_rgba(0,243,255,0.18)]',
      badge: 'bg-primary-container/15 text-primary-fixed border-primary-container/35',
      icon: 'text-primary-container',
      year: 'text-primary-fixed-dim',
      link: 'text-primary-fixed-dim hover:text-primary',
    },
  },
  {
    id: 'spring-boot',
    title: 'Springboot Training',
    issuer: 'GitHub / Microservices',
    year: '2024',
    category: 'MICROSERVICES',
    icon: 'hub',
    href: 'https://github.com/rgalarpe/springboot-practice',
    linkLabel: 'View Repo',
    accent: {
      borderHover:
        'hover:border-secondary-container/60 hover:shadow-[0_12px_32px_rgba(255,74,141,0.18)]',
      badge: 'bg-secondary-container/15 text-secondary-fixed border-secondary-container/35',
      icon: 'text-secondary',
      year: 'text-secondary',
      link: 'text-secondary hover:text-secondary-fixed',
    },
  },
  {
    id: 'iiba-ba',
    title: 'IIBA Business Analysis',
    issuer: 'LinkedIn Learning / IIBA',
    year: '2024',
    category: 'SYSTEMS ANALYSIS',
    icon: 'analytics',
    href: 'https://www.linkedin.com/learning/certificates/f215ba31776042b3e47349dbd3e0935c7b76189886f6686e05270d8aa1956122/?trk=share_certificate&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BKgco34IAT9eDDrqPQmkYFA%3D%3D',
    linkLabel: 'View Certificate',
    accent: {
      borderHover:
        'hover:border-primary-container/60 hover:shadow-[0_12px_32px_rgba(0,243,255,0.18)]',
      badge: 'bg-primary-container/15 text-primary-fixed border-primary-container/35',
      icon: 'text-primary-fixed-dim',
      year: 'text-primary-fixed-dim',
      link: 'text-primary-fixed-dim hover:text-primary',
    },
  },
  {
    id: 'nasba-sql',
    title: 'NASBA SQL Training',
    issuer: 'LinkedIn Learning / NASBA',
    year: '2024',
    category: 'DATA & SQL',
    icon: 'database',
    href: 'https://www.linkedin.com/learning/certificates/4ef2210d5924fdfb0cc9e758796b2f4f1ed673b2c526bb56c99aaf4f6c768da7/?trk=share_certificate&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BKgco34IAT9eDDrqPQmkYFA%3D%3D',
    linkLabel: 'View Certificate',
    accent: {
      borderHover:
        'hover:border-tertiary-container/60 hover:shadow-[0_12px_32px_rgba(235,211,255,0.18)]',
      badge: 'bg-tertiary-container/15 text-tertiary-fixed border-tertiary-container/35',
      icon: 'text-tertiary-fixed',
      year: 'text-tertiary-fixed',
      link: 'text-tertiary-fixed hover:text-primary',
    },
  },
]

const ARCHIVE_CREDENTIALS = [
  {
    id: 'kdp-publish',
    year: '2026',
    title: 'Self Publish Your Book on Amazon Kindle Direct Publishing',
    tag: 'PUBLISHING',
    href: 'https://coursera.org/share/c9e2278064c231cad1e43cd1cc9e1e4d',
    icon: 'open_in_new',
    theme: 'cyan',
  },
  {
    id: 'davinci-spec',
    year: '2026',
    title: 'Davinci Resolve Specialization',
    tag: 'VIDEO EDITING',
    href: 'https://coursera.org/share/0cd15a50565308fdc41ae4d6cc6ed49d',
    icon: 'open_in_new',
    theme: 'magenta',
  },
  {
    id: 'travel-photo',
    year: '2025',
    title: 'Travel Photography Portfolio',
    tag: 'PHOTOGRAPHY',
    href: 'https://drive.google.com/drive/folders/1I7lNRP_iAwB9VlYvU-MJeSyjhuqWH65h',
    icon: 'open_in_new',
    theme: 'magenta',
  },
  {
    id: 'covid-stats',
    year: '2021',
    title: 'Covid Statistics App',
    tag: 'GITHUB BUILD',
    href: 'https://github.com/rgalarpe/covidremastered',
    icon: 'code',
    theme: 'cyan',
  },
  {
    id: 'book-creation',
    year: '2020',
    title: 'Book Creation (Covers, Interior and E-Book)',
    tag: 'EDITORIAL DESIGN',
    href: 'https://drive.google.com/drive/folders/1ZZ64QcFzS7D0aMZdx6H1QXrFSH4ntAOq?usp=sharing',
    icon: 'open_in_new',
    theme: 'magenta',
  },
  {
    id: 'uipath-rpa',
    year: '2020',
    title: 'UiPath RPA Automation Starter 2020',
    tag: 'AUTOMATION',
    href: 'https://drive.google.com/file/d/1xx0Uyr9RYXWiBeZ9J-Bi9P73brOUDepi/view?usp=drive_link',
    icon: 'open_in_new',
    theme: 'cyan',
  },
  {
    id: 'devfest-2020',
    year: '2020',
    title: 'DEV Fest 2020',
    tag: 'GDG COMMUNITY',
    href: 'https://drive.google.com/file/d/1HzM_2iG32ka76S5hVaok_pZZe3sfFY73/view?usp=drive_link',
    icon: 'open_in_new',
    theme: 'violet',
  },
  {
    id: 'dribbble-cdo',
    year: '2020',
    title: 'First Dribble Meet CDO 2020',
    tag: 'DESIGN COMMUNITY',
    href: 'https://drive.google.com/file/d/0BxDltajZcnSfV3JCRmpSelIzeFJVWWJzSVZKZFlSd05SWm1R/view?usp=drive_link&resourcekey=0-lYTdpFHTDHaddGI5On2RUw',
    icon: 'open_in_new',
    theme: 'magenta',
  },
  {
    id: 'author-templates',
    year: '2019',
    title: 'Author Websites Templates',
    tag: 'WEB DESIGN',
    href: 'https://drive.google.com/drive/folders/18_WvHDuAN5WGOmheQcMjDdirC2FVwzVi?usp=drive_link',
    icon: 'open_in_new',
    theme: 'cyan',
  },
  {
    id: 'google-io-2018',
    year: '2018',
    title: 'Google IO 2018',
    tag: 'GDG COMMUNITY',
    href: 'https://drive.google.com/file/d/1ogS2e3L39edvoTbri5Y2yscpJs4v1lW7/view?usp=drive_link',
    icon: 'open_in_new',
    theme: 'violet',
  },
  {
    id: 'python-roadcamp',
    year: '2018',
    title: 'Python Road Camp Event',
    tag: 'PYTHON',
    href: 'https://drive.google.com/file/d/1hc2mH7DDgND_rY8cWToBkf4Ilcrk35Wn/view?usp=sharing',
    icon: 'open_in_new',
    theme: 'cyan',
  },
  {
    id: 'dost-startup',
    year: '2015',
    title: 'DOST ICT Startup Workshop',
    tag: 'STARTUP',
    href: 'https://drive.google.com/file/d/19kt3y3vWed76Yve0No3KandhgtjY7efu/view?usp=sharing',
    icon: 'open_in_new',
    theme: 'violet',
  },
  {
    id: 'gdg-bootcamp-2015',
    year: '2015',
    title: 'GDG Boot Camp 2015',
    tag: 'GDG COMMUNITY',
    href: 'https://drive.google.com/file/d/1Wxh1ZUtEYNnCj0KvxXBf9CHXXdPT2sw1/view?usp=drive_link',
    icon: 'open_in_new',
    theme: 'cyan',
  },
]

const ACHIEVEMENTS = [
  'Promoted to Senior Software Engineer within two years.',
  'Managed teams on several enterprise and client projects.',
]

const CORE_SKILLS = [
  'Full-Stack Development',
  'REST API Development',
  'Cloud Deployment',
  'Serverless Applications',
  'CI/CD & Automation',
  'SQL & Database Queries',
  'Root Cause Analysis',
  'Requirements Gathering',
  'Technical Documentation',
  'Client Collaboration',
]

export default function CredentialsSection() {
  const [showArchive, setShowArchive] = useState(false)

  return (
    <section
      className="w-full max-w-7xl mx-auto px-gutter-mobile sm:px-gutter lg:px-margin py-space-xl sm:py-space-2xl"
      id="credentials"
    >
      <Reveal>
        <div className="flex flex-col gap-space-xs mb-space-xl">
          <div className="flex items-center gap-space-xs font-label-xs text-label-xs text-primary-fixed-dim uppercase tracking-widest">
            <span>// 04. VERIFIED_CREDENTIALS</span>
          </div>
          <h2 className="font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-primary tracking-tight">
            Credentials, Education &amp; Milestones
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
            Professional certifications, academic foundation in relational database systems, and
            career milestones earned across global cloud engineering and client delivery.
          </p>
        </div>
      </Reveal>

      {/* Primary 4 Certificates Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-lg">
        {CERTIFICATES.map((cert, index) => (
          <Reveal key={cert.id} variant="zoom-up" delay={index * 90} className="h-full">
            <a
              href={cert.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group h-full p-space-lg rounded-xl bg-surface-container-low/90 backdrop-blur-xl border border-outline-variant/25 shadow-lg transition-all duration-300 hover:-translate-y-1 ${cert.accent.borderHover} flex flex-col justify-between gap-space-md`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="p-2 rounded-lg bg-surface-container-high border border-outline-variant/20">
                  <span
                    className={`material-symbols-outlined text-[24px] block ${cert.accent.icon}`}
                    aria-hidden="true"
                  >
                    {cert.icon}
                  </span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded font-code-sm text-code-sm font-semibold bg-surface-container-high ${cert.accent.year}`}
                >
                  {cert.year}
                </span>
              </div>

              <div className="space-y-space-xs">
                <span
                  className={`inline-block px-2 py-0.5 rounded border font-label-xs text-[10px] tracking-wider uppercase ${cert.accent.badge}`}
                >
                  {cert.category}
                </span>
                <h3 className="font-headline-md text-[18px] leading-snug text-on-surface font-semibold group-hover:text-primary transition-colors">
                  {cert.title}
                </h3>
              </div>

              <div className="pt-space-xs border-t border-outline-variant/20 flex items-center justify-between gap-2 font-code-sm text-code-sm text-on-surface-variant">
                <span className="truncate">{cert.issuer}</span>
                <span
                  className={`inline-flex items-center gap-1 font-label-xs text-[11px] uppercase shrink-0 transition-colors ${cert.accent.link}`}
                >
                  <span>{cert.linkLabel}</span>
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    open_in_new
                  </span>
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      {/* Collapsible Archive Toggle & Drawer */}
      <div className="mt-space-lg mb-space-xl flex flex-col items-center">
        <button
          type="button"
          onClick={() => setShowArchive((prev) => !prev)}
          aria-expanded={showArchive}
          aria-controls="credentials-archive-panel"
          className="inline-flex items-center gap-space-xs px-space-lg py-2 rounded-full bg-surface-container-high/90 border border-primary-container/30 hover:border-primary-container/65 hover:shadow-[0_0_20px_rgba(0,243,255,0.18)] text-primary-fixed font-label-xs text-label-xs uppercase tracking-widest transition-all duration-300 cursor-pointer"
        >
          <span>
            {showArchive
              ? 'Hide Additional Credentials'
              : `More Credentials & Activities (${ARCHIVE_CREDENTIALS.length})`}
          </span>
          <span
            className={`material-symbols-outlined text-[20px] text-primary-container transition-transform duration-300 ${
              showArchive ? 'rotate-180' : 'rotate-0'
            }`}
            aria-hidden="true"
          >
            keyboard_arrow_down
          </span>
        </button>

        {/* Smooth Grid-Row Collapsible Panel (inert while collapsed so hidden links cannot be tabbed) */}
        <div
          id="credentials-archive-panel"
          inert={!showArchive || undefined}
          className={`w-full grid transition-[grid-template-rows,opacity,margin] duration-500 ease-out ${
            showArchive ? 'grid-rows-[1fr] opacity-100 mt-space-lg' : 'grid-rows-[0fr] opacity-0 mt-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="p-space-lg rounded-xl bg-surface-container-lowest/80 backdrop-blur-xl border border-outline-variant/25">
              <div className="flex items-center justify-between gap-2 mb-space-md pb-space-xs border-b border-outline-variant/20">
                <span className="font-label-xs text-label-xs text-secondary uppercase tracking-widest">
                  &gt; ARCHIVE_LOG // CERTIFICATES, PORTFOLIOS &amp; COMMUNITY EVENTS
                </span>
                <span className="font-code-sm text-code-sm text-on-surface-variant">
                  {ARCHIVE_CREDENTIALS.length} entries
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-sm">
                {ARCHIVE_CREDENTIALS.map((item) => {
                  const accentClasses =
                    item.theme === 'cyan'
                      ? 'hover:border-primary-container/50 hover:shadow-[0_6px_20px_rgba(0,243,255,0.12)]'
                      : item.theme === 'magenta'
                        ? 'hover:border-secondary-container/50 hover:shadow-[0_6px_20px_rgba(255,74,141,0.12)]'
                        : 'hover:border-tertiary-container/50 hover:shadow-[0_6px_20px_rgba(235,211,255,0.12)]'

                  const yearColor =
                    item.theme === 'cyan'
                      ? 'text-primary-fixed-dim'
                      : item.theme === 'magenta'
                        ? 'text-secondary'
                        : 'text-tertiary-fixed'

                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group p-space-md rounded-lg bg-surface-container-low/90 border border-outline-variant/20 transition-all duration-200 hover:-translate-y-0.5 ${accentClasses} flex flex-col justify-between gap-space-sm`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label-xs text-[10px] tracking-wider uppercase text-on-surface-variant">
                          {item.tag}
                        </span>
                        <span className={`font-code-sm text-code-sm font-semibold ${yearColor}`}>
                          {item.year}
                        </span>
                      </div>

                      <div className="flex items-end justify-between gap-2">
                        <h4 className="font-body-md text-[14px] leading-snug text-on-surface font-medium group-hover:text-primary transition-colors">
                          {item.title}
                        </h4>
                        <span
                          className={`material-symbols-outlined text-[18px] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${yearColor}`}
                          aria-hidden="true"
                        >
                          {item.icon}
                        </span>
                      </div>
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Education & Achievements Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl">
        {/* Education Panel */}
        <Reveal className="lg:col-span-5" variant="slide-left">
          <div className="h-full p-space-lg rounded-xl bg-surface-container-low/90 backdrop-blur-xl border border-outline-variant/25 hover:border-primary-container/50 hover:shadow-[0_12px_32px_rgba(0,243,255,0.14)] transition-all duration-300 flex flex-col justify-between gap-space-md">
            <div className="space-y-space-sm">
              <div className="flex items-center justify-between">
                <span className="font-label-xs text-label-xs text-primary-fixed-dim uppercase tracking-wider font-semibold">
                  &gt; ACADEMIC_BASE
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high font-code-sm text-code-sm text-primary">
                  2018
                </span>
              </div>

              <div className="flex items-start gap-space-sm pt-1">
                <div className="p-2 rounded-lg bg-primary-container/15 text-primary-container shrink-0">
                  <span className="material-symbols-outlined text-[24px] block" aria-hidden="true">
                    school
                  </span>
                </div>
                <div>
                  <h3 className="font-headline-md text-headline-md text-on-surface font-bold">
                    Bachelor of Science in Information Technology
                  </h3>
                  <p className="font-code-sm text-code-sm text-secondary mt-1">
                    Major in Relational Database Systems
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-space-sm border-t border-outline-variant/20 flex items-center justify-between font-code-sm text-code-sm text-on-surface-variant">
              <span>Mindanao State University at Naawan</span>
              <span className="text-primary-fixed-dim">PH</span>
            </div>
          </div>
        </Reveal>

        {/* Achievements & Core Skills Panel */}
        <Reveal className="lg:col-span-7" variant="slide-right" delay={100}>
          <div className="h-full p-space-lg rounded-xl bg-surface-container-low/90 backdrop-blur-xl border border-outline-variant/25 hover:border-secondary-container/50 hover:shadow-[0_12px_32px_rgba(255,74,141,0.14)] transition-all duration-300 flex flex-col justify-between gap-space-md">
            <div className="space-y-space-sm">
              <div className="flex items-center gap-space-xs font-label-xs text-label-xs text-secondary uppercase tracking-wider font-semibold">
                <span className="text-primary-container">&gt;</span> KEY_ACHIEVEMENTS
              </div>

              <ul className="space-y-2.5 font-body-md text-body-md text-on-surface">
                {ACHIEVEMENTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="material-symbols-outlined text-secondary text-[18px] mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      military_tech
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-space-sm border-t border-outline-variant/20 space-y-space-xs">
              <span className="font-label-xs text-label-xs text-on-surface-variant uppercase tracking-wider block">
                Core Capabilities
              </span>
              <div className="flex flex-wrap gap-space-xs">
                {CORE_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="px-space-sm py-0.5 rounded bg-surface-container-high text-primary-fixed font-code-sm text-code-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
