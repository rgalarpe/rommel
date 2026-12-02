import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal.jsx'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  })
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState(null)
  const whatsAppDialogRef = useRef(null)

  useEffect(() => {
    const dialog = whatsAppDialogRef.current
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

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (status === 'submitting') return

    setStatus('submitting')
    setFeedback(null)

    const snapshot = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
      website: formData.website,
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(snapshot),
      })

      const data = await res.json().catch(() => ({}))

      if (!res.ok || !data.ok) {
        setStatus('error')
        setFeedback({
          error:
            data.error ||
            (res.status === 404
              ? 'API route /api/contact is unavailable in plain Vite dev mode — run via Cloudflare Pages or `npx wrangler pages dev dist`.'
              : `Transmission failed with HTTP ${res.status}.`),
        })
        return
      }

      setStatus('success')
      setFeedback({
        name: snapshot.name,
        email: snapshot.email,
      })
      setFormData({ name: '', email: '', subject: '', message: '', website: '' })
    } catch {
      setStatus('error')
      setFeedback({
        error: 'Unable to reach /api/contact. Please check your connection or email directly.',
      })
    }
  }

  const isSubmitting = status === 'submitting'

  return (
    <section
      className="w-full max-w-7xl mx-auto px-gutter-mobile sm:px-gutter lg:px-margin py-space-xl sm:py-space-2xl"
      id="contact"
    >
      <Reveal>
        <div className="flex flex-col gap-space-xs mb-space-xl text-center items-center">
          <div className="inline-flex items-center gap-space-xs font-label-xs text-label-xs text-secondary uppercase tracking-widest">
            <span>// 05. TRANSMIT_DATA</span>
          </div>
          <h2 className="font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-primary tracking-tight">
            Initialize Transmission &amp; Connect
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
            Available for Full Stack &amp; UI Lead engineering challenges, high-throughput
            distributed architecture consulting, or technical advisory engagements.
          </p>
        </div>
      </Reveal>

      {/* Contact Hub Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl">
        {/* Direct Contact & Social Coordinates */}
        <Reveal className="lg:col-span-5 h-full" variant="slide-left" delay={0}>
          <div className="h-full flex flex-col justify-between gap-space-lg p-space-md sm:p-space-xl rounded-xl bg-surface-container-low/90 backdrop-blur-xl border border-outline-variant/25 hover:border-secondary-container/45 hover:shadow-[0_12px_36px_rgba(255,74,141,0.14)] transition-all duration-300 shadow-xl">
            <div className="space-y-space-md">
              <div className="flex items-center gap-space-xs font-label-xs text-label-xs text-primary-fixed-dim uppercase tracking-wider font-semibold">
                <span className="text-secondary">&gt;</span> DIRECT_CHANNELS
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface font-bold">
                Direct Routing Coordinates
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Preferred initial contact via secure email transmission, Signal, or direct messaging
                channels.
              </p>

              <div className="space-y-space-sm pt-space-xs">
                <div className="flex items-center gap-space-md p-space-sm rounded bg-surface-container hover:bg-surface-container-high transition-colors">
                  <span className="material-symbols-outlined text-primary-container text-[22px]" aria-hidden="true">
                    alternate_email
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-label-xs text-label-xs text-on-surface-variant">
                      Primary Email
                    </span>
                    <a
                      className="font-code-sm text-code-sm text-primary hover:underline truncate"
                      href="mailto:rommelc.galarpe@gmail.com"
                    >
                      rommelc.galarpe@gmail.com
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => whatsAppDialogRef.current?.showModal()}
                  className="w-full text-left flex items-center justify-between gap-space-md p-space-sm rounded bg-surface-container hover:bg-surface-container-high border border-transparent hover:border-secondary-container/40 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-space-md min-w-0">
                    <span className="material-symbols-outlined text-secondary text-[22px]" aria-hidden="true">
                      chat
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-label-xs text-label-xs text-on-surface-variant">
                        WhatsApp
                      </span>
                      <span className="font-code-sm text-code-sm text-secondary truncate font-medium">
                        +63 961 562 5094 • View QR Code
                      </span>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-secondary/80 text-[20px] shrink-0" aria-hidden="true">
                    qr_code_2
                  </span>
                </button>

                <div className="flex items-center gap-space-md p-space-sm rounded bg-surface-container hover:bg-surface-container-high transition-colors">
                  <span className="material-symbols-outlined text-primary-fixed-dim text-[22px]" aria-hidden="true">
                    language
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-label-xs text-label-xs text-on-surface-variant">
                      Web Portfolio
                    </span>
                    <a
                      className="font-code-sm text-code-sm text-primary-fixed hover:underline truncate"
                      href="https://rommelg-portfolio.netlify.app"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      rommelg-portfolio.netlify.app
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-space-md p-space-sm rounded bg-surface-container hover:bg-surface-container-high transition-colors">
                  <span className="material-symbols-outlined text-tertiary-fixed text-[22px]" aria-hidden="true">
                    calendar_clock
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-label-xs text-label-xs text-on-surface-variant">
                      Calendly (30 min)
                    </span>
                    <a
                      className="font-code-sm text-code-sm text-tertiary-fixed hover:underline truncate"
                      href="https://calendly.com/rommelc-galarpe/30min"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      calendly.com/rommelc-galarpe/30min
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Network Coordinates */}
            <div className="space-y-space-xs pt-space-md">
              <span className="font-label-xs text-label-xs text-on-surface-variant uppercase tracking-wider block">
                Secure Network Handles
              </span>
              <div className="grid grid-cols-3 gap-space-xs">
                <a
                  className="p-space-sm rounded bg-surface-container-high text-center hover:bg-primary-container hover:text-on-primary-container transition-all flex flex-col items-center gap-1.5"
                  href="https://github.com/rgalarpe"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                  <span className="font-code-sm text-code-sm font-semibold">GitHub</span>
                </a>
                <a
                  className="p-space-sm rounded bg-surface-container-high text-center hover:bg-secondary-container hover:text-on-secondary transition-all flex flex-col items-center gap-1.5"
                  href="https://www.linkedin.com/in/crommelg/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  <span className="font-code-sm text-code-sm font-semibold">LinkedIn</span>
                </a>
                <a
                  className="p-space-sm rounded bg-surface-container-high text-center hover:bg-tertiary-container hover:text-on-tertiary transition-all flex flex-col items-center gap-1.5"
                  href="https://www.instagram.com/crommelg/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                  </svg>
                  <span className="font-code-sm text-code-sm font-semibold">Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Transmission Form with Live Terminal Simulator */}
        <Reveal className="lg:col-span-7 h-full" variant="slide-right" delay={120}>
          <div className="h-full p-space-md sm:p-space-xl rounded-xl bg-surface-container-low/90 backdrop-blur-xl border border-outline-variant/25 hover:border-primary-container/45 hover:shadow-[0_12px_36px_rgba(0,243,255,0.14)] transition-all duration-300 shadow-xl flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <div
                id="send-payload-heading"
                className="flex items-center gap-space-xs font-label-xs text-label-xs text-primary-fixed-dim uppercase tracking-wider font-semibold"
              >
                <span className="text-secondary" aria-hidden="true">
                  $
                </span>{' '}
                SEND_PAYLOAD
              </div>
              <span className="font-code-sm text-code-sm text-primary-fixed-dim">
                REAL_ENDPOINT//NOT_A_MOCKUP
              </span>
            </div>

            <form
              className="flex-1 flex flex-col gap-space-md"
              action="/api/contact"
              method="post"
              aria-labelledby="send-payload-heading"
              onSubmit={handleSubmit}
            >
              {/* Visually hidden honeypot anti-spam field */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="visually-hidden"
                value={formData.website}
                onChange={handleChange}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                <div className="flex flex-col gap-1">
                  <label
                    className="font-label-xs text-label-xs text-on-surface-variant uppercase"
                    htmlFor="contact-name"
                  >
                    Name / Entity
                  </label>
                  <input
                    className="w-full px-space-md py-space-sm rounded bg-surface-container text-on-surface font-code-sm text-code-sm placeholder:text-outline shadow-inner disabled:opacity-60"
                    id="contact-name"
                    name="name"
                    placeholder="Your name or company"
                    autoComplete="name"
                    enterKeyHint="next"
                    maxLength={120}
                    required
                    disabled={isSubmitting}
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    className="font-label-xs text-label-xs text-on-surface-variant uppercase"
                    htmlFor="contact-email"
                  >
                    Email Address
                  </label>
                  <input
                    className="w-full px-space-md py-space-sm rounded bg-surface-container text-on-surface font-code-sm text-code-sm placeholder:text-outline shadow-inner disabled:opacity-60"
                    id="contact-email"
                    name="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    maxLength={180}
                    required
                    disabled={isSubmitting}
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label
                  className="font-label-xs text-label-xs text-on-surface-variant uppercase"
                  htmlFor="contact-subject"
                >
                  Subject
                </label>
                <input
                  className="w-full px-space-md py-space-sm rounded bg-surface-container text-on-surface font-code-sm text-code-sm placeholder:text-outline shadow-inner disabled:opacity-60"
                  id="contact-subject"
                  name="subject"
                  placeholder="Project inquiry, collaboration, or hello"
                  enterKeyHint="next"
                  maxLength={180}
                  required
                  disabled={isSubmitting}
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="flex-1 flex flex-col gap-1">
                <label
                  className="font-label-xs text-label-xs text-on-surface-variant uppercase"
                  htmlFor="contact-msg"
                >
                  Message Payload
                </label>
                <textarea
                  className="w-full flex-1 min-h-[160px] px-space-md py-space-sm rounded bg-surface-container text-on-surface font-code-sm text-code-sm placeholder:text-outline shadow-inner resize-none disabled:opacity-60"
                  id="contact-msg"
                  name="message"
                  placeholder="Write your message here..."
                  maxLength={5000}
                  required
                  disabled={isSubmitting}
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <button
                className="mt-auto w-full py-space-sm rounded bg-primary-container text-on-primary-container hover:bg-primary disabled:opacity-60 disabled:cursor-wait font-label-md text-label-md uppercase tracking-wider font-semibold transition-all shadow-[0_0_24px_rgba(0,243,255,0.4)] flex items-center justify-center gap-space-xs cursor-pointer"
                type="submit"
                disabled={isSubmitting}
              >
                <span
                  className={`material-symbols-outlined text-[18px] ${isSubmitting ? 'animate-pulse' : ''}`}
                  aria-hidden="true"
                >
                  {isSubmitting ? 'sync' : 'terminal'}
                </span>
                <span>{isSubmitting ? 'Transmitting Payload...' : 'Transmit Message'}</span>
              </button>
            </form>

            {/* Live Terminal Dispatch Status */}
            {status === 'success' && feedback && (
              <div
                className="mt-space-sm p-space-md rounded bg-surface-container-lowest border border-primary-container/35 font-code-sm text-code-sm space-y-1"
                role="status"
                aria-live="polite"
              >
                <div className="text-primary-fixed-dim">
                  [200 OK] Transmission delivered from {feedback.name} ({feedback.email}).
                </div>
                <div className="text-on-surface-variant">
                  &gt; Packet dispatched to rommelc.galarpe@gmail.com.
                </div>
                <div className="text-secondary">
                  &gt; Reply-To bound to your address. Expect a response soon.
                </div>
              </div>
            )}

            {status === 'error' && feedback && (
              <div
                className="mt-space-sm p-space-md rounded bg-surface-container-lowest border border-secondary-container/50 font-code-sm text-code-sm space-y-1"
                role="alert"
              >
                <div className="text-error">[ERR] {feedback.error}</div>
                <div className="text-on-surface-variant">
                  &gt; Direct fallback:{' '}
                  <a
                    href="mailto:rommelc.galarpe@gmail.com"
                    className="text-primary hover:underline"
                  >
                    rommelc.galarpe@gmail.com
                  </a>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>

      {/* Native <dialog> WhatsApp QR Code Modal */}
      <dialog
        ref={whatsAppDialogRef}
        closedby="any"
        aria-labelledby="whatsapp-dialog-title"
        className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-surface-container-low border border-secondary-container/45 shadow-[0_0_45px_rgba(255,74,141,0.25)] p-space-lg text-on-surface"
      >
        <div className="flex flex-col gap-space-md">
          <div className="flex items-center justify-between">
            <h1
              id="whatsapp-dialog-title"
              className="m-0 flex items-center gap-2 font-label-xs text-label-xs text-secondary uppercase tracking-widest"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                qr_code_2
              </span>
              <span>WhatsApp Contact</span>
            </h1>
            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Close WhatsApp QR modal"
                className="p-1 rounded text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px] block" aria-hidden="true">
                  close
                </span>
              </button>
            </form>
          </div>

          <div className="rounded-xl overflow-hidden border border-outline-variant/30 bg-surface-container-lowest">
            <img
              src="/images/whatsapp-qr.jpg"
              alt="Mel WhatsApp QR code"
              loading="lazy"
              decoding="async"
              className="w-full h-auto block"
            />
          </div>

          <p className="m-0 text-center font-code-sm text-code-sm text-on-surface-variant">
            Scan with WhatsApp to message <span className="text-primary font-semibold">Mel</span>
          </p>
        </div>
      </dialog>
    </section>
  )
}
