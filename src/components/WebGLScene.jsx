import { useEffect, useRef } from 'react'

// Real-time 2D Heightfield Wave Equation water engine
// Fixed-timestep simulation: identical wave speed on 60Hz/120Hz/144Hz monitors,
// never freezes mid-ripple, and sleeps cleanly only after waves fully settle.
export default function WebGLScene({ isLight }) {
  const canvasRef = useRef(null)
  const lightRef = useRef(isLight)
  const wakeRef = useRef(false)

  useEffect(() => {
    lightRef.current = isLight
    wakeRef.current = true
  }, [isLight])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const CELL = window.innerWidth < 768 ? 7 : 5
    const DAMPING = 0.985
    const FIXED_DT = 1 / 60
    const SLEEP_AMP = 0.06

    let cols = 0
    let rows = 0
    let bufA = new Float32Array(0)
    let bufB = new Float32Array(0)
    let imageData = null
    let pixels = null
    let isActive = false
    let prevX = null
    let prevY = null

    const off = document.createElement('canvas')
    const offCtx = off.getContext('2d')

    const resize = () => {
      const w = Math.max(1, window.innerWidth)
      const h = Math.max(1, window.innerHeight)
      canvas.width = w
      canvas.height = h
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`

      cols = Math.max(16, Math.ceil(w / CELL))
      rows = Math.max(16, Math.ceil(h / CELL))
      bufA = new Float32Array(cols * rows)
      bufB = new Float32Array(cols * rows)
      off.width = cols
      off.height = rows
      imageData = offCtx.createImageData(cols, rows)
      pixels = imageData.data
      isActive = false
      prevX = null
      prevY = null
      ctx.clearRect(0, 0, w, h)
    }
    resize()

    // Inject a smooth Gaussian droplet/wake depression into the water heightfield
    const disturb = (clientX, clientY, radiusPx, strength) => {
      if (prefersReduced || cols < 4 || rows < 4) return
      const w = Math.max(1, window.innerWidth)
      const h = Math.max(1, window.innerHeight)
      const cx = Math.floor((clientX / w) * cols)
      const cy = Math.floor((clientY / h) * rows)
      const rad = Math.max(2, Math.round(radiusPx / CELL))
      const r2 = rad * rad

      const y0 = Math.max(1, cy - rad)
      const y1 = Math.min(rows - 2, cy + rad)
      const x0 = Math.max(1, cx - rad)
      const x1 = Math.min(cols - 2, cx + rad)

      for (let y = y0; y <= y1; y++) {
        const dy = y - cy
        const rowOff = y * cols
        for (let x = x0; x <= x1; x++) {
          const dx = x - cx
          const d2 = dx * dx + dy * dy
          if (d2 <= r2) {
            const falloff = Math.cos((Math.sqrt(d2) / rad) * (Math.PI * 0.5))
            bufA[rowOff + x] -= falloff * falloff * strength
          }
        }
      }
      isActive = true
    }

    const onPointerMove = (e) => {
      if (prefersReduced) return
      const x = e.clientX
      const y = e.clientY
      if (prevX === null || prevY === null) {
        prevX = x
        prevY = y
        return
      }
      const dx = x - prevX
      const dy = y - prevY
      const dist = Math.hypot(dx, dy)
      if (dist < 2) return

      const steps = Math.min(Math.ceil(dist / 14), 6)
      const strength = Math.min(18 + dist * 0.65, 58)
      const rad = Math.min(14 + dist * 0.16, 28)
      for (let i = 1; i <= steps; i++) {
        const t = i / steps
        disturb(prevX + dx * t, prevY + dy * t, rad, strength / Math.sqrt(steps))
      }
      prevX = x
      prevY = y
    }

    const onPointerDown = (e) => {
      disturb(e.clientX, e.clientY, 34, 155)
    }

    const onLeave = () => {
      prevX = null
      prevY = null
    }

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    document.addEventListener('mouseleave', onLeave)

    const stepPhysics = () => {
      let maxAmp = 0
      for (let y = 1; y < rows - 1; y++) {
        const row = y * cols
        for (let x = 1; x < cols - 1; x++) {
          const i = row + x
          const val = (bufA[i - 1] + bufA[i + 1] + bufA[i - cols] + bufA[i + cols]) * 0.5 - bufB[i]
          const next = val * DAMPING
          bufB[i] = next
          const a = next < 0 ? -next : next
          if (a > maxAmp) maxAmp = a
        }
      }
      const tmp = bufA
      bufA = bufB
      bufB = tmp
      return maxAmp
    }

    const renderField = () => {
      const isLightNow = lightRef.current
      for (let y = 1; y < rows - 1; y++) {
        const row = y * cols
        for (let x = 1; x < cols - 1; x++) {
          const i = row + x
          const p = i * 4

          const nx = bufA[i - 1] - bufA[i + 1]
          const ny = bufA[i - cols] - bufA[i + cols]
          const slope = nx * 0.62 + ny * 0.78

          if (Math.abs(slope) < 0.08) {
            pixels[p + 3] = 0
            continue
          }

          if (isLightNow) {
            if (slope > 0) {
              const s = Math.min(slope * 0.028, 1)
              pixels[p] = 255
              pixels[p + 1] = 255
              pixels[p + 2] = 255
              pixels[p + 3] = Math.min(255, Math.round(s * s * 220))
            } else {
              const s = Math.min(-slope * 0.026, 1)
              pixels[p] = 48
              pixels[p + 1] = 56
              pixels[p + 2] = 72
              pixels[p + 3] = Math.min(255, Math.round(s * 95))
            }
          } else {
            if (slope > 0) {
              const s = Math.min(slope * 0.032, 1)
              pixels[p] = 238
              pixels[p + 1] = 242
              pixels[p + 2] = 248
              pixels[p + 3] = Math.min(255, Math.round((s * 0.75 + s * s * 0.65) * 145))
            } else {
              const s = Math.min(-slope * 0.022, 1)
              pixels[p] = 0
              pixels[p + 1] = 0
              pixels[p + 2] = 4
              pixels[p + 3] = Math.min(255, Math.round(s * 105))
            }
          }
        }
      }

      offCtx.putImageData(imageData, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(off, 0, 0, canvas.width, canvas.height)
    }

    let rafId = 0
    let lastTime = performance.now()
    let accumulator = 0

    const loop = (now) => {
      rafId = requestAnimationFrame(loop)
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      if (document.hidden) return

      // Handle theme switch redraw even when calm
      if (wakeRef.current) {
        wakeRef.current = false
        if (isActive) renderField()
      }

      if (!isActive) {
        accumulator = 0
        return
      }

      accumulator += dt
      let stepped = false
      let maxAmp = 0

      // Fixed 60Hz physics sub-steps (cap at 3 steps/frame to avoid spiral of death)
      let subSteps = 0
      while (accumulator >= FIXED_DT && subSteps < 3) {
        maxAmp = stepPhysics()
        accumulator -= FIXED_DT
        stepped = true
        subSteps++
      }

      if (!stepped) return

      // Only sleep after real wave amplitude naturally settles to zero
      if (maxAmp < SLEEP_AMP) {
        bufA.fill(0)
        bufB.fill(0)
        isActive = false
        accumulator = 0
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        return
      }

      renderField()
    }

    rafId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  )
}
