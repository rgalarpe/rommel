import { useCallback, useEffect, useRef, useState } from 'react'

let supportsDisplayTransition

function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false
  }
  const probe = document.createElement('div')
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;'
  document.body.appendChild(probe)
  getComputedStyle(probe).display
  probe.style.display = 'none'
  supportsDisplayTransition = getComputedStyle(probe).display === 'block'
  probe.remove()
  return supportsDisplayTransition
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay())
}

export default function ShowreelModal({ open, onClose }) {
  const [mountIframe, setMountIframe] = useState(false)
  const dialogRef = useRef(null)
  const iframeRef = useRef(null)
  const endTimerRef = useRef(null)
  const unmountTimerRef = useRef(null)
  const closingRef = useRef(false)

  const stopShowreel = useCallback(() => {
    try {
      iframeRef.current?.contentWindow?.postMessage(
        { type: 'showreel:stop' },
        window.location.origin
      )
    } catch {
      // Ignore if iframe is already unmounted
    }
  }, [])

  const dissolveAndClose = useCallback(async () => {
    const dialog = dialogRef.current
    if (!dialog || !dialog.open || closingRef.current) return
    closingRef.current = true
    clearTimeout(endTimerRef.current)
    stopShowreel()

    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '')
      const animations = dialog.getAnimations({ subtree: false })
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((animation) => animation.finished)),
          new Promise((resolve) => setTimeout(resolve, 1400)),
        ])
      }
      if (!dialog.hasAttribute('data-closing')) {
        closingRef.current = false
        return
      }
      dialog.removeAttribute('data-closing')
    }

    dialog.close()
    closingRef.current = false
  }, [stopShowreel])

  // Open/close native <dialog> when `open` prop changes
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open) {
      closingRef.current = false
      clearTimeout(unmountTimerRef.current)
      setMountIframe(true)
      dialog.removeAttribute('data-closing')
      if (!dialog.open) {
        dialog.showModal()
      }
    } else if (dialog.open) {
      dissolveAndClose()
    }
  }, [open, dissolveAndClose])

  // Route Esc / closedby light-dismiss & Safari backdrop click through dissolveAndClose
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    function handleCancel(event) {
      event.preventDefault()
      dissolveAndClose()
    }

    function handleNativeClose() {
      clearTimeout(endTimerRef.current)
      closingRef.current = false
      onClose()

      // Keep the final showreel frame visible during the CSS dissolve-out transition
      const animations = dialog.getAnimations({ subtree: false })
      if (animations.length > 0) {
        Promise.race([
          Promise.allSettled(animations.map((animation) => animation.finished)),
          new Promise((resolve) => setTimeout(resolve, 1100)),
        ]).then(() => {
          if (!dialog.open) setMountIframe(false)
        })
      } else {
        unmountTimerRef.current = setTimeout(() => {
          if (!dialog.open) setMountIframe(false)
        }, 50)
      }
    }

    function handleBackdropClick(event) {
      if (event.target !== dialog) return
      const rect = dialog.getBoundingClientRect()
      const isInside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      if (!isInside) dissolveAndClose()
    }

    dialog.addEventListener('cancel', handleCancel)
    dialog.addEventListener('close', handleNativeClose)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', handleBackdropClick)
    }

    return () => {
      dialog.removeEventListener('cancel', handleCancel)
      dialog.removeEventListener('close', handleNativeClose)
      if (!('closedBy' in HTMLDialogElement.prototype)) {
        dialog.removeEventListener('click', handleBackdropClick)
      }
    }
  }, [dissolveAndClose, onClose])

  // Listen for playback completion from /showreel.html -> 1s delay -> dissolve out
  useEffect(() => {
    if (!open) return

    function handleMessage(event) {
      if (event.origin !== window.location.origin) return
      if (event.data?.type !== 'showreel:ended') return

      clearTimeout(endTimerRef.current)
      endTimerRef.current = setTimeout(() => {
        dissolveAndClose()
      }, 1000)
    }

    window.addEventListener('message', handleMessage)
    return () => {
      window.removeEventListener('message', handleMessage)
      clearTimeout(endTimerRef.current)
    }
  }, [open, dissolveAndClose])

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-label="Rommel Design Showreel"
      className="showreel-dialog m-auto w-[min(94vw,1120px)] max-w-none bg-transparent p-0 overflow-visible text-on-surface border-0"
    >
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#010309] border border-secondary-container/45 shadow-[0_24px_90px_rgba(0,0,0,0.85),0_0_50px_rgba(255,74,141,0.18)]">
        <button
          type="button"
          onClick={dissolveAndClose}
          aria-label="Close showreel"
          className="absolute top-3 right-3 z-20 inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-lowest/75 hover:bg-secondary-container/30 text-on-surface/85 hover:text-primary border border-outline-variant/40 hover:border-secondary-container/70 backdrop-blur-md transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            close
          </span>
        </button>

        {mountIframe && (
          <iframe
            ref={iframeRef}
            src="/showreel.html"
            title="Rommel — Design Showreel"
            allow="autoplay"
            className="w-full h-full border-0 block"
          />
        )}
      </div>
    </dialog>
  )
}
