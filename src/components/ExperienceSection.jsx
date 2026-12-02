import Reveal from './Reveal.jsx'

const ROLES = [
  {
    id: 'freelance-2026',
    company: 'Freelance',
    location: 'Cagayan de Oro / Remote',
    title: 'Full-Stack Developer / Graphic Designer',
    period: '2026 — Present',
    accent: {
      nodeShadow: 'shadow-[0_0_12px_rgba(0,243,255,0.6)]',
      nodeDot: 'bg-primary-container',
      cardHover:
        'hover:border-primary-container/55 hover:shadow-[0_12px_32px_rgba(0,243,255,0.16)]',
      companyText: 'text-primary-fixed-dim',
      locationText: 'text-secondary',
      periodText: 'text-primary',
      periodIcon: 'text-primary-fixed-dim',
      bulletText: 'text-primary-container',
      tagText: 'text-primary-fixed-dim',
    },
    bullets: [
      'Build custom web apps for clients, from front-end UI to cloud deployment.',
      'Design book interiors and graphics and edit video for clients.',
    ],
    tech: [
      'Node.js',
      'React',
      'Python',
      'AWS',
      'GCP',
      'Cloudflare',
      'Vite',
      'Adobe Products',
      'DaVinci Resolve',
      'Antigravity',
      'Stitch',
      'Claude',
    ],
  },
  {
    id: 'accenture-gcp-2024',
    company: 'Accenture, Philippines',
    location: 'Global GCP Serverless',
    title: 'Senior Software Engineer — GCP Serverless',
    period: '2024 — 2026',
    accent: {
      nodeShadow: 'shadow-[0_0_12px_rgba(255,74,141,0.55)]',
      nodeDot: 'bg-secondary-container',
      cardHover:
        'hover:border-secondary-container/55 hover:shadow-[0_12px_32px_rgba(255,74,141,0.16)]',
      companyText: 'text-secondary-fixed',
      locationText: 'text-primary-fixed-dim',
      periodText: 'text-secondary',
      periodIcon: 'text-secondary',
      bulletText: 'text-secondary',
      tagText: 'text-secondary-fixed',
    },
    bullets: [
      'Resolve inquiries, requests, and production issues from global GCP customers across time zones, covering serverless services (Cloud Run, App Engine, Firebase, Cloud Messaging).',
      'Reproduce customer environments and build proof-of-concept implementations to confirm root causes and validate fixes.',
      'Partner with other GCP engineering teams to escalate and solve complex cross-product issues.',
    ],
    tech: [
      'GCP',
      'Cloud Run',
      'App Engine',
      'Firebase',
      'Cloud Messaging',
      'Python',
      'Docker',
      'Node.js',
      'PowerShell',
      'Java',
    ],
  },
  {
    id: 'accenture-billing-2021',
    company: 'Accenture, Philippines',
    location: 'Enterprise Cloud & Tolling',
    title: 'Senior Software Engineer — Core Billing Platform',
    period: '2021 — 2024',
    accent: {
      nodeShadow: 'shadow-[0_0_12px_rgba(0,243,255,0.5)]',
      nodeDot: 'bg-primary-fixed-dim',
      cardHover:
        'hover:border-primary-container/55 hover:shadow-[0_12px_32px_rgba(0,243,255,0.16)]',
      companyText: 'text-primary-fixed-dim',
      locationText: 'text-secondary',
      periodText: 'text-primary',
      periodIcon: 'text-primary-fixed-dim',
      bulletText: 'text-primary-container',
      tagText: 'text-primary-fixed-dim',
    },
    bullets: [
      "Supported tolling client's GoTransverse billing platform, handling configuration changes and issue investigations across different platforms.",
      'Built Python/API scripts, CI/CD pipelines, tools, and monitoring dashboards that automated routine tasks and cut out repetitive tasks.',
      'Queried Snowflake to trace data issues and shared queries and findings with Operations through knowledge transfer sessions.',
      'Performed log and root cause analysis to improve system stability.',
      'Planned and executed deployment runbooks, supported QA/UAT.',
    ],
    tech: [
      'Python',
      'Groovy',
      'Jenkins',
      'PowerShell',
      'Snowflake',
      'AWS (EC2, RDS, S3, Lambda, SQS)',
      'GoTransverse',
      'Splunk',
      'GitHub',
      'ServiceNow',
    ],
  },
  {
    id: 'identiqa-2019',
    company: 'Identiqa Solutions, Philippines',
    location: 'Philippines',
    title: 'Senior Graphic Designer / Front End Developer',
    period: '2019 — 2020',
    accent: {
      nodeShadow: 'shadow-[0_0_12px_rgba(235,211,255,0.45)]',
      nodeDot: 'bg-tertiary-container',
      cardHover:
        'hover:border-tertiary-container/55 hover:shadow-[0_12px_32px_rgba(235,211,255,0.16)]',
      companyText: 'text-tertiary-fixed',
      locationText: 'text-on-surface-variant',
      periodText: 'text-tertiary-fixed',
      periodIcon: 'text-tertiary-fixed',
      bulletText: 'text-tertiary-fixed',
      tagText: 'text-tertiary-fixed',
    },
    bullets: [
      'Create website design and contents aligning with client instructions.',
      'Design graphic content, prototypes, book covers, interiors and e-books.',
    ],
    tech: ['Adobe Products', 'JavaScript', 'Node.js', 'React', 'CSS'],
  },
]

export default function ExperienceSection() {
  return (
    <section
      className="w-full max-w-7xl mx-auto px-gutter-mobile sm:px-gutter lg:px-margin py-space-xl sm:py-space-2xl"
      id="experience"
    >
      <Reveal>
        <div className="flex flex-col gap-space-xs mb-space-xl">
          <div className="flex items-center gap-space-xs font-label-xs text-label-xs text-secondary uppercase tracking-widest">
            <span>// 02. CAREER_TRAJECTORY</span>
          </div>
          <h2 className="font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-primary tracking-tight">
            Cloud Engineering, Full-Stack &amp; Creative Experience
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
            5+ years spanning global GCP &amp; AWS serverless operations, enterprise billing
            automation, and end-to-end client web development and visual design.
          </p>
        </div>
      </Reveal>

      {/* Timeline Container */}
      <div className="relative pl-5 sm:pl-6 md:pl-10 space-y-space-lg sm:space-y-space-xl">
        {/* Neon Vertical Spine */}
        <div className="absolute left-2 md:left-3 top-3 bottom-3 w-0.5 bg-gradient-to-b from-primary-container via-secondary-container to-surface-variant" />

        {ROLES.map((role, index) => (
          <Reveal key={role.id} variant="slide-right" delay={index * 110}>
            <div className="relative group">
              {/* Glowing Spine Node */}
              <div
                className={`absolute -left-[23px] sm:-left-[27px] md:-left-[39px] top-6 w-5 h-5 rounded-full bg-surface-container-lowest flex items-center justify-center ${role.accent.nodeShadow}`}
              >
                <span className={`w-2.5 h-2.5 rounded-full ${role.accent.nodeDot}`} />
              </div>

              {/* Experience Card */}
              <div
                className={`p-space-md sm:p-space-lg rounded-xl bg-surface-container-low/90 backdrop-blur-xl border border-outline-variant/25 shadow-lg transition-all duration-300 hover:-translate-y-1 ${role.accent.cardHover} flex flex-col gap-space-md`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-xs">
                  <div>
                    <div className="flex items-center gap-space-xs">
                      <span
                        className={`font-label-xs text-label-xs ${role.accent.companyText} uppercase tracking-wider font-semibold`}
                      >
                        {role.company}
                      </span>
                      <span className="text-outline-variant font-code-sm text-code-sm">•</span>
                      <span
                        className={`font-code-sm text-code-sm ${role.accent.locationText} font-medium`}
                      >
                        {role.location}
                      </span>
                    </div>
                    <h3 className="font-headline-md text-headline-md text-on-surface">
                      {role.title}
                    </h3>
                  </div>

                  <div
                    className={`inline-flex items-center gap-space-xs px-space-sm py-1 rounded bg-surface-container-high font-code-sm text-code-sm ${role.accent.periodText} self-start md:self-auto shrink-0`}
                  >
                    <span
                      className={`material-symbols-outlined text-[16px] ${role.accent.periodIcon}`}
                      aria-hidden="true"
                    >
                      calendar_today
                    </span>
                    <span>{role.period}</span>
                  </div>
                </div>

                {/* Bulleted Impact Details */}
                <ul className="space-y-2 font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  {role.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span className={`${role.accent.bulletText} font-bold select-none`}>-</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies */}
                <div className="flex flex-wrap gap-space-xs pt-space-xs">
                  {role.tech.map((t) => (
                    <span
                      key={t}
                      className={`px-space-sm py-0.5 rounded bg-surface-variant ${role.accent.tagText} font-code-sm text-code-sm`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
