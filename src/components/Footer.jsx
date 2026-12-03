export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-lowest mt-space-2xl">
      <div className="max-w-7xl mx-auto px-gutter-mobile sm:px-gutter lg:px-margin py-space-xl flex flex-col items-start text-left gap-space-xs">
        <div className="flex items-center gap-space-xs font-code-sm text-code-sm text-primary-fixed-dim">
          <span className="text-secondary">$</span>
          <span>./rommel.is-a.dev --owner</span>
        </div>
        <p className="font-code-sm text-code-sm text-on-surface-variant">
          Copyright (c) Rommel Galarpe 2026. All rights reserved.
          <span
            className="w-2 h-4 bg-primary inline-block align-middle ml-1.5 cursor-blink"
            aria-hidden="true"
          />
        </p>
      </div>
    </footer>
  )
}
