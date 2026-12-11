import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal.jsx'

const TECH_PILLS = [
  { label: 'React / Vite', dotClass: 'bg-primary-container' },
  { label: 'Node.js', dotClass: 'bg-primary-container' },
  { label: 'Python', dotClass: 'bg-secondary-container' },
  { label: 'GCP / AWS Serverless', dotClass: 'bg-primary-container' },
  { label: 'Docker & CI/CD', dotClass: 'bg-secondary-container' },
  { label: 'PostgreSQL / Snowflake', dotClass: 'bg-on-tertiary-fixed-variant' },
  { label: 'Adobe CC & DaVinci', dotClass: 'bg-secondary' },
  { label: 'Book Publishing', dotClass: 'bg-secondary' },
]

const PERSONAL_METRICS = [
  { value: '44', label: 'Mountains', colorClass: 'text-primary-container' },
  { value: '26', label: 'Provinces', colorClass: 'text-secondary' },
  { value: '∞', label: 'Memories', colorClass: 'text-primary-fixed' },
]

export default function HeroSection() {
  const [showMemoriesModal, setShowMemoriesModal] = useState(false)
  const [memoriesMuted, setMemoriesMuted] = useState(true)
  const memoriesDialogRef = useRef(null)
  const memoriesIframeRef = useRef(null)

  useEffect(() => {
    const dialog = memoriesDialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return

    function handleBackdropClick(event) {
      if (event.target !== dialog) return
      const rect = dialog.getBoundingClientRect()
      const isDialogContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      if (!isDialogContent) dialog.close()
    }

    dialog.addEventListener('click', handleBackdropClick)
    return () => dialog.removeEventListener('click', handleBackdropClick)
  }, [])

  function openMemoriesModal() {
    setMemoriesMuted(true)
    setShowMemoriesModal(true)
    memoriesDialogRef.current?.showModal()
  }

  function toggleMemoriesMute() {
    const nextMuted = !memoriesMuted
    setMemoriesMuted(nextMuted)
    const win = memoriesIframeRef.current?.contentWindow
    if (!win) return
    win.postMessage(
      JSON.stringify({
        event: 'command',
        func: nextMuted ? 'mute' : 'unMute',
        args: [],
      }),
      'https://www.youtube.com'
    )
    if (!nextMuted) {
      win.postMessage(
        JSON.stringify({ event: 'command', func: 'playVideo', args: [] }),
        'https://www.youtube.com'
      )
    }
  }

  return (
    <>
      {/* ABOVE-THE-FOLD FULL-VIEWPORT HERO (#about) */}
      <section
        className="w-full max-w-7xl mx-auto px-gutter-mobile sm:px-gutter lg:px-margin min-h-[calc(100dvh-4rem)] flex flex-col justify-center py-space-lg sm:py-space-xl"
        id="about"
      >
        {/* Top System Beacon / Status Pill */}
        <div className="flex flex-wrap items-center justify-between gap-space-sm sm:gap-space-md mb-space-lg">
          <div className="inline-flex items-center gap-space-sm px-space-sm sm:px-space-md py-space-xs rounded-xl sm:rounded-full bg-surface-container-high/80 border border-primary-container/20 shadow-[0_0_20px_rgba(0,243,255,0.15)]">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-container opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary-fixed-dim" />
            </span>
            <span className="font-label-xs text-[10px] sm:text-label-xs text-primary tracking-wider sm:tracking-widest uppercase">
              System Operational // Open for Full-Stack Dev &amp; Design Projects
            </span>
          </div>

          <div className="flex items-center gap-space-sm font-code-sm text-code-sm text-on-surface-variant sm:ml-auto">
            <span className="text-secondary font-bold">LOC:</span>
            <span className="text-on-surface">Cagayan De Oro, PH [PhST / UTC+8]</span>
          </div>
        </div>

        {/* Main Hero Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
          {/* Left Hero Column */}
          <div className="lg:col-span-7 flex flex-col gap-space-md">
            <div className="flex items-center gap-space-sm font-label-md text-label-md text-primary-fixed-dim">
              <span className="text-secondary">&gt;</span>
              <span>INIT SYS_PROFILE:</span>
              <span className="px-space-xs py-0.5 rounded bg-surface-variant text-on-surface text-label-xs font-semibold">
                ROMMEL_GALARPE.SYS
              </span>
            </div>

            <h1
              id="main-heading"
              tabIndex={-1}
              className="font-display-xl text-display-xl-mobile sm:text-display-xl tracking-tight text-primary drop-shadow-[0_0_30px_rgba(0,243,255,0.25)] outline-none"
            >
              Crafting at the
              <br />
              Intersection of
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-container via-secondary to-secondary-container">
                Logic &amp; Form
              </span>
            </h1>

            <div className="flex items-center gap-space-xs">
              <span className="h-0.5 w-8 bg-secondary-container shrink-0" />
              <p className="font-headline-md text-headline-md text-secondary tracking-wide">
                Full-Stack Developer / Graphic Designer
              </p>
            </div>

            <p className="font-code-sm text-code-sm text-primary-fixed-dim border-l-2 border-primary-container/40 pl-space-sm py-0.5">
              — &ldquo;Code builds the architecture; design breathes soul into it.&rdquo;
              <br />
              // Welcome to my digital space.
            </p>

            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Full-Stack Developer with 5+ years of experience in global IT services, delivering
              cloud-native applications and serverless platforms on GCP and AWS. Building scalable
              web apps with React, Node.js, and Python, automating workflows with CI/CD &amp; AI
              tools, and offering end-to-end development and creative design services.
            </p>

            {/* Tech Stack Pill Ribbon */}
            <div className="flex flex-wrap gap-space-xs pt-space-xs">
              {TECH_PILLS.map((pill) => (
                <span
                  key={pill.label}
                  className="px-space-sm py-1 rounded bg-surface-container-high text-primary-fixed font-code-sm text-code-sm shadow-sm flex items-center gap-1.5"
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${pill.dotClass}`} />
                  {pill.label}
                </span>
              ))}
            </div>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-space-md pt-space-md">
              <a
                className="px-space-lg py-space-sm rounded bg-primary-container text-on-primary-container font-label-md text-label-md uppercase tracking-wider font-semibold shadow-[0_0_24px_rgba(0,243,255,0.4)] hover:shadow-[0_0_36px_rgba(0,243,255,0.65)] hover:bg-primary transition-all flex items-center gap-space-xs"
                href="#projects"
              >
                <span>Explore Featured Work</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_downward
                </span>
              </a>
              <a
                className="px-space-lg py-space-sm rounded bg-surface-container-high text-secondary hover:text-on-secondary hover:bg-secondary-container font-label-md text-label-md uppercase tracking-wider font-semibold transition-all shadow-[0_0_20px_rgba(255,74,141,0.25)] flex items-center gap-space-xs"
                href="#contact"
              >
                <span>Get in Touch</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  send
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Flush Right-Aligned Dual-State Portrait */}
          <div className="lg:col-span-5 flex flex-col gap-space-lg items-center lg:items-end lg:justify-self-end w-full">
            <div className="relative w-full max-w-[380px] lg:ml-auto aspect-square flex items-center justify-center p-3 rounded-2xl bg-gradient-to-br from-primary-container/40 via-secondary-container/20 to-on-tertiary-fixed-variant/40 shadow-[0_0_40px_rgba(0,243,255,0.25)] group cursor-pointer transition-transform duration-300 hover:-translate-y-1">
              <div className="w-full h-full rounded-xl overflow-hidden relative bg-surface-container-lowest">
                {/* Underneath / Hover transition photo (creative glitch synthwave — deprioritized until hover) */}
                <img
                  alt="Creative synthwave neon glitch portrait of Rommel"
                  className="absolute inset-0 w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-500 ease-out"
                  src="/images/rommel-synthwave.jpg"
                  fetchPriority="low"
                  decoding="async"
                  width={1024}
                  height={1024}
                />
                {/* Top primary studio photo (LCP candidate) */}
                <img
                  alt="Studio portrait photo of Rommel"
                  className="absolute inset-0 w-full h-full object-cover opacity-100 group-hover:opacity-0 transition-opacity duration-300 ease-in-out scale-100 group-hover:scale-105"
                  src="/images/rommel-studio.jpg"
                  fetchPriority="high"
                  decoding="async"
                  width={1024}
                  height={1024}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent opacity-60 pointer-events-none" />
                {/* Terminal scanline overlay effect */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(0,243,255,0)_50%,rgba(0,0,0,0.35)_50%)] bg-[length:100%_4px] pointer-events-none opacity-40 group-hover:opacity-60 transition-opacity" />
              </div>

              {/* Micro Floating Badges — cleanly anchored to portrait frame */}
              <div className="absolute -top-3.5 right-3 sm:right-4 z-10 bg-surface-container-high/95 backdrop-blur-md px-2 sm:px-space-sm py-1 sm:py-1.5 rounded-lg border border-secondary-container/35 shadow-[0_4px_20px_rgba(0,0,0,0.55)] flex items-center gap-space-xs whitespace-nowrap">
                <span className="material-symbols-outlined text-secondary text-[16px] sm:text-[18px]" aria-hidden="true">
                  verified
                </span>
                <span className="font-code-sm text-[11px] sm:text-code-sm text-on-surface font-semibold">
                  5+ Yrs Global IT Exp
                </span>
              </div>

              <div className="absolute inset-x-2 sm:inset-x-3 -bottom-3.5 z-10 flex items-center justify-between gap-1.5 sm:gap-2">
                <div className="bg-surface-container-high/95 backdrop-blur-md px-2 sm:px-space-sm py-1 sm:py-1.5 rounded-lg border border-primary-container/35 shadow-[0_4px_20px_rgba(0,0,0,0.55)] flex items-center gap-1 sm:gap-space-xs whitespace-nowrap">
                  <span className="material-symbols-outlined text-primary-fixed-dim text-[16px] sm:text-[18px]" aria-hidden="true">
                    network_check
                  </span>
                  <span className="font-code-sm text-[11px] sm:text-code-sm text-on-surface font-semibold">
                    70% Online Presence
                  </span>
                </div>
                <div className="bg-surface-container-high/95 backdrop-blur-md px-2 sm:px-space-sm py-1 sm:py-1.5 rounded-lg border border-tertiary-fixed/35 shadow-[0_4px_20px_rgba(0,0,0,0.55)] flex items-center gap-1 sm:gap-space-xs whitespace-nowrap">
                  <span className="material-symbols-outlined text-tertiary-fixed text-[16px] sm:text-[18px]" aria-hidden="true">
                    palette
                  </span>
                  <span className="font-code-sm text-[11px] sm:text-code-sm text-on-surface font-semibold">
                    Code + Design
                  </span>
                </div>
              </div>
            </div>

            {/* Authentic Personal Metrics aligned flush with portrait */}
            <div className="grid grid-cols-3 gap-space-sm w-full max-w-[380px] lg:ml-auto mt-1">
              {PERSONAL_METRICS.map((metric) =>
                metric.label === 'Memories' ? (
                  <button
                    key={metric.label}
                    type="button"
                    onClick={openMemoriesModal}
                    aria-label="∞ Memories — Watch video"
                    className="p-space-sm rounded bg-surface-container-low/90 border border-outline-variant/20 hover:border-primary-container/60 hover:shadow-[0_0_20px_rgba(0,243,255,0.2)] text-center shadow-inner transition-all duration-200 cursor-pointer group"
                  >
                    <span
                      className={`font-headline-md text-headline-md ${metric.colorClass} font-bold inline-block animate-infinity-bounce transition-transform duration-200 group-hover:scale-110`}
                    >
                      {metric.value}
                    </span>
                    <span className="block font-label-xs text-label-xs text-on-surface-variant group-hover:text-primary uppercase mt-0.5 transition-colors">
                      {metric.label}
                    </span>
                  </button>
                ) : (
                  <div
                    key={metric.label}
                    className="p-space-sm rounded bg-surface-container-low/90 border border-outline-variant/20 text-center shadow-inner"
                  >
                    <span
                      className={`font-headline-md text-headline-md ${metric.colorClass} font-bold`}
                    >
                      {metric.value}
                    </span>
                    <span className="block font-label-xs text-label-xs text-on-surface-variant uppercase mt-0.5">
                      {metric.label}
                    </span>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* BELOW-THE-FOLD INTERACTIVE DEVELOPER TERMINAL (Scroll-Revealed) */}
      <section className="w-full max-w-7xl mx-auto px-gutter-mobile sm:px-gutter lg:px-margin pt-space-lg pb-space-xl">
        <Reveal variant="terminal" threshold={0.18}>
          <div className="w-full rounded-xl bg-surface-container-lowest/90 backdrop-blur-2xl border border-primary-container/20 shadow-[0_16px_50px_rgba(0,0,0,0.6)] overflow-hidden transition-all duration-300 hover:border-primary-container/45 hover:shadow-[0_16px_50px_rgba(0,243,255,0.14)]">
            {/* Terminal Header Bar */}
            <div className="bg-surface-container-high px-space-sm sm:px-space-md py-space-xs flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-3 h-3 rounded-full bg-error-container block shrink-0" />
                <span className="w-3 h-3 rounded-full bg-secondary block shrink-0" />
                <span className="w-3 h-3 rounded-full bg-primary-container block shrink-0" />
                <span className="ml-space-xs sm:ml-space-sm font-code-sm text-code-sm text-on-surface-variant truncate">
                  rommel@synthcore-node-01: ~/active-mesh
                </span>
              </div>
              <div className="flex items-center gap-space-sm sm:gap-space-md font-label-xs text-label-xs text-outline">
                <span className="hidden sm:inline">SSH-2.0-OpenSSH_9.3</span>
                <span className="text-primary-fixed-dim font-bold">LIVE TELEMETRY</span>
              </div>
            </div>

            {/* Terminal Body Content */}
            <div className="p-space-md sm:p-space-lg font-code-sm text-code-sm space-y-space-xs">
              <div className="flex items-center gap-space-sm">
                <span className="text-secondary">$</span>
                <span className="text-primary">rommelctl diagnose --cloud gcp,aws --region ap-southeast</span>
              </div>
              <div className="text-on-surface-variant pl-space-md">
                <span className="text-primary-fixed-dim">[OK]</span> Serverless Runtime: Cloud Run • App Engine • Firebase • AWS Lambda • Cloudflare
              </div>
              <div className="text-on-surface-variant pl-space-md">
                <span className="text-primary-fixed-dim">[OK]</span> CI/CD &amp; Data Stack: Jenkins • GitHub Actions • Docker • PostgreSQL • Snowflake
              </div>

              <div className="flex items-center gap-space-sm pt-space-xs">
                <span className="text-secondary">$</span>
                <span className="text-primary">
                  cat /etc/rommel/manifest.json | jq .core_competencies
                </span>
              </div>

              <div className="bg-surface-container-low p-space-md rounded text-primary-fixed overflow-x-auto">
                <pre className="m-0 font-code-sm text-code-sm leading-relaxed whitespace-pre-wrap break-words">
                  <code>
                    {'{\n'}
                    {'  '}
                    <span className="text-secondary-fixed">&quot;identity&quot;</span>:{' '}
                    <span className="text-primary-container">
                      &quot;Rommel Galarpe // Full-Stack Developer &amp; Graphic Designer&quot;
                    </span>
                    {',\n  '}
                    <span className="text-secondary-fixed">&quot;frontend_design&quot;</span>: [
                    <span className="text-primary-container">&quot;React&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;Vite&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;JavaScript&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;Tailwind CSS&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;CSS&quot;</span>
                    {'],\n  '}
                    <span className="text-secondary-fixed">&quot;backend_automation&quot;</span>: [
                    <span className="text-primary-container">&quot;Node.js&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;Python&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;Java&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;Groovy&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;PowerShell&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;REST APIs&quot;</span>
                    {'],\n  '}
                    <span className="text-secondary-fixed">&quot;cloud_data&quot;</span>: [
                    <span className="text-primary-container">&quot;Google Cloud Platform&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;AWS&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;Cloudflare&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;Docker&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;PostgreSQL&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;Snowflake&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;Jenkins&quot;</span>
                    {'],\n  '}
                    <span className="text-secondary-fixed">&quot;multimedia_and_ai_tools&quot;</span>: [
                    <span className="text-primary-container">&quot;Adobe Creative Cloud&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;DaVinci Resolve&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;Google Stitch&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;Antigravity&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;Claude&quot;</span>
                    {'],\n  '}
                    <span className="text-secondary-fixed">&quot;hobbies&quot;</span>: [
                    <span className="text-primary-container">&quot;Hiking&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;Volunteering&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;Photography&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;Gaming&quot;</span>,{' '}
                    <span className="text-primary-container">&quot;Singing&quot;</span>
                    {'],\n  '}
                    <span className="text-secondary-fixed">&quot;trivia&quot;</span>:{' '}
                    <span className="text-tertiary-fixed">
                      &quot;Before joining a global IT services firm, I wore many hats—from being a
                      graphic designer, photographer and front-end web developer to a hands-on
                      computer technician. These early experiences shaped my curiosity and passion
                      for tech, giving me a well-rounded foundation beyond code. I also enjoy
                      connecting with fellow developers and have been actively involved in our local
                      Google Developer Group community.&quot;
                    </span>
                    {'\n}'}
                  </code>
                </pre>
              </div>

              <div className="flex items-start gap-space-sm pt-space-xs">
                <span className="text-secondary shrink-0">$</span>
                <span className="text-on-surface break-words">
                  exec ./engage_fullstack_design.sh --mode=active
                  <span
                    className="inline-block align-middle ml-1.5 w-2.5 h-4 bg-primary-container cursor-blink"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Native <dialog> ∞ Memories YouTube Video Modal */}
      <dialog
        ref={memoriesDialogRef}
        closedby="any"
        aria-labelledby="memories-dialog-title"
        onClose={() => setShowMemoriesModal(false)}
        className="m-auto w-[calc(100%-2rem)] max-w-4xl rounded-2xl bg-surface-container-low border border-primary-container/45 shadow-[0_0_50px_rgba(0,243,255,0.25)] p-space-md sm:p-space-lg text-on-surface"
      >
        <div className="flex flex-col gap-space-sm">
          <div className="flex items-center justify-between">
            <h1
              id="memories-dialog-title"
              className="m-0 flex items-center gap-2 font-label-xs text-label-xs text-primary-fixed-dim uppercase tracking-widest"
            >
              <span className="text-secondary" aria-hidden="true">
                ∞
              </span>
              <span>MEMORIES // PLAYBACK</span>
            </h1>
            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Close video modal"
                className="p-1 rounded text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px] block" aria-hidden="true">
                  close
                </span>
              </button>
            </form>
          </div>

          <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black border border-outline-variant/30">
            {showMemoriesModal && (
              <>
                <iframe
                  ref={memoriesIframeRef}
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  src={`https://www.youtube.com/embed/HRSohwM8Zaw?autoplay=1&mute=1&controls=0&playsinline=1&loop=1&playlist=HRSohwM8Zaw&rel=0&iv_load_policy=3&disablekb=1&fs=0&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`}
                  title="Rommel Memories Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                />
                <button
                  type="button"
                  onClick={toggleMemoriesMute}
                  aria-pressed={!memoriesMuted}
                  aria-label={memoriesMuted ? 'Unmute video' : 'Mute video'}
                  className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-lowest/75 hover:bg-primary-container/25 text-on-surface border border-outline-variant/50 hover:border-primary-container/70 backdrop-blur-md text-xs font-medium transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px] leading-none" aria-hidden="true">
                    {memoriesMuted ? 'volume_off' : 'volume_up'}
                  </span>
                  <span>{memoriesMuted ? 'Unmute' : 'Mute'}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </dialog>
    </>
  )
}
