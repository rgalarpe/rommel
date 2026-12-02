import { useState } from 'react'
import { RESUME_PDF_PATH } from '../constants/media.js'

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.3)] border-b border-outline-variant/20">
      <a
        href="#main-heading"
        className="visually-hidden fixed top-3 left-3 z-[60] px-space-md py-space-xs rounded bg-primary-container text-on-primary-container font-label-md text-label-md font-semibold shadow-lg"
      >
        Skip to main content
      </a>
      <div className="h-16 max-w-7xl mx-auto px-gutter-mobile sm:px-gutter lg:px-margin flex items-center gap-space-sm sm:gap-space-md">
        {/* Isolated Left Brand Logo */}
        <div className="flex items-center gap-space-sm shrink-0">
          <div className="h-8 w-8 rounded bg-surface-container-high border border-primary-container/40 flex items-center justify-center shadow-[0_0_12px_rgba(0,243,255,0.25)] shrink-0">
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M5 18V6H12.5C15 6 16.5 7.4 16.5 9.6C16.5 11.4 15.4 12.6 13.6 13L17.5 18H14.2L10.7 13.3H8V18H5ZM8 10.9H12.1C13.1 10.9 13.6 10.4 13.6 9.6C13.6 8.8 13.1 8.3 12.1 8.3H8V10.9Z"
                fill="#00f3ff"
              />
              <circle cx="19" cy="17" r="2" fill="#ff4a8d" />
            </svg>
          </div>
          <a
            className="flex items-center gap-space-xs font-label-md text-label-md text-primary tracking-wider"
            href="#about"
          >
            <span className="text-primary-fixed-dim font-bold">ROMMEL.IS-A.DEV</span>
            <span className="hidden xl:inline text-outline-variant font-code-sm text-code-sm">//</span>
            <span className="hidden xl:inline text-on-surface-variant font-medium">
              FULLSTACK &amp; DESIGN
            </span>
          </a>
        </div>

        {/* Right-Grouped Nav Links + Resume CTA */}
        <div className="ml-auto flex items-center gap-space-md xl:gap-space-lg">
          <nav className="hidden lg:flex items-center gap-space-md xl:gap-space-lg" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors tracking-wide whitespace-nowrap"
                href={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-space-sm sm:gap-space-md">
            <a
              className="px-space-sm sm:px-space-md py-space-xs rounded font-label-md text-label-md bg-secondary-container text-on-secondary hover:bg-secondary hover:text-on-secondary transition-all shadow-[0_0_16px_rgba(255,74,141,0.35)] font-semibold whitespace-nowrap"
              href={RESUME_PDF_PATH}
              rel="noopener noreferrer"
              target="_blank"
            >
              Resume
            </a>
            <button
              type="button"
              className="lg:hidden p-1.5 rounded text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors cursor-pointer"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              <span className="material-symbols-outlined text-[22px] block" aria-hidden="true">
                {mobileOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-outline-variant/40 bg-surface-container-lowest/95 backdrop-blur-xl px-gutter-mobile sm:px-gutter py-space-md flex flex-col gap-space-sm"
          aria-label="Mobile"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="py-space-xs font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
