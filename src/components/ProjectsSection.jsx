import { useState } from 'react'
import { PLACEHOLDER_PREVIEW_IMAGE } from '../constants/media.js'
import Reveal from './Reveal.jsx'

const FILTERS = [
  { id: 'all', label: 'All (6)' },
  { id: 'serverless', label: 'Serverless' },
  { id: 'web', label: 'Web Apps' },
  { id: 'desktop', label: 'Desktop' },
]

const PROJECTS = [
  {
    id: 'dinktogo',
    title: 'DinkToGo — Pickleball Court Booking',
    image: '/images/dinktogo.jpg',
    badge: '[SERVERLESS / FULL-STACK]',
    categories: ['serverless', 'web'],
    theme: 'cyan',
    nodeLabel: 'dinktogo.pages.dev',
    engineBadge: 'CF Pages + Oracle ADB',
    metricKey: 'AUTH:',
    metricValue: 'Google GIS + HMAC',
    statusPill: 'ZERO DOUBLE-BOOK',
    description:
      'City-wide pickleball court booking platform for Cagayan de Oro connecting players, court owners, and city admins in a high-contrast neobrutalist UI. Built serverless on Cloudflare Pages Functions and Oracle Autonomous DB with transactional slot locking, 12-hour hold expiry, offline payment proof, and passwordless Google Sign-In.',
    tags: [
      'React 19',
      'TypeScript',
      'Cloudflare Pages',
      'Oracle ADB',
      'Google GIS',
      'Zod',
      'Playwright',
    ],
    primaryLink: {
      label: 'GitHub Source',
      href: 'https://github.com/rgalarpe/dinktogo',
      icon: 'code',
    },
    secondaryLink: {
      label: 'Live Demo',
      href: 'https://dinktogo.pages.dev/',
      icon: 'north_east',
    },
  },
  {
    id: 'invsys-cf',
    title: 'Inventory System (Serverless, Role-Based)',
    image: '/images/invsys.jpeg',
    badge: '[SERVERLESS / FULL-STACK]',
    categories: ['serverless', 'web'],
    theme: 'magenta',
    nodeLabel: 'invsys.withmel.workers.dev',
    engineBadge: 'Cloudflare Workers + D1',
    metricKey: 'SECURITY:',
    metricValue: 'PBKDF2 + HttpOnly',
    statusPill: 'GUARDED LEDGER',
    description:
      'Role-based inventory platform where staff log sales and request unit-level voids while admins manage stock, approvals, and category analytics. Runs serverless on Cloudflare Workers (Hono + D1) with an append-only guarded stock ledger, PBKDF2 auth, HttpOnly sessions, and scheduled Cron cleanup.',
    tags: [
      'React (Vite)',
      'Cloudflare Workers',
      'Hono',
      'D1 (SQLite)',
      'Recharts',
      'PBKDF2',
      'Cron Triggers',
    ],
    primaryLink: {
      label: 'GitHub Source',
      href: 'https://github.com/rgalarpe/invsys-cf',
      icon: 'code',
    },
    secondaryLink: {
      label: 'Live Demo',
      href: 'https://invsys.withmel.workers.dev/login',
      icon: 'north_east',
    },
  },
  {
    id: 'jobsscraper',
    title: 'jobsscraper — Remote-Only Index',
    image: '/images/jobsscraper.png',
    badge: '[SERVERLESS / AGGREGATOR]',
    categories: ['serverless', 'web'],
    theme: 'cyan',
    nodeLabel: 'jobsscraper.pages.dev',
    engineBadge: 'Python + CF Pages + OCI',
    metricKey: 'SYNC:',
    metricValue: '8 Boards · 2× Daily',
    statusPill: 'KEYBOARD-FIRST',
    description:
      'Read-only remote job aggregator syncing 8 boards twice daily across 6 creative and tech categories with automatic 7-day expiry. Built with a zero-scroll, keyboard-first ledger (/, J/K, Enter, S, H), instant tool and scope filters, local saved/hidden lists, and a Python + Oracle ADB + OCI Object Storage pipeline.',
    tags: [
      'React 19',
      'TypeScript',
      'Python',
      'Oracle ADB',
      'OCI Storage',
      'Cloudflare Pages',
      'GitHub Actions',
    ],
    primaryLink: {
      label: 'GitHub Source',
      href: 'https://github.com/rgalarpe/jobscraper',
      icon: 'code',
    },
    secondaryLink: {
      label: 'Live Demo',
      href: 'https://jobsscraper.pages.dev/',
      icon: 'north_east',
    },
  },
  {
    id: 'melstudio',
    title: 'Rommel Galarpe — Creative Portfolio',
    image: '/images/melstudio.png',
    badge: '[REACT / CREATIVE UI]',
    categories: ['web'],
    theme: 'magenta',
    nodeLabel: 'melstudio.pages.dev',
    engineBadge: 'React + Tailwind',
    metricKey: 'LAYOUT:',
    metricValue: 'Single-Screen Bento',
    statusPill: 'GLASSMORPHISM',
    description:
      'Single-screen bento creative portfolio set over an atmospheric animated sky backdrop. Features glassmorphic typography tiles with pointer-tracked cloud-bloom effects, auto-fitted display headings, and native modal galleries showcasing graphic design, book publishing, web projects, video edits, and photography.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'WebP (Sharp)', 'Cloudflare Pages'],
    primaryLink: {
      label: 'GitHub Source',
      href: 'https://github.com/rgalarpe/melstudio',
      icon: 'code',
    },
    secondaryLink: {
      label: 'Live Demo',
      href: 'https://melstudio.pages.dev/',
      icon: 'north_east',
    },
  },
  {
    id: 'donator',
    title: 'Donator',
    image: '/images/donator.jpg',
    badge: '[REACT / TYPESCRIPT]',
    categories: ['web'],
    theme: 'cyan',
    nodeLabel: 'rcgpracticedonate.netlify.app',
    engineBadge: 'React + TypeScript',
    metricKey: 'FEATURES:',
    metricValue: 'Balance & Theme Toggle',
    statusPill: 'RESPONSIVE UI',
    description:
      'Responsive React and TypeScript donation web app for supporting organizations, tracking balances, and reviewing recent donation activity. Features light/dark theme switching, mobile-friendly layouts, and structured navigation.',
    tags: ['React', 'Vite', 'TypeScript', 'Netlify'],
    primaryLink: {
      label: 'GitHub Source',
      href: 'https://github.com/rgalarpe/commit-to-chaos/tree/silentcommit',
      icon: 'code',
    },
    secondaryLink: {
      label: 'Live Demo',
      href: 'https://rcgpracticedonate.netlify.app/',
      icon: 'north_east',
    },
  },
  {
    id: 'fps-ibao',
    title: 'FPS-IBAO',
    image: '/images/FPSIBAO.jpg',
    badge: '[CAPSTONE / DESKTOP]',
    categories: ['desktop'],
    theme: 'magenta',
    nodeLabel: 'fps-ibao::desktop-erp',
    engineBadge: 'Delphi + Firebird',
    metricKey: 'ROLE:',
    metricValue: 'Programmer & GUI',
    statusPill: 'THESIS PROJECT',
    description:
      "College capstone Financial Processing System for the Iligan Barangay Accounting and Treasurer's Office. Built to help barangay accountants, treasurers, and bookkeepers process and generate accurate financial reports and statements.",
    tags: [
      'Embarcadero Delphi Studio',
      'Object Pascal',
      'Firebird',
      'PostgreSQL',
      'FlameRobin',
    ],
    primaryLink: {
      label: "User's Manual",
      href: 'https://drive.google.com/file/d/1YqH69wftX75x6fnG3MmhNjoUFYVMS-j6/view',
      icon: 'menu_book',
    },
    secondaryLink: {
      label: 'Manuscript',
      href: 'https://drive.google.com/file/d/1nvmWt8H-6XwkAXTyhba9lDTtBU23ZGRz/view?usp=drive_link',
      icon: 'description',
    },
  },
]

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('all')

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter))

  return (
    <section
      className="w-full max-w-7xl mx-auto px-gutter-mobile sm:px-gutter lg:px-margin py-space-xl sm:py-space-2xl"
      id="projects"
    >
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
          <div className="flex flex-col gap-space-xs">
            <div className="flex items-center gap-space-xs font-label-xs text-label-xs text-primary-fixed-dim uppercase tracking-widest">
              <span>// 03. MISSION_LOG</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-primary tracking-tight">
              Selected Builds &amp; Deployed Systems
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
              Production serverless platforms on Cloudflare, retro-neobrutalist React web apps,
              and financial desktop software built across my engineering journey.
            </p>
          </div>

          {/* Filterable Tags Group */}
          <div
            className="flex flex-wrap items-center gap-space-xs p-1 rounded-lg bg-surface-container-high border border-outline-variant/25 shrink-0"
            role="group"
            aria-label="Filter projects by category"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-space-md py-1.5 rounded font-label-xs text-label-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-primary-container text-on-primary-container'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </div>
      </Reveal>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-space-xl">
        {visibleProjects.map((project, index) => {
          const isCyan = project.theme === 'cyan'
          return (
            <Reveal key={project.id} variant="zoom-up" delay={(index % 2) * 120} className="h-full">
              <article
                className={`group h-full rounded-xl bg-surface-container-low/85 backdrop-blur-xl border border-outline-variant/25 shadow-xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 ${
                  isCyan
                    ? 'hover:border-primary-container/60 hover:shadow-[0_12px_40px_rgba(0,243,255,0.2)]'
                    : 'hover:border-secondary-container/60 hover:shadow-[0_12px_40px_rgba(255,74,141,0.2)]'
                }`}
              >
                {/* Project Image Header with Overlaid HUD Badges */}
                <div className="relative h-48 sm:h-56 w-full bg-surface-container-highest overflow-hidden flex flex-col justify-between p-space-sm sm:p-space-md">
                  <img
                    src={project.image || PLACEHOLDER_PREVIEW_IMAGE}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-tr from-surface-container-lowest/90 via-surface-container-high/45 ${
                      isCyan ? 'to-primary-container/25' : 'to-secondary-container/25'
                    }`}
                  />

                  {/* Top Metadata */}
                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 px-2 py-0.5 rounded bg-surface-container-lowest/70 backdrop-blur-sm min-w-0 max-w-full">
                      <span
                        className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                          isCyan ? 'bg-primary-container' : 'bg-secondary-container'
                        }`}
                      />
                      <span
                        className={`font-code-sm text-code-sm font-bold truncate ${
                          isCyan ? 'text-primary-fixed' : 'text-secondary-fixed'
                        }`}
                      >
                        {project.nodeLabel}
                      </span>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded bg-surface-container-lowest/80 backdrop-blur-sm font-code-sm text-code-sm shrink-0 ${
                        isCyan ? 'text-primary-fixed-dim' : 'text-secondary'
                      }`}
                    >
                      {project.engineBadge}
                    </span>
                  </div>

                  {/* Bottom Metric HUD */}
                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 bg-surface-container-lowest/80 backdrop-blur-md p-space-sm rounded border border-outline-variant/20">
                    <div className="flex items-center gap-space-xs font-code-sm text-code-sm text-on-surface min-w-0">
                      <span
                        className={`font-bold shrink-0 ${
                          isCyan ? 'text-secondary' : 'text-primary-fixed-dim'
                        }`}
                      >
                        {project.metricKey}
                      </span>
                      <span
                        className={`truncate ${
                          isCyan ? 'text-primary-fixed-dim' : 'text-secondary'
                        }`}
                      >
                        {project.metricValue}
                      </span>
                    </div>
                    <span
                      className={`font-label-xs text-label-xs px-1.5 py-0.5 rounded font-mono shrink-0 ${
                        isCyan
                          ? 'text-primary bg-primary-container/20'
                          : 'text-secondary bg-secondary-container/20'
                      }`}
                    >
                      {project.statusPill}
                    </span>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-space-md sm:p-space-lg flex flex-col flex-1 justify-between gap-space-md">
                  <div className="space-y-space-xs">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="font-headline-md text-headline-md text-primary font-bold">
                        {project.title}
                      </h3>
                      <span
                        className={`font-label-xs text-label-xs font-mono shrink-0 mt-1 ${
                          isCyan ? 'text-secondary' : 'text-primary-fixed'
                        }`}
                      >
                        {project.badge}
                      </span>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-space-md">
                    <div className="flex flex-wrap gap-space-xs">
                      {project.tags.map((tag) => (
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

                    {project.comingSoon ? (
                      <div className="flex items-center justify-between pt-space-xs">
                        <span className="font-label-md text-label-md text-on-surface-variant flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">
                            hourglass_top
                          </span>
                          <span>Currently in Conceptualization</span>
                        </span>
                        <a
                          className="font-label-md text-label-md text-primary hover:text-primary-fixed flex items-center gap-1 transition-colors"
                          href="#contact"
                        >
                          <span>Collaborate</span>
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            north_east
                          </span>
                        </a>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between pt-space-xs">
                        <a
                          className={`font-label-md text-label-md flex items-center gap-1 transition-colors ${
                            isCyan
                              ? 'text-primary-fixed-dim hover:text-primary'
                              : 'text-secondary-fixed hover:text-secondary'
                          }`}
                          href={project.primaryLink.href}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            {project.primaryLink.icon}
                          </span>
                          <span>
                            {project.primaryLink.label}
                            <span className="visually-hidden"> for {project.title}</span>
                          </span>
                        </a>
                        <a
                          className={`font-label-md text-label-md flex items-center gap-1 transition-colors ${
                            isCyan
                              ? 'text-secondary hover:text-secondary-fixed'
                              : 'text-primary hover:text-primary-fixed'
                          }`}
                          href={project.secondaryLink.href}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          <span>
                            {project.secondaryLink.label}
                            <span className="visually-hidden"> for {project.title}</span>
                          </span>
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            {project.secondaryLink.icon}
                          </span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
