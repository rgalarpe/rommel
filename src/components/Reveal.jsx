import { useEffect, useRef, useState } from 'react'

const VARIANTS = {
  terminal: {
    hidden: 'opacity-0 translate-y-12 scale-[0.97]',
    visible: 'opacity-100 translate-y-0 scale-100',
    timing: 'duration-700 ease-out',
  },
  'slide-left': {
    hidden: 'opacity-0 -translate-x-7 translate-y-2',
    visible: 'opacity-100 translate-x-0 translate-y-0',
    timing: 'duration-600 ease-out',
  },
  'slide-right': {
    hidden: 'opacity-0 translate-x-7 translate-y-2',
    visible: 'opacity-100 translate-x-0 translate-y-0',
    timing: 'duration-600 ease-out',
  },
  'zoom-up': {
    hidden: 'opacity-0 translate-y-8 scale-[0.97]',
    visible: 'opacity-100 translate-y-0 scale-100',
    timing: 'duration-600 ease-out',
  },
  default: {
    hidden: 'opacity-0 translate-y-6',
    visible: 'opacity-100 translate-y-0',
    timing: 'duration-500 ease-out',
  },
}

export default function Reveal({
  children,
  className = '',
  delay = 0,
  variant = 'default',
  threshold = 0.05,
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [settled, setSettled] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(node)
        }
      },
      { threshold, rootMargin: '0px 0px -24px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])

  const preset = VARIANTS[variant] || VARIANTS.default

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      onTransitionEnd={(e) => {
        if (e.target === e.currentTarget && visible) setSettled(true)
      }}
      className={`transition-[opacity,transform] ${settled ? '' : 'will-change-[opacity,transform]'} ${preset.timing} ${
        visible ? preset.visible : preset.hidden
      } ${className}`}
    >
      {children}
    </div>
  )
}
