import { RESUME_PDF_PATH } from '../constants/media.js'
import Reveal from './Reveal.jsx'

export default function ResumeBanner() {
  return (
    <section className="w-full max-w-7xl mx-auto px-gutter-mobile sm:px-gutter lg:px-margin my-space-lg" id="resume">
      <Reveal variant="zoom-up">
        <div className="relative overflow-hidden rounded-xl p-space-md sm:p-space-lg lg:p-space-xl bg-gradient-to-r from-surface-container via-surface-container-high to-surface-container border border-secondary-container/25 hover:border-secondary-container/50 shadow-[0_10px_35px_rgba(255,74,141,0.15)] transition-all duration-300 hover:-translate-y-0.5 flex flex-col md:flex-row items-start md:items-center justify-between gap-space-lg">
          <div className="flex items-start gap-space-md">
            <div className="p-space-sm rounded-lg bg-secondary-container text-on-secondary shadow-[0_0_15px_rgba(255,74,141,0.5)] shrink-0">
              <span className="material-symbols-outlined text-[32px] block" aria-hidden="true">
                contact_page
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-space-xs">
                <span className="px-2 py-0.5 rounded bg-primary-container/20 text-primary-fixed-dim font-code-sm text-code-sm">
                  Updated 2026
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-primary tracking-tight">
                Need a Technical Dossier?
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
                One-page overview of my 5+ years in full-stack development, GCP &amp; AWS serverless solutions, 
                CI/CD automation, certifications, and creative design work.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-space-md w-full md:w-auto shrink-0">
            <a
              className="w-full md:w-auto px-space-xl py-space-sm rounded bg-secondary-container text-on-secondary hover:bg-secondary font-label-md text-label-md uppercase tracking-wider font-semibold transition-all shadow-[0_0_24px_rgba(255,74,141,0.4)] flex items-center justify-center gap-space-xs"
              href={RESUME_PDF_PATH}
              rel="noopener noreferrer"
              target="_blank"
            >
              <span>View Resume (PDF)</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                open_in_new
              </span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
