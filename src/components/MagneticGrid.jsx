import { useEffect, useRef } from 'react'

const CELL_SIZE = 48
const INFLUENCE_RADIUS = 185
const MAX_PULL = 13
const SPRING = 0.09
const DAMPING = 0.78

export default function MagneticGrid() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let cols = 0
    let rows = 0
    let points = []
    let rafId = null

    const pointer = {
      x: -9999,
      y: -9999,
      smoothX: -9999,
      smoothY: -9999,
      active: false,
      glowAlpha: 0,
    }

    function buildGrid() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      cols = Math.ceil(width / CELL_SIZE) + 2
      rows = Math.ceil(height / CELL_SIZE) + 2
      points = new Array(cols * rows)

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = (c - 1) * CELL_SIZE
          const by = (r - 1) * CELL_SIZE
          points[r * cols + c] = {
            bx,
            by,
            x: bx,
            y: by,
            vx: 0,
            vy: 0,
            energy: 0,
          }
        }
      }

      drawFrame()
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height)

      // 1. Multi-layered neon magnetism radial glow following the pointer
      if (pointer.glowAlpha > 0.005) {
        ctx.save()
        ctx.globalCompositeOperation = 'lighter'

        // Outer synthwave cyan + magenta magnetic field halo
        const outerGrad = ctx.createRadialGradient(
          pointer.smoothX,
          pointer.smoothY,
          0,
          pointer.smoothX,
          pointer.smoothY,
          INFLUENCE_RADIUS * 1.15,
        )
        outerGrad.addColorStop(0, `rgba(0, 243, 255, ${(0.085 * pointer.glowAlpha).toFixed(4)})`)
        outerGrad.addColorStop(0.38, `rgba(157, 78, 221, ${(0.045 * pointer.glowAlpha).toFixed(4)})`)
        outerGrad.addColorStop(0.7, `rgba(255, 74, 141, ${(0.03 * pointer.glowAlpha).toFixed(4)})`)
        outerGrad.addColorStop(1, 'rgba(21, 18, 29, 0)')
        ctx.fillStyle = outerGrad
        ctx.fillRect(0, 0, width, height)

        // Subtle neon core directly under cursor
        const coreGrad = ctx.createRadialGradient(
          pointer.smoothX,
          pointer.smoothY,
          0,
          pointer.smoothX,
          pointer.smoothY,
          65,
        )
        coreGrad.addColorStop(0, `rgba(0, 243, 255, ${(0.08 * pointer.glowAlpha).toFixed(4)})`)
        coreGrad.addColorStop(0.55, `rgba(255, 74, 141, ${(0.035 * pointer.glowAlpha).toFixed(4)})`)
        coreGrad.addColorStop(1, 'rgba(0, 0, 0, 0)')
        ctx.fillStyle = coreGrad
        ctx.fillRect(0, 0, width, height)

        ctx.restore()
      }

      // 2. Resting synthwave square grid lines (batched)
      ctx.lineWidth = 1
      ctx.strokeStyle = 'rgba(157, 78, 221, 0.085)'
      ctx.beginPath()
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const p = points[r * cols + c]
          if (c < cols - 1) {
            const right = points[r * cols + (c + 1)]
            if (p.energy < 0.02 && right.energy < 0.02) {
              ctx.moveTo(p.x, p.y)
              ctx.lineTo(right.x, right.y)
            }
          }
          if (r < rows - 1) {
            const down = points[(r + 1) * cols + c]
            if (p.energy < 0.02 && down.energy < 0.02) {
              ctx.moveTo(p.x, p.y)
              ctx.lineTo(down.x, down.y)
            }
          }
        }
      }
      ctx.stroke()

      // 3. Magnetized warped neon grid segments & glowing intersection nodes
      ctx.save()
      ctx.globalCompositeOperation = 'lighter'

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const p = points[r * cols + c]

          if (c < cols - 1) {
            const right = points[r * cols + (c + 1)]
            const intensity = Math.max(p.energy, right.energy)
            if (intensity >= 0.02) {
              const midX = (p.x + right.x) * 0.5
              const isCrimson = midX > pointer.smoothX
              const alpha = Math.min(0.42, 0.09 + intensity * 0.32).toFixed(3)
              ctx.lineWidth = 1 + intensity * 0.45
              ctx.strokeStyle = isCrimson
                ? `rgba(255, 74, 141, ${alpha})`
                : `rgba(0, 243, 255, ${alpha})`
              ctx.beginPath()
              ctx.moveTo(p.x, p.y)
              ctx.lineTo(right.x, right.y)
              ctx.stroke()
            }
          }

          if (r < rows - 1) {
            const down = points[(r + 1) * cols + c]
            const intensity = Math.max(p.energy, down.energy)
            if (intensity >= 0.02) {
              const midY = (p.y + down.y) * 0.5
              const isCrimson = midY > pointer.smoothY
              const alpha = Math.min(0.42, 0.09 + intensity * 0.32).toFixed(3)
              ctx.lineWidth = 1 + intensity * 0.45
              ctx.strokeStyle = isCrimson
                ? `rgba(255, 74, 141, ${alpha})`
                : `rgba(0, 243, 255, ${alpha})`
              ctx.beginPath()
              ctx.moveTo(p.x, p.y)
              ctx.lineTo(down.x, down.y)
              ctx.stroke()
            }
          }

          // Subtle glowing intersection node when magnetized
          if (p.energy > 0.22) {
            const isCrimson = p.x > pointer.smoothX
            const dotAlpha = Math.min(0.42, p.energy * 0.42).toFixed(3)
            const radius = 1.1 + p.energy * 0.7
            ctx.fillStyle = isCrimson
              ? `rgba(255, 74, 141, ${dotAlpha})`
              : `rgba(0, 243, 255, ${dotAlpha})`
            ctx.beginPath()
            ctx.arc(p.x, p.y, radius, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }

      ctx.restore()
    }

    function tick() {
      let moving = false

      // Smooth pointer inertia for silky neon glow trail
      if (pointer.active) {
        if (pointer.smoothX < -5000) {
          pointer.smoothX = pointer.x
          pointer.smoothY = pointer.y
        } else {
          pointer.smoothX += (pointer.x - pointer.smoothX) * 0.25
          pointer.smoothY += (pointer.y - pointer.smoothY) * 0.25
        }
      }

      const targetGlow = pointer.active ? 1 : 0
      const glowDelta = targetGlow - pointer.glowAlpha
      if (Math.abs(glowDelta) > 0.004) {
        pointer.glowAlpha += glowDelta * 0.14
        moving = true
      } else {
        pointer.glowAlpha = targetGlow
      }

      const radiusSq = INFLUENCE_RADIUS * INFLUENCE_RADIUS

      for (let i = 0; i < points.length; i++) {
        const p = points[i]
        let tx = p.bx
        let ty = p.by
        let targetEnergy = 0

        if (pointer.active) {
          const dx = pointer.smoothX - p.bx
          const dy = pointer.smoothY - p.by
          const distSq = dx * dx + dy * dy
          if (distSq < radiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq)
            const norm = 1 - dist / INFLUENCE_RADIUS
            const pull = Math.pow(norm, 1.6) * MAX_PULL
            tx = p.bx + (dx / dist) * pull
            ty = p.by + (dy / dist) * pull
            targetEnergy = norm
          }
        }

        // Smooth neon glow decay so trails glide gracefully
        const energyDelta = targetEnergy - p.energy
        if (Math.abs(energyDelta) > 0.005) {
          p.energy += energyDelta * (targetEnergy > p.energy ? 0.28 : 0.12)
          moving = true
        } else {
          p.energy = targetEnergy
        }

        // Spring-damped magnetic warp physics
        const ax = (tx - p.x) * SPRING
        const ay = (ty - p.y) * SPRING
        p.vx = (p.vx + ax) * DAMPING
        p.vy = (p.vy + ay) * DAMPING
        p.x += p.vx
        p.y += p.vy

        if (
          Math.abs(p.vx) > 0.02 ||
          Math.abs(p.vy) > 0.02 ||
          Math.abs(tx - p.x) > 0.05 ||
          Math.abs(ty - p.y) > 0.05
        ) {
          moving = true
        } else {
          p.x = tx
          p.y = ty
          p.vx = 0
          p.vy = 0
        }
      }

      drawFrame()

      if (moving || pointer.active) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        rafId = null
      }
    }

    function ensureLoop() {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    function handlePointerMove(e) {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.active = true
      ensureLoop()
    }

    function handlePointerLeave() {
      pointer.active = false
      ensureLoop()
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        pointer.active = false
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId)
          rafId = null
        }
      } else {
        drawFrame()
      }
    }

    // Only track the cursor on devices with a real mouse/trackpad.
    // Touch devices (iPhone/iPad) keep the static grid so scrolling stays smooth.
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    let lastWidth = window.innerWidth

    function handleResize() {
      // iOS Safari fires resize on every URL-bar show/hide while scrolling;
      // only rebuild the grid when the width actually changes.
      if (window.innerWidth === lastWidth) return
      lastWidth = window.innerWidth
      buildGrid()
    }

    buildGrid()
    window.addEventListener('resize', handleResize)
    if (finePointer.matches) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
      window.addEventListener('mousemove', handlePointerMove, { passive: true })
      document.addEventListener('mouseleave', handlePointerLeave)
      window.addEventListener('blur', handlePointerLeave)
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('mousemove', handlePointerMove)
      document.removeEventListener('mouseleave', handlePointerLeave)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('blur', handlePointerLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  )
}
